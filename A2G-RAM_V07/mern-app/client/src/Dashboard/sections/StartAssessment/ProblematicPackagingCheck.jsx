import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";


const ProblematicPackagingCheck = ({
  value = [],
  onChange,
  productId,
  autoSave = false,
  onSaved,
}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  /* =====================================================
     LOAD DATA
  ===================================================== */
 useEffect(() => {
  const load = async () => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("token");

      const config = token
        ? { headers: { Authorization: `Bearer ${token}` } }
        : {};

      const res = await axios.get(
        "/api/ram/problematic-packaging", // ✅ proxy-safe
        config
      );

      setData(res?.data || null);
    } catch (err) {
      console.error("Problematic packaging load failed", err);

      setError(
        err?.response?.data?.message ||
        "Failed to load packaging options"
      );
    } finally {
      setLoading(false);
    }
  };

  load();
}, []);
  /* =====================================================
     DERIVED STATE
  ===================================================== */
  const selected = value || [];

  const noneOption = useMemo(() => {
    if (!data?.options) return null;
    return data.options.find((o) =>
      o.label.toLowerCase().includes("none")
    );
  }, [data]);

  const isNoneSelected =
    noneOption &&
    selected.some((o) => o.id === noneOption.id);

  const hasProblematic =
    selected.some((o) => o.isProblematic);

  const isRed = hasProblematic && !isNoneSelected;

  /* =====================================================
     SAVE TO BACKEND (optional)
  ===================================================== */
 const handleSave = async (updatedSelection) => {
  if (!autoSave || !productId) return;

  try {
    setSaving(true);

    const token = localStorage.getItem("token");

    const config = token
      ? { headers: { Authorization: `Bearer ${token}` } }
      : {};

    await axios.post(
      "/api/ram/save", // ✅ proxy-safe (no localhost)
      {
        productId,
        problematicPackaging: updatedSelection,
        currentStep: 1,
        snapshots: {
          problematic: {
            title: data?.title,
            question: data?.question,
            code: data?.code || "PROBLEMATIC_PACKAGING",
          },
        },
      },
      config
    );

    onSaved?.(); // ✅ cleaner call
  } catch (err) {
    console.error("Save error:", err);

    // better debug
    console.error(
      "Server error:",
      err?.response?.data || err.message
    );
  } finally {
    setSaving(false);
  }
};
  /* =====================================================
     TOGGLE OPTION
  ===================================================== */
  const toggleOption = (opt) => {
    if (!onChange) return;

    let updatedSelection = [];

    // If NONE selected → override everything
    if (noneOption && opt.id === noneOption.id) {
      updatedSelection = [opt];
    } else {
      const withoutNone = noneOption
        ? selected.filter((x) => x.id !== noneOption.id)
        : selected;

      const alreadySelected = withoutNone.some(
        (x) => x.id === opt.id
      );

      if (alreadySelected) {
        updatedSelection = withoutNone.filter(
          (x) => x.id !== opt.id
        );
      } else {
        updatedSelection = [...withoutNone, opt];
      }
    }

    onChange(updatedSelection);
    handleSave(updatedSelection);
  };

  /* =====================================================
     STATES
  ===================================================== */
  if (loading) {
    return (
      <div className="mt-10 text-sm text-gray-500">
        Loading problematic packaging options...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="mt-10 text-sm text-red-600">
        {error || "No data"}
      </div>
    );
  }

  /* =====================================================
     UI
  ===================================================== */
  return (
    <div className="mt-10 space-y-6">

      {/* Header */}
      <div className="flex items-center gap-3 rounded-xl bg-green-100 px-6 py-4 text-green-900">
        <div className="h-4 w-4 rotate-45 border-2 border-green-700" />
        <h2 className="text-lg font-semibold">
          {data.title}
        </h2>
      </div>

      {/* Question */}
      <div className="space-y-4">
        <p className="text-sm font-medium text-gray-800">
          {data.question}
        </p>

        {data.options?.map((opt) => {
          const checked = selected.some(
            (o) => o.id === opt.id
          );

          return (
            <label
              key={opt.id}
              className="flex items-start gap-3 text-sm cursor-pointer"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleOption(opt)}
                className="mt-1 h-4 w-4 rounded border-green-500 text-green-600 focus:ring-green-500"
              />
              <span>{opt.label}</span>
            </label>
          );
        })}
      </div>

      {/* 🔴 RED Alert */}
      <div
        className={`overflow-hidden transition-all duration-500 ${isRed ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="rounded-lg border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-700 flex items-center gap-2">
          <span className="text-lg">⚠️</span>
          <span>
            <strong>UK RAM 2025:</strong>{" "}
            <strong className="text-red-600">🔴 RED</strong> —{" "}
            {data?.result?.redMessage ||
              "Problematic packaging selected"}
          </span>
        </div>
      </div>

      {/* Saving Indicator */}
      {saving && (
        <div className="text-xs text-green-600">
          Saving...
        </div>
      )}

      {/* Debug */}
      <div className="text-xs text-gray-400">
        Selected IDs:{" "}
        {selected.length > 0
          ? selected.map((s) => s.id).join(", ")
          : "none"}
      </div>

    </div>
  );
};

export default ProblematicPackagingCheck;