import express from "express";
import {
  register,
  userLogin,
  adminLogin
} from "../controllers/authController.js";

const router = express.Router();

// USER
router.post("/register", register);
router.post("/login", userLogin);

// ADMIN
router.post("/admin/login", adminLogin);

export default router;
