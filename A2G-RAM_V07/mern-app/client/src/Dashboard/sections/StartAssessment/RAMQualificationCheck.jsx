import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/ram";

const RAMQualificationCheck = ({
  value = [],
  onChange,
  productId,
  autoSave = true,
  currentStep = 1,
}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  // ================= LOAD DATA =================
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await axios.get(
          `${API_BASE}/ram-exemptions`
        );

        const payload = res.data || {};

        setData({
          title: payload.title || "RAM Qualification Check",
          question:
            payload.question ||
            "Select applicable exemptions",
          options: payload.options || [],
          messages: payload.messages || {
            warning: "An exemption has been selected.",
            success:
              "Your packaging may qualify under RAM exemption.",
          },
        });
      } catch (err) {
        console.error("RAM exemptions load failed", err);
        setError("Failed to load RAM exemptions");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const selected = value || [];

  // ================= FIND NONE OPTION =================
  const noneOption = useMemo(() => {
    if (!data?.options) return null;
    return data.options.find((o) =>
      o.label?.toLowerCase().includes("none")
    );
  }, [data]);

  const isNoneSelected =
    noneOption &&
    selected.some((o) => o.id === noneOption.id);

  const hasExemption =
    selected.some((o) => o.isExemption) &&
    !isNoneSelected;

  // ================= SAVE TO BACKEND =================
  const handleSave = async (updatedSelection) => {
    if (!autoSave || !productId) return;

    try {
      setSaving(true);

      await axios.post(`${API_BASE}/save`, {
        productId,
        ramExemptions: updatedSelection,
        currentStep,
        snapshots: {
          exemption: {
            title: data?.title,
            question: data?.question,
            code: "RAM_EXEMPTION",
          },
        },

      });
    } catch (err) {
      console.error("Exemption save error", err);
    } finally {
      setSaving(false);
    }
  };

  // ================= TOGGLE LOGIC =================
  const toggleOption = (opt) => {
    if (!onChange) return;

    let updatedSelection = [];

    // If NONE clicked → override everything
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

  // ================= STATES =================
  if (loading) {
    return (
      <div className="mt-10 text-sm text-gray-500">
        Loading RAM exemptions...
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="mt-10 text-sm text-red-600">
        {error || "No data available"}
      </div>
    );
  }

  // ================= UI =================
  return (
    <div className="mt-10 space-y-6">
      {/* ================= HEADER ================= */}
      <div className="rounded-xl border border-green-200 bg-green-50 px-6 py-8 text-center">
        <h1 className="text-2xl font-semibold text-green-800">
          {data.title}
        </h1>
        <p className="mt-2 text-sm text-green-700">
          Please provide information about your packaging material
        </p>
      </div>

      {/* ================= EXEMPTION CARD ================= */}
      <div className="rounded-xl border border-green-200 bg-white shadow-sm">
        <div className="rounded-t-xl bg-green-100 px-5 py-3 font-semibold text-green-800">
          RAM Exemption
        </div>

        <div className="space-y-3 px-6 py-5">
          <p className="text-sm font-medium text-gray-800">
            {data.question}
          </p>

          {data.options.map((opt) => {
            const checked = selected.some(
              (o) => o.id === opt.id
            );

            return (
              <label
                key={opt.id}
                className="flex cursor-pointer items-start gap-3 text-sm"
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
      </div>

      {/* ================= WARNING ================= */}
      <div
        className={`overflow-hidden transition-all duration-500 ${hasExemption
            ? "max-h-40 opacity-100"
            : "max-h-0 opacity-0"
          }`}
      >
        <div className="rounded-lg border border-yellow-300 bg-yellow-50 px-5 py-4 text-sm text-yellow-800">
          ⚠️ {data.messages.warning}
        </div>
      </div>

      {/* ================= SUCCESS ================= */}
      <div
        className={`overflow-hidden transition-all duration-500 ${isNoneSelected
            ? "max-h-40 opacity-100"
            : "max-h-0 opacity-0"
          }`}
      >
        <div className="rounded-lg border border-green-300 bg-green-50 px-5 py-4 text-sm text-green-800">
          ✅ {data.messages.success}
        </div>
      </div>

      {/* ================= SAVING INDICATOR ================= */}
      {saving && (
        <div className="text-xs text-green-600">
          Saving...
        </div>
      )}

      {/* ================= DEBUG ================= */}
      <div className="text-xs text-gray-400">
        Selected IDs:{" "}
        {selected.length > 0
          ? selected.map((s) => s.id).join(", ")
          : "none"}
      </div>
    </div>
  );
};

export default RAMQualificationCheck;