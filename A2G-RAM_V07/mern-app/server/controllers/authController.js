import User from "../models/User.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import generateToken from "../config/generateToken.js";
import sendEmail from "../utils/sendEmail.js";

/* =====================================================
   REGISTER USER
===================================================== */
export const registerUser = async (req, res) => {
  try {
    let { fullName, email, password, confirmPassword, phone } = req.body;

    if (!fullName || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields required" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    email = email.toLowerCase().trim();

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      phone: phone || null,
      isDelegatedUser: false,
    });

    res.status(201).json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      isDelegatedUser: user.isDelegatedUser,
      isActive: user.isActive,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* =====================================================
   LOGIN USER
===================================================== */
export const loginUser = async (req, res) => {
  try {
    let { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email & Password required" });
    }

    email = email.toLowerCase().trim();

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (!user.isActive) {
      return res.status(403).json({ message: "Account is deactivated" });
    }

    let isMatch = false;
    if (typeof user.matchPassword === "function") {
      isMatch = await user.matchPassword(password);
    } else {
      isMatch = await bcrypt.compare(password, user.password);
    }

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      isDelegatedUser: user.isDelegatedUser,
      isActive: user.isActive,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* =====================================================
   GET CURRENT USER (PROFILE)
===================================================== */
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (error) {
    console.error("GetMe Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

/* =====================================================
   FORGOT PASSWORD
===================================================== */
export const forgotPassword = async (req, res) => {
  try {
    let { email } = req.body;

    // 🔎 Validate input
    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    email = email.toLowerCase().trim();

    // 🔍 Find user
    const user = await User.findOne({ email });

    /**
     * ⚠️ SECURITY:
     * Same response whether user exists or not
     * Prevents email enumeration attacks
     */
    if (!user) {
      return res.status(200).json({
        message: "If account exists, reset link has been sent",
      });
    }

    // 🔐 Generate reset token (plain)
    const resetToken = crypto.randomBytes(32).toString("hex");

    // 🔐 Hash token before saving
    user.resetPasswordToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    // ⏰ Token expiry (10 minutes)
    user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

    await user.save();

    // 🔗 Reset URL
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

    // 📩 Plain text fallback
    const text = `
Reset your password

Click the link below to reset your password:
${resetUrl}

This link will expire in 10 minutes.

If you did not request this, please ignore this email.
`;

    // 📧 HTML email
    const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>Password Reset</title>
</head>
<body style="font-family: Arial, sans-serif; background:#f5f7fa; padding:20px;">
  <table width="100%" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <table width="600" style="background:#ffffff; padding:24px; border-radius:8px;">
          <tr>
            <td>
              <h2 style="color:#333;">Reset your password</h2>

              <p style="color:#555; font-size:14px;">
                Click the button below to reset your password.
              </p>

              <p style="text-align:center; margin:30px 0;">
                <a href="${resetUrl}"
                   style="background:#2563eb; color:#ffffff; padding:12px 20px;
                          text-decoration:none; border-radius:6px; font-weight:bold;">
                  Reset Password
                </a>
              </p>

              <p style="color:#777; font-size:12px;">
                This link will expire in 10 minutes.
              </p>

              <hr style="border:none; border-top:1px solid #eaeaea; margin:24px 0;" />

              <p style="color:#999; font-size:12px;">
                If you did not request this password reset, you can safely ignore this email.
              </p>
            </td>
          </tr>
        </table>

        <p style="color:#aaa; font-size:12px; margin-top:16px;">
          © ${new Date().getFullYear()} Support Team
        </p>
      </td>
    </tr>
  </table>
</body>
</html>
`;

    // 📤 Send email
    await sendEmail({
      to: user.email,
      subject: "Password Reset",
      text,
      html,
    });

    // ✅ Success response
    res.status(200).json({
      message: "If account exists, reset link has been sent",
    });
  } catch (error) {
    console.error("Forgot Password Error:", error);
    res.status(500).json({
      message: "Server error",
    });
  }
};

/* =====================================================
   RESET PASSWORD
===================================================== */
export const resetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password, confirmPassword } = req.body;

    // 🔎 Validate inputs
    if (!token) {
      return res.status(400).json({ message: "Reset token missing" });
    }

    if (!password || !confirmPassword) {
      return res.status(400).json({
        message: "Password & confirm password required",
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Passwords do not match",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    // 🔐 Hash token
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    // 🔍 Find user with valid token
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpire: { $gt: Date.now() },
    }).select("+password");

    if (!user) {
      return res.status(400).json({
        message: "Invalid or expired token",
      });
    }

    // 🔑 Update password
    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordToken = null;
    user.resetPasswordExpire = null;
    user.isActive = true;

    await user.save();

    // ✅ Success response
    res.status(200).json({
      success: true,
      message: "Password reset successful",
    });
  } catch (error) {
    console.error("Reset Password Error:", error);
    res.status(500).json({
      message: "Server error",
    });
  }
};
