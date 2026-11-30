import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import commerceRoutes from "./routes/commerce.js";
import adminRoutes from "./routes/admin.js";
import newsletterRoutes from "./routes/newsletter.js";
import { errorHandler, notFound } from "./middleware/error.js";

dotenv.config();

if (process.env.NODE_ENV === "production" && (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32)) {
  throw new Error("Set JWT_SECRET to a random value of at least 32 characters in production.");
}

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173", credentials: true }));
app.use(express.json({ limit: "2mb" }));
app.use(cookieParser());

app.get("/api/health", (_req, res) => res.json({ ok: true, brand: "VASARA" }));
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api", commerceRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/newsletter", newsletterRoutes);
app.use(notFound);
app.use(errorHandler);

const port = Number(process.env.PORT || 5000);
const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/vasara";

mongoose
  .connect(uri)
  .then(() => {
    app.listen(port, () => {
      console.log(`VASARA atelier API on :${port}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    app.listen(port, () => {
      console.log(`VASARA API on :${port} without database — seed after starting MongoDB.`);
    });
  });
