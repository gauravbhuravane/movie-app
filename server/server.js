import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import movieRoutes from "./routes/movieRoutes.js";

dotenv.config();
connectDB();

const app = express();

/* ===== FIX __dirname ===== */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ===== MIDDLEWARE ===== */
app.use(cors());
app.use(express.json());

/* ===== STATIC FILES (MOVIE POSTERS) ===== */
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

/* ===== ROOT ROUTE (DEPLOYMENT HEALTH CHECK) ===== */
app.get("/", (req, res) => {
  res.status(200).json({
    message: "CineVault Backend is running 🚀",
    status: "OK"
  });
});

/* ===== API ROUTES ===== */
app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);

/* ===== TEST ROUTE ===== */
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend is working!" });
});

/* ===== 404 HANDLER (MUST BE LAST) ===== */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
    path: req.originalUrl
  });
});

/* ===== DB CONNECTION LOG ===== */
mongoose.connection.once("open", () => {
  console.log("SERVER DB:", mongoose.connection.name);
});

/* ===== START SERVER ===== */
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
