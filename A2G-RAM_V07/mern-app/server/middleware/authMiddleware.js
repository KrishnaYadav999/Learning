import jwt from "jsonwebtoken";
import User from "../models/User.js";

/* =====================================================
   🔐 PROTECT MIDDLEWARE
   - Verifies JWT token
   - Attaches logged-in user to req.user
===================================================== */
export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    /* ================= TOKEN CHECK ================= */
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Unauthorized: Token missing",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Unauthorized: Token missing",
      });
    }

    /* ================= VERIFY TOKEN ================= */
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({
        message: "Unauthorized: Invalid or expired token",
      });
    }

    if (!decoded?.id) {
      return res.status(401).json({
        message: "Unauthorized: Invalid token payload",
      });
    }

    /* ================= FIND USER ================= */
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        message: "Unauthorized: User not found",
      });
    }

    /* ================= USER STATUS ================= */
    if (user.isActive === false) {
      return res.status(403).json({
        message: "Account is deactivated",
      });
    }

    /* ================= ATTACH USER ================= */
    req.user = {
      _id: user._id,
      email: user.email,
      fullName: user.fullName,
      role: user.role || "user",
      isDelegatedUser: user.isDelegatedUser || false,
      isActive: user.isActive,
    };

    next();
  } catch (error) {
    console.error("❌ Auth Middleware Error:", error);
    return res.status(500).json({
      message: "Authentication server error",
    });
  }
};

/* =====================================================
   🛡️ ADMIN ONLY MIDDLEWARE (Optional but useful)
===================================================== */
export const adminOnly = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({
      message: "Access denied: Admin only",
    });
  }

  next();
};

export default protect;
