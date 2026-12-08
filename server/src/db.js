const dns = require('dns');
const mongoose = require('mongoose');

// On some Windows/dev-sandbox setups, Node's own DNS resolver (c-ares) ends
// up pointed at a nameserver that refuses queries (commonly 127.0.0.1),
// even though the OS's own resolver works fine — this breaks the SRV/TXT
// lookups a `mongodb+srv://` URI needs. If DNS_SERVERS is set, point
// Node's resolver at it explicitly. Leave unset in normal
// hosting (Render/Railway/Hostinger) where this isn't an issue.
if (process.env.DNS_SERVERS) {
  dns.setServers(process.env.DNS_SERVERS.split(',').map((s) => s.trim()).filter(Boolean));
}

let connectPromise = null;

/**
 * Connects to MongoDB using MONGODB_URI. Caches the connection promise so
 * repeated calls (e.g. per request in a serverless deployment) reuse it.
 */
function connectDB() {
  if (connectPromise) return connectPromise;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error(
      'MONGODB_URI is not set. Copy server/.env.example to server/.env and fill in a real connection string.'
    );
  }

  mongoose.set('strictQuery', true);
  connectPromise = mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  connectPromise.catch(() => {
    // Allow a later call to retry instead of staying stuck on a rejected promise.
    connectPromise = null;
  });
  return connectPromise;
}

module.exports = { connectDB };
