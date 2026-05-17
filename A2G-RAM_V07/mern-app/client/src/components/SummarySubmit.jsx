import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";


const SummarySubmit = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);

  /* ================= FETCH ================= */
useEffect(() => {
  const fetchSummary = async () => {
    try {
      const token = localStorage.getItem("token");

      const config = token
        ? { headers: { Authorization: `Bearer ${token}` } }
        : {};

      const res = await axios.get(
        `/api/ram/get/${productId}`,
        config
      );

      setData(res?.data?.data || null);
    } catch (err) {
      console.error(
        "Summary Load Error:",
        err?.response?.data || err.message
      );
    }
  };

  if (productId) {
    fetchSummary();
  }
}, [productId]);

  if (!data) {
    return <div className="p-10 text-center text-lg">Loading summary...</div>;
  }

  /* ================= HELPERS ================= */

  const prettifyId = (id) => {
    if (!id) return "N/A";

    const map = {
      below40: "Below 40 mm",
      above40: "Above 40 mm",
      yes: "Yes",
      no: "No",
      none: "None",
      attachedUnder40mm: "Attached under 40 mm",
      attachedNot40: "Attached (Not 40 mm)",
      takebackYes: "Take back – Yes",
      takebackNo: "Take back – No",
      gt10: "Greater than 10%",
      lamination: "Lamination",
      wax: "Wax",
    };

    return (
      map[id] ||
      id
        .replace(/-/g, " ")
        .replace(/([A-Z])/g, " $1")
        .replace(/^./, (s) => s.toUpperCase())
    );
  };

  const formatAnswer = (value) => {
    if (!value) return "N/A";

    if (Array.isArray(value)) {
      return value.map((v) => v?.label || prettifyId(v?.id)).join(", ");
    }

    if (typeof value === "object") {
      return value.label || prettifyId(value.id);
    }

    return value;
  };

  /* ================= CLASSIFICATION ================= */

  const getClassification = (q) => {
    if (q?.calculatedColor) return q.calculatedColor;
    if (q?.answer?.isRed === true) return "RED";
    if (q?.answer?.isRed === false) return "GREEN";
    return "AMBER";
  };

  const finalStatus = data?.ramColor || "UNKNOWN";

  const badgeColor = {
    GREEN: "bg-green-600 text-white",
    AMBER: "bg-amber-500 text-white",
    RED: "bg-red-600 text-white",
    EXEMPT: "bg-blue-600 text-white",
    UNKNOWN: "bg-gray-500 text-white",
  };

  const ragDot = {
    GREEN: "bg-green-500",
    AMBER: "bg-amber-400",
    RED: "bg-red-500",
  };

  /* ================= EXPORT CSV ================= */

  const downloadExcel = () => {
    const rows = [
      ["Material Type", data.materialType || "N/A"],
      ["Classification", data.classificationType || "N/A"],
      ["Plastic %", data.plasticPercentage || "N/A"],
      ["RAM Exemptions", formatAnswer(data.ramExemptions?.answer)],
      ["Final RAG", finalStatus],
    ];

    const csv =
      "data:text/csv;charset=utf-8," +
      rows.map((r) => r.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csv);
    link.download = "assessment-summary.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  /* ================= TABLE DATA ================= */

  const sections = [
    { title: "Collection", data: data.collectionVariants },
    { title: "Sortation", data: data.sortationSnapshot },
    { title: "Reprocessing", data: data.reprocessingSnapshot },
    { title: "Application", data: data.applicationSnapshot },
  ];

  const tableRows = sections.flatMap((section) => {
    if (!section.data) return [];

    return Object.entries(section.data)
      .filter(([key, q]) => key.startsWith("q") && q?.question)
      .map(([key, q]) => {
        const classification = getClassification(q);

        return (
          <tr key={`${section.title}-${key}`} className="odd:bg-gray-50">
            <td className="px-3 py-2 border font-medium">
              {section.title}
            </td>
            <td className="px-3 py-2 border">
              {q.question}
            </td>
            <td className="px-3 py-2 border">
              {formatAnswer(q.answer)}
            </td>
            <td className="px-3 py-2 border text-center">
              <span
                className={`px-3 py-1 rounded text-xs font-semibold ${badgeColor[classification]}`}
              >
                {classification}
              </span>
            </td>
            <td className="px-3 py-2 border text-center">
              <span
                className={`px-3 py-1 rounded text-xs font-semibold ${badgeColor[finalStatus]}`}
              >
                {finalStatus}
              </span>
            </td>
          </tr>
        );
      });
  });

  /* ================= UI ================= */

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 print:bg-white">
      <div className="max-w-7xl mx-auto">

        {/* BACK */}
        <button
          onClick={() => navigate("/")}
          className="text-green-700 font-medium mb-4 hover:underline print:hidden"
        >
          ← Back to Home
        </button>

        {/* TITLE */}
        <h1 className="text-3xl font-bold text-center text-green-900 mb-6">
          Submitted Assessment Responses
        </h1>

        {/* DOWNLOAD */}
        <div className="flex justify-center gap-3 mb-6 print:hidden">
          <button
            onClick={downloadExcel}
            className="bg-green-600 text-white px-5 py-2 rounded-lg shadow hover:bg-green-700"
          >
            Download Excel (CSV)
          </button>
          <button
            onClick={() => window.print()}
            className="bg-red-600 text-white px-5 py-2 rounded-lg shadow hover:bg-red-700"
          >
            Download PDF
          </button>
        </div>

        {/* ================= GENERAL INFO ================= */}
        <div className="bg-white rounded-xl shadow p-6 mb-6">
          <h2 className="text-lg font-semibold text-green-800 mb-2">
            General Packaging Information
          </h2>

          <p className="text-sm text-green-700 mb-4">
            ✅ Congratulations! You have successfully completed the survey.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Final RAG Status</p>
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${badgeColor[finalStatus]}`}
              >
                {finalStatus}
              </span>
            </div>

            <div className="border rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">Name of the package</p>
              <p className="font-medium">
                {data.packageName || "N/A"}
              </p>
            </div>

            <div className="border rounded-lg p-4 md:col-span-2">
              <p className="text-xs text-gray-500 mb-1">RAM Exemptions</p>
              <p className="font-medium">
                {formatAnswer(data.ramExemptions?.answer)}
              </p>
            </div>
          </div>
        </div>

        {/* ================= RAG LEGEND ================= */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <p className="text-sm font-medium mb-3">
            The colour code of Green, Amber and Red denotes:
          </p>

          <div className="space-y-2 text-sm">
            <div className="flex gap-3">
              <span className={`w-3 h-3 mt-1 rounded-full ${ragDot.GREEN}`} />
              Green – Widely recyclable in the UK
            </div>
            <div className="flex gap-3">
              <span className={`w-3 h-3 mt-1 rounded-full ${ragDot.AMBER}`} />
              Amber – Requires specialist processing
            </div>
            <div className="flex gap-3">
              <span className={`w-3 h-3 mt-1 rounded-full ${ragDot.RED}`} />
              Red – Difficult or not recyclable
            </div>
          </div>
        </div>

        {/* ================= TABLE ================= */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-green-800 mb-4">
            Assessment Questions & Answers
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 text-xs">
              <thead className="bg-green-800 text-white">
                <tr>
                  <th className="px-3 py-2 border">Section</th>
                  <th className="px-3 py-2 border">Question</th>
                  <th className="px-3 py-2 border">Selected Answer</th>
                  <th className="px-3 py-2 border">Classification</th>
                  <th className="px-3 py-2 border">Current Status</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.length ? tableRows : (
                  <tr>
                    <td colSpan="5" className="text-center py-6 text-gray-400">
                      No assessment questions available
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default SummarySubmit;