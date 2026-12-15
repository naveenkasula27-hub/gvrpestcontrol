import { connectDB } from '../../../lib/db.js';
import Lead from '../../../models/Lead.js';

const VALID_STATUSES = new Set(['new', 'contacted', 'booked', 'closed']);

/**
 * /api/leads/:id
 *  PATCH — admin-only: updates a lead's status.
 *          Requires header x-admin-key: <ADMIN_API_KEY>
 */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method !== 'PATCH') {
    res.setHeader('Allow', 'PATCH');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const key = req.headers['x-admin-key'];
  if (!process.env.ADMIN_API_KEY || key !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ ok: false, error: 'Unauthorized.' });
  }

  const { id } = req.query;
  const status = String((req.body || {}).status || '');
  if (!VALID_STATUSES.has(status)) {
    return res.status(400).json({ ok: false, error: 'Invalid status.' });
  }

  try {
    await connectDB();
    const lead = await Lead.findByIdAndUpdate(id, { status }, { new: true }).lean();
    if (!lead) return res.status(404).json({ ok: false, error: 'Not found.' });
    return res.json({ ok: true, item: lead });
  } catch (err) {
    console.error('PATCH /api/leads/:id failed:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not update the enquiry.' });
  }
}
