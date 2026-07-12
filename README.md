# Anmol Krishna — Portfolio (Full-Stack)

An interactive portfolio with a curated "Ask Anmol" chatbot and a contact form that
stores every visitor question in a database.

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
form on the site → it should say "Sent". Verify it saved by visiting in your browser:

```
http://localhost:5000/api/messages?key=YOUR_ADMIN_KEY
```

(use the same `ADMIN_KEY` you set). You'll see your message as JSON.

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
4. **Deploy.** You'll get a URL like `https://anmol-krishna.vercel.app`.

---

## 8. Connect the two (important)

1. In **Render** → your service → Environment → set
   `CLIENT_ORIGIN` = `http://localhost:5173,https://YOUR-SITE.vercel.app`
   (your real Vercel URL) → save → it redeploys.
2. Test the live site's contact form. Read submissions anytime at:
   `https://YOUR-BACKEND.onrender.com/api/messages?key=YOUR_ADMIN_KEY`

Done — your portfolio is live and storing questions. 🎉

---

## Updating later

- Add your **resume**: open `client/src/App.jsx`, find `resume: ""` near the top, paste a
  link (e.g. a Google Drive or PDF URL). Save, commit, push — Vercel redeploys automatically.
- Any edit: `git add . && git commit -m "update" && git push` → both hosts auto-deploy.
- New chatbot answers: edit the `chatKB` array in `App.jsx`.

## Troubleshooting

- **Form says "Couldn't send"** → backend not running, wrong `VITE_API_URL`, or
  `CLIENT_ORIGIN` doesn't include your frontend URL (CORS).
- **Backend won't start** → check `MONGODB_URI` and that Atlas Network Access allows
  `0.0.0.0/0`.
- **Can't view messages** → the `key=` in the URL must exactly match `ADMIN_KEY`.
