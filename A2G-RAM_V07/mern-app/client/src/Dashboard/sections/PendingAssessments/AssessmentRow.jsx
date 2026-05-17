import React from "react"; // ✅ REQUIRED
import { FiInfo } from "react-icons/fi";

import ActionButtons from "./ActionButtons";
import StatusBadge from "./StatusBadge";

/**
 * Single row for Pending Assessments table
 */
const AssessmentRow = ({
  row,
  index,
  onProductInfo,
  onStatusInfo,
  onAssign,
  onStart,
  onDelete,
}) => {
  return (
    <tr className="border-b hover:bg-gray-50 transition">
      {/* INDEX */}
      <td className="px-4 py-3 text-gray-700">{index + 1}</td>

      {/* PRODUCT NAME */}
      <td className="px-4 py-3 font-medium text-gray-800 align-middle">
        {" "}
        <div className="flex items-center gap-2">
          {" "}
          {row.productName}{" "}
          <FiInfo
            title="View product details"
            className="text-blue-500 cursor-pointer hover:text-blue-600"
            onClick={() => onProductInfo(row)}
          />{" "}
        </div>{" "}
      </td>

      {/* COMPONENT NAME */}
      <td className="px-4 py-3 text-gray-700">{row.componentName}</td>

      {/* PRODUCT CODE */}
      <td className="px-4 py-3 text-gray-600">{row.productCode}</td>

      {/* COMPONENT CODE */}
      <td className="px-4 py-3 text-gray-600">{row.componentCode}</td>

      {/* STATUS */}
      <td className="px-4 py-3 align-middle">
        {" "}
        <div className="flex items-center gap-2">
          {" "}
          <StatusBadge status={row.status} />{" "}
          <FiInfo
            title="View status details"
            className="text-gray-400 cursor-pointer hover:text-gray-600"
            onClick={() => onStatusInfo(row)}
          />{" "}
        </div>{" "}
      </td>

      {/* ACTIONS */}
      <td className="px-4 py-3">
        <ActionButtons
          row={row}
          onStart={() => onStart(row)}
          onAssign={() => onAssign(row)}
          onDelete={() => onDelete(row)}
        />
      </td>
    </tr>
  );
};

export default AssessmentRow;
