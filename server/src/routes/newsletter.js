import { Router } from "express";
import { body, validationResult } from "express-validator";
import { NewsletterSignup } from "../models/NewsletterSignup.js";

const router = Router();

router.post("/", body("email").trim().isEmail().normalizeEmail(), async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Enter a valid email address." });

  try {
    await NewsletterSignup.updateOne(
      { email: req.body.email },
      { $setOnInsert: { email: req.body.email } },
      { upsert: true },
    );
    res.status(200).json({ subscribed: true });
  } catch (error) {
    next(error);
  }
});

export default router;
