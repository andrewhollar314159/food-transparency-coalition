// POST /api/register — saves one sign-up from the Get Updates page.
// Each person is stored once, keyed by their email address; signing up again
// with the same email updates their details instead of adding a duplicate.

const { pipeline } = require('./_store');

const FIELDS = { first: 60, last: 60, email: 254, street: 200, city: 100, state: 40, zip: 12 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max);
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Use POST' });
  }

  let body = req.body || {};
  if (typeof body === 'string') {
    try { body = JSON.parse(body); } catch (e) { body = {}; }
  }

  // Bots tend to fill every field; real visitors never see this one.
  if (body.website) return res.status(200).json({ ok: true });

  const rec = {};
  for (const k of Object.keys(FIELDS)) rec[k] = clean(body[k], FIELDS[k]);
  rec.email = rec.email.toLowerCase();

  if (!rec.first) return res.status(400).json({ ok: false, error: 'Please enter your first name.' });
  if (!rec.last) return res.status(400).json({ ok: false, error: 'Please enter your last name.' });
  if (!EMAIL_RE.test(rec.email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  if (!/^\d{5}(-\d{4})?$/.test(rec.zip)) {
    return res.status(400).json({ ok: false, error: 'Please enter a 5-digit ZIP code.' });
  }

  const key = 'signup:' + rec.email;
  const now = new Date().toISOString();
  const hset = ['HSET', key];
  // Blank fields don't erase details saved from an earlier sign-up.
  for (const k of Object.keys(FIELDS)) if (rec[k]) hset.push(k, rec[k]);
  hset.push('updated', now);

  try {
    await pipeline([
      hset,
      ['HSETNX', key, 'created', now],
      ['SADD', 'signups', rec.email],
    ]);
  } catch (e) {
    console.error('register failed:', e.message);
    return res.status(500).json({ ok: false, error: 'Something went wrong. Please try again.' });
  }

  return res.status(200).json({ ok: true });
};
