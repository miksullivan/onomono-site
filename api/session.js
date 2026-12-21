// Confirms a Stripe Checkout Session was paid, so the order page can't be reached by guessing a URL.
// GET /api/session?id=cs_test_...  ->  { paid: boolean, order }
// Uses the same STRIPE_SECRET_KEY env var as /api/checkout (test key only).

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !key.startsWith('sk_test_')) return res.status(500).json({ error: 'config' });
  const id = String(req.query.id || '');
  if (!/^cs_test_[A-Za-z0-9_]+$/.test(id)) return res.status(400).json({ error: 'id' });
  try {
    const r = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}`, { headers: { Authorization: `Bearer ${key}` } });
    if (!r.ok) return res.status(r.status === 404 ? 404 : 502).json({ error: 'upstream' });
    const s = await r.json();
    return res.status(200).json({ paid: s.payment_status === 'paid', order: s.client_reference_id || '' });
  } catch (err) {
    console.error('session: request failed', err);
    return res.status(502).json({ error: 'upstream' });
  }
};
