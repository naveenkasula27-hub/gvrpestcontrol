import { connectDB } from '../../lib/db.js';
import Lead from '../../models/Lead.js';
import { notifyEngine } from '../../lib/engine.js';

const PHONE_PATTERN = /^[6-9]\d{9}$/;
const VALID_SOURCES = new Set(['booking', 'contact', 'other']);

/**
 * /api/leads
 *  POST  — public: the booking/contact forms call this on submit.
 *  GET   — admin-only: lists saved leads. Requires header
 *          x-admin-key: <ADMIN_API_KEY>  (see admin-leads.html)
 */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method === 'POST') {
    return handleCreate(req, res);
  }
  if (req.method === 'GET') {
    return handleList(req, res);
  }
  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ ok: false, error: 'Method not allowed.' });
};

async function handleCreate(req, res) {
  // Validate input first, independent of database health — a malformed
  // request should always get a 400 with field errors, even if the DB is
  // temporarily unreachable, instead of being swallowed into a generic 500.
  const body = req.body || {};
  const fullName = String(body.fullName || '').trim();
  const phoneNumber = String(body.phoneNumber || '').trim();
  const serviceRequired = String(body.serviceRequired || '').trim();
  const message = String(body.message || '').trim();
  const source = VALID_SOURCES.has(body.source) ? body.source : 'other';
  const pageUrl = String(body.pageUrl || '').slice(0, 300);

  // Honeypot: a bot posting directly to this endpoint (bypassing the
  // browser's JS check) will still fill every field it finds, including
  // this one, which real users never see. Pretend success without saving.
  if (String(body.website || '').trim() !== '') {
    return res.status(201).json({ ok: true, id: 'ignored' });
  }

  const errors = {};
  if (fullName.length < 2) errors.fullName = 'Full name is required.';
  if (!PHONE_PATTERN.test(phoneNumber)) errors.phoneNumber = 'A valid 10-digit Indian mobile number is required.';
  if (!serviceRequired) errors.serviceRequired = 'Service is required.';

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ ok: false, errors });
  }

  try {
    await connectDB();

    const lead = await Lead.create({
      fullName,
      phoneNumber,
      serviceRequired,
      message,
      source,
      pageUrl,
      userAgent: String(req.headers['user-agent'] || '').slice(0, 300),
    });

    // WhatsApp confirmation to the customer + email alert to the owner,
    // via the shared UnityWebWorks automation engine (n8n). Never let a
    // notification failure affect the lead save or the API response —
    // the lead is already safely in the database at this point.
    notifyEngine('booking_confirmed', lead).catch((err) => {
      console.error('notifyEngine failed for lead', lead._id, err);
    });

    return res.status(201).json({ ok: true, id: lead._id });
  } catch (err) {
    console.error('POST /api/leads failed:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not save the enquiry. Please try again or contact us directly.' });
  }
}

async function handleList(req, res) {
  const key = req.headers['x-admin-key'];
  if (!process.env.ADMIN_API_KEY || key !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ ok: false, error: 'Unauthorized.' });
  }

  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 50));

  try {
    await connectDB();
    const [items, total] = await Promise.all([
      Lead.find({}, req.query.view === 'table'
        ? 'createdAt fullName phoneNumber serviceRequired message source status'
        : undefined).sort({ createdAt: -1, _id: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Lead.countDocuments(),
    ]);
    return res.json({ ok: true, page, limit, total, items });
  } catch (err) {
    console.error('GET /api/leads failed:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not load enquiries.' });
  }
}
