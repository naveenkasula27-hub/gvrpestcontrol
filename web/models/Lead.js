const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 120 },
    phoneNumber: { type: String, required: true, trim: true, match: /^[6-9]\d{9}$/ },
    serviceRequired: { type: String, required: true, trim: true, maxlength: 80 },
    message: { type: String, trim: true, maxlength: 1000, default: '' },
    source: {
      type: String,
      enum: ['booking', 'contact', 'other'],
      default: 'other',
    },
    status: {
      type: String,
      enum: ['new', 'contacted', 'booked', 'closed'],
      default: 'new',
    },
    pageUrl: { type: String, trim: true, maxlength: 300, default: '' },
    userAgent: { type: String, trim: true, maxlength: 300, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Lead || mongoose.model('Lead', LeadSchema);
