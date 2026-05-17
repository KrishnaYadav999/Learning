import express from "express";

import {
  getRamStepper,
  getProblematicPackaging,
  getRamExemptions,
  getMaterialTypes,
  getClassificationTypes,
  getPaperCollection,
  getReprocessingQuestions,   // ✅ STEP-5
  getApplicationQuestions,    // ✅ STEP-6 (NEW)
  saveRamData,
  getRamByProduct,
} from "../controllers/ramController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/* =====================================================
   🩺 HEALTH CHECK
   GET /api/ram/health
===================================================== */
router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "RAM API running",
    service: "RAM Assessment",
    timestamp: new Date().toISOString(),
  });
});

/* =====================================================
   📚 MASTER DATA (NO AUTH REQUIRED)
   Used by frontend to build step UI
===================================================== */

/* ---------------- STEP-0 : RAM STEPPER CONFIG ----------------
   GET /api/ram/ram-stepper */
router.get("/ram-stepper", getRamStepper);

/* ---------------- STEP-1 : PROBLEMATIC PACKAGING ----------------
   GET /api/ram/problematic-packaging */
router.get("/problematic-packaging", getProblematicPackaging);

/* ---------------- STEP-1 : RAM EXEMPTIONS ----------------
   GET /api/ram/ram-exemptions */
router.get("/ram-exemptions", getRamExemptions);

/* ---------------- STEP-1 : MATERIAL TYPES ----------------
   GET /api/ram/material-types */
router.get("/material-types", getMaterialTypes);

/* ---------------- STEP-2 : CLASSIFICATION TYPES ----------------
   GET /api/ram/classification-types */
router.get("/classification-types", getClassificationTypes);

/* ---------------- STEP-3 : PAPER COLLECTION ----------------
   GET /api/ram/paper-collection */
router.get("/paper-collection", getPaperCollection);

/* ---------------- STEP-5 : REPROCESSING COMPATIBILITY ----------------
   GET /api/ram/reprocessing */
router.get("/reprocessing", getReprocessingQuestions);

/* ---------------- STEP-6 : APPLICATION (NEW) ----------------
   GET /api/ram/application */
router.get("/application", getApplicationQuestions);

/* =====================================================
   💾 SAVE / UPDATE ASSESSMENT
   Auth Required
===================================================== */

/* ---------------- SAVE RAM DATA ----------------
   POST /api/ram/save */
router.post("/save", protect, saveRamData);

/* =====================================================
   📥 FETCH SAVED ASSESSMENT
   Auth Required
===================================================== */

/* ---------------- GET BY PRODUCT (RESUME) ----------------
   GET /api/ram/get/:productId */
router.get("/get/:productId", protect, getRamByProduct);

/* =====================================================
   🚀 EXPORT ROUTER
===================================================== */
export default router;