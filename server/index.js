import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Message from "./models/Message.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Comma-separated list of allowed frontends (local + your Vercel URL)
const allowed = (process.env.CLIENT_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((s) => s.trim());

app.use(cors({ origin: allowed }));
app.use(express.json({ limit: "10kb" }));

// --- simple per-IP rate limit: max 5 messages / minute ---
const hits = new Map();
app.use("/api/messages", (req, res, next) => {
  if (req.method !== "POST") return next();
  const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown";
  const now = Date.now();
  const rec = hits.get(ip) || { count: 0, ts: now };
  if (now - rec.ts > 60_000) { rec.count = 0; rec.ts = now; }
  rec.count += 1;
  hits.set(ip, rec);
  if (rec.count > 5)
    return res.status(429).json({ error: "Too many messages — try again in a minute." });
  next();
});

// health check
app.get("/", (_req, res) => res.json({ ok: true, service: "anmol-portfolio-api" }));

// --- create a message (public) ---
app.post("/api/messages", async (req, res) => {
  try {
    const { name, email, message, website } = req.body || {};
    if (website) return res.status(200).json({ ok: true }); // honeypot tripped → silently ignore
    if (!name || !email || !message)
      return res.status(400).json({ error: "name, email and message are required." });
    if (name.length > 100 || email.length > 150 || message.length > 2000)
      return res.status(400).json({ error: "One or more fields are too long." });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      return res.status(400).json({ error: "Please enter a valid email." });

    const doc = await Message.create({ name, email, message });
    return res.status(201).json({ ok: true, id: doc._id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Something went wrong." });
  }
});

// --- read messages (admin only) ---
// GET /api/messages?key=YOUR_ADMIN_KEY
app.get("/api/messages", async (req, res) => {
  if (!process.env.ADMIN_KEY || req.query.key !== process.env.ADMIN_KEY)
    return res.status(401).json({ error: "Unauthorized" });
  const messages = await Message.find().sort({ createdAt: -1 }).limit(200);
  return res.json(messages);
});

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`API running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Mongo connection error:", err.message);
    process.exit(1);
  });
