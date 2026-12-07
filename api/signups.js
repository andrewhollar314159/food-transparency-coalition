// GET /api/signups — downloads every sign-up as a CSV file (opens in Excel or
// Google Sheets). Password-protected: the browser asks for a username and
// password. Any username works; the password is the SIGNUPS_PASSWORD
// environment variable set in Vercel.

const crypto = require('crypto');
const { pipeline } = require('./_store');

const COLS = ['first', 'last', 'email', 'street', 'city', 'state', 'zip', 'created', 'updated'];
const HEAD = ['First name', 'Last name', 'Email', 'Street address', 'City', 'State', 'ZIP code', 'Signed up', 'Last updated'];

function sameSecret(a, b) {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
}

function csvCell(v) {
  let s = String(v == null ? '' : v);
  // Stop spreadsheet apps from treating a value as a formula.
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function deny(res, msg) {
  res.setHeader('WWW-Authenticate', 'Basic realm="Food Transparency Coalition sign-ups", charset="UTF-8"');
  res.setHeader('Cache-Control', 'no-store');
  return res.status(401).send(msg || 'Password required');
}

module.exports = async function handler(req, res) {
  const secret = process.env.SIGNUPS_PASSWORD;
  if (!secret || secret.length < 12) {
    return res.status(503).send('Downloads are turned off until SIGNUPS_PASSWORD (12+ characters) is set in Vercel.');
  }

  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Basic ')) return deny(res);
  const decoded = Buffer.from(auth.slice(6), 'base64').toString('utf8');
  const pass = decoded.slice(decoded.indexOf(':') + 1);
  if (!sameSecret(pass, secret)) return deny(res, 'Wrong password');

  let rows = [];
  try {
    const [emails] = await pipeline([['SMEMBERS', 'signups']]);
    if (emails && emails.length) {
      const results = await pipeline(emails.map((e) => ['HMGET', 'signup:' + e].concat(COLS)));
      rows = results.map((vals) => vals || []);
      const created = COLS.indexOf('created');
      rows.sort((a, b) => String(a[created] || '').localeCompare(String(b[created] || '')));
    }
  } catch (e) {
    console.error('export failed:', e.message);
    return res.status(500).send('Could not read sign-ups. Please try again.');
  }

  const lines = [HEAD.map(csvCell).join(',')].concat(rows.map((r) => r.map(csvCell).join(',')));
  const day = new Date().toISOString().slice(0, 10);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="ftc-signups-' + day + '.csv"');
  res.setHeader('Cache-Control', 'no-store');
  return res.status(200).send('﻿' + lines.join('\r\n') + '\r\n');
};
