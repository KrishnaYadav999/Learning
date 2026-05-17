import crypto from "crypto";
import User from "../models/User.js";
import sendEmail from "../utils/sendEmail.js";

/* =====================================================
   📧 ASSIGNMENT EMAIL + RESET PASSWORD LINK
===================================================== */
export const sendAssignmentEmail = async ({ user, assignedBy }) => {
  if (!user) {
    throw new Error("User is required to send assignment email");
  }

  // 🔐 Generate reset token
  const resetToken = crypto.randomBytes(32).toString("hex");

  const resetPasswordToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  user.resetPasswordToken = resetPasswordToken;
  user.resetPasswordExpire = Date.now() + 10 * 60 * 1000; // 10 minutes

  await user.save();

  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

  const text = `
Hello ${user.fullName},

You have been assigned an assessment.

Assigned by: ${assignedBy}
Email: ${user.email}

Please set your password using the link below:
${resetUrl}

This link will expire in 10 minutes.

If you were not expecting this email, you can ignore it.
`;

  const html = `
<!DOCTYPE html>
<html>
<body style="font-family:Arial,sans-serif;background:#f5f7fa;padding:20px;">
  <table width="100%" cellspacing="0" cellpadding="0">
    <tr>
      <td align="center">
        <table width="600" style="background:#ffffff;padding:24px;border-radius:8px;">
          <tr>
            <td>
              <h2>You have been assigned an assessment</h2>

              <p>Hello <strong>${user.fullName}</strong>,</p>

              <p>
                <strong>${assignedBy}</strong> has assigned you an assessment.
              </p>

              <p style="text-align:center;margin:30px 0;">
                <a href="${resetUrl}"
                   style="background:#2563eb;color:#fff;padding:12px 20px;
                          text-decoration:none;border-radius:6px;font-weight:bold;">
                  Set Your Password
                </a>
              </p>

              <p style="font-size:12px;color:#777;">
                This link will expire in 10 minutes.
              </p>

              <hr style="margin:24px 0;border:none;border-top:1px solid #eee;" />

              <p style="font-size:12px;color:#999;">
                If you were not expecting this email, you can safely ignore it.
              </p>
            </td>
          </tr>
        </table>

        <p style="font-size:12px;color:#aaa;margin-top:16px;">
          © ${new Date().getFullYear()} Support Team
        </p>
      </td>
    </tr>
  </table>
</body>
</html>
`;

  await sendEmail({
    to: user.email,
    subject: "You have been assigned an assessment",
    text,
    html,
  });

  return true;
};

/* =====================================================
   🔐 PASSWORD RESET (NORMAL FLOW)
===================================================== */
export const sendPasswordResetEmail = async ({ user }) => {
  if (!user) throw new Error("User is required");

  const resetToken = crypto.randomBytes(32).toString("hex");

  const resetPasswordToken = crypto
    .createHash("sha256")
    .update(resetToken)
    .digest("hex");

  user.resetPasswordToken = resetPasswordToken;
  user.resetPasswordExpire = Date.now() + 10 * 60 * 1000;

  await user.save();

  const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;

  await sendEmail({
    to: user.email,
    subject: "Password Reset",
    text: `Reset your password: ${resetUrl}`,
    html: `<a href="${resetUrl}">Reset Password</a>`,
  });

  return true;
};

/* =====================================================
   🔁 VERIFY TOKEN & UPDATE PASSWORD
===================================================== */
export const resetUserPassword = async ({
  token,
  password,
  confirmPassword,
}) => {
  if (!token) throw new Error("Reset token required");
  if (!password || !confirmPassword)
    throw new Error("Password & confirm password required");

  if (password !== confirmPassword)
    throw new Error("Passwords do not match");

  const hashedToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() },
  }).select("+password");

  if (!user) throw new Error("Invalid or expired token");

  user.password = password;
  user.resetPasswordToken = null;
  user.resetPasswordExpire = null;
  user.isActive = true;

  await user.save();

  return true;
};
