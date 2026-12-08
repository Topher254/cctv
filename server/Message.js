import mongoose from "mongoose";

export default mongoose.model(
  "Message",
  new mongoose.Schema(
    { name: String, phone: String, message: String, handled: { type: Boolean, default: false } },
    { timestamps: true }
  )
);
