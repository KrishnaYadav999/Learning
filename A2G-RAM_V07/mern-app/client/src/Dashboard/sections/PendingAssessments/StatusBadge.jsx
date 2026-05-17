import React from "react"; // ✅ REQUIRED for JSX

const STATUS_STYLES = {
  Pending: "bg-yellow-100 text-yellow-700",
  Assigned: "bg-orange-100 text-orange-600",
  Started: "bg-blue-100 text-blue-600",
  Completed: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-600",
};

const StatusBadge = ({ status }) => {
  const styles =
    STATUS_STYLES[status] || "bg-gray-100 text-gray-600";

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${styles}`}
    >
      {status || "Unknown"}
    </span>
  );
};

export default StatusBadge;
