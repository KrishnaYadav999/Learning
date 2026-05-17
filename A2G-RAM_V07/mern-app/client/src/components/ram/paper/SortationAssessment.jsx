import React, { useEffect, useMemo, useState } from "react";
import { AlertTriangle, XCircle } from "lucide-react";

const SortationAssessment = ({
  previousRamColor = "GREEN",
  value = {},
  onChange,
  onPrevious,
}) => {
  /* ================= STATE ================= */
  const [baseColor, setBaseColor] = useState("GREEN");
  const [q1, setQ1] = useState(value?.q1 || "");
  const [q2, setQ2] = useState(value?.q2 || "");
  const [q3, setQ3] = useState(value?.q3 || "");

  /* ================= INITIAL COLOR ================= */
  useEffect(() => {
    const safeColor =
      typeof previousRamColor === "string"
        ? previousRamColor.toUpperCase()
        : "GREEN";
    setBaseColor(safeColor);
  }, [previousRamColor]);

  /* ================= SYNC WITH PARENT VALUE ================= */
  useEffect(() => {
    if (!value) return;
    setQ1(value?.q1 || "");
    setQ2(value?.q2 || "");
    setQ3(value?.q3 || "");
  }, [value]);

  /* ================= DERIVED COLOR (SPEC LOGIC) ================= */
  const ramColor = useMemo(() => {
    const initial = baseColor || "GREEN";

    if (q1 === "gt40") return initial;

    if (q1 === "below40") {
      if (q2 === "attached-gt40") return initial;

      if (q2 === "attached-not40") {
        if (q3 === "takeback-yes") return "AMBER";
        if (q3 === "takeback-no") return "RED";
        return initial;
      }

      if (q2 === "not-attached") return "RED";
      return initial;
    }

    return initial;
  }, [q1, q2, q3, baseColor]);

  /* ================= SEND DATA TO PARENT ================= */
  useEffect(() => {
    if (!onChange) return;
    onChange({
      q1,
      q2,
      q3,
      ramColor,
    });
  }, [q1, q2, q3, ramColor, onChange]);

  /* ================= VALIDATION ================= */
  const isStepValid = useMemo(() => {
    if (!q1) return false;
    if (q1 === "gt40") return true;

    if (q1 === "below40") {
      if (!q2) return false;
      if (q2 === "attached-not40" && !q3) return false;
      return true;
    }

    return false;
  }, [q1, q2, q3]);

  /* ================= QUESTION BADGE COLORS ================= */

  /* ================= QUESTION BADGE COLORS ================= */

  // Default all GREEN
  let q1BadgeColor = "bg-green-600";
  let q2BadgeColor = "bg-green-600";
  let q3BadgeColor = "bg-green-600";

  // Q1
  if (q1 === "below40") {
    q1BadgeColor = "bg-red-600";
  }

  // Q2 (only evaluate if visible)
  if (q1 === "below40") {
    if (q2 === "attached-not40" || q2 === "not-attached") {
      q2BadgeColor = "bg-red-600";
    }
  }

  // Q3 (only evaluate if visible)
  if (q1 === "below40" && q2 === "attached-not40") {
    if (q3 === "takeback-no") {
      q3BadgeColor = "bg-red-600";
    }
    if (q3 === "takeback-yes") {
      q3BadgeColor = "bg-yellow-500"; // Amber
    }
  }
  /* ================= STATUS BADGE ================= */
  const StatusBadge = () => {
    const baseStyle =
      "inline-flex items-center gap-2 px-6 py-3 rounded-full text-white font-semibold shadow";

    switch (ramColor) {
      case "GREEN":
        return (
          <div className={`${baseStyle} bg-green-600`}>
            Current Status: Green
          </div>
        );

      case "AMBER":
        return (
          <div className={`${baseStyle} bg-yellow-500`}>
            <AlertTriangle size={18} />
            Current Status: Amber
          </div>
        );

      case "RED":
        return (
          <div className={`${baseStyle} bg-red-600`}>
            <XCircle size={18} />
            Current Status: Red
          </div>
        );

      default:
        return null;
    }
  };

  /* ================= UI ================= */
  return (
    <div className="bg-[#f4f8f4] p-6 rounded-2xl shadow-md">
      <div className="bg-white rounded-2xl p-10 shadow mb-8 text-center">
        <StatusBadge />
      </div>

      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold text-green-700 mb-6">
          ◇ Sortation Assessment
        </h2>

        {/* ================= Q1 ================= */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <span
              className={`text-white text-xs font-semibold px-3 py-1 rounded ${q1BadgeColor}`}
            >
              Q1
            </span>
            <p className="font-medium text-gray-800">
              Please specify the physical dimensions of the individual
              packaging or component?
            </p>
          </div>

          <select
            value={q1}
            onChange={(e) => {
              setQ1(e.target.value);
              setQ2("");
              setQ3("");
            }}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
          >
            <option value="">Select an option</option>
            <option value="gt40">
              At least 40mm in two dimensions
            </option>
            <option value="below40">
              No 40mm in any two dimensions
            </option>
          </select>
        </div>

        {/* ================= Q1.1 ================= */}
        {q1 === "below40" && (
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <span
                className={`text-white text-xs font-semibold px-3 py-1 rounded ${q2BadgeColor}`}
              >
                Q1.1
              </span>
              <p className="font-medium text-gray-800">
                Is the component attached to another component within the packaging unit?
              </p>
            </div>

            <select
              value={q2}
              onChange={(e) => {
                setQ2(e.target.value);
                setQ3("");
              }}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select an option</option>
              <option value="attached-gt40">
                Yes- The component is attached to another component, whereby the combined size is greater than 40mm in any two dimensions
              </option>
              <option value="attached-not40">
                Yes- The component is attached to another component, but the combined size is not 40mm in any two dimensions
              </option>
              <option value="not-attached">
                No- The component is not attached to another component
              </option>
            </select>
          </div>
        )}

        {/* ================= Q1.2 ================= */}
        {q1 === "below40" && q2 === "attached-not40" && (
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <span
                className={`text-white text-xs font-semibold px-3 py-1 rounded ${q3BadgeColor}`}
              >
                Q1.2
              </span>
              <p className="font-medium text-gray-800">
                Is there a dedicated take back scheme?
              </p>
            </div>

            <select
              value={q3}
              onChange={(e) => setQ3(e.target.value)}
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select an option</option>
              <option value="takeback-yes">
                Yes, Collected through a take-back scheme (protocol-compliant)
              </option>
              <option value="takeback-no">
                No – Not collected through any known or certified channel
              </option>
            </select>
          </div>
        )}

        {!isStepValid && (
          <div className="text-sm text-red-600">
            Please complete required fields before continuing.
          </div>
        )}

        <div className="flex justify-between mt-8">
          <button
            onClick={onPrevious}
            className="px-6 py-2 rounded-lg border border-green-600 text-green-700 hover:bg-green-50"
          >
            Previous Step
          </button>
        </div>
      </div>
    </div>
  );
};

export default SortationAssessment;