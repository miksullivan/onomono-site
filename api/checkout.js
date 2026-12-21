// Starts a Stripe Checkout Session in TEST MODE ONLY and returns its hosted URL.
// Needs one Vercel env var: STRIPE_SECRET_KEY (must be a test key, sk_test_...).
// GET  -> { enabled: boolean }  (lets the site know whether Stripe is configured)
// POST -> { url }               (redirect the visitor there)
//
// DEMO NOTE: product names and prices come from the browser, because the catalogue lives in app.js.
// Before taking real payments, look prices up on the server instead. Shipping and discount codes
// are re-checked here against the same rules as the site.

const API = 'https://api.stripe.com/v1';
const SHIPPING = { standard: { label: 'Standard (3 to 5 working days)', price: 4.95 }, express: { label: 'Express (next working day)', price: 9.95 } };
const FREE_SHIP_OVER = 75;
const PROMOS = { WELCOME10: 10 }; // percent off
const COUNTRIES = { 'United Kingdom': 'GB', Ireland: 'IE', France: 'FR', Germany: 'DE', Netherlands: 'NL', 'United States': 'US' };
const pence = n => Math.round(n * 100);

// Stripe wants form-encoded bodies with bracketed keys for nested values.
const encode = (obj, prefix = '', out = []) => {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null || v === '') continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === 'object') encode(v, key, out); else out.push(`${encodeURIComponent(key)}=${encodeURIComponent(v)}`);
  }
  return out;
};
const stripe = (path, key, body) => fetch(API + path, {
  method: 'POST',
  headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
  body: encode(body).join('&'),
});

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const key = process.env.STRIPE_SECRET_KEY;
  const enabled = !!key && key.startsWith('sk_test_');

  if (req.method === 'GET') return res.status(200).json({ enabled });
  if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return res.status(405).json({ error: 'method' }); }
  if (!enabled) { console.error('checkout: STRIPE_SECRET_KEY missing or not a test key'); return res.status(500).json({ error: 'config' }); }

  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }

  const items = Array.isArray(body.items) ? body.items.slice(0, 30) : [];
  const lines = items.map(i => ({
    name: String(i.name || '').slice(0, 120), desc: String(i.desc || '').slice(0, 120),
    price: Number(i.price), qty: Math.floor(Number(i.qty)),
  }));
  if (!lines.length || lines.some(l => !l.name || !(l.price > 0 && l.price < 1000) || !(l.qty >= 1 && l.qty <= 10))) return res.status(400).json({ error: 'items' });

  const email = String(body.email || '').trim();
  const sub = lines.reduce((a, l) => a + l.price * l.qty, 0);
  const ship = SHIPPING[body.shipping] ? body.shipping : 'standard';
  const shipPrice = ship === 'standard' && sub >= FREE_SHIP_OVER ? 0 : SHIPPING[ship].price;
  const percent = PROMOS[String(body.promo || '').toUpperCase()];
  const order = String(body.order || '').replace(/[^A-Z0-9-]/gi, '').slice(0, 20);
  const origin = `https://${req.headers['x-forwarded-host'] || req.headers.host}`;

  try {
    let coupon;
    if (percent) {
      const c = await stripe('/coupons', key, { percent_off: percent, duration: 'once', name: String(body.promo).toUpperCase() });
      if (c.ok) coupon = (await c.json()).id;
    }
    const session = await stripe('/checkout/sessions', key, {
      mode: 'payment',
      client_reference_id: order,
      customer_email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined,
      success_url: `${origin}/?session_id={CHECKOUT_SESSION_ID}#order`,
      cancel_url: `${origin}/#checkout`,
      line_items: lines.map(l => ({ quantity: l.qty, price_data: { currency: 'gbp', unit_amount: pence(l.price), product_data: { name: l.name, description: l.desc || undefined } } })),
      discounts: coupon ? [{ coupon }] : undefined,
      shipping_options: [{ shipping_rate_data: { type: 'fixed_amount', display_name: SHIPPING[ship].label, fixed_amount: { amount: pence(shipPrice), currency: 'gbp' } } }],
      shipping_address_collection: { allowed_countries: Object.values(COUNTRIES) },
    });
    const data = await session.json();
    if (!session.ok) { console.error('checkout: stripe error', session.status, JSON.stringify(data)); return res.status(502).json({ error: 'upstream' }); }
    return res.status(200).json({ url: data.url });
  } catch (err) {
    console.error('checkout: request failed', err);
    return res.status(502).json({ error: 'upstream' });
  }
};
