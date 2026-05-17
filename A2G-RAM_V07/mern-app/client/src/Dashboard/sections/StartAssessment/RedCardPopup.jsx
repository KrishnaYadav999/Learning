import React from "react";
import { FiX, FiAlertTriangle } from "react-icons/fi";

const RedCardPopup = ({
  open,
  onClose,
  onSubmit,
  onNext,
  decision,
  setDecision,
}) => {
  if (!open) return null;

  const canSubmit = decision === "submit";
  const canNext = decision === "next";

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center animate-fadeIn">
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl relative overflow-hidden">

        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-700 transition"
        >
          <FiX size={22} />
        </button>

        {/* HEADER */}
        <div className="px-6 py-5 border-b bg-red-50">
          <div className="flex items-center gap-3">
            <FiAlertTriangle className="text-red-600" size={22} />
            <h2 className="text-lg font-semibold text-gray-900">
              Confirm Proceed
            </h2>
          </div>
        </div>

        {/* BODY */}
        <div className="px-6 py-6 space-y-4 text-sm text-gray-700">
          <div className="p-4 rounded-lg bg-red-50 border border-red-200">
            <p>
              Current status is{" "}
              <span className="px-2 py-1 text-xs font-semibold bg-red-600 text-white rounded">
                RED
              </span>{" "}
              — material is <strong>not recyclable</strong> under current criteria.
            </p>
          </div>

          <p className="font-medium">
            Would you like to submit your assessment now?
          </p>

          {/* RADIO CARDS */}
          <div className="space-y-3 pt-2">

            {/* YES OPTION */}
            <label
              className={`flex gap-3 p-4 rounded-xl border cursor-pointer transition
              ${decision === "submit"
                ? "border-green-500 bg-green-50"
                : "border-gray-200 hover:border-gray-400"}`}
            >
              <input
                type="radio"
                name="decision"
                value="submit"
                checked={decision === "submit"}
                onChange={(e) => setDecision(e.target.value)}
                className="accent-green-600 mt-1"
              />
              <div>
                <p className="font-medium">
                  Yes, I want to Submit Assessment Now
                </p>
                <p className="text-xs text-gray-500">
                  Assessment will be finalized immediately
                </p>
              </div>
            </label>

            {/* NO OPTION */}
            <label
              className={`flex gap-3 p-4 rounded-xl border cursor-pointer transition
              ${decision === "next"
                ? "border-blue-500 bg-blue-50"
                : "border-gray-200 hover:border-gray-400"}`}
            >
              <input
                type="radio"
                name="decision"
                value="next"
                checked={decision === "next"}
                onChange={(e) => setDecision(e.target.value)}
                className="accent-blue-600 mt-1"
              />
              <div>
                <p className="font-medium">No, I want to proceed</p>
                <p className="text-xs text-gray-500">
                  Continue to next step instead of submitting
                </p>
              </div>
            </label>

          </div>
        </div>

        {/* FOOTER */}
        <div className="px-6 py-4 border-t flex justify-end gap-3 bg-gray-50">

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg border bg-white hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={onNext}
            disabled={!canNext}
            className={`px-5 py-2 rounded-lg text-white transition
              ${canNext
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-blue-300 cursor-not-allowed"}`}
          >
            Next Step
          </button>

          <button
            onClick={onSubmit}
            disabled={!canSubmit}
            className={`px-5 py-2 rounded-lg text-white transition
              ${canSubmit
                ? "bg-green-600 hover:bg-green-700"
                : "bg-green-300 cursor-not-allowed"}`}
          >
            Submit Assessment
          </button>

        </div>
      </div>
    </div>
  );
};

export default RedCardPopup;
