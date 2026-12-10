// Talks to the UnityWebWorks automation engine (n8n) — the same engine
// general-booking's src/engine.js posts to. Sends one webhook call per
// new booking/enquiry; the n8n workflow fans that out into:
//   - a WhatsApp template message to the customer (confirmation)
//   - an email alert to the business owner
// Fire-and-forget from the caller's point of view: a failure here is
// logged but never blocks saving the lead or the customer's response.
async function notifyEngine(eventType, lead) {
  const url = process.env.ENGINE_WEBHOOK_URL;
  if (!url) {
    console.warn('ENGINE_WEBHOOK_URL not set — skipping WhatsApp/owner notification for lead', lead?._id);
    return;
  }

  const businessName = process.env.BUSINESS_NAME || 'GVR Pest Control';

  // GVR's booking form doesn't collect a fixed appointment date/time (unlike
  // general-booking's slot picker), so this stands in for the "appointment_time"
  // slot the shared n8n template expects.
  const appointmentPlaceholder = lead.serviceRequired
    ? `${lead.serviceRequired} — our team will confirm the exact visit time shortly`
    : 'our team will confirm the exact visit time shortly';

  const payload = {
    business_type: 'pest_control',
    event_type: eventType,
    business_name: businessName,
    customer_name: lead.fullName,
    customer_phone: `91${lead.phoneNumber}`,
    appointment_time: appointmentPlaceholder, // GVR's lead form collects no email field or fixed slot
    owner_email: process.env.OWNER_EMAIL || undefined,
    owner_phone: process.env.OWNER_PHONE || undefined,
  };

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error('Engine webhook returned', res.status, await res.text());
    }
  } catch (err) {
    console.error('Failed to reach automation engine:', err.message);
  }
}

module.exports = { notifyEngine };
