export default function handler(req, res) {
  res.json({ ok: true, service: 'gvr-pest-control-web', time: new Date().toISOString() });
};
