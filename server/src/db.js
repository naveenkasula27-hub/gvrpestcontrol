const mongoose = require('mongoose');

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
