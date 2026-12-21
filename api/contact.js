// Production serverless contact handler (Vercel / Node compatible)
// Validates inputs, blocks spam via honeypot, and applies basic per-IP rate limiting.

const RATE_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipLog = new Map();

function sanitize(value = '') {
  return String(value).replace(/[<>]/g, '').trim().slice(0, 2000);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ip =
    (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  const now = Date.now();
  const timestamps = (ipLog.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    return res.status(429).json({ error: 'Too many requests. Please try again in a minute.' });
  }
  timestamps.push(now);
  ipLog.set(ip, timestamps);

  const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

  // Silent honeypot trap for bots
  if (body.website) {
    return res.status(200).json({ ok: true });
  }

  const name = sanitize(body.name);
  const email = sanitize(body.email);
  const message = sanitize(body.message);

  if (name.length < 2 || message.length < 5) {
    return res.status(400).json({ error: 'Please provide a valid name and message.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  // Forward to your email/CRM provider via environment variables (e.g. RESEND_API_KEY).
  return res.status(200).json({
    ok: true,
    receivedAt: new Date().toISOString(),
  });
}
