import React, { useState } from "react";
import { FiDownload, FiFilter } from "react-icons/fi";
import { useDelegatedAssessments } from "./DelegatedAssessments/useDelegatedAssessments";
import SearchBox from "./DelegatedAssessments/SearchBox";
import DelegatedTable from "./DelegatedAssessments/DelegatedTable";
import Modal from "./DelegatedAssessments/Modal";

const DelegatedAssessments = () => {
  const { loading, filteredData, search, setSearch } =
    useDelegatedAssessments();

  const [productInfo, setProductInfo] = useState(null);
  const [delegationInfo, setDelegationInfo] = useState(null);

  // ===== CSV DOWNLOAD HELPER =====
  const downloadCSV = (data, fileName) => {
    if (!data || !data.length) return;

    const headers = Object.keys(data[0]);

    const rows = data.map((row) =>
      headers
        .map((key) => {
          const value = row[key];
          if (typeof value === "object" && value !== null) {
            return `"${JSON.stringify(value)}"`;
          }
          return `"${value ?? ""}"`;
        })
        .join(",")
    );

    const csvContent = [headers.join(","), ...rows].join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();

    URL.revokeObjectURL(url);
  };

  if (loading) {
    return <div className="p-10 text-center text-gray-500">Loading...</div>;
  }

  return (
    <div className="p-6">
      <div className="bg-white rounded-2xl shadow border overflow-hidden">
        
        {/* ===== Header ===== */}
        <div className="px-6 py-5 bg-gradient-to-r from-green-50 to-blue-50 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-green-900">
            Delegated Assessments
          </h2>

          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                downloadCSV(filteredData, "delegated_assessments_all.csv")
              }
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-500 text-white text-sm hover:bg-orange-600"
            >
              <FiDownload /> Download All
            </button>

            <button
              onClick={() =>
                downloadCSV(filteredData, "delegated_assessments_filtered.csv")
              }
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-400 text-white text-sm hover:bg-teal-500"
            >
              <FiFilter /> Download Filtered
            </button>
          </div>
        </div>

        {/* ===== Search ===== */}
        <div className="px-6 py-4 flex justify-end">
          <SearchBox value={search} onChange={setSearch} />
        </div>

        {/* ===== Table ===== */}
        <DelegatedTable
          data={filteredData}
          onProductInfo={setProductInfo}
          onDelegationInfo={setDelegationInfo}
        />

        {/* ===== Footer ===== */}
        <div className="px-6 py-4 flex items-center justify-between text-sm text-gray-500">
          <span>Showing page 1 of 1</span>
          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded border">‹</button>
            <button className="w-9 h-9 rounded bg-green-600 text-white">1</button>
            <button className="w-9 h-9 rounded border">›</button>
          </div>
        </div>
      </div>

      {/* ===== Product Details Modal ===== */}
      {productInfo && (
        <Modal title="Product Details" onClose={() => setProductInfo(null)}>
          <div className="space-y-2 text-sm">
            <p>
              <b>Product Code:</b>{" "}
              {productInfo.productId?.productCode || "—"}
            </p>

            <p>
              <b>Product Name:</b>{" "}
              {productInfo.productId?.productName || "—"}
            </p>

            <p>
              <b>Packaging Code:</b>{" "}
              {productInfo.componentCode || "—"}
            </p>

            <p>
              <b>Description:</b>{" "}
              {productInfo.productId?.components?.find(
                (c) => c.code === productInfo.componentCode
              )?.description || "—"}
            </p>
          </div>
        </Modal>
      )}

      {/* ===== Delegation Details Modal ===== */}
      {delegationInfo && (
        <Modal
          title="Delegation Details"
          onClose={() => setDelegationInfo(null)}
        >
          <div className="space-y-2 text-sm">
            <p>
              <b>Status:</b>{" "}
              {delegationInfo.status || "—"}
            </p>

            <p>
              <b>Delegated Name:</b>{" "}
              {delegationInfo.assignedTo?.name ||
               delegationInfo.assignedTo?.fullName ||
               "—"}
            </p>

            <p>
              <b>Delegated Email:</b>{" "}
              {delegationInfo.assignedTo?.email || "—"}
            </p>

            <p>
              <b>Delegated Phone:</b>{" "}
              {delegationInfo.assignedTo?.phone || "—"}
            </p>

            <p>
              <b>Assign Date:</b>{" "}
              {new Date(delegationInfo.createdAt).toLocaleDateString(
                "en-GB",
                {
                  day: "2-digit",
                  month: "long",
                  year: "numeric",
                }
              )}
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default DelegatedAssessments;
