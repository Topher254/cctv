import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  { sku: String, name: String, qty: Number, unitPrice: Number, total: Number },
  { _id: false }
);

const techSchema = new mongoose.Schema(
  {
    location: String,
    preferredDate: String,
    notes: String,
    status: { type: String, enum: ["new", "assigned", "done", "cancelled"], default: "new" },
    requestedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const quotationSchema = new mongoose.Schema(
  {
    ref: { type: String, unique: true, index: true },
    customerName: { type: String, required: true },
    phone: { type: String, required: true, index: true },
    quality: { type: String, enum: ["standard", "hd"] },
    areas: [{ name: String, location: String, camera: String, cameras: Number, _id: false }],
    items: [itemSchema],
    totalCameras: Number,
    subtotal: Number,
    currency: { type: String, default: "KES" },
    // The generated PDF is stored here so you always have the exact file the customer got
    pdf: { type: Buffer, select: false },
    downloadCount: { type: Number, default: 0 },
    firstDownloadedAt: Date,
    lastDownloadedAt: Date,
    technicianRequest: techSchema,
  },
  { timestamps: true }
);

export default mongoose.model("Quotation", quotationSchema);
