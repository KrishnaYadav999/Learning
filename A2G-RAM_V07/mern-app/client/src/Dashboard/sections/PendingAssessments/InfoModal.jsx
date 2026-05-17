import React from "react"; // ✅ REQUIRED
import { FiX } from "react-icons/fi";

const InfoModal = ({ title, onClose, children }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      {/* Overlay click close */}
      <div
        className="absolute inset-0"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-md rounded-xl bg-white p-6 shadow-xl animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full p-1 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
        >
          <FiX size={18} />
        </button>

        {/* Title */}
        <h3 className="mb-4 text-lg font-semibold text-green-700">
          {title}
        </h3>

        {/* Content */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          {children}
        </div>
      </div>
    </div>
  );
};

export default InfoModal;
