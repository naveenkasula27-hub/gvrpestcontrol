/**
 * Lightweight route check that mocks the Lead model instead of spawning a
 * real MongoDB process (useful on sandboxes where mongod can't open a
 * listening socket). Exercises the actual Express app + routes.
 */
const assert = require('node:assert');
const test = require('node:test');
const http = require('node:http');

process.env.ADMIN_API_KEY = 'test-admin-key';
process.env.CORS_ORIGIN = '*';

// Mock mongoose model before the route module requires it.
const saved = [];
const Module = require('module');
const path = require('path');
const leadModelPath = path.resolve(__dirname, '../src/models/Lead.js');
require.cache[leadModelPath] = {
  id: leadModelPath,
  filename: leadModelPath,
  loaded: true,
  exports: {
    create: async (doc) => {
      const record = { _id: 'mock-' + (saved.length + 1), createdAt: new Date().toISOString(), ...doc };
      saved.push(record);
      return record;
    },
    find: () => ({
      sort: () => ({
        skip: () => ({
          limit: () => ({
            lean: async () => saved.slice().reverse(),
          }),
        }),
      }),
    }),
    countDocuments: async () => saved.length,
  },
};

const leadsRouter = require('../src/routes/leads');
const express = require('express');
const app = express();
app.use(express.json());
app.use('/api/leads', leadsRouter);

let server;
let base;

test.before(async () => {
  await new Promise((resolve) => {
    server = http.createServer(app).listen(0, '127.0.0.1', resolve);
  });
  base = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

test('rejects an invalid lead (bad phone, missing service)', async () => {
  const res = await fetch(base + '/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fullName: 'A', phoneNumber: '123', serviceRequired: '' }),
  });
  assert.strictEqual(res.status, 400);
  const data = await res.json();
  assert.strictEqual(data.ok, false);
  assert.ok(data.errors.fullName);
  assert.ok(data.errors.phoneNumber);
  assert.ok(data.errors.serviceRequired);
});

test('saves a valid lead', async () => {
  const res = await fetch(base + '/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: 'Ramesh Kumar',
      phoneNumber: '9876543210',
      serviceRequired: 'Cockroach Control',
      message: '2BHK in Kukatpally',
      source: 'booking',
      pageUrl: 'http://localhost:8744/booking.html',
    }),
  });
  assert.strictEqual(res.status, 201);
  const data = await res.json();
  assert.strictEqual(data.ok, true);
  assert.ok(data.id);
});

test('GET /api/leads requires the admin key', async () => {
  const unauth = await fetch(base + '/api/leads');
  assert.strictEqual(unauth.status, 401);

  const wrongKey = await fetch(base + '/api/leads', { headers: { 'x-admin-key': 'nope' } });
  assert.strictEqual(wrongKey.status, 401);
});

test('GET /api/leads lists saved leads with the correct admin key', async () => {
  const res = await fetch(base + '/api/leads', { headers: { 'x-admin-key': 'test-admin-key' } });
  assert.strictEqual(res.status, 200);
  const data = await res.json();
  assert.strictEqual(data.ok, true);
  assert.strictEqual(data.total, 1);
  assert.strictEqual(data.items[0].fullName, 'Ramesh Kumar');
  assert.strictEqual(data.items[0].source, 'booking');
});
