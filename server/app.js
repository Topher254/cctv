import "dotenv/config";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import rateLimit from "express-rate-limit";
import Quotation from "./Quotation.js";
import Message from "./Message.js";
import { buildQuote } from "./pricing.js";
import { makePdf } from "./pdf.js";
import { CURRENCY } from "./catalog.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const ADMIN_KEY = process.env.ADMIN_KEY || "";

app.set("trust proxy", 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());
app.use(cors({ origin: process.env.CLIENT_ORIGIN || true }));
app.use(express.json({ limit: "20kb" }));
app.use("/api", rateLimit({ windowMs: 60_000, max: 60, standardHeaders: true, legacyHeaders: false }));

// Kenyan numbers: 07xx, 01xx, 7xx, 254..., +254...  ->  +2547xxxxxxxx
function normalizePhone(raw) {
  const d = String(raw || "").replace(/[^\d]/g, "");
  let n = d;
  if (n.startsWith("254")) n = n.slice(3);
  else if (n.startsWith("0")) n = n.slice(1);
  return /^[17]\d{8}$/.test(n) ? `+254${n}` : null;
}

const makeRef = () =>
  "CP-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" +
  Math.random().toString(36).slice(2, 6).toUpperCase();

const wrap = (fn) => (req, res) =>
  fn(req, res).catch((e) => {
    if (!e.status) console.error(e);
    res.status(e.status || 500).json({ error: e.status ? e.message : "Something went wrong. Please try again." });
  });

// Create quotation, generate PDF, save both
app.post("/api/quotations", wrap(async (req, res) => {
  const name = String(req.body.name || "").trim().slice(0, 60);
  const phone = normalizePhone(req.body.phone);
  if (name.length < 2) throw Object.assign(new Error("Please enter your name."), { status: 400 });
  if (!phone) throw Object.assign(new Error("Enter a valid phone number, e.g. 0712 345 678."), { status: 400 });

  const quote = buildQuote(req.body.areas, req.body.quality);
  const doc = {
    ref: makeRef(),
    customerName: name,
    phone,
    currency: CURRENCY,
    ...quote,
    createdAt: new Date(),
  };
  doc.pdf = await makePdf(doc);
  const saved = await Quotation.create(doc);

  res.status(201).json({
    ref: saved.ref,
    customerName: saved.customerName,
    phone: saved.phone,
    quality: saved.quality,
    areas: saved.areas,
    items: saved.items,
    totalCameras: saved.totalCameras,
    subtotal: saved.subtotal,
    currency: saved.currency,
  });
}));

// Download the saved PDF (and count the download)
app.get("/api/quotations/:ref/pdf", wrap(async (req, res) => {
  const q = await Quotation.findOneAndUpdate(
    { ref: req.params.ref },
    [{ $set: {
      downloadCount: { $add: [{ $ifNull: ["$downloadCount", 0] }, 1] },
      firstDownloadedAt: { $ifNull: ["$firstDownloadedAt", "$$NOW"] },
      lastDownloadedAt: "$$NOW",
    } }],
    { new: true }
  ).select("+pdf ref");
  if (!q?.pdf) throw Object.assign(new Error("Quotation not found."), { status: 404 });
  res.set({
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename="CCTV-Poa-${q.ref}.pdf"`,
    "Content-Length": q.pdf.length,
  });
  res.send(q.pdf);
}));

// Request a technician
app.post("/api/quotations/:ref/technician", wrap(async (req, res) => {
  const location = String(req.body.location || "").trim().slice(0, 120);
  if (location.length < 3) throw Object.assign(new Error("Tell us where you are (town and estate)."), { status: 400 });
  const q = await Quotation.findOneAndUpdate(
    { ref: req.params.ref },
    { technicianRequest: {
      location,
      preferredDate: String(req.body.preferredDate || "").slice(0, 30),
      notes: String(req.body.notes || "").trim().slice(0, 300),
      status: "new",
      requestedAt: new Date(),
    } },
    { new: true }
  ).select("ref");
  if (!q) throw Object.assign(new Error("Quotation not found."), { status: 404 });
  res.json({ ok: true });
}));

// Admin: list everything (send header x-admin-key)
const admin = (req, res, next) =>
  ADMIN_KEY && req.get("x-admin-key") === ADMIN_KEY ? next() : res.status(401).json({ error: "Unauthorized" });

app.get("/api/admin/quotations", admin, wrap(async (req, res) => {
  const filter = req.query.technician === "1" ? { technicianRequest: { $exists: true } } : {};
  const rows = await Quotation.find(filter).sort({ createdAt: -1 }).limit(200).lean();
  res.json(rows);
}));

app.get("/api/admin/quotations/:ref/pdf", admin, wrap(async (req, res) => {
  const q = await Quotation.findOne({ ref: req.params.ref }).select("+pdf ref");
  if (!q?.pdf) throw Object.assign(new Error("Not found"), { status: 404 });
  res.type("pdf").send(q.pdf);
}));


// Contact form
app.post("/api/contact", wrap(async (req, res) => {
  const name = String(req.body.name || "").trim().slice(0, 60);
  const phone = normalizePhone(req.body.phone);
  const message = String(req.body.message || "").trim().slice(0, 1000);
  if (name.length < 2) throw Object.assign(new Error("Please enter your name."), { status: 400 });
  if (!phone) throw Object.assign(new Error("Enter a valid phone number, e.g. 0712 345 678."), { status: 400 });
  if (message.length < 5) throw Object.assign(new Error("Write a short message so we know how to help."), { status: 400 });
  await Message.create({ name, phone, message });
  res.status(201).json({ ok: true });
}));

app.get("/api/admin/messages", admin, wrap(async (req, res) => {
  res.json(await Message.find().sort({ createdAt: -1 }).limit(200).lean());
}));

app.get("/api/health", (_, res) => res.json({ ok: true }));

// Serve built React app in production
const dist = path.join(__dirname, "../client/dist");
if (fs.existsSync(dist)) {
  app.use(express.static(dist, { maxAge: "7d", index: false }));
  app.get("*", (_, res) => res.sendFile(path.join(dist, "index.html")));
}


export { normalizePhone };
export default app;
