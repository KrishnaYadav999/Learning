// routes/assignEmailCheckRoutes.js
import express from "express";
import { assignEmailCheckController } from "../controllers/assignEmailCheckController.js";

const router = express.Router();

/* =====================================================
   🔍 ASSIGN EMAIL CHECK
   GET /api/assign/check-email?email=
   - Checks if the email exists in the system
   - Returns { exists: true/false, user details if exists }
   - No authentication required
===================================================== */
router.get("/check-email", async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({
        exists: false,
        message: "Email query parameter is required",
      });
    }

    // Call controller for consistency
    await assignEmailCheckController(req, res);
  } catch (err) {
    console.error("❌ assignEmailCheckRoutes error:", err);
    return res.status(500).json({
      exists: false,
      message: "Server error",
      error: err.message,
    });
  }
});

export default router;
