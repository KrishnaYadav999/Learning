import express from "express";
import {
  assignAssessment,
  getAssessments,
  getDelegatedAssessments,
  deleteAssessment,
  startAssessment,
} from "../controllers/assignController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/* =========================
   🔹 ASSIGN ASSESSMENT
   POST /api/assign/assign
   👉 Assign a component to a delegated user
========================= */
router.post("/assign", authMiddleware, assignAssessment);

/* =========================
   🔹 GET PENDING ASSESSMENTS
   GET /api/assign/pending
   👉 Assessments assigned TO me (Pending/Assigned)
========================= */
router.get("/pending", authMiddleware, getAssessments);

/* =========================
   🔹 GET DELEGATED ASSESSMENTS
   GET /api/assign/delegated
   👉 Assessments I assigned to others
========================= */
router.get("/delegated", authMiddleware, getDelegatedAssessments);

/* =========================
   🔹 DELETE ASSESSMENT
   DELETE /api/assign/:id
   👉 Only the assigner can delete
========================= */
router.delete("/:id", authMiddleware, deleteAssessment);

/* =========================
   🔹 START ASSESSMENT
   PUT /api/assign/:id/start
   👉 Assigned user marks it as Started
========================= */
router.put("/:id/start", authMiddleware, startAssessment);

export default router;
