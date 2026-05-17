import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

/* ================= SAFE API BASE ================= */

const API_BASE =
  (typeof import.meta !== "undefined" &&
    import.meta.env &&
    import.meta.env.VITE_API_BASE) ||
  "";

/* ================= COMPONENT ================= */

const PaperClassification = ({ value = null, onChange, onForceStepOne }) => {
  const [data, setData] = useState(null);
  const [options, setOptions] = useState([]);

  const [selectedId, setSelectedId] = useState(value?.classification || null);
  const [plasticPercentage, setPlasticPercentage] = useState(
    value?.plasticPercentage || "",
  );

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ================= SYNC WITH PARENT ================= */

  useEffect(() => {
    if (value) {
      setSelectedId(value?.classification || null);
      setPlasticPercentage(value?.plasticPercentage || "");
    }
  }, [value]);

  /* ================= LOAD DATA ================= */

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        const token = localStorage.getItem("token");

        const res = await axios.get("/api/ram/classification-types", {
          headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        });

        const payload = res.data;

        setData(payload);

        if (Array.isArray(payload)) {
          setOptions(payload);
        } else if (Array.isArray(payload.options)) {
          setOptions(payload.options);
        } else {
          setOptions([]);
        }
      } catch (err) {
        console.error("Paper classification load failed", err);
        setError(
          err?.response?.data?.message ||
            "Failed to load paper classifications",
        );
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  /* ================= DERIVED ================= */

  const noneOption = useMemo(() => {
    return options.find((o) => o.label?.toLowerCase().includes("none"));
  }, [options]);

  const isNoneSelected =
    noneOption && selectedId === (noneOption._id || noneOption.id);

  const plasticThreshold = data?.plasticThreshold ?? 5;

  const showWarning =
    plasticPercentage !== "" && Number(plasticPercentage) > plasticThreshold;

  /* ================= HANDLERS ================= */

  const emitChange = (classification, plasticValue) => {
    if (onChange) {
      onChange({
        classification,
        plasticPercentage: plasticValue,
        blocked: Number(plasticValue) > plasticThreshold, // ⭐ continue disable
      });
    }
  };

  const handleSelect = (id) => {
    setSelectedId(id);
    emitChange(id, plasticPercentage);
  };

  const handlePlasticChange = (e) => {
    const val = e.target.value;
    setPlasticPercentage(val);
    emitChange(selectedId, val);
  };
  const handleGoBackToAssessment = () => {
    if (onForceStepOne) onForceStepOne();
  };
  /* ================= STATES ================= */

  if (loading) {
    return (
      <div className="mt-10 text-sm text-gray-500">
        Loading paper classifications...
      </div>
    );
  }

  if (error) {
    return <div className="mt-10 text-sm text-red-600">{error}</div>;
  }

  if (!options.length) {
    return (
      <div className="mt-10 text-sm text-gray-500">
        No classification data available
      </div>
    );
  }

  /* ================= UI ================= */

  return (
    <div className="mt-10 bg-white rounded-2xl border border-gray-200 shadow-sm">
      {/* ================= HEADER ================= */}
      <div className="bg-green-100 rounded-t-2xl px-8 py-6 text-center">
        <h2 className="text-2xl font-semibold text-green-900">
          {data?.title || "Classification Process"}
        </h2>

        <div className="mt-4 bg-yellow-50 border border-yellow-300 rounded-lg px-6 py-4 text-sm text-gray-700 max-w-4xl mx-auto text-left">
          The UK RAM V1.1 methodology evaluates recyclability across packaging
          end-of-life stages. It determines whether packaging can be recycled
          into new applications, replacing virgin materials.
        </div>
      </div>

      {/* ================= CONTENT ================= */}
      <div className="px-10 py-10 space-y-8">
        <h3 className="text-lg font-semibold text-gray-800">
          {data?.question ||
            "Which of the below best classifies your type of paper/board in packaging?"}
        </h3>

        <div className="bg-yellow-50 border border-yellow-300 rounded-lg px-5 py-4 text-sm text-gray-700">
          <strong>Note:</strong> Paper and board components should consist
          mainly of natural fibres.
        </div>

        {/* ================= OPTIONS GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {options.map((opt) => {
            const id = opt._id || opt.id;
            const active = selectedId === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                className={`relative text-left rounded-xl border p-6 transition-all duration-300
                  ${
                    active
                      ? "border-green-600 bg-green-50 shadow-md ring-2 ring-green-200"
                      : "border-gray-300 bg-gray-50 hover:border-green-500 hover:bg-green-50"
                  }`}
              >
                <h4 className="font-semibold text-gray-800">{opt.label}</h4>

                {opt.description && (
                  <p className="mt-2 text-sm text-gray-600">
                    {opt.description}
                  </p>
                )}

                {active && (
                  <div className="absolute top-4 right-4 h-4 w-4 rounded-full bg-green-600" />
                )}
              </button>
            );
          })}
        </div>

        {/* ================= PLASTIC INPUT ================= */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {data?.plasticQuestion ||
              "Please specify the plastic content in the packaging content (%)"}
          </label>

          <input
            type="number"
            min="0"
            max="100"
            value={plasticPercentage}
            onChange={handlePlasticChange}
            placeholder="Enter percentage weight"
            className={`w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-500 focus:border-green-500
              ${showWarning ? "border-red-400 bg-red-50" : "border-gray-300"}`}
          />

          {/* 🔴 ALERT WITH BUTTON */}
          {showWarning && (
            <div className="mt-4 bg-red-50 border border-red-300 rounded-lg p-5 space-y-3">
              <div className="text-red-700 text-sm font-medium">
                {data?.plasticWarning ||
                  `Plastic content exceeds ${plasticThreshold}% threshold.`}
              </div>

              <button
                type="button"
                onClick={handleGoBackToAssessment}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium shadow"
              >
                Go Back to Assessment
              </button>
            </div>
          )}
        </div>

        {/* Optional Success Message */}
        {isNoneSelected && (
          <div className="rounded-lg border border-green-300 bg-green-50 px-5 py-4 text-sm text-green-800">
            No special paper classification selected.
          </div>
        )}
      </div>
    </div>
  );
};

export default PaperClassification;
