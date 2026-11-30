import { Router } from "express";
import { body, validationResult } from "express-validator";
import { User } from "../models/User.js";
import { protect, signToken } from "../middleware/auth.js";

const router = Router();

const handle = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ message: errors.array()[0].msg });
    return false;
  }
  return true;
};

router.post(
  "/register",
  body("name").trim().notEmpty(),
  body("email").trim().isEmail().normalizeEmail(),
  body("password").isLength({ min: 6 }),
  async (req, res, next) => {
    try {
      if (!handle(req, res)) return;
      const email = req.body.email.toLowerCase();
      const exists = await User.findOne({ email });
      if (exists) return res.status(409).json({ message: "Email already registered." });
      const user = await User.create({ name: req.body.name, email, password: req.body.password });
      res.status(201).json({ user: user.toSafe(), token: signToken(user) });
    } catch (e) {
      next(e);
    }
  },
);

router.post("/login", body("email").trim().isEmail().normalizeEmail(), body("password").notEmpty(), async (req, res, next) => {
  try {
    if (!handle(req, res)) return;
    const user = await User.findOne({ email: req.body.email.toLowerCase() });
    if (!user || !(await user.comparePassword(req.body.password))) {
      return res.status(401).json({ message: "Invalid credentials." });
    }
    res.json({ user: user.toSafe(), token: signToken(user) });
  } catch (e) {
    next(e);
  }
});

router.get("/me", protect, (req, res) => {
  res.json({ user: req.user.toSafe() });
});

const addressRules = [
  body("name").trim().notEmpty().withMessage("Enter the recipient name."),
  body("phone").trim().matches(/^\+?[0-9\s()-]{8,18}$/).withMessage("Enter a valid phone number."),
  body("line1").trim().notEmpty().withMessage("Enter the street address."),
  body("city").trim().notEmpty().withMessage("Enter the city."),
  body("state").trim().notEmpty().withMessage("Enter the state."),
  body("pincode").trim().matches(/^\d{6}$/).withMessage("Enter a valid six-digit PIN code."),
];

router.get("/addresses", protect, (req, res) => {
  res.json({ addresses: req.user.addresses });
});

router.post("/address", protect, ...addressRules, async (req, res, next) => {
  try {
    if (!handle(req, res)) return;
    req.user.addresses.push(req.body);
    await req.user.save();
    res.status(201).json({ addresses: req.user.addresses });
  } catch (e) {
    next(e);
  }
});

router.patch("/address/:id", protect, ...addressRules, async (req, res, next) => {
  try {
    if (!handle(req, res)) return;
    const address = req.user.addresses.id(req.params.id);
    if (!address) return res.status(404).json({ message: "Address not found." });
    address.set(req.body);
    await req.user.save();
    res.json({ addresses: req.user.addresses });
  } catch (e) {
    next(e);
  }
});

router.delete("/address/:id", protect, async (req, res, next) => {
  try {
    const address = req.user.addresses.id(req.params.id);
    if (!address) return res.status(404).json({ message: "Address not found." });
    address.deleteOne();
    await req.user.save();
    res.json({ addresses: req.user.addresses });
  } catch (e) {
    next(e);
  }
});

export default router;
