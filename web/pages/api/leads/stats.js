import { connectDB } from '../../../lib/db.js';
import Lead from '../../../models/Lead.js';

/**
 * /api/leads/stats
 *  GET — admin-only: counts of leads by source and status, for the
 *        dashboard's summary cards. Requires header
 *        x-admin-key: <ADMIN_API_KEY>
 */
export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const key = req.headers['x-admin-key'];
  if (!process.env.ADMIN_API_KEY || key !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ ok: false, error: 'Unauthorized.' });
  }

  try {
    await connectDB();
    const groups = await Lead.aggregate([
      { $group: { _id: { source: '$source', status: '$status' }, count: { $sum: 1 } } },
    ]);
    let total = 0;
    const bySource = { booking: 0, contact: 0, other: 0 };
    const byStatus = { new: 0, contacted: 0, booked: 0, closed: 0 };
    for (const { _id, count } of groups) {
      total += count;
      if (Object.hasOwn(bySource, _id.source)) bySource[_id.source] += count;
      const status = Object.hasOwn(byStatus, _id.status) ? _id.status : 'new';
      byStatus[status] += count;
    }

    return res.json({ ok: true, total, bySource, byStatus });
  } catch (err) {
    console.error('GET /api/leads/stats failed:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not load stats.' });
  }
}
