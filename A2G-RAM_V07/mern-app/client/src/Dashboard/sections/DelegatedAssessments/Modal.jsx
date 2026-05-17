import React from "react";
import { FiX } from "react-icons/fi";

const Modal = ({ title, children, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      
      {/* Overlay click to close */}
      <div
        className="absolute inset-0"
        onClick={onClose}
      />

      {/* Modal box */}
      <div className="relative bg-white w-full max-w-lg rounded-2xl shadow-xl p-6 animate-fadeIn">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-4 border-b pb-3">
          <h3 className="text-lg font-semibold text-gray-800">
            {title}
          </h3>

          {/* X icon */}
          <button
            onClick={onClose}
            className="p-1 rounded-full text-gray-500 hover:text-green-600 hover:bg-green-50 transition"
          >
            <FiX size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-3 text-sm text-gray-700">
          {children}
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-green-600 text-white text-sm hover:bg-green-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
