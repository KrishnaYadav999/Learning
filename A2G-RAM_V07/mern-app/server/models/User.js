import mongoose from "mongoose";
import bcrypt from "bcryptjs";

/* =====================================================
   USER SCHEMA
   - Used for Auth
   - Used for Assessment Assignment
   - Supports Internal + Delegated Users
===================================================== */
const userSchema = new mongoose.Schema(
  {
    /* ================= BASIC INFO ================= */
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [2, "Full name must be at least 2 characters"],
      maxlength: [100, "Full name cannot exceed 100 characters"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"],
      select: false, // 🔐 never expose password accidentally
    },

    phone: {
      type: String,
      trim: true,
      default: null,
    },

    /* ================= PASSWORD RESET ================= */
    resetPasswordToken: {
      type: String,
      default: null,
      index: true,
    },

    resetPasswordExpire: {
      type: Date,
      default: null,
    },

    /* ================= USER TYPE ================= */

    // 🔹 Delegated user = created via assignment flow
    isDelegatedUser: {
      type: Boolean,
      default: false,
      index: true,
    },

    // 🔹 Future-safe role support
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    /* ================= ACCOUNT STATUS ================= */
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,

    // 🔐 Remove sensitive fields automatically
    toJSON: {
      transform(doc, ret) {
        delete ret.password;
        delete ret.resetPasswordToken;
        delete ret.resetPasswordExpire;
        return ret;
      },
    },
  }
);

/* =====================================================
   🔐 PASSWORD COMPARE HELPER
===================================================== */
userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

/* =====================================================
   🔹 AUTO LOWERCASE EMAIL SAFETY
===================================================== */
userSchema.pre("save", function (next) {
  if (this.email) {
    this.email = this.email.toLowerCase().trim();
  }
  next();
});

/* =====================================================
   MODEL EXPORT
===================================================== */
const User = mongoose.model("User", userSchema);
export default User;
