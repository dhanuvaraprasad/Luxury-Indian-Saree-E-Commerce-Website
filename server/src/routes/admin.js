import { Router } from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { body, validationResult } from "express-validator";
import { Product } from "../models/Product.js";
import { Category } from "../models/Category.js";
import { Order } from "../models/Order.js";
import { User } from "../models/User.js";
import { adminOnly, protect } from "../middleware/auth.js";

const router = Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, done) => {
    if (["image/jpeg", "image/png", "image/webp", "image/avif"].includes(file.mimetype)) done(null, true);
    else done(Object.assign(new Error("Upload a JPG, PNG, WebP, or AVIF image."), { status: 400 }));
  },
});
const valid = (req, res) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return true;
  res.status(400).json({ message: errors.array()[0].msg });
  return false;
};

router.use(protect, adminOnly);

router.post("/uploads", upload.single("image"), async (req, res, next) => {
  if (!req.file) return res.status(400).json({ message: "Choose an image to upload." });
  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    return res.status(503).json({ message: "Configure Cloudinary credentials to enable image uploads." });
  }

  try {
    cloudinary.config({ cloud_name: CLOUDINARY_CLOUD_NAME, api_key: CLOUDINARY_API_KEY, api_secret: CLOUDINARY_API_SECRET });
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "vasara/products", resource_type: "image", transformation: [{ width: 1800, height: 2400, crop: "limit", quality: "auto", fetch_format: "auto" }] },
        (error, uploaded) => error ? reject(error) : resolve(uploaded),
      );
      stream.end(req.file.buffer);
    });
    res.status(201).json({ image: result.secure_url });
  } catch (error) {
    next(error);
  }
});

router.get("/products", async (_req, res, next) => {
  try {
    res.json({ products: await Product.find().sort({ createdAt: -1 }) });
  } catch (error) {
    next(error);
  }
});

router.post(
  "/products",
  body("name").trim().notEmpty(),
  body("slug").matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  body("price").isFloat({ min: 1 }),
  body("category").trim().notEmpty(),
  body("images").isArray({ min: 1 }),
  body("images.*").isString().trim().notEmpty(),
  body("sizes").isArray({ min: 1 }),
  body("colors").isArray({ min: 1 }),
  async (req, res, next) => {
    if (!valid(req, res)) return;
    try {
      const product = await Product.create(req.body);
      res.status(201).json({ product });
    } catch (error) {
      next(error);
    }
  },
);

router.patch(
  "/products/:id",
  body("name").optional().trim().notEmpty(),
  body("slug").optional().matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  body("price").optional().isFloat({ min: 1 }),
  body("category").optional().trim().notEmpty(),
  body("images").optional().isArray({ min: 1 }),
  async (req, res, next) => {
    if (!valid(req, res)) return;
    try {
      const allowed = ["name", "slug", "fabric", "weave", "description", "story", "category", "price", "compareAtPrice", "images", "colors", "sizes", "rating", "reviewCount", "stock", "bestSeller", "trending", "seasonal", "limited", "occasion"];
      const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
      const product = await Product.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
      if (!product) return res.status(404).json({ message: "Product not found." });
      res.json({ product });
    } catch (error) {
      next(error);
    }
  },
);

router.delete("/products/:id", async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

router.get("/categories", async (_req, res, next) => {
  try {
    res.json({ categories: await Category.find().sort({ title: 1 }) });
  } catch (error) {
    next(error);
  }
});

router.post(
  "/categories",
  body("slug").matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  body("title").trim().notEmpty(),
  body("description").optional().isString(),
  body("image").optional().isString(),
  async (req, res, next) => {
    if (!valid(req, res)) return;
    try {
      const category = await Category.create(req.body);
      res.status(201).json({ category });
    } catch (error) {
      next(error);
    }
  },
);

router.patch(
  "/categories/:id",
  body("slug").optional().matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  body("title").optional().trim().notEmpty(),
  body("description").optional().isString(),
  body("image").optional().isString(),
  async (req, res, next) => {
    if (!valid(req, res)) return;
    try {
      const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!category) return res.status(404).json({ message: "Collection not found." });
      res.json({ category });
    } catch (error) {
      next(error);
    }
  },
);

router.delete("/categories/:id", async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "Collection not found." });
    if (await Product.exists({ category: category.slug })) return res.status(409).json({ message: "Move or remove the collection’s products before deleting it." });
    await category.deleteOne();
    res.json({ ok: true });
  } catch (error) {
    next(error);
  }
});

router.get("/orders", async (_req, res, next) => {
  try {
    res.json({ orders: await Order.find().populate("user", "name email").sort({ createdAt: -1 }) });
  } catch (error) {
    next(error);
  }
});

router.patch("/orders/:id", body("status").isIn(["pending", "paid", "shipped", "delivered", "cancelled"]), async (req, res, next) => {
  if (!valid(req, res)) return;
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true });
    if (!order) return res.status(404).json({ message: "Order not found." });
    res.json({ order });
  } catch (error) {
    next(error);
  }
});

router.get("/customers", async (_req, res, next) => {
  try {
    res.json({ customers: await User.find().select("name email role createdAt") });
  } catch (error) {
    next(error);
  }
});

export default router;
