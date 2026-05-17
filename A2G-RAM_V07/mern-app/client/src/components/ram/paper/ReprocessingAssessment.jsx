import React, { useState, useEffect, useMemo } from "react";
import {
  AlertTriangle,
  XCircle,
  Package,
  Feather,
  Droplets,
  Ban,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const ReprocessingAssessment = ({
  previousRamColor = "GREEN",
  value,
  onChange,
}) => {
  const navigate = useNavigate();

  /* ================= BASE COLOR (FROM STEP 4) ================= */
  const baseColor =
    typeof previousRamColor === "string"
      ? previousRamColor.toUpperCase()
      : "GREEN";
  /* ================= STATE ================= */
  const [q1, setQ1] = useState("");
  const [q2, setQ2] = useState("");
  const [q21, setQ21] = useState("");
  const [q3, setQ3] = useState("");
  /* ================= LOAD EXISTING DATA (EDIT MODE) ================= */
  useEffect(() => {
    if (!value?.q1) return;

    setQ1((prev) => prev || value?.q1?.answer?.id || "");
    setQ2((prev) => prev || value?.q2?.answer?.[0]?.id || "");
    setQ21((prev) => prev || value?.q3?.answer?.id || "");
    setQ3((prev) => prev || value?.q4?.answer?.[0]?.id || "");
  }, [value]);

  /* ================= DERIVED FINAL COLOR (LIKE STEP 4) ================= */
  const calculatedColor = useMemo(() => {
    const initial = baseColor || "GREEN";

    // Q1
    if (q1 === "gt15") return "RED";

    if (q1 === "lt15") {
      // Q2
      if (!q2) return initial;

      if (q2 === "none") return initial;

      // If additive present
      if (q21 === "no") return "RED";

      if (q21 === "yes") {
        if (!q3) return initial;
        if (q3 === "none") return initial;
        return "RED";
      }

      return initial;
    }

    return initial;
  }, [q1, q2, q21, q3, baseColor]);

  /* ================= SEND DATA TO PARENT ================= */
  useEffect(() => {
    if (!onChange) return;

    const snapshot = {
      title: "Reprocessing Compatibility",

      q1: q1
        ? {
            question: "What is the estimated non-paper content by weight?",
            answer: { id: q1, isRed: q1 === "gt15" },
          }
        : null,

      q2: q2
        ? {
            question: "Whether any high-risk additives are present?",
            answer:
              q2 === "none"
                ? [{ id: "none", isRed: false }]
                : [{ id: q2, isRed: true }],
          }
        : null,

      q3:
        q2 && q2 !== "none"
          ? {
              question: "Is this material removable during reprocessing?",
              answer: { id: q21 },
            }
          : null,

      q4: q3
        ? {
            question: "Does the component contain risky materials?",
            answer:
              q3 === "none"
                ? [{ id: "none", isRed: false }]
                : [{ id: q3, isRed: true }],
          }
        : null,

      calculatedColor,
      recycledContent: 0,
    };

    onChange(snapshot);
  }, [q1, q2, q21, q3, calculatedColor]); // ❗ value dependency nahi
  /* ================= BADGE COLORS ================= */
  const q1Color = q1 === "gt15" ? "bg-red-600" : "bg-green-600";

  const q2Color = q2 && q2 !== "none" ? "bg-red-600" : "bg-green-600";

  const q21Color =
    q21 === "no"
      ? "bg-red-600"
      : q21 === "yes"
        ? "bg-green-600"
        : "bg-green-600";

  const q3Color = q3 && q3 !== "none" ? "bg-red-600" : "bg-green-600";

  /* ================= STATUS BADGE ================= */
  const StatusBadge = () => {
    const base =
      "inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold shadow";

    switch (calculatedColor) {
      case "GREEN":
        return (
          <div className={`${base} bg-green-600`}>Current Status: Green</div>
        );

      case "AMBER":
        return (
          <div className={`${base} bg-yellow-500`}>
            <AlertTriangle size={18} />
            Current Status: Amber
          </div>
        );

      case "RED":
        return (
          <div className={`${base} bg-red-600`}>
            <XCircle size={18} />
            Current Status: Red
          </div>
        );

      default:
        return null;
    }
  };

  /* ================= OPTION CARD ================= */
  const OptionCard = ({ label, value, selected, onClick, icon }) => (
    <div
      onClick={onClick}
      className={`cursor-pointer border rounded-xl p-4 transition shadow-sm
      ${selected ? "border-green-600 bg-green-50" : "hover:border-green-400"}`}
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
          {icon}
        </div>
        <div>
          <p className="font-medium text-sm">{label}</p>
        </div>
      </div>
    </div>
  );

  /* ================= UI ================= */
  return (
    <div className="bg-[#f4f8f4] p-6 rounded-2xl shadow-md">
      {/* STATUS SECTION */}
      <div className="bg-white rounded-2xl p-10 shadow mb-8 text-center">
        <StatusBadge />
      </div>

      {/* MAIN CONTENT */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold text-green-700 mb-6">
          ◇ Reprocessing Compatibility Assessment
        </h2>

        {/* ================= Q1 ================= */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span
              className={`text-white text-xs font-semibold px-3 py-1 rounded ${q1Color}`}
            >
              Q1
            </span>
            <p className="font-medium">
              What is the estimated non-paper content by weight?
            </p>
          </div>

          <div className="bg-yellow-50 border border-yellow-300 text-yellow-800 p-3 rounded mb-4 text-sm">
            ⚠ Paper and board reprocessing can be impacted by contaminating
            items.
          </div>

          <select
            value={q1}
            onChange={(e) => {
              setQ1(e.target.value);
              setQ2("");
              setQ21("");
              setQ3("");
            }}
            className="w-full border rounded-lg px-4 py-2"
          >
            <option value="">Select percentage</option>
            <option value="lt15">15% or less</option>
            <option value="gt15">More than 15%</option>
          </select>
        </div>

        {/* IMPORTANT NOTE */}
        {q1 === "gt15" && (
          <div className="bg-blue-50 border p-5 rounded-lg flex justify-between items-center mb-8">
            <div>
              <p className="font-semibold text-blue-700 mb-2">
                Important Note:
              </p>
              <p className="text-sm">
                If non-paper content is greater than 15%, complete Fibre-based
                material assessment.
              </p>
            </div>
            <button
              onClick={() => navigate("/material")}
              className="bg-green-600 text-white px-6 py-2 rounded-lg"
            >
              Go to Fibre Material
            </button>
          </div>
        )}

        {/* ================= Q2 ================= */}
        {q1 === "lt15" && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <span
                className={`text-white text-xs font-semibold px-3 py-1 rounded ${q2Color}`}
              >
                Q2
              </span>
              <p className="font-medium">
                Whether any of the following high-risk additives are present in
                the packaging component?
              </p>
            </div>

            <div className="flex flex-wrap gap-6 items-center pl-10">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="q2"
                  value="urea_formaldehyde"
                  checked={q2 === "urea_formaldehyde"}
                  onChange={(e) => setQ2(e.target.value)}
                  className="w-4 h-4 accent-green-600"
                />
                <span className="text-sm">urea/formaldehyde</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="q2"
                  value="urea_melamine"
                  checked={q2 === "urea_melamine"}
                  onChange={(e) => setQ2(e.target.value)}
                  className="w-4 h-4 accent-green-600"
                />
                <span className="text-sm">urea/melamine</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="q2"
                  value="none"
                  checked={q2 === "none"}
                  onChange={(e) => setQ2(e.target.value)}
                  className="w-4 h-4 accent-green-600"
                />
                <span className="text-sm">
                  None of these additives are used
                </span>
              </label>
            </div>
          </div>
        )}

        {/* ================= Q2.1 ================= */}
        {q2 && q2 !== "none" && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-2">
              <span
                className={`text-white text-xs font-semibold px-3 py-1 rounded ${q21Color}`}
              >
                Q2.1
              </span>
              <p>Is this material removable during reprocessing?</p>
            </div>

            <select
              value={q21}
              onChange={(e) => setQ21(e.target.value)}
              className="w-full border rounded-lg px-4 py-2"
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>
        )}

        {/* ================= Q3 ================= */}
        {(q2 === "none" || (q2 && q21 === "yes")) && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span
                className={`text-white text-xs font-semibold px-3 py-1 rounded ${q3Color}`}
              >
                Q3
              </span>
              <p>Does the component contain any of the following materials?</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <OptionCard
                label="Glass or carbon fibres"
                selected={q3 === "glass"}
                onClick={() => setQ3("glass")}
                icon={<Feather size={20} />}
              />
              <OptionCard
                label="Two-sided wax coating"
                selected={q3 === "wax"}
                onClick={() => setQ3("wax")}
                icon={<Droplets size={20} />}
              />
              <OptionCard
                label="Siliconising agents used in label paper"
                selected={q3 === "silicon"}
                onClick={() => setQ3("silicon")}
                icon={<Package size={20} />}
              />
              <OptionCard
                label="None of the above"
                selected={q3 === "none"}
                onClick={() => setQ3("none")}
                icon={<Ban size={20} />}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReprocessingAssessment;
