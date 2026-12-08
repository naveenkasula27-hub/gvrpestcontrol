# GVR Pest Control — Leads API

A small Express + MongoDB API that stores booking/contact form submissions
from the site, instead of only sending them to WhatsApp.

The website still works exactly as before even if this API is never
deployed — the front-end save is best-effort and fire-and-forget
(see `LEADS_API_BASE` in `assets/js/script.js`), so a missing/offline API
never blocks the WhatsApp handoff.

## What it does

- `POST /api/leads` — the booking and contact forms call this on submit.
  Validates name / 10-digit Indian phone / service, then saves a `Lead`
  document (name, phone, service, notes, source page, timestamp) to MongoDB.
- `GET /api/leads` — lists saved leads, newest first. Protected by a
  shared-secret header (`x-admin-key`) — not public.
- `GET /api/health` — plain uptime check.
- `site/admin-leads.html` — a bare internal page (not linked from the
  public nav/footer) that calls `GET /api/leads` so you can see submitted
  enquiries in a browser instead of querying MongoDB directly.

## 1. Get a MongoDB connection string

You need a MongoDB database somewhere. The free option:

1. Create a free account at https://www.mongodb.com/cloud/atlas (you do
   this yourself — sign-up isn't something this assistant can do on your
   behalf).
2. Create a free M0 cluster.
3. Add a database user (username/password) and allow your IP (or
   `0.0.0.0/0` for simplicity while testing).
4. Copy the connection string it gives you — looks like:
   `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/gvr_pest_control?retryWrites=true&w=majority`

## 2. Configure

```powershell
cd server
copy .env.example .env
```

Edit `server/.env` and fill in:
- `MONGODB_URI` — the connection string from step 1.
- `ADMIN_API_KEY` — any long random string (used to protect `GET /api/leads`
  and `admin-leads.html`).
- `CORS_ORIGIN` — the origin(s) the site is served from, comma-separated
  (e.g. your Hostinger domain, plus `http://localhost:8744` for local
  testing).

`server/.env` is git-ignored — never commit real credentials.

## 3. Install and run

```powershell
cd server
npm install
npm start
```

The API listens on `http://localhost:4000` by default (`PORT` in `.env`).

## 4. Point the site at it

In `assets/js/script.js`, set `LEADS_API_BASE` to wherever the API ends up
running (`http://localhost:4000` for local testing; your deployed API's
URL once it's hosted). Then from the project root:

```powershell
node build.js
```

to regenerate `site/` with the updated script.

## 5. View submitted enquiries

Open `site/admin-leads.html` (or `https://yourdomain.com/admin-leads.html`
once deployed), enter the API's base URL and the `ADMIN_API_KEY` you set,
and click **Load Enquiries**.

## Testing without a real MongoDB Atlas cluster

`npm test` (from `server/`) runs `test/route-check.js`, which exercises
the real Express app and routes with the MongoDB model mocked out —
useful to verify request validation, lead creation and the admin-key
check before you have Atlas credentials wired up. It does not touch a
real database, so run it any time without needing `MONGODB_URI` set.

## Deploying the API

This is a plain Node/Express app — any of these work:
- **Render** or **Railway** (both have free tiers suited to a small API
  like this) — simplest if you don't want to manage a server.
- **Hostinger** — needs a plan with Node.js hosting (Business/Cloud/VPS);
  shared hosting plans serve static files only and can't run this API.

Whichever you pick, set the same environment variables as `.env` there,
and update `CORS_ORIGIN` to the real site domain and `LEADS_API_BASE` in
`assets/js/script.js` to the API's deployed URL.
