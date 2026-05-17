import React from "react"; // ✅ REQUIRED
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Pagination = ({ page, totalPages, setPage }) => {
  const isFirst = page === 1;
  const isLast = page === totalPages || totalPages === 0;

  return (
    <div className="flex items-center justify-between border-t bg-white px-6 py-4">
      {/* Page Info */}
      <p className="text-sm text-gray-500">
        Showing page <span className="font-medium">{page}</span> of{" "}
        <span className="font-medium">{totalPages || 1}</span>
      </p>

      {/* Controls */}
      <div className="flex items-center gap-2">
        <button
          disabled={isFirst}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="flex items-center justify-center rounded border p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiChevronLeft />
        </button>

        <span className="rounded bg-green-600 px-3 py-1 text-sm font-medium text-white">
          {page}
        </span>

        <button
          disabled={isLast}
          onClick={() =>
            setPage((p) => Math.min(totalPages || 1, p + 1))
          }
          className="flex items-center justify-center rounded border p-2 text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
