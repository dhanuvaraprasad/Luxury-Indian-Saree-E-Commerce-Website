import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  title: String,
  description: String,
  image: String,
});

export const Category = mongoose.model("Category", categorySchema);
