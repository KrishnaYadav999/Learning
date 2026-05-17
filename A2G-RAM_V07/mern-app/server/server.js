// ==================== IMPORTS ====================
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";

// Routes (match your folder names exactly)
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import assignRoutes from "./routes/assignRoutes.js";
import assignEmailCheckRoutes from "./routes/assignEmailCheckRoutes.js";
import ramRoutes from "./routes/ramRoutes.js";


// ==================== CONFIG ====================
dotenv.config();
connectDB();

const app = express();

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// ==================== MIDDLEWARES ====================

// CORS
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  })
);

// Body parsers
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Static uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


// ==================== HEALTH CHECK ====================
app.get("/", (req, res) => {
  res.send("🚀 API is running...");
});


// ==================== API ROUTES ====================

// AUTH
app.use("/api/auth", authRoutes);

// PRODUCTS
app.use("/api/products", productRoutes);

// ASSIGN
app.use("/api/assign", assignRoutes);
app.use("/api/assign", assignEmailCheckRoutes);

// RAM (single route file — correct for your project)
app.use("/api/ram", ramRoutes);


// ==================== 404 ====================
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.originalUrl,
  });
});


// ==================== ERROR HANDLER ====================
app.use((err, req, res, next) => {
  console.error("❌ ERROR:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});


// ==================== START ====================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
