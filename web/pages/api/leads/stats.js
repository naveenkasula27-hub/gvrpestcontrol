import { connectDB } from '../../../lib/db.js';
import Lead from '../../../models/Lead.js';

/**
 * /api/leads/stats
 *  GET — admin-only: counts of leads by source and status, for the
 *        dashboard's summary cards. Requires header
 *        x-admin-key: <ADMIN_API_KEY>
 */
export default async function handler(req, res) {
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
    const [total, bySourceAgg, byStatusAgg] = await Promise.all([
      Lead.countDocuments(),
      Lead.aggregate([{ $group: { _id: '$source', count: { $sum: 1 } } }]),
      Lead.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    ]);

    const bySource = { booking: 0, contact: 0, other: 0 };
    bySourceAgg.forEach(r => { if (r._id in bySource) bySource[r._id] = r.count; });

    const byStatus = { new: 0, contacted: 0, booked: 0, closed: 0 };
    byStatusAgg.forEach(r => { if (r._id in byStatus) byStatus[r._id] = r.count; else byStatus.new += r.count; });

    return res.json({ ok: true, total, bySource, byStatus });
  } catch (err) {
    console.error('GET /api/leads/stats failed:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not load stats.' });
  }
}
