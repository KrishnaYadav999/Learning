import React from "react"; // ✅ REQUIRED

const InfoItem = ({ label, value }) => {
  return (
    <div className="space-y-0.5">
      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
        {label}
      </p>

      <p className="text-sm font-semibold text-gray-800 break-words">
        {value !== null && value !== undefined && value !== ""
          ? value
          : "-"}
      </p>
    </div>
  );
};

export default InfoItem;
