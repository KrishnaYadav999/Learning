// models/AssessmentAssignment.js
import mongoose from "mongoose";

const { Schema } = mongoose;

const assignmentSchema = new Schema(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      index: true,
    },
    componentCode: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    assignedEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Assigned email must be valid"],
    },
    assignedName: {
      type: String,
      trim: true,
      default: "",
    },
    assignedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    delegateCategory: {
      type: String,
      enum: ["pending", "delegated"],
      required: true,
      index: true,
    },

    delegateType: {
      type: String,
      enum: ["within", "outside"],
      required: true,
      index: true,
    },

    status: {
      type: String,
      enum: ["Assigned", "Started", "Completed"],
      default: "Assigned",
      index: true,
    },
    remarks: {
      type: String,
      trim: true,
      default: "",
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

// =========================
// 🔹 UNIQUE COMPOUND INDEX
// Prevents same assignment to same user for same product/component
// =========================
assignmentSchema.index(
  { productId: 1, componentCode: 1, assignedTo: 1, delegateCategory: 1 },
  { unique: true }
);

// =========================
// 🔹 ADDITIONAL INDEXES FOR FAST QUERIES
// =========================
assignmentSchema.index({ assignedTo: 1, delegateCategory: 1, status: 1 });
assignmentSchema.index({ assignedBy: 1, delegateCategory: 1, status: 1 });

// =========================
// 🔹 PRE-SAVE HOOK
// Automatically sets completedAt when status changes to Completed
// =========================
assignmentSchema.pre("save", function () {
  if (this.isModified("status")) {
    this.completedAt = this.status === "Completed" ? new Date() : null;
  }
});

// =========================
// 🔹 OPTIONAL VIRTUALS FOR FRONTEND
// Populated full display names
// =========================
assignmentSchema.virtual("assignedToInfo", {
  ref: "User",
  localField: "assignedTo",
  foreignField: "_id",
  justOne: true,
});

assignmentSchema.virtual("assignedByInfo", {
  ref: "User",
  localField: "assignedBy",
  foreignField: "_id",
  justOne: true,
});

const AssessmentAssignment = mongoose.model(
  "AssessmentAssignment",
  assignmentSchema
);

export default AssessmentAssignment;