const express = require('express');
const Lead = require('../models/Lead');

const router = express.Router();

const PHONE_PATTERN = /^[6-9]\d{9}$/;
const VALID_SOURCES = new Set(['booking', 'contact', 'other']);

/**
 * POST /api/leads
 * Public endpoint the website's booking/contact forms call. Mirrors the
 * same validation the front-end already does, so a bad request never
 * reaches MongoDB.
 */
router.post('/', async (req, res) => {
  try {
    const body = req.body || {};
    const fullName = String(body.fullName || '').trim();
    const phoneNumber = String(body.phoneNumber || '').trim();
    const serviceRequired = String(body.serviceRequired || '').trim();
    const message = String(body.message || '').trim();
    const source = VALID_SOURCES.has(body.source) ? body.source : 'other';
    const pageUrl = String(body.pageUrl || '').slice(0, 300);

    const errors = {};
    if (fullName.length < 2) errors.fullName = 'Full name is required.';
    if (!PHONE_PATTERN.test(phoneNumber)) errors.phoneNumber = 'A valid 10-digit Indian mobile number is required.';
    if (!serviceRequired) errors.serviceRequired = 'Service is required.';

    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ ok: false, errors });
    }

    const lead = await Lead.create({
      fullName,
      phoneNumber,
      serviceRequired,
      message,
      source,
      pageUrl,
      userAgent: String(req.get('user-agent') || '').slice(0, 300),
    });

    return res.status(201).json({ ok: true, id: lead._id });
  } catch (err) {
    console.error('POST /api/leads failed:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not save the enquiry. Please try again or contact us directly.' });
  }
});

/**
 * GET /api/leads
 * Admin-only listing, guarded by a shared-secret header so the sales/ops
 * team can see submitted enquiries without exposing them publicly.
 * Usage: GET /api/leads?page=1&limit=50  with header  x-admin-key: <ADMIN_API_KEY>
 */
router.get('/', async (req, res) => {
  const key = req.get('x-admin-key');
  if (!process.env.ADMIN_API_KEY || key !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ ok: false, error: 'Unauthorized.' });
  }

  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 50));

  try {
    const [items, total] = await Promise.all([
      Lead.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
      Lead.countDocuments(),
    ]);
    return res.json({ ok: true, page, limit, total, items });
  } catch (err) {
    console.error('GET /api/leads failed:', err.message);
    return res.status(500).json({ ok: false, error: 'Could not load enquiries.' });
  }
});

module.exports = router;
