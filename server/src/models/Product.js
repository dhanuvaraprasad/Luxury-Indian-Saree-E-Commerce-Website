import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    fabric: String,
    weave: String,
    description: String,
    story: String,
    category: String,
    price: { type: Number, required: true },
    compareAtPrice: Number,
    images: [String],
    colors: [{ name: String, hex: String }],
    sizes: [String],
    rating: { type: Number, default: 4.8 },
    reviewCount: { type: Number, default: 0 },
    stock: { type: Number, default: 10 },
    bestSeller: Boolean,
    trending: Boolean,
    seasonal: Boolean,
    limited: Boolean,
    occasion: String,
  },
  { timestamps: true },
);

export const Product = mongoose.model("Product", productSchema);
