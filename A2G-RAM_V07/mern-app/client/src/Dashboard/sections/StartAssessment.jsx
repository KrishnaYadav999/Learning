// ==================== IMPORTS ====================
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

import StepperProgress from "../sections/StartAssessment/StepperProgress";
import RAMQualificationCheck from "../sections/StartAssessment/RAMQualificationCheck";
import ProblematicPackagingCheck from "../sections/StartAssessment/ProblematicPackagingCheck";
import MaterialType from "../sections/StartAssessment/MaterialType";
import PaperClassification from "../../components/ram/paper/PaperClassification";
import PaperCollection from "../../components/ram/paper/PaperCollection";
import SortationAssessment from "../../components/ram/paper/SortationAssessment";
import ReprocessingAssessment from "../../components/ram/paper/ReprocessingAssessment";
import ApplicationAssessment from "../../components/ram/paper/ApplicationAssessment";
import RedCardPopup from "./StartAssessment/RedCardPopup";

/* ================= SAFE API BASE ================= */
const API_BASE =
  (typeof import.meta !== "undefined" &&
    import.meta.env &&
    import.meta.env.VITE_API_BASE) ||
  "http://localhost:5000";

const StartAssessment = () => {
  const { productId } = useParams();
  const navigate = useNavigate();

  /* ================= STEP CONTROL ================= */
  const [currentStep, setCurrentStep] = useState(1);
  const [showRedPopup, setShowRedPopup] = useState(false);
  const [redDecision, setRedDecision] = useState("next");

  const [showConfirmPopup, setShowConfirmPopup] = useState(false);
  const [declarationChecked, setDeclarationChecked] = useState(false);

  /* ================= STEP 1 ================= */
  const [ramSelected, setRamSelected] = useState([]);
  const [problematicSelected, setProblematicSelected] = useState([]);
  const [materialData, setMaterialData] = useState({
    materialType: null,
    weight: "",
  });

  /* ================= STEP 2 ================= */
  const [paperClassification, setPaperClassification] = useState({
    classification: null,
    plasticPercentage: "",
  });

  /* ================= STEP 3 ================= */
  const [paperCollection, setPaperCollection] = useState({
    selected: [],
    takeBack: "",
    status: "green",
    snapshot: null,
  });

  /* ================= STEP 4 ================= */
  const [sortationData, setSortationData] = useState({
    q1: null,
    q2: null,
    q3: null,
    ramColor: "GREEN", // ✅ uppercase fixed
  });

  /* ================= STEP 5 ================= */
  /* ================= STEP 5 ================= */
  const [reprocessingData, setReprocessingData] = useState(null);

  /* ================= STEP 6 ================= */
  const [applicationData, setApplicationData] = useState(null);

  const [loading, setLoading] = useState(false);

  /* ================= NAVIGATION ================= */
  const handleBack = () => {
    if (currentStep > 1) setCurrentStep((s) => s - 1);
  };

  const handleGoBackToAssessment = () => {
    setCurrentStep(1);
  };

  /* ================= RED POPUP SUBMIT ================= */
  const submitFromRedPopup = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");
      if (!token) {
        alert("Session expired. Please login again.");
        navigate("/login");
        return;
      }

      // ✅ Safety check
      if (!reprocessingData || !reprocessingData.q1) {
        alert("Please complete Reprocessing assessment");
        return;
      }

      await axios.post(
        `${API_BASE}/api/ram/save`,
        {
          productId,
          snapshots: {
            reprocessing: {
              ...reprocessingData,
              recycledContent: Number(reprocessingData?.recycledContent || 0),
            },
          },
          ramColor: "RED",
          currentStep: 5,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      setShowRedPopup(false);
      alert("Assessment Completed (RED) ❌");
      navigate("/dashboard");
    } catch (err) {
      console.error("RED Submit Error:", err);
      alert(err.response?.data?.message || "Failed to submit RED assessment");
    } finally {
      setLoading(false);
    }
  };
  /* =====================================================
     LOAD EXISTING ASSESSMENT (EDIT / RESUME)
  ===================================================== */
  useEffect(() => {
    const loadAssessment = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token || !productId) return;

        const res = await axios.get(`${API_BASE}/api/ram/get/${productId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const d = res.data?.data;
        if (!d) return;

        setMaterialData({
          materialType: d.materialType || null,
          weight: d.weight || "",
        });

        setRamSelected(Array.isArray(d.ramExemptions) ? d.ramExemptions : []);
        setProblematicSelected(
          Array.isArray(d.problematicPackaging) ? d.problematicPackaging : [],
        );

        setPaperClassification({
          classification: d.classificationType || null,
          plasticPercentage: d.plasticPercentage || "",
        });

        setPaperCollection({
          selected: d.collectionVariants?.q1?.answer?.map((a) => a.id) || [],
          takeBack:
            d.takeBackScheme === "YES"
              ? "takeback-yes"
              : d.takeBackScheme === "NO"
                ? "takeback-no"
                : "",
          status: d.ramColor?.toLowerCase() || "green",
          snapshot: d.collectionVariants
            ? { collection: d.collectionVariants }
            : null,
        });
        if (d.sortationSnapshot) {
          setSortationData({
            q1: d.sortationSnapshot?.q1?.answer?.id ?? null,
            q2: d.sortationSnapshot?.q2?.answer?.id ?? null,
            q3: d.sortationSnapshot?.q3?.answer?.id ?? null,
            ramColor:
              d.sortationSnapshot?.calculatedColor?.toUpperCase() ?? "GREEN",
          });
        }

        /* ✅ STEP 5 LOAD */
        if (d.reprocessingSnapshot) {
          setReprocessingData(d.reprocessingSnapshot);
        }

        /* ✅ Resume any step up to 5 */
        /* ✅ STEP 6 LOAD */
        if (d.applicationSnapshot) {
          setApplicationData(d.applicationSnapshot);
        }

        /* ✅ Resume any step up to 6 */
        if (d.currentStep >= 1 && d.currentStep <= 6) {
          setCurrentStep(d.currentStep);
        }
      } catch (err) {
        console.error("Load Assessment Error:", err);
      }
    };

    loadAssessment();
  }, [productId]);

  /* =====================================================
   HANDLE CONTINUE (STEPS 1–6)
===================================================== */
  const handleContinue = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");
      if (!token) {
        alert("Session expired. Please login again.");
        navigate("/login");
        return;
      }

      /* ============ STEP 1 ============ */
      if (currentStep === 1) {
        if (!materialData.materialType) {
          alert("Please select material type");
          return;
        }

        if (ramSelected.length === 0 && problematicSelected.length === 0) {
          alert("Please answer RAM & problematic packaging");
          return;
        }

        await axios.post(
          `${API_BASE}/api/ram/save`,
          {
            productId,
            materialType: materialData.materialType,
            weight: Number(materialData.weight || 0),
            problematicPackaging: problematicSelected,
            ramExemptions: ramSelected,
            currentStep: 1,
          },
          { headers: { Authorization: `Bearer ${token}` } },
        );

        setCurrentStep(2);
        return;
      }

      /* ============ STEP 2 ============ */
      if (currentStep === 2) {
        if (!paperClassification.classification) {
          alert("Please select paper classification");
          return;
        }

        await axios.post(
          `${API_BASE}/api/ram/save`,
          {
            productId,
            classificationType: paperClassification.classification,
            plasticPercentage: Number(
              paperClassification.plasticPercentage || 0,
            ),
            currentStep: 2,
          },
          { headers: { Authorization: `Bearer ${token}` } },
        );

        setCurrentStep(3);
        return;
      }

      /* ============ STEP 3 ============ */
      if (currentStep === 3) {
        if (!paperCollection.selected.length) {
          alert("Please select at least one collection option");
          return;
        }

        await axios.post(
          `${API_BASE}/api/ram/save`,
          {
            productId,
            snapshots: {
              collection: paperCollection.snapshot?.collection,
            },
            currentStep: 3,
          },
          { headers: { Authorization: `Bearer ${token}` } },
        );

        setCurrentStep(4);
        return;
      }

      /* ============ STEP 4 ============ */
      if (currentStep === 4) {
        if (!sortationData.q1) {
          alert("Please complete Sortation assessment");
          return;
        }

        if (
          sortationData.q1 === "below40" &&
          sortationData.q2 === "attached-not40" &&
          !sortationData.q3
        ) {
          alert("Please complete Sortation assessment");
          return;
        }

        await axios.post(
          `${API_BASE}/api/ram/save`,
          {
            productId,
            sortationSnapshot: {
              title: "Sortation Assessment",
              q1: sortationData.q1
                ? {
                    question:
                      "Please specify the physical dimensions of the individual packaging or component?",
                    answer: {
                      id: sortationData.q1,
                      isRed: sortationData.q1 === "below40",
                    },
                  }
                : null,
              q2: sortationData.q2
                ? {
                    question: "Is the component attached to another component?",
                    answer: {
                      id: sortationData.q2,
                      isRed: sortationData.q2 === "attached-not40",
                    },
                  }
                : null,
              q3: sortationData.q3
                ? {
                    question: "Is there a dedicated take back scheme?",
                    answer: { id: sortationData.q3 },
                  }
                : null,
              calculatedColor: sortationData.ramColor || "GREEN",
            },
            ramColor: sortationData.ramColor,
            currentStep: 4,
          },
          { headers: { Authorization: `Bearer ${token}` } },
        );

        setCurrentStep(5);
        return;
      }

      /* ============ STEP 5 ============ */
      if (currentStep === 5) {
        if (!reprocessingData?.q1) {
          alert("Please complete Reprocessing assessment");
          return;
        }

        const finalColor =
          typeof reprocessingData?.calculatedColor === "string"
            ? reprocessingData.calculatedColor.toUpperCase()
            : "GREEN";

        await axios.post(
          `${API_BASE}/api/ram/save`,
          {
            productId,
            snapshots: {
              reprocessing: {
                ...reprocessingData,
                recycledContent: Number(reprocessingData?.recycledContent ?? 0),
                calculatedColor: finalColor,
              },
            },
            ramColor: finalColor,
            currentStep: 5,
          },
          { headers: { Authorization: `Bearer ${token}` } },
        );

        setApplicationData((prev) => ({
          ...(prev || {}),
          calculatedColor: finalColor,
        }));

        setCurrentStep(6);
        return;
      }

      /* ============ STEP 6 ============ */
      if (currentStep === 6) {
        if (!applicationData?.q1) {
          alert("Please complete Application assessment");
          return;
        }

        // 🔥 DO NOT SUBMIT HERE
        setShowConfirmPopup(true);
        return;
      }
    } catch (err) {
      console.error("Continue Error:", err);
      alert(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  /* ================= FINAL SUBMIT ================= */
  const handleFinalSubmit = async () => {
    try {
      if (!declarationChecked) {
        alert("Please accept declaration before submitting");
        return;
      }

      setLoading(true);

      const token = localStorage.getItem("token");
      if (!token) {
        alert("Session expired. Please login again.");
        navigate("/login");
        return;
      }

      const finalColor =
        typeof reprocessingData?.calculatedColor === "string"
          ? reprocessingData.calculatedColor.toUpperCase()
          : "GREEN";

      await axios.post(
        `${API_BASE}/api/ram/save`,
        {
          productId,
          snapshots: {
            application: {
              ...applicationData,
              calculatedColor: finalColor,
            },
          },
          ramColor: finalColor,
          currentStep: 6,
          isCompleted: true,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      setShowConfirmPopup(false);
      setDeclarationChecked(false);

      alert("Assessment Completed ✅");
      navigate(`/summary/${productId}`);
    } catch (err) {
      console.error("Final Submit Error:", err);
      alert(err.response?.data?.message || "Submission failed ❌");
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-50 px-6 md:px-10 py-8 space-y-8">
        {/* ================= STEPPER ================= */}
        <StepperProgress currentStep={currentStep} totalSteps={6} />

        {/* ================= STEP CONTENT ================= */}
        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm">
          {/* ===== STEP 1 ===== */}
          {currentStep === 1 && (
            <div className="space-y-8">
              <RAMQualificationCheck
                value={ramSelected}
                onChange={setRamSelected}
              />
              <ProblematicPackagingCheck
                value={problematicSelected}
                onChange={setProblematicSelected}
              />
              <MaterialType value={materialData} onChange={setMaterialData} />
            </div>
          )}

          {/* ===== STEP 2 ===== */}
          {currentStep === 2 && (
            <PaperClassification
              value={paperClassification}
              onChange={setPaperClassification}
              onForceStepOne={handleGoBackToAssessment}
            />
          )}

          {/* ===== STEP 3 ===== */}
          {currentStep === 3 && (
            <PaperCollection
              value={paperCollection}
              onChange={setPaperCollection}
            />
          )}

          {/* ===== STEP 4 ===== */}
          {currentStep === 4 && (
            <SortationAssessment
              previousRamColor={
                paperCollection.status?.toUpperCase() || "GREEN"
              }
              value={sortationData}
              onChange={setSortationData}
              onPrevious={handleBack}
            />
          )}

          {/* ===== STEP 5 (NEW) ===== */}
          {currentStep === 5 && (
            <ReprocessingAssessment
              previousRamColor={sortationData?.ramColor || "GREEN"}
              value={reprocessingData}
              onChange={setReprocessingData}
            />
          )}
          {/* ===== STEP 6 ===== */}
          {currentStep === 6 && (
            <ApplicationAssessment
              previousRamColor={reprocessingData?.calculatedColor || "GREEN"}
              value={applicationData}
              onChange={setApplicationData}
            />
          )}
        </div>

        {/* ================= NAVIGATION BUTTONS ================= */}
        <div className="flex justify-between items-center pt-6">
          {/* BACK BUTTON */}
          {currentStep > 1 ? (
            <button
              onClick={handleBack}
              disabled={loading}
              className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 
            hover:bg-gray-100 transition font-medium disabled:opacity-50"
            >
              ← Back
            </button>
          ) : (
            <div />
          )}

          {/* CONTINUE / SUBMIT BUTTON */}
          <button
            onClick={handleContinue}
            disabled={
              loading || (currentStep === 2 && paperClassification?.blocked)
            }
            className={`px-10 py-3 rounded-xl font-semibold text-white 
          transition-all duration-300 shadow-sm
          ${
            loading || (currentStep === 2 && paperClassification?.blocked)
              ? "bg-gray-400 cursor-not-allowed"
              : currentStep === 5
                ? "bg-blue-600 hover:bg-blue-700 hover:shadow-md"
                : "bg-green-600 hover:bg-green-700 hover:shadow-md"
          }`}
          >
            {loading
              ? "Saving..."
              : currentStep === 6
                ? "Submit Assessment →"
                : "Continue →"}
          </button>
        </div>
      </div>

      {/* ================= RED CARD POPUP ================= */}
      <RedCardPopup
        open={showRedPopup}
        decision={redDecision}
        setDecision={setRedDecision}
        onClose={() => setShowRedPopup(false)}
        onNext={() => setShowRedPopup(false)}
        onSubmit={submitFromRedPopup}
      />

      {showConfirmPopup && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl animate-fadeIn">
            {/* ===== HEADER ===== */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h3 className="text-lg font-semibold text-gray-800">
                Confirm Proceed
              </h3>
              <button
                onClick={() => setShowConfirmPopup(false)}
                className="text-gray-400 hover:text-gray-600 transition"
              >
                ✕
              </button>
            </div>

            {/* ===== BODY ===== */}
            <div className="p-6 space-y-6">
              <div className="bg-gray-50 border rounded-xl p-5 text-sm text-gray-700 leading-relaxed">
                <h4 className="font-semibold text-gray-800 mb-3">
                  User Declaration
                </h4>

                <p className="mb-3">
                  I hereby declare that the information and data provided in
                  this survey are true, accurate, and complete to the best of my
                  knowledge. I confirm that the responses are based on verified
                  details of the product and its packaging components, and that
                  appropriate documentary evidence is available with the
                  Producer to support the same, if required for audit or
                  regulatory review purposes.
                </p>

                <p>
                  I understand that any misrepresentation or incorrect
                  information may affect the validity of the assessment and may
                  have regulatory implications.
                </p>

                {/* Checkbox */}
                <label className="flex items-start gap-3 mt-5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={declarationChecked}
                    onChange={(e) => setDeclarationChecked(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-green-600"
                  />
                  <span className="text-sm">
                    I confirm and accept the above declaration
                  </span>
                </label>
              </div>

              {/* ===== ACTIONS ===== */}
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setShowConfirmPopup(false)}
                  className="px-5 py-2.5 rounded-lg border text-gray-600 hover:bg-gray-100 transition font-medium"
                >
                  Cancel
                </button>

                <button
                  onClick={handleFinalSubmit}
                  disabled={!declarationChecked || loading}
                  className={`px-6 py-2.5 rounded-lg font-medium text-white transition-all duration-200
              ${
                !declarationChecked || loading
                  ? "bg-green-300 cursor-not-allowed"
                  : "bg-green-600 hover:bg-green-700 shadow-md"
              }`}
                >
                  {loading ? "Submitting..." : "Submit Assessment"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </>
  );
};

export default StartAssessment;
