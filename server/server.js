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

// ====== FIX __dirname ======
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ====== MIDDLEWARE ======
app.use(cors());
app.use(express.json());

// ====== STATIC IMAGE SERVING ======
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);

// ====== ROUTES ======
app.use("/api/auth", authRoutes);
app.use("/api/movies", movieRoutes);

// ====== TEST ROUTE ======
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend is working!" });
});

// ====== 404 HANDLER ======
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.url
  });
});

// ====== DB CONNECT LOG ======
mongoose.connection.once("open", () => {
  console.log("SERVER DB:", mongoose.connection.name);
});

// ====== START SERVER ======
app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
