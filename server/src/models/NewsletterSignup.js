import mongoose from "mongoose";

const newsletterSignupSchema = new mongoose.Schema(
  { email: { type: String, required: true, unique: true, lowercase: true, trim: true } },
  { timestamps: true },
);

export const NewsletterSignup = mongoose.model("NewsletterSignup", newsletterSignupSchema);
