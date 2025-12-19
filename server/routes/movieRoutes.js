import express from "express";
import {
  addMovie,
  getMovies,
  getMovieById,
  updateMovie,
  deleteMovie
} from "../controllers/movieController.js";

import { protect, adminOnly } from "../middlewares/authMiddleware.js";
import upload from "../utils/upload.js";

const router = express.Router();

// Public
router.get("/", getMovies);
router.get("/:id", getMovieById);

// Admin
router.post(
  "/",
  protect,
  adminOnly,
  upload.single("poster"),   // ✅ image upload
  addMovie
);

router.put(
  "/:id",
  protect,
  adminOnly,
  upload.single("poster"),   // ✅ image update
  updateMovie
);

router.delete(
  "/:id",
  protect,
  adminOnly,
  deleteMovie
);

export default router;
