const dns = require('dns');
const mongoose = require('mongoose');

// Same local-dev DNS workaround as server/src/db.js: some Windows/sandbox
// setups point Node's own resolver at a nameserver that refuses SRV/TXT
// lookups, which a mongodb+srv:// URI needs, even though the OS resolver
// works fine. Only kicks in if DNS_SERVERS is set; leave unset on Vercel.
// Applied inside connectOnce() (at request/connect time) rather than here
// at module-load time — in local testing the module-load-time call didn't
// reliably take effect before the very first connection attempt.
function applyDnsOverrideIfSet() {
  if (process.env.DNS_SERVERS) {
    dns.setServers(process.env.DNS_SERVERS.split(',').map((s) => s.trim()).filter(Boolean));
  }
}

// Serverless functions can reuse a warm container between invocations, so
// cache the connection on the global object (survives across invocations
// in the same container, reset on cold start) instead of a module-level
// variable, which Next.js's dev-mode hot reload would otherwise re-create
// on every file change.
let cached = global._mongooseConn;
if (!cached) {
  cached = global._mongooseConn = { conn: null, promise: null };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function connectOnce(uri) {
  applyDnsOverrideIfSet();
  mongoose.set('strictQuery', true);
  return mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
}

async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error(
        'MONGODB_URI is not set. Add it to web/.env.local for local dev, or as a Vercel project environment variable for deployment.'
      );
    }

    // On some sandboxes the very first DNS query a fresh Node process makes
    // (resolving the mongodb+srv:// SRV/TXT records) fails with a one-off
    // ECONNREFUSED even with DNS_SERVERS set, while every retry succeeds —
    // looks like a cold-start quirk in how the first outbound UDP query is
    // handled, not a real connectivity problem. A couple of quick retries
    // make the very first request after a cold start just as reliable as
    // every one after it.
    cached.promise = (async () => {
      let lastErr;
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          return await connectOnce(uri);
        } catch (err) {
          lastErr = err;
          if (attempt < 3) await sleep(300 * attempt);
        }
      }
      throw lastErr;
    })().catch((err) => {
      cached.promise = null; // allow a later call to retry
      throw err;
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

module.exports = { connectDB };
