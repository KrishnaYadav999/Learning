import mongoose from "mongoose";

/* =====================================================
   OPTION SUB SCHEMA
===================================================== */
const optionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    label: { type: String },

    isProblematic: { type: Boolean, default: false },
    isExemption: { type: Boolean, default: false },

    // Used for RED triggers (collection/sortation/reprocessing/application)
    isRed: { type: Boolean, default: false },
  },
  { _id: false },
);

/* =====================================================
   QUESTION-ANSWER SUB SCHEMA
===================================================== */
const questionAnswerSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      trim: true,
      default: null,
    },
    answer: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },
  },
  { _id: false },
);

/* =====================================================
   COLLECTION STEP SCHEMA (STEP 3)
===================================================== */
const collectionSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true },

    q1: { type: questionAnswerSchema, default: null },
    q1_1: { type: questionAnswerSchema, default: null },

    calculatedColor: {
      type: String,
      enum: ["RED", "AMBER", "GREEN", "UNKNOWN"],
      default: "UNKNOWN",
    },
  },
  { _id: false },
);

/* =====================================================
   SORTATION STEP SCHEMA (STEP 4)
===================================================== */
const sortationSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true },

    q1: { type: questionAnswerSchema, default: null },
    q2: { type: questionAnswerSchema, default: null },
    q3: { type: questionAnswerSchema, default: null },

    calculatedColor: {
      type: String,
      enum: ["RED", "AMBER", "GREEN", "UNKNOWN"],
      default: "UNKNOWN",
    },
  },
  { _id: false },
);

/* =====================================================
   REPROCESSING STEP SCHEMA (STEP 5)
===================================================== */
const reprocessingSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true },

    q1: { type: questionAnswerSchema, default: null },
    q2: { type: questionAnswerSchema, default: null },
    q3: { type: questionAnswerSchema, default: null },
    q4: { type: questionAnswerSchema, default: null },

    calculatedColor: {
      type: String,
      enum: ["RED", "AMBER", "GREEN", "UNKNOWN"],
      default: "UNKNOWN",
    },
  },
  { _id: false },
);

/* =====================================================
   APPLICATION STEP SCHEMA (STEP 6) ✅ NEW
===================================================== */
const applicationSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true },

    q1: { type: questionAnswerSchema, default: null },
    q1_1: { type: questionAnswerSchema, default: null },

    q2: { type: questionAnswerSchema, default: null },
    q2_1: { type: questionAnswerSchema, default: null },

    q3: { type: questionAnswerSchema, default: null },
    q4: { type: questionAnswerSchema, default: null },

    calculatedColor: {
      type: String,
      enum: ["RED", "AMBER", "GREEN", "UNKNOWN"],
      default: "UNKNOWN",
    },
  },
  { _id: false },
);
/* =====================================================
   GENERIC SNAPSHOT SCHEMA
===================================================== */
const snapshotSchema = new mongoose.Schema(
  {
    title: { type: String, default: null },
    code: { type: String, default: null },
    question: { type: String, default: null },
    data: { type: mongoose.Schema.Types.Mixed, default: null },
  },
  { _id: false },
);

/* =====================================================
   MAIN RAM ASSESSMENT SCHEMA
===================================================== */
const ramAssessmentSchema = new mongoose.Schema(
  {
    /* ================= PRODUCT ================= */
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      index: true,
    },

    /* ================= USER ================= */
    assignedUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    /* ================= STEP TRACK ================= */
    currentStep: {
      type: Number,
      default: 1,
      min: 1,
      max: 6, // ✅ UPDATED TO 6
    },

    progressPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    /* ================= STEP 1 ================= */
    materialType: {
      type: String,
      trim: true,
      default: null,
    },

    materialSnapshot: {
      type: snapshotSchema,
      default: null,
    },

    /* ================= STEP 2 ================= */
    classificationType: {
      type: String,
      trim: true,
      default: null,
    },

    plasticPercentage: {
      type: Number,
      min: 0,
      max: 100,
      default: null,
    },

    /* ================= STEP 3 ================= */
    collectionVariants: {
      type: collectionSchema,
      default: null,
    },

    takeBackScheme: {
      type: String,
      enum: ["YES", "NO", null],
      default: null,
    },

    initialCollectionColor: {
      type: String,
      enum: ["RED", "AMBER", "GREEN", "UNKNOWN"],
      default: "UNKNOWN",
    },

    /* ================= STEP 4 ================= */
    sortationSnapshot: {
      type: sortationSchema,
      default: null,
    },

    /* ================= STEP 5 ================= */
    reprocessingSnapshot: {
      type: reprocessingSchema,
      default: null,
    },

    /* ================= STEP 6 (NEW) ================= */
    applicationSnapshot: {
      type: applicationSchema,
      default: null,
    },

    /* ================= PROBLEMATIC PACKAGING ================= */
    problematicPackaging: {
      title: { type: String },
      question: { type: String },
      answer: {
        type: [optionSchema],
        default: [],
      },
    },

    problematicSnapshot: {
      type: snapshotSchema,
      default: null,
    },

    /* ================= RAM EXEMPTIONS ================= */
    ramExemptions: {
      title: { type: String },
      question: { type: String },
      answer: {
        type: [optionSchema],
        default: [],
      },
    },

    ramQualificationSnapshot: {
      type: snapshotSchema,
      default: null,
    },

    /* ================= FINAL RESULT ================= */
    ramColor: {
      type: String,
      enum: ["RED", "AMBER", "GREEN", "EXEMPT", "UNKNOWN"],
      default: "UNKNOWN",
      index: true,
    },

    ragStatus: {
      type: String,
      enum: ["RED", "AMBER", "GREEN", "EXEMPT", "UNKNOWN"],
      default: "UNKNOWN",
    },
  },
  {
    timestamps: true,
  },
);

/* =====================================================
   UNIQUE PRODUCT + USER INDEX
===================================================== */
ramAssessmentSchema.index({ productId: 1, assignedUser: 1 }, { unique: true });

/* =====================================================
   EXPORT
===================================================== */
export default mongoose.model("RamAssessment", ramAssessmentSchema);
