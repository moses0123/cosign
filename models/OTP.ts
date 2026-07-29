import mongoose, { Schema, model, models } from "mongoose";

const OTPSchema = new Schema({
  email: { type: String, required: true },
  otp: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: 600 }, // Expires automatically after 10 minutes
});

export default models.OTP || model("OTP", OTPSchema);