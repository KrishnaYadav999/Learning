import React, { useState } from "react";
import { Plus, Info, X } from "lucide-react";
import ComponentRow from "./ComponentRow";

const ComponentsSection = ({ components, onAdd, onChange, onRemove }) => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <>
      {/* ================= Header ================= */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2 text-blue-700 font-semibold text-lg">
          Packaging / Component Breakdown

          {/* Info Icon */}
          <button
            type="button"
            onClick={() => setShowInfo(true)}
            className="opacity-70 hover:opacity-100 transition"
          >
            <Info size={16} />
          </button>
        </div>

        <button
          type="button"
          onClick={onAdd}
          className="
            bg-purple-600 hover:bg-purple-700
            text-white px-4 py-2 rounded-md
            flex items-center gap-2 text-sm
            transition-colors duration-200
          "
        >
          <Plus size={18} />
          Add Row
        </button>
      </div>

      {/* ================= Table ================= */}
      <div className="overflow-x-auto border rounded-lg max-h-[400px]">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-gray-50 sticky top-0 z-10">
            <tr className="text-gray-600">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Code</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Separable</th>
              <th className="p-2 border">Image</th>
              <th className="p-2 border">Weight</th>
              <th className="p-2 border">Cost</th>
              <th className="p-2 border">Sale</th>
              <th className="p-2 border">Volume</th>
              <th className="p-2 border">Supplier</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {components.length === 0 ? (
              <tr>
                <td
                  colSpan={12}
                  className="p-6 text-center text-gray-400 italic"
                >
                  No components added yet
                </td>
              </tr>
            ) : (
              components.map((row, index) => (
                <ComponentRow
                  key={row.code || index}
                  row={row}
                  index={index}
                  onChange={onChange}
                  onRemove={onRemove}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ================= Info Modal ================= */}
      {showInfo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowInfo(false)}
          />

          {/* Modal */}
          <div className="relative bg-white w-full max-w-md rounded-xl shadow-xl p-6 z-10">
            {/* Close */}
            <button
              onClick={() => setShowInfo(false)}
              className="absolute top-4 right-4 text-green-600 border border-green-500 rounded-md p-1 hover:bg-green-50"
            >
              <X size={16} />
            </button>

            <h3 className="text-lg font-semibold mb-4">
              Packaging or Component Breakdown
            </h3>

            <div className="text-sm text-gray-600 space-y-4 leading-relaxed">
              <p>
                <strong>Separability tab</strong> info during the product creation tab.
                Multi-material packaging can be constructed of assembled components
                of different materials.
              </p>

              <p>
                Where these components can be easily separated by hand, each component
                is to be assessed separately. Packaging items that are separated during
                product use, and are not able to be reassembled, must also be assessed
                separately (for example tear off strip, wine bottle cork).
              </p>

              <p>
                Multi-material packaging of assembled components of different materials
                which cannot be easily separated by hand or where one component is made
                of combination of materials should be assessed under the predominant
                material by weight.
              </p>

              <p>
                Where the material or a whole unit of packaging is not able to be defined
                as one of the material categories, that component is to be assessed within
                the <strong>"Other materials"</strong> packaging category.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ComponentsSection;
