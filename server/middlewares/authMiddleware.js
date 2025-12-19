import jwt from "jsonwebtoken";
import User from "../models/User.js";

/* ================= AUTH PROTECTION ================= */
export const protect = async (req, res, next) => {
  let token;

  // Check Authorization header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Attach user to request (excluding password)
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({
          message: "User not found"
        });
      }

      next();
    } catch (error) {
      return res.status(401).json({
        message: "Invalid token"
      });
    }
  } else {
    return res.status(401).json({
      message: "No token provided"
    });
  }
};

/* ================= ADMIN ONLY ================= */
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({
      message: "Admin access only"
    });
  }
};
