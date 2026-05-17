import User from "../models/User.js";
import Assignment from "../models/AssessmentAssignment.js";
import Product from "../models/Product.js";
import bcrypt from "bcryptjs";
import { sendAssignmentEmail } from "../services/passwordReset.service.js";

/* =========================
   🔹 HELPER: Find or Create Delegated User
========================= */
const findOrCreateUser = async ({
  email,
  fullName,
  phone,
  password,
  delegateType,
}) => {
  const targetEmail = email.toLowerCase().trim();
  console.log("🔹 findOrCreateUser:", targetEmail);

  let user = await User.findOne({ email: targetEmail });

  // 🔹 WITHIN ORG → user must exist
  if (delegateType === "within" && !user) {
    throw {
      status: 400,
      message: "User does not exist inside organization",
    };
  }

  // 🔹 OUTSIDE ORG → create if not exists
  if (!user) {
    if (!fullName || !password) {
      throw {
        status: 400,
        message: "Full name & password are required for new delegated user",
      };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    user = await User.create({
      fullName: fullName.trim(),
      email: targetEmail,
      phone: phone || "",
      password: hashedPassword,
      isDelegatedUser: true,
      isActive: true,
    });

    console.log("✅ Delegated user created:", user._id);
  }

  return user;
};

/* =========================
   🔹 ASSIGN ASSESSMENT
========================= */
export const assignAssessment = async (req, res) => {
  try {
    const {
      email,
      fullName,
      phone,
      password,
      productId,
      componentCode,
      delegateType,
    } = req.body;

    if (!req.user?._id)
      return res.status(401).json({ message: "Unauthorized" });

    if (req.user.isDelegatedUser)
      return res.status(403).json({
        message: "Delegated users cannot assign assessments",
      });

    if (!email || !productId || !componentCode || !delegateType)
      return res.status(400).json({ message: "Required fields missing" });

    if (!["within", "outside"].includes(delegateType))
      return res.status(400).json({ message: "Invalid delegate type" });

    if (req.user.email.toLowerCase() === email.toLowerCase())
      return res.status(400).json({
        message: "Cannot assign assessment to yourself",
      });

    /* =========================
       🔎 Validate Product Ownership
    ========================= */
    const product = await Product.findOne({
      _id: productId,
      user: req.user._id,
    });

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    const component = product.components.find(
      (c) => c.code === componentCode
    );

    if (!component)
      return res.status(404).json({ message: "Component not found" });

    /* =========================
       👤 Find or Create User
    ========================= */
    const assignedUser = await findOrCreateUser({
      email,
      fullName,
      phone,
      password,
      delegateType,
    });

    /* =========================
       🔒 Duplicate Protection
    ========================= */
    const duplicate = await Assignment.findOne({
      productId,
      componentCode,
      assignedTo: assignedUser._id,
      delegateCategory: "delegated",
      status: { $ne: "Completed" },
    });

    if (duplicate) {
      return res.status(400).json({
        message: "This assessment is already delegated to this user",
      });
    }

    /* =========================
       ✅ Create Assignment
    ========================= */
    const assignment = await Assignment.create({
      productId,
      componentCode,
      assignedTo: assignedUser._id,
      assignedEmail: assignedUser.email,
      assignedName: assignedUser.fullName,
      assignedBy: req.user._id,
      delegateCategory: "delegated",
      delegateType, // ✅ SAVED HERE
      status: "Assigned",
    });

    /* =========================
       📧 Send Email
    ========================= */
    await sendAssignmentEmail({
      user: assignedUser,
      assignedBy: req.user.fullName,
    });

    /* =========================
       🔄 Sync Component Status
    ========================= */
    component.status = "Assigned";
    await product.save();

    console.log("✅ Assignment created:", assignment._id);

    res.status(201).json({
      message: "Assessment assigned successfully",
      assignment,
    });
  } catch (err) {
    console.error("❌ assignAssessment error:", err);

    if (err.status)
      return res.status(err.status).json({ message: err.message });

    if (err.code === 11000)
      return res.status(400).json({
        message: "Duplicate assignment detected",
      });

    res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

/* =========================
   🔹 GET MY ASSESSMENTS (Assigned TO Me)
========================= */
export const getAssessments = async (req, res) => {
  try {
    if (!req.user?._id)
      return res.status(401).json({ message: "Unauthorized" });

    const assessments = await Assignment.find({
      assignedTo: req.user._id,
      delegateCategory: "delegated",
    })
      .populate("productId", "productCode productName components")
      .populate("assignedBy", "fullName email")
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json(assessments);
  } catch (err) {
    console.error("❌ getAssessments error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* =========================
   🔹 GET DELEGATED ASSESSMENTS (Assigned BY Me)
========================= */
export const getDelegatedAssessments = async (req, res) => {
  try {
    if (!req.user?._id)
      return res.status(401).json({ message: "Unauthorized" });

    if (req.user.isDelegatedUser)
      return res.status(403).json({
        message: "Delegated users cannot view delegated list",
      });

    const delegated = await Assignment.find({
      assignedBy: req.user._id,
      delegateCategory: "delegated",
    })
      .populate("productId", "productCode productName components")
      .populate("assignedTo", "fullName email phone")
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json(delegated);
  } catch (err) {
    console.error("❌ getDelegatedAssessments error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* =========================
   🔹 DELETE ASSESSMENT
========================= */
export const deleteAssessment = async (req, res) => {
  try {
    if (!req.user?._id)
      return res.status(401).json({ message: "Unauthorized" });

    const assignment = await Assignment.findById(req.params.id);
    if (!assignment)
      return res.status(404).json({ message: "Assignment not found" });

    const isAssigner =
      assignment.assignedBy.toString() === req.user._id.toString();

    const isAssignedUser =
      assignment.assignedTo.toString() === req.user._id.toString();

    if (!isAssigner && !isAssignedUser)
      return res.status(403).json({ message: "Forbidden" });

    const product = await Product.findById(assignment.productId);

    if (product) {
      const component = product.components.find(
        (c) => c.code === assignment.componentCode
      );
      if (component) component.status = "Pending";
      await product.save();
    }

    await assignment.deleteOne();

    res.json({ message: "Assignment deleted successfully" });
  } catch (err) {
    console.error("❌ deleteAssessment error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* =========================
   🔹 START ASSESSMENT
========================= */
export const startAssessment = async (req, res) => {
  try {
    if (!req.user?._id)
      return res.status(401).json({ message: "Unauthorized" });

    const assignment = await Assignment.findById(req.params.id);
    if (!assignment)
      return res.status(404).json({ message: "Assignment not found" });

    if (assignment.assignedTo.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Forbidden" });

    if (assignment.status === "Completed")
      return res.status(400).json({
        message: "Assessment already completed",
      });

    assignment.status = "Started";
    await assignment.save();

    const product = await Product.findById(assignment.productId);

    if (product) {
      const component = product.components.find(
        (c) => c.code === assignment.componentCode
      );
      if (component) component.status = "Started";
      await product.save();
    }

    res.json({
      message: "Assessment started",
      assignment,
    });
  } catch (err) {
    console.error("❌ startAssessment error:", err);
    res.status(500).json({ message: "Server error" });
  }
};