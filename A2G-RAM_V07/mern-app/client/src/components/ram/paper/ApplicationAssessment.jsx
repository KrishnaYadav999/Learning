import React, { useState, useEffect, useMemo } from "react";
import { AlertTriangle } from "lucide-react";

const ApplicationAssessment = ({
  previousRamColor = "GREEN",
  value,
  onChange,
}) => {
  /* ================= BASE COLOR ================= */
  const baseColor = useMemo(() => {
    return typeof previousRamColor === "string"
      ? previousRamColor.toUpperCase()
      : "GREEN";
  }, [previousRamColor]);

  /* ================= STATE ================= */
  const [q1, setQ1] = useState("");
  const [q1_1, setQ1_1] = useState("");
  const [q2, setQ2] = useState("");
  const [q2_1, setQ2_1] = useState("");
  const [q3, setQ3] = useState("");
  const [q4, setQ4] = useState("");

  /* ================= LOAD EXISTING VALUE ================= */
useEffect(() => {
  if (!value) return;

  setQ1(value?.q1?.answer?.id || "");
  setQ1_1(value?.q1_1?.answer?.id || "");
  setQ2(value?.q2?.answer?.id || "");
  setQ2_1(value?.q2_1?.answer?.id || "");
  setQ3(value?.q3?.answer?.id || "");
  setQ4(value?.q4?.answer?.id || "");
}, [value]);
/* ================= CALCULATED COLOR ================= */
const calculatedColor = useMemo(() => {
  // ✅ Application step should NOT change overall RAM color
  // Always inherit previous step color (Step 5 / baseColor)

  return baseColor || "GREEN";
}, [baseColor]);

  /* ================= SNAPSHOT ================= */
 const snapshot = useMemo(() => {
  const data = {
    title: "Application – Recyclate Impact",
    calculatedColor,
  };

  if (q1) {
    data.q1 = {
      question: "Does the estimated non-paper content hinder recycling?",
      answer: { id: q1, isRed: q1 === "gt10" },
    };
  }

  if (q1_1) {
    data.q1_1 = {
      question: "Are test reports available proving no recycling impact?",
      answer: { id: q1_1, isRed: q1_1 === "no" },
    };
  }

  if (q2) {
    data.q2 = {
      question: "What adhesive or lamination is present?",
      answer: { id: q2, isRed: q2 === "lamination" },
    };
  }

  if (q2_1) {
    data.q2_1 = {
      question: "Are test reports available proving no recycling impact?",
      answer: { id: q2_1, isRed: q2_1 === "no" },
    };
  }

  if (q3) {
    data.q3 = {
      question: "What type of barrier coating is applied?",
      answer: { id: q3, isRed: q3 === "pvdc" },
    };
  }

  if (q4) {
    data.q4 = {
      question: "Is any metallisation used as a barrier layer?",
      answer: {
        id: q4,
        isRed: q4 === "direct" || q4 === "transfer",
      },
    };
  }

  return data;
}, [q1, q1_1, q2, q2_1, q3, q4, calculatedColor]);

  /* ================= SEND TO PARENT ================= */
useEffect(() => {
  if (!onChange) return;
  onChange(snapshot);
}, [snapshot, onChange]);

/* ================= BADGE COLOR LOGIC ================= */
const getBadgeColor = (question) => {
  switch (question) {
    case "q1":
      return q1 === "gt10" ? "amber" : "green";

    case "q1_1":
      return q1_1 === "no" ? "amber" : "green";

    case "q2":
      return q2 === "lamination" ? "amber" : "green";

    case "q2_1":
      return q2_1 === "no" ? "amber" : "green";

    case "q3":
      return q3 && q3 !== "none" ? "amber" : "green";

    case "q4":
      return q4 && q4 !== "none" ? "amber" : "green";

    default:
      return "green";
  }
};

  /* ================= QUESTION BADGE ================= */
  const Badge = ({ label, color = "green" }) => (
    <span
      className={`px-3 py-1 text-xs font-semibold rounded-md text-white ${
        color === "green"
          ? "bg-green-700"
          : color === "amber"
            ? "bg-yellow-500"
            : "bg-gray-400"
      }`}
    >
      {label}
    </span>
  );

  /* ================= UI ================= */
  return (
    <div className="space-y-6">
      {/* ================= NOTE ================= */}
      <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4 flex gap-3 text-sm text-yellow-800">
        <AlertTriangle size={18} className="mt-0.5" />
        <p>
          <strong>Note:</strong> The quality of reprocessing output
          ("recyclate") can be affected in standard paper milling facilities by
          some contaminating items.
        </p>
      </div>

      {/* ================= INITIAL STATUS ================= */}
      <div className="bg-white rounded-2xl p-8 shadow border text-center">
        <h3 className="text-xl font-semibold text-gray-700 mb-6">
          Initial Status
        </h3>

        <div
          className={`inline-flex items-center gap-3 px-8 py-4 rounded-full text-white font-semibold text-lg shadow-lg
        ${
          calculatedColor === "GREEN"
            ? "bg-green-600"
            : calculatedColor === "AMBER"
              ? "bg-yellow-500"
              : "bg-red-600"
        }`}
        >
          {calculatedColor === "GREEN" && "✅ Green"}
          {calculatedColor === "AMBER" && "⚠ Amber"}
          {calculatedColor === "RED" && "❌ Red"}
        </div>
      </div>

      {/* ================= APPLICATION ASSESSMENT ================= */}
      <div className="bg-[#f4f8f4] rounded-xl p-6 shadow-sm border">
        <div className="bg-green-200 rounded-lg px-5 py-4 mb-6 flex items-center gap-3">
          <div className="w-4 h-4 border-2 border-green-700 rotate-45" />
          <h2 className="text-green-900 font-semibold text-lg">
            Application Assessment
          </h2>
        </div>

        <div className="space-y-6">
          {/* Q1 */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Badge label="Q1" color={getBadgeColor("q1")} />
              <p className="font-medium">
                Does the estimated non-paper content hinder recycling?
              </p>
            </div>

            <select
              value={q1}
              onChange={(e) => {
                setQ1(e.target.value);
                setQ1_1("");
              }}
              className="w-full border rounded-lg px-4 py-3 bg-gray-50"
            >
              <option value="">Select an option</option>
              <option value="lt10">Less than 10%</option>
              <option value="gt10">Greater than 10% but less than 15%</option>
            </select>
          </div>

          {q1 === "gt10" && (
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge label="Q1.1" color={getBadgeColor("q1_1")} />
                <p className="font-medium">
                  Are test reports available to prove no recycling impact?
                </p>
              </div>

              <select
                value={q1_1}
                onChange={(e) => setQ1_1(e.target.value)}
                className="w-full border rounded-lg px-4 py-3 bg-gray-50"
              >
                <option value="">Select an option</option>
                <option value="yes">Yes – reports available</option>
                <option value="no">No – reports not available</option>
              </select>
            </div>
          )}

          {/* Q2 */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Badge label="Q2" color={getBadgeColor("q2")} />
              <p className="font-medium">
                What adhesive or lamination is present?
              </p>
            </div>

            <select
              value={q2}
              onChange={(e) => {
                setQ2(e.target.value);
                setQ2_1("");
              }}
              className="w-full border rounded-lg px-4 py-3 bg-gray-50"
            >
              <option value="">Select an option</option>
              <option value="none">
                No lamination or water-based adhesive
              </option>
              <option value="lamination">PET / mPET / PET-PE lamination</option>
            </select>
          </div>

          {q2 === "lamination" && (
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Badge label="Q2.1" color={getBadgeColor("q2_1")} />
                <p className="font-medium">
                  Are test reports available proving no recycling impact?
                </p>
              </div>

              <select
                value={q2_1}
                onChange={(e) => setQ2_1(e.target.value)}
                className="w-full border rounded-lg px-4 py-3 bg-gray-50"
              >
                <option value="">Select an option</option>
                <option value="yes">Yes – reports available</option>
                <option value="no">No – reports not available</option>
              </select>
            </div>
          )}

          {/* Q3 */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Badge label="Q3" color={getBadgeColor("q3")} />
              <p className="font-medium">
                What type of barrier coating is applied?
              </p>
            </div>

            <select
              value={q3}
              onChange={(e) => setQ3(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 bg-gray-50"
            >
              <option value="">Select an option</option>
              <option value="aluminium">Aluminium foil ≥6 microns</option>
              <option value="pvdc">pVDC or PVC polymer dispersion</option>
              <option value="wax">Wax dispersion coatings</option>
              <option value="none">None of the coating used</option>
            </select>
          </div>

          {/* Q4 */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Badge label="Q4" color={getBadgeColor("q4")} />
              <p className="font-medium">
                Is any metallisation used as a barrier layer?
              </p>
            </div>

            <select
              value={q4}
              onChange={(e) => setQ4(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 bg-gray-50"
            >
              <option value="">Select an option</option>
              <option value="direct">Direct Metallisation</option>
              <option value="transfer">Transfer Metallisation</option>
              <option value="none">No metallisation applied</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicationAssessment;
