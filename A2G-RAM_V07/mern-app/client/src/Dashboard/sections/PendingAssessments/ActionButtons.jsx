import React from "react";

/**
 * Action buttons for each assessment row
 *
 * Props:
 * row
 * onStart
 * onAssign
 * onDelete
 * loadingStart (optional)
 * loadingDelete (optional)
 */
const ActionButtons = ({
  row,
  onStart,
  onAssign,
  onDelete,
  loadingStart = false,
  loadingDelete = false,
}) => {
  const status = row?.status || "Pending";

  const isAssigned = status === "Assigned";
  const isStarted = status === "Started";
  const isCompleted = status === "Completed";

  // 🔐 delegated users should not see assign/delete
  const isDelegatedUser =
    JSON.parse(localStorage.getItem("user") || "{}")?.isDelegatedUser ===
    true;

  return (
    <div className="flex items-center gap-3 flex-wrap">
      {/* ================= START ================= */}
      <button
        type="button"
        disabled={!isAssigned || loadingStart}
        onClick={onStart}
        className={`px-4 py-2 rounded text-sm font-medium text-white transition
          ${
            !isAssigned || loadingStart
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-500 hover:bg-green-600"
          }`}
      >
        {loadingStart ? "Starting..." : isStarted ? "Started" : "Start"}
      </button>

      {/* ================= ASSIGN ================= */}
      {!isDelegatedUser && !isCompleted && (
        <button
          type="button"
          onClick={onAssign}
          className="px-4 py-2 rounded text-sm font-medium border border-blue-400 text-blue-600 transition hover:bg-blue-50"
        >
          Assign
        </button>
      )}

      {/* ================= DELETE ================= */}
      {!isDelegatedUser && !isCompleted && (
        <button
          type="button"
          disabled={loadingDelete}
          onClick={onDelete}
          className={`px-4 py-2 rounded text-sm font-medium text-white transition
            ${
              loadingDelete
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-red-500 hover:bg-red-600"
            }`}
        >
          {loadingDelete ? "Deleting..." : "Delete"}
        </button>
      )}

      {/* ================= COMPLETED BADGE ================= */}
      {isCompleted && (
        <span className="px-3 py-1 text-xs font-semibold rounded bg-green-100 text-green-700">
          Completed
        </span>
      )}
    </div>
  );
};

export default ActionButtons;
