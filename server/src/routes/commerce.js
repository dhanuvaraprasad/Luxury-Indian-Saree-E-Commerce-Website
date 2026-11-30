import { Router } from "express";
import crypto from "node:crypto";
import mongoose from "mongoose";
import Razorpay from "razorpay";
import { body, validationResult } from "express-validator";
import { Cart } from "../models/Cart.js";
import { Wishlist } from "../models/Wishlist.js";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import { protect } from "../middleware/auth.js";

const router = Router();
const valid = (req, res) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return true;
  res.status(400).json({ message: errors.array()[0].msg });
  return false;
};

router.get("/cart", protect, async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
    res.json({ cart: cart ?? { items: [] } });
  } catch (error) {
    next(error);
  }
});

router.put("/cart", protect, body("items").isArray({ max: 50 }), async (req, res, next) => {
  if (!valid(req, res)) return;
  const items = req.body.items;
  if (items.some((item) => !mongoose.isValidObjectId(item.productId) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 10 || typeof item.size !== "string" || typeof item.colorName !== "string")) {
    return res.status(400).json({ message: "The bag contains an invalid item." });
  }
  try {
    const products = await Product.find({ _id: { $in: items.map((item) => item.productId) } }).select("_id sizes colors stock");
    if (products.length !== new Set(items.map((item) => item.productId)).size) return res.status(400).json({ message: "A product in the bag is no longer available." });
    for (const item of items) {
      const product = products.find((entry) => String(entry._id) === item.productId);
      if (!product.sizes.includes(item.size) || !product.colors.some((color) => color.name === item.colorName) || product.stock < item.quantity) {
        return res.status(409).json({ message: "A selected size, colour, or quantity is no longer available." });
      }
    }
    const cart = await Cart.findOneAndUpdate(
      { user: req.user._id },
      { items: items.map((item) => ({ product: item.productId, quantity: item.quantity, size: item.size, colorName: item.colorName })) },
      { upsert: true, new: true, runValidators: true },
    ).populate("items.product");
    res.json({ cart });
  } catch (error) {
    next(error);
  }
});

router.get("/wishlist", protect, async (req, res, next) => {
  try {
    const list = await Wishlist.findOne({ user: req.user._id }).populate("products");
    res.json({ wishlist: list ?? { products: [] } });
  } catch (error) {
    next(error);
  }
});

router.put("/wishlist", protect, body("products").isArray({ max: 500 }), async (req, res, next) => {
  if (!valid(req, res)) return;
  const ids = req.body.products;
  if (ids.some((id) => !mongoose.isValidObjectId(id))) return res.status(400).json({ message: "The wishlist contains an invalid product." });
  try {
    const products = await Product.find({ _id: { $in: ids } }).select("_id");
    if (products.length !== new Set(ids).size) return res.status(400).json({ message: "A product in the wishlist is no longer available." });
    const list = await Wishlist.findOneAndUpdate(
      { user: req.user._id },
      { products: [...new Set(ids)] },
      { upsert: true, new: true, runValidators: true },
    ).populate("products");
    res.json({ wishlist: list });
  } catch (error) {
    next(error);
  }
});

router.get("/orders/mine", protect, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) {
    next(error);
  }
});

const checkoutRules = [
  body("items").isArray({ min: 1, max: 20 }).withMessage("Your bag is empty."),
  body("items.*.slug").matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).withMessage("A product in the bag is invalid."),
  body("items.*.quantity").isInt({ min: 1, max: 10 }).withMessage("Choose a valid quantity."),
  body("items.*.size").isString().trim().notEmpty().withMessage("Choose a blouse size."),
  body("items.*.color.name").isString().trim().notEmpty().withMessage("Choose a colour."),
  body("address.name").trim().notEmpty().withMessage("Enter the recipient name."),
  body("address.phone").trim().matches(/^\+?[0-9\s()-]{8,18}$/).withMessage("Enter a valid phone number."),
  body("address.line1").trim().notEmpty().withMessage("Enter the street address."),
  body("address.city").trim().notEmpty().withMessage("Enter the city."),
  body("address.state").trim().notEmpty().withMessage("Enter the state."),
  body("address.pincode").trim().matches(/^\d{6}$/).withMessage("Enter a valid six-digit PIN code."),
];

router.post("/payments/create-order", protect, ...checkoutRules, async (req, res, next) => {
  if (!valid(req, res)) return;
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  const demo = !keyId || !keySecret;
  if (demo && process.env.NODE_ENV === "production") return res.status(503).json({ message: "Online payments are not configured." });

  try {
    const slugs = req.body.items.map((item) => item.slug);
    const products = await Product.find({ slug: { $in: [...new Set(slugs)] } });
    if (products.length !== new Set(slugs).size) return res.status(409).json({ message: "A saree in the bag is no longer available." });

    const productBySlug = new Map(products.map((product) => [product.slug, product]));
    const items = [];
    const stockByProduct = new Map();
    for (const requested of req.body.items) {
      const product = productBySlug.get(requested.slug);
      const quantity = Number(requested.quantity);
      const color = product.colors.find((entry) => entry.name === requested.color.name);
      if (!product.sizes.includes(requested.size) || !color) return res.status(409).json({ message: `${product.name} no longer has that size and colour.` });
      const totalForProduct = (stockByProduct.get(product.slug) ?? 0) + quantity;
      if (totalForProduct > 10 || product.stock < totalForProduct) return res.status(409).json({ message: `${product.name} has only ${product.stock} available.` });
      stockByProduct.set(product.slug, totalForProduct);
      const alreadySelected = items.find((item) => item.productId === String(product._id) && item.size === requested.size && item.color === color.name);
      const combinedQuantity = (alreadySelected?.quantity ?? 0) + quantity;
      if (alreadySelected) alreadySelected.quantity = combinedQuantity;
      else items.push({ productId: String(product._id), slug: product.slug, name: product.name, image: product.images[0] ?? "", price: product.price, quantity, size: requested.size, color: color.name });
    }

    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = new Order({ user: req.user._id, items, address: req.body.address, total, status: "pending" });

    if (demo) {
      await order.save();
      return res.json({ demo: true, localOrderId: order._id, amount: Math.round(total * 100), total, items: order.items });
    }

    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const razorpayOrder = await razorpay.orders.create({ amount: Math.round(total * 100), currency: "INR", receipt: String(order._id) });
    order.payment.razorpayOrderId = razorpayOrder.id;
    await order.save();
    res.status(201).json({ keyId, amount: razorpayOrder.amount, razorpayOrderId: razorpayOrder.id, localOrderId: order._id, total, items: order.items });
  } catch (error) {
    next(error);
  }
});

router.post("/payments/verify", protect, async (req, res, next) => {
  try {
    const { demo, orderId, razorpay_order_id, razorpay_payment_id, razorpay_signature, localOrderId } = req.body;
    const id = orderId || localOrderId;
    const order = await Order.findOne({ _id: id, user: req.user._id });
    if (!order) return res.status(404).json({ message: "Order not found." });
    if (order.status === "paid") return res.json({ order });
    if (order.status !== "pending") return res.status(409).json({ message: "This order can no longer be paid." });

    const keyId = process.env.RAZORPAY_KEY_ID;
    const secret = process.env.RAZORPAY_KEY_SECRET;
    let payment = { provider: "razorpay", demo: false, processing: true };

    if (demo === true) {
      if (process.env.NODE_ENV === "production" || (keyId && secret) || order.payment.razorpayOrderId) return res.status(400).json({ message: "Demo payment is disabled." });
      payment = { provider: "demo", demo: true, processing: true };
    } else {
      if (!secret || !keyId) return res.status(503).json({ message: "Online payments are not configured." });
      if (razorpay_order_id !== order.payment.razorpayOrderId || typeof razorpay_payment_id !== "string" || !/^[a-f\d]{64}$/i.test(razorpay_signature ?? "")) {
        return res.status(400).json({ message: "Payment details are invalid." });
      }
      const expected = crypto.createHmac("sha256", secret).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest();
      const received = Buffer.from(razorpay_signature, "hex");
      if (received.length !== expected.length || !crypto.timingSafeEqual(expected, received)) return res.status(400).json({ message: "Payment signature mismatch." });
      const razorpay = new Razorpay({ key_id: keyId, key_secret: secret });
      const providerPayment = await razorpay.payments.fetch(razorpay_payment_id);
      if (providerPayment.order_id !== razorpay_order_id || providerPayment.amount !== Math.round(order.total * 100) || providerPayment.currency !== "INR" || providerPayment.status !== "captured") {
        return res.status(400).json({ message: "Payment amount or status could not be confirmed." });
      }
      payment = { provider: "razorpay", razorpayOrderId: razorpay_order_id, razorpayPaymentId: razorpay_payment_id, razorpaySignature: razorpay_signature, demo: false, processing: true };
    }

    const claim = await Order.findOneAndUpdate(
      { _id: order._id, user: req.user._id, status: "pending", "payment.processing": { $ne: true } },
      { $set: { "payment.processing": true } },
      { new: true },
    );
    if (!claim) {
      const current = await Order.findById(order._id);
      if (current?.status === "paid") return res.json({ order: current });
      return res.status(409).json({ message: "Payment verification is already in progress." });
    }

    const updatedProducts = [];
    try {
      for (const item of order.items) {
        const updated = await Product.findOneAndUpdate(
          { _id: item.productId, stock: { $gte: item.quantity } },
          { $inc: { stock: -item.quantity } },
          { new: true },
        );
        if (!updated) throw Object.assign(new Error(`Not enough stock remains for ${item.name}.`), { status: 409 });
        updatedProducts.push({ id: updated._id, quantity: item.quantity });
      }
      const paid = await Order.findByIdAndUpdate(
        order._id,
        { $set: { status: "paid", payment: { ...payment, processing: false } } },
        { new: true, runValidators: true },
      );
      res.json({ order: paid });
    } catch (error) {
      await Promise.all(updatedProducts.map(({ id, quantity }) => Product.updateOne({ _id: id }, { $inc: { stock: quantity } })));
      await Order.updateOne({ _id: order._id }, { $set: { "payment.processing": false } });
      if (error.status === 409) return res.status(409).json({ message: error.message });
      throw error;
    }
  } catch (error) {
    next(error);
  }
});

export default router;
