// controllers/assignEmailCheckController.js
import User from "../models/User.js";

/* =====================================================
   🔹 CHECK IF EMAIL EXISTS FOR ASSIGNMENT
   GET /api/assign/check-email?email=
===================================================== */
export const assignEmailCheckController = async (req, res) => {
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({
        exists: false,
        message: "Email is required",
      });
    }

    // Case-insensitive search
    const user = await User.findOne({ email: email.toLowerCase() });

    if (user) {
      return res.status(200).json({
        exists: true,
        message: "User found",
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
        },
      });
    }

    return res.status(200).json({
      exists: false,
      message: "User not found",
    });
  } catch (error) {
    console.error("❌ assignEmailCheckController Error:", error);
    return res.status(500).json({
      exists: false,
      message: "Server error",
      error: error.message,
    });
  }
};
