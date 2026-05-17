import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import IconPaperCollection from "../../../Dashboard/sections/StartAssessment/IconPaperCollection";



const PaperCollection = ({ value = {}, onChange }) => {
  const [data, setData] = useState(null);
  const [options, setOptions] = useState([]);
  const [takeBackOptions, setTakeBackOptions] = useState([]);

  const [selected, setSelected] = useState(value?.selected || []);
  const [takeBack, setTakeBack] = useState(value?.takeBack || "");

  /* ================= LOAD ================= */

useEffect(() => {
  const load = async () => {
    try {
      const token = localStorage.getItem("token");

      const config = token
        ? { headers: { Authorization: `Bearer ${token}` } }
        : {};

      const res = await axios.get(
        "/api/ram/paper-collection",
        config
      );

      const payload = res?.data || {};

      setData(payload);
      setOptions(Array.isArray(payload.options) ? payload.options : []);
      setTakeBackOptions(
        Array.isArray(payload.takeBackQuestion?.options)
          ? payload.takeBackQuestion.options
          : []
      );
    } catch (err) {
      console.error(
        "PaperCollection Load Error:",
        err?.response?.data || err.message
      );
    }
  };

  load();
}, []);

  /* ================= PREFILL ================= */

  useEffect(() => {
    if (value?.selected) setSelected(value.selected);
    if (value?.takeBack) setTakeBack(value.takeBack);
  }, [value]);

  /* ================= ENUM MAPPER ================= */

  const mapColorToEnum = (status) => {
    if (status === "green") return "GREEN";
    if (status === "amber") return "AMBER";
    if (status === "red") return "RED";
    return "UNKNOWN";
  };

  /* ================= LOGIC ================= */

  const noneId = useMemo(() => {
    return options.find((o) => o.isNone)?.id;
  }, [options]);

  const anyRed = useMemo(() => {
    return selected.some((id) => {
      const opt = options.find((o) => o.id === id);
      return opt?.isRed;
    });
  }, [selected, options]);

  const overallStatus = useMemo(() => {
    if (anyRed && takeBack === "takeback-no") return "red";
    if (anyRed && takeBack === "takeback-yes") return "amber";
    return "green";
  }, [anyRed, takeBack]);

  /* ================= SNAPSHOT BUILDER ================= */

  const snapshot = useMemo(() => {
    return {
      collection: {
        q1: {
          question: data?.question || "",
          answer: selected.map((id) => {
            const opt = options.find((o) => o.id === id);

            return {
              id: opt?.id,
              label: opt?.label,
              isRed: opt?.isRed || false,
            };
          }),
        },

        q1_1: takeBack
          ? {
              question: data?.takeBackQuestion?.question || "",
              answer: {
                id: takeBack,
                ramColor: mapColorToEnum(overallStatus),
              },
            }
          : null,
      },
    };
  }, [selected, takeBack, overallStatus, data, options]);

  /* ================= SYNC TO PARENT ================= */

  useEffect(() => {
    if (!onChange) return;

    onChange({
      selected,
      takeBack,
      status: overallStatus,
      ramColor: mapColorToEnum(overallStatus),
      snapshot,
    });
  }, [selected, takeBack, overallStatus, snapshot, onChange]);

  /* ================= HANDLERS ================= */

  const toggle = (id) => {
    let next = [...selected];

    if (id === noneId) {
      next = [noneId];
    } else {
      next = next.filter((x) => x !== noneId);

      if (next.includes(id)) {
        next = next.filter((x) => x !== id);
      } else {
        next.push(id);
      }
    }

    setSelected(next);

    const hasRed = next.some(
      (x) => options.find((o) => o.id === x)?.isRed
    );

    if (!hasRed) setTakeBack("");
  };

  /* ================= BADGE COLORS ================= */

  const q1BadgeColor = !selected.length
    ? "bg-green-600"
    : anyRed
    ? "bg-red-600"
    : "bg-green-600";

  const q11BadgeColor = !takeBack
    ? "bg-yellow-500"
    : takeBack === "takeback-no"
    ? "bg-red-600"
    : "bg-yellow-500"; // AMBER

  /* ================= UI STATUS ================= */

  const statusUI = {
    green: "bg-gradient-to-r from-green-400 to-green-600",
    amber: "bg-gradient-to-r from-yellow-400 to-yellow-600",
    red: "bg-gradient-to-r from-red-400 to-red-600",
  };

  if (!data) return null;

  return (
    <>
      {/* STATUS CARD */}
      <div className="bg-white rounded-xl border shadow-sm mb-6 overflow-hidden">
        <div className="bg-green-50 px-8 py-4 font-semibold text-green-900 border-b">
          Initial Status
        </div>

        <div className="flex justify-center items-center py-10">
          <div
            className={`px-8 py-3 rounded-full text-white font-semibold shadow-lg flex items-center gap-3 ${statusUI[overallStatus]}`}
          >
            ✔ Current Status: {overallStatus.toUpperCase()}
          </div>
        </div>
      </div>

      {/* MAIN CARD */}
      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <div className="bg-green-100 px-8 py-4 font-semibold text-green-900 border-b">
          ◇ Collection Assessment
        </div>

        <div className="px-10 py-8 space-y-6">
          {/* Q1 */}
          <div className="flex items-center gap-3">
            <span
              className={`text-white text-xs font-semibold px-3 py-1 rounded ${q1BadgeColor}`}
            >
              Q1
            </span>

            <h3 className="font-medium text-gray-800 flex items-center gap-2">
              {data.question}
              <IconPaperCollection />
            </h3>
          </div>

          {/* INFO */}
          <div className="bg-yellow-50 border border-yellow-300 rounded-lg px-6 py-4 text-sm text-gray-700">
            <strong className="text-yellow-700">Note:</strong>{" "}
            {data.infoText}
          </div>

          {/* OPTIONS */}
          <div className="space-y-3">
            {options.map((opt) => (
              <label
                key={opt.id}
                className="flex items-center gap-3 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(opt.id)}
                  onChange={() => toggle(opt.id)}
                  className="h-4 w-4 accent-green-600"
                />
                <span className="text-gray-800 text-sm">
                  {opt.label.replace(/^🟢|🔴|🟠/, "").trim()}
                </span>
              </label>
            ))}
          </div>

          {/* Q1.1 */}
          {anyRed && (
            <div className="pt-6 space-y-3">
              <div className="flex items-center gap-3">
                <span
                  className={`text-white text-xs font-semibold px-3 py-1 rounded ${q11BadgeColor}`}
                >
                  Q1.1
                </span>

                <h3 className="font-medium text-gray-800">
                  {data.takeBackQuestion?.question}
                </h3>
              </div>

              <select
                value={takeBack}
                onChange={(e) => setTakeBack(e.target.value)}
                className="w-full border border-green-500 rounded-lg px-4 py-2 focus:ring-1 focus:ring-green-500 outline-none"
              >
                <option value="">Select option</option>

                {takeBackOptions.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label.replace(/^🟢|🔴|🟠/, "").trim()}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default PaperCollection;
