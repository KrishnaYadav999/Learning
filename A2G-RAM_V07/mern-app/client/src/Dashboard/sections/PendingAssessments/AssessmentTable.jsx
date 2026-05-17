import React from "react"; // ✅ REQUIRED
import AssessmentRow from "./AssessmentRow";

/**
 * Table wrapper for Pending Assessments
 */
const AssessmentTable = ({
  rows = [],
  onProductInfo,
  onStatusInfo,
  onAssign,
  onStart,
  onDelete,
}) => {
  if (rows.length === 0) {
    return (
      <div className="p-6 text-center text-gray-400">
        No pending assessments
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        {/* TABLE HEADER */}
        <thead className="bg-gray-50 border-b">
          <tr className="text-gray-600 font-medium">
            <th className="px-4 py-3 text-left">#</th>
            <th className="px-4 py-3 text-left">Product Name</th>
            <th className="px-4 py-3 text-left">Component Name</th>
            <th className="px-4 py-3 text-left">Product Code</th>
            <th className="px-4 py-3 text-left">Component Code</th>
            <th className="px-4 py-3 text-left">Status</th>
            <th className="px-4 py-3 text-left">Actions</th>
          </tr>
        </thead>

        {/* TABLE BODY */}
        <tbody>
          {rows.map((row, index) => (
            <AssessmentRow
              key={row.assignmentId || row.componentId || index}
              row={row}
              index={index}
              onProductInfo={onProductInfo}
              onStatusInfo={onStatusInfo}
              onAssign={onAssign}
              onStart={onStart}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AssessmentTable;
