# Anmol Krishna — Portfolio (Full-Stack)

**Live site:** https://anmol-krishna.vercel.app

An interactive portfolio with a curated "Ask Anmol" chatbot and a contact form that
stores every visitor question in a database, plus a private `/admin` page to read them.

- **client/** — React + Vite frontend (the portfolio)
- **server/** — Express + MongoDB backend (stores contact-form messages)

---

## 0. Install the tools (one time)

- **Node.js 18+** — https://nodejs.org (this also installs `npm`)
- **VS Code** — https://code.visualstudio.com
- **Git** — https://git-scm.com
- A free **GitHub** account — https://github.com
- A free **MongoDB Atlas** account — https://www.mongodb.com/atlas

Check Node works: open a terminal and run `node -v` (should print v18 or higher).

---

## 1. Open the project in VS Code

1. Unzip `anmol-portfolio.zip`.
2. In VS Code: **File → Open Folder…** → select the `anmol-portfolio` folder.
3. Open a terminal inside VS Code: **Terminal → New Terminal**.

---

## 2. Run the frontend locally

```bash
cd client
npm install
cp .env.example .env      # Windows PowerShell: copy .env.example .env
npm run dev
```

Open the URL it prints (usually http://localhost:5173). You'll see the full site.
The contact form won't save yet — that needs the backend (next steps).

---

## 3. Create your database (MongoDB Atlas — free)

1. Sign in at Atlas → **Create** a free **M0** cluster (any cloud/region).
2. **Database Access** → *Add New Database User* → username + password (save these).
3. **Network Access** → *Add IP Address* → **Allow access from anywhere** (`0.0.0.0/0`).
4. **Database → Connect → Drivers → Node.js** → copy the connection string. It looks like:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`
5. Replace `USER` and `PASSWORD` with your DB user's, and add a database name before the `?`,
   e.g. `.../cluster0.xxxxx.mongodb.net/portfolio?retryWrites=...`

> If you see `MongoServerSelectionError: read ECONNRESET`, your network is likely blocking
> the driver's default IPv6 attempt. The backend already forces IPv4 (`family: 4` in
> `server/index.js`), which fixes this on almost all networks.

---

## 4. Run the backend locally

```bash
cd server
npm install
cp .env.example .env      # Windows PowerShell: copy .env.example .env
```

Open `server/.env` and fill in:

- `MONGODB_URI=` your Atlas connection string from step 3
- `ADMIN_KEY=` any long random string you invent (lets you read messages later)
- leave `CLIENT_ORIGIN` and `PORT` as-is for local dev

Then start it:

```bash
npm run dev
```

You should see `MongoDB connected` and `API running on port 5000`.

**Test it:** with both `client` (5173) and `server` (5000) running, submit the contact
form on the site → it should say "Thanks — your message was saved." Verify it saved by
visiting in your browser:

```
http://localhost:5000/api/messages?key=YOUR_ADMIN_KEY
```

(use the same `ADMIN_KEY` you set). You'll see your message as JSON — or, nicer, visit
`http://localhost:5173/admin` and enter your `ADMIN_KEY` there for a clean message view.

---

## 5. Push to GitHub

From the `anmol-portfolio` root folder:

```bash
git init
git add .
git commit -m "Initial commit: portfolio + backend"
```

Create a new **empty** repo on GitHub (no README), then run the two lines GitHub shows,
which look like:

```bash
git remote add origin https://github.com/Krishn4nmol/anmol-portfolio.git
git branch -M main
git push -u origin main
```

> `.gitignore` already excludes `node_modules/` and `.env`, so your secrets are **not**
> uploaded. Good.

---

## 6. Deploy the backend (Render — free)

1. https://render.com → sign in with GitHub → **New → Web Service** → pick this repo.
2. Settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. **Environment** → add these variables (from your `server/.env`):
   - `MONGODB_URI` = your Atlas string
   - `ADMIN_KEY` = your secret
   - `CLIENT_ORIGIN` = `http://localhost:5173` (add your Vercel URL in step 8)
4. Create the service. When it's live you'll get a URL like
   `https://anmol-portfolio-api.onrender.com`. Copy it.

> Free Render services sleep after inactivity, so the first request after idle can take
> ~30–50s to wake. Fine for a portfolio.

---

## 7. Deploy the frontend (Vercel — free)

1. https://vercel.com → sign in with GitHub → **Add New → Project** → pick this repo.
2. Settings:
   - **Root Directory:** `client`
   - **Framework Preset:** Vite (auto-detected)
3. **Environment Variables** → add:
   - `VITE_API_URL` = your Render backend URL from step 6
4. **Deploy.** You'll get a URL like `https://your-project.vercel.app` — you can rename
   this later in Vercel → Settings → Domains.

---

## 8. Connect the two (important)

1. In **Render** → your service → Environment → set
   `CLIENT_ORIGIN` = `http://localhost:5173,https://YOUR-SITE.vercel.app`
   (your real Vercel URL) → save → it redeploys.
2. Test the live site's contact form. Read submissions anytime at:
   - `https://YOUR-BACKEND.onrender.com/api/messages?key=YOUR_ADMIN_KEY`, or
   - `https://YOUR-SITE.vercel.app/admin` for a clean dashboard view.

---

## 9. SEO — get found on Google

The frontend already ships with search-friendly metadata: page title/description, Open
Graph tags, JSON-LD structured data identifying Anmol as a Person, `robots.txt`, and
`sitemap.xml`.

To get indexed faster:

1. Go to **search.google.com/search-console** → add your Vercel URL as a property
   (**URL prefix** method).
2. Verify ownership via the **HTML tag** method — copy the `<meta name="google-site-
   verification" ...>` tag it gives you into `client/index.html`'s `<head>`, then push.
3. Once verified, go to **Sitemaps** → submit `sitemap.xml`.
4. Go to **URL Inspection** → paste your homepage URL → **Request Indexing**.

> New properties sometimes hit a daily indexing-request quota — if so, it resets in 24h
> and Google will typically crawl the site on its own in the meantime anyway.

---

## Project structure

```
anmol-portfolio/
├── client/                 # React + Vite frontend
│   ├── public/
│   │   ├── robots.txt
│   │   ├── sitemap.xml
│   │   └── favicon.svg
│   ├── src/
│   │   ├── App.jsx         # the portfolio (edit content/chatbot here)
│   │   ├── Admin.jsx       # /admin — view submitted messages
│   │   ├── main.jsx        # routes "/" → App, "/admin" → Admin
│   │   └── index.css
│   ├── index.html          # SEO meta tags, structured data
│   └── vercel.json         # SPA routing so /admin doesn't 404
└── server/                 # Express + MongoDB backend
    ├── index.js            # API routes, rate limiting, honeypot
    └── models/Message.js
```

## Troubleshooting

- **Form says "Couldn't send"** → backend not running, wrong `VITE_API_URL`, or
  `CLIENT_ORIGIN` doesn't include your frontend URL (CORS).
- **Backend won't start / `ECONNRESET`** → check `MONGODB_URI` is correct and Atlas
  Network Access allows `0.0.0.0/0`. Some networks also need the IPv4 fix mentioned in
  step 3 — already built into `server/index.js`.
- **Can't view messages** → the `key=` in the URL (or entered on `/admin`) must exactly
  match `ADMIN_KEY`.
- **`/admin` shows a 404 on Vercel** → make sure `client/vercel.json` was deployed;
  it tells Vercel to serve `index.html` for every route.
