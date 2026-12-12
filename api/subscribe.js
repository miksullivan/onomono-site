// Adds a newsletter signup to the ONOMONO segment in Resend.
// Needs two Vercel env vars: RESEND_API_KEY (full access) and RESEND_SEGMENT_ID.
// No email is sent from here.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const API = 'https://api.resend.com';

const resend = (path, key, body) => fetch(API + path, {
  method: 'POST',
  headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
  body: body ? JSON.stringify(body) : undefined,
});

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'method' }); }

  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }

  // Honeypot: real visitors never fill this hidden field. Pretend it worked.
  if (body.website) return res.status(200).json({ ok: true });

  const email = String(body.email || '').trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) return res.status(400).json({ error: 'email' });

  const key = process.env.RESEND_API_KEY, segment = process.env.RESEND_SEGMENT_ID;
  if (!key || !segment) { console.error('subscribe: missing RESEND_API_KEY or RESEND_SEGMENT_ID'); return res.status(500).json({ error: 'config' }); }

  try {
    // New contact: create it straight into the segment.
    const created = await resend('/contacts', key, { email, unsubscribed: false, segments: [{ id: segment }] });
    if (created.ok) return res.status(200).json({ ok: true });

    // Already a contact (e.g. from Fifty Editions): just add them to the ONOMONO segment.
    const added = await resend(`/contacts/${encodeURIComponent(email)}/segments/${encodeURIComponent(segment)}`, key);
    if (added.ok) return res.status(200).json({ ok: true });

    console.error('subscribe: resend error', created.status, await created.text(), added.status, await added.text());
    return res.status(502).json({ error: 'upstream' });
  } catch (err) {
    console.error('subscribe: request failed', err);
    return res.status(502).json({ error: 'upstream' });
  }
};
