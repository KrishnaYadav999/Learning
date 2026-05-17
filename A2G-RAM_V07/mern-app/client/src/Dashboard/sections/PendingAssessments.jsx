import React from "react";

/* =========================
   COMPONENTS
========================= */
import AssessmentTable from "../sections/PendingAssessments/AssessmentTable";
import AssignModal from "../sections/PendingAssign/AssignModal";
import StatusBadge from "../sections/PendingAssessments/StatusBadge";

import Header from "../sections/PendingAssessments/Header";
import Pagination from "../sections/PendingAssessments/Pagination";
import InfoModal from "../sections/PendingAssessments/InfoModal";
import InfoItem from "../sections/PendingAssessments/InfoItem";

/* =========================
   HOOKS
========================= */
import { usePendingAssessments } from "../sections/PendingAssessments/usePendingAssessments";
import { useDelegatedPendingAssessments } from "../sections/PendingAssessments/useDelegatedPendingAssessments";

const PendingAssessments = () => {
  /* =========================
     USER ROLE CHECK
  ========================= */
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isDelegatedUser = user?.isDelegatedUser === true;

  /* =========================
     HOOK SWITCH
  ========================= */
  const hook = isDelegatedUser
    ? useDelegatedPendingAssessments
    : usePendingAssessments;

  const {
    loading,
    paginatedRows,

    search,
    setSearch,

    page,
    setPage,
    totalPages,

    productModal,
    setProductModal,

    statusModal,
    setStatusModal,

    assignRow,
    setAssignRow,

    handleAssigned,
    handleDelete,
    handleStart,

    refresh,
  } = hook();

  /* =========================
     LOADING STATE
  ========================= */
  if (loading) {
    return (
      <div className="p-6 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500 text-sm animate-pulse">
          Loading assessments...
        </div>
      </div>
    );
  }

  /* =========================
     EMPTY STATE
  ========================= */
  const isEmpty = paginatedRows.length === 0;

  /* =========================
     RENDER
  ========================= */
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-xl shadow-md overflow-hidden">

        {/* HEADER */}
        <Header
          search={search}
          setSearch={setSearch}
          onRefresh={refresh}
        />

        {/* TABLE / EMPTY */}
        {isEmpty ? (
          <div className="p-10 text-center text-gray-500 text-sm">
            No pending assessments found
          </div>
        ) : (
          <AssessmentTable
            rows={paginatedRows}
            onProductInfo={setProductModal}
            onStatusInfo={setStatusModal}
            onAssign={isDelegatedUser ? null : setAssignRow}
            onStart={handleStart}
            onDelete={handleDelete}
          />
        )}

        {/* PAGINATION */}
        {!isEmpty && (
          <Pagination
            page={page}
            totalPages={totalPages}
            setPage={setPage}
          />
        )}
      </div>

      {/* =========================
         ASSIGN MODAL
         (internal users only)
      ========================= */}
      {!isDelegatedUser && assignRow && (
        <AssignModal
          row={assignRow}
          onClose={() => setAssignRow(null)}
          onAssigned={(assignmentId) => {
            handleAssigned(assignmentId);
            setAssignRow(null);
          }}
        />
      )}

      {/* =========================
         PRODUCT INFO MODAL
      ========================= */}
      {productModal && (
        <InfoModal
          title="Product Information"
          onClose={() => setProductModal(null)}
        >
          <InfoItem label="Product Name" value={productModal.productName} />
          <InfoItem label="Product Code" value={productModal.productCode} />

          <InfoItem label="Component Name" value={productModal.componentName} />
          <InfoItem label="Component Code" value={productModal.componentCode} />
          <InfoItem label="Weight / Unit" value={productModal.weightPerUnit} />
          <InfoItem label="Cost / Unit" value={productModal.costPerUnit} />
          <InfoItem label="Sale / Unit" value={productModal.salePerUnit} />
          <InfoItem
            label="Volume / Year"
            value={productModal.volumeUnitPerYear}
          />

          <InfoItem label="Supplier Name" value={productModal.supplierName} />
          <InfoItem label="Supplier Email" value={productModal.email} />
        </InfoModal>
      )}

      {/* =========================
         STATUS MODAL
      ========================= */}
      {statusModal && (
        <InfoModal
          title="Status Details"
          onClose={() => setStatusModal(null)}
        >
          <InfoItem
            label="Status"
            value={<StatusBadge status={statusModal.status} />}
          />
          <InfoItem label="RAG Status" value={statusModal.ragStatus} />
        </InfoModal>
      )}
    </div>
  );
};

export default PendingAssessments;
