import jwt from "jsonwebtoken";
import { findUserByIdModel } from "../models/userModel.js";

/**
 * Authentication Middleware - Protects routes and populates req.user
 */
export const protect = async (req, res, next) => {
  let token;

  // Check for Authorization header starting with "Bearer"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "supersecretkey_change_me_in_production");

      // Get user from database (excluding sensitive fields if handled by model, findUserByIdModel already excludes password_hash)
      const user = await findUserByIdModel(decoded.id);

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Not authorized, user not found",
        });
      }

      // Attach user to request object
      req.user = user;
      next();
    } catch (error) {
      console.error("Token verification error:", error);
      return res.status(401).json({
        success: false,
        message: "Not authorized, token failed",
      });
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized, no token provided",
    });
  }
};
