import { Router } from "express";
import { Product } from "../models/Product.js";
import { Category } from "../models/Category.js";

const router = Router();

router.get("/", async (req, res, next) => {
  try {
    const { category, occasion, q, sort, min, max } = req.query;
    const page = Math.max(1, Number.parseInt(req.query.page ?? "1", 10) || 1);
    const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit ?? "24", 10) || 24));
    const filter = {};
    if (category) filter.category = category;
    if (occasion) filter.occasion = occasion;
    if (q) {
      const escaped = String(q).slice(0, 100).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = ["name", "fabric", "category"].map((field) => ({ [field]: { $regex: escaped, $options: "i" } }));
    }
    const minimum = Number(min);
    const maximum = Number(max);
    if (Number.isFinite(minimum) || Number.isFinite(maximum)) filter.price = { ...(Number.isFinite(minimum) ? { $gte: minimum } : {}), ...(Number.isFinite(maximum) ? { $lte: maximum } : {}) };
    const skip = (page - 1) * limit;
    let query = Product.find(filter);
    if (sort === "price-asc") query = query.sort({ price: 1 });
    else if (sort === "price-desc") query = query.sort({ price: -1 });
    else if (sort === "rating") query = query.sort({ rating: -1 });
    else query = query.sort({ createdAt: -1 });
    const [items, total] = await Promise.all([
      query.skip(skip).limit(limit),
      Product.countDocuments(filter),
    ]);
    res.json({ products: items, total, page, pages: Math.ceil(total / limit) });
  } catch (e) {
    next(e);
  }
});

router.get("/categories", async (_req, res, next) => {
  try {
    res.json({ categories: await Category.find() });
  } catch (e) {
    next(e);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json({ product });
  } catch (e) {
    next(e);
  }
});

export default router;
