import React, { useEffect, useState } from "react";
import axios from "axios";

/* ================= PROXY SAFE BASE ================= */
const API_BASE = "/api/ram";

const MaterialType = ({
  value = { materialType: null, weight: "" },
  onChange,
  productId,
  onSaved,
  autoSave = false,
}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  /* =====================================================
     FETCH MATERIAL TYPES
  ===================================================== */
  useEffect(() => {
    const fetchMaterials = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const config = token
          ? { headers: { Authorization: `Bearer ${token}` } }
          : {};

        const res = await axios.get(
          `${API_BASE}/material-types`,
          config
        );

        const payload = res?.data || {};

        const formatted = {
          title: payload.title || "Material Type",
          subtitle:
            payload.subtitle ||
            "Select the primary material used in packaging",
          materials: payload.materials || [],
        };

        setData(formatted);

        // ✅ Default select first material
        if (
          !value?.materialType &&
          formatted.materials.length > 0 &&
          onChange
        ) {
          onChange({
            materialType: formatted.materials[0].id,
            weight: value?.weight || "",
          });
        }
      } catch (err) {
        console.error("Material load error:", err);
        setError(
          err?.response?.data?.message ||
            "Failed to load material types"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMaterials();
  }, []);

  /* =====================================================
     SAVE TO BACKEND (AUTO SAVE)
  ===================================================== */
  const handleSave = async (selectedId) => {
    if (!autoSave || !productId) return;

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      const config = token
        ? { headers: { Authorization: `Bearer ${token}` } }
        : {};

      await axios.post(
        `${API_BASE}/save`,
        {
          productId,
          materialType: selectedId,
          currentStep: 1,
          snapshots: {
            material: data,
          },
        },
        config
      );

      if (onSaved) onSaved();
    } catch (err) {
      console.error("Material save error:", err);
    } finally {
      setSaving(false);
    }
  };

  /* =====================================================
     LOADING
  ===================================================== */
  if (loading) {
    return (
      <div className="mt-10 text-sm text-gray-500">
        Loading material types...
      </div>
    );
  }

  /* =====================================================
     ERROR
  ===================================================== */
  if (error) {
    return (
      <div className="mt-10 rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
        {error}
      </div>
    );
  }

  if (!data) return null;

  /* =====================================================
     UI
  ===================================================== */
  return (
    <div className="mt-10 space-y-8">
      {/* HEADER */}
      <div className="rounded-2xl bg-green-100 px-6 py-4 shadow-sm">
        <h2 className="flex items-center gap-3 text-lg font-semibold text-green-900">
          <span className="h-4 w-4 rotate-45 border-2 border-green-700" />
          {data.title}
        </h2>
      </div>

      <p className="text-sm font-medium text-gray-700">
        {data.subtitle}
      </p>

      {/* MATERIAL GRID */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.materials.map((item) => {
          const active = value?.materialType === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onChange?.({
                  ...value,
                  materialType: item.id,
                });

                handleSave(item.id);
              }}
              className={`
                group relative rounded-2xl border p-8 text-center
                transition-all duration-300 ease-in-out
                ${
                  active
                    ? "border-green-500 bg-green-50 shadow-lg ring-2 ring-green-200"
                    : "border-gray-200 bg-white hover:bg-green-600 hover:border-green-600 hover:shadow-xl"
                }
              `}
            >
              {/* ICON */}
              <div
                className={`
                  mb-5 text-5xl transition-all duration-300
                  ${
                    active
                      ? "text-green-700"
                      : "text-gray-700 group-hover:text-white group-hover:scale-110"
                  }
                `}
              >
                {item.icon}
              </div>

              {/* TITLE */}
              <h3
                className={`
                  text-lg font-semibold transition-colors duration-300
                  ${
                    active
                      ? "text-green-800"
                      : "text-green-900 group-hover:text-white"
                  }
                `}
              >
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p
                className={`
                  mt-2 text-sm transition-colors duration-300
                  ${
                    active
                      ? "text-gray-600"
                      : "text-gray-600 group-hover:text-green-100"
                  }
                `}
              >
                {item.description}
              </p>

              {/* SELECTED DOT */}
              {active && (
                <div className="absolute top-4 right-4 h-3 w-3 rounded-full bg-green-600 shadow-md" />
              )}

              {/* SAVING */}
              {saving && active && (
                <div className="mt-4 text-xs text-green-600">
                  Saving...
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MaterialType;