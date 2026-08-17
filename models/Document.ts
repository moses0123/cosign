import mongoose, { Schema, model, models } from "mongoose";

const FieldSchema = new Schema({
  type: {
    type: String,
    enum: ["signature", "date", "text"],
    required: true,
  },
  recipientEmail: { type: String, required: true },
  x: { type: Number, required: true },
  y: { type: Number, required: true },
  value: { type: String, default: "" },
});

const RecipientSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  status: {
    type: String,
    enum: ["pending", "signed"],
    default: "pending",
  },
  signedAt: { type: Date },
});

const DocumentSchema = new Schema(
  {
    title: { type: String, required: true },
    ownerEmail: { type: String, required: true },
    pdfData: { type: String, required: true },
    recipients: [RecipientSchema],
    fields: [FieldSchema],
    status: {
      type: String,
      enum: ["draft", "in_progress", "completed"],
      default: "in_progress",
    },
  },
  { timestamps: true }
);

const Document = models.Document || model("Document", DocumentSchema);

export default Document;