require('dotenv').config();

const express = require('express');
const cors = require('cors');

const { connectDB } = require('./src/db');
const leadsRouter = require('./src/routes/leads');

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length === 0 || allowedOrigins.includes('*') ? true : allowedOrigins,
  })
);
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'gvr-pest-control-api', time: new Date().toISOString() });
});

app.use('/api/leads', leadsRouter);

app.use((req, res) => {
  res.status(404).json({ ok: false, error: 'Not found.' });
});

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ ok: false, error: 'Internal server error.' });
});

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    await connectDB();
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection failed at startup:', err.message);
    console.error('The API will keep retrying on each request until MONGODB_URI is reachable.');
  }
  app.listen(PORT, () => console.log(`GVR Pest Control API listening on http://localhost:${PORT}`));
}

start();

module.exports = app;
