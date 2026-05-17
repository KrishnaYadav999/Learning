import React, { useState } from "react";
import { Info, X } from "lucide-react";

/* ================= TOOLTIP ================= */

const TooltipItem = ({ label, text }) => {
  return (
    <div className="relative group cursor-pointer flex items-center gap-2">
      <span className="text-blue-600">ℹ</span>

      <span className="text-green-700">{label}</span>

      {/* TOOLTIP */}
      <div
        className="absolute left-6 -top-2 translate-y-[-100%] w-72 
                   bg-gray-800 text-white text-sm p-4 rounded-lg shadow-xl
                   opacity-0 group-hover:opacity-100
                   transition duration-200 pointer-events-none z-50"
      >
        {text}
        <div className="absolute bottom-[-6px] left-6 w-3 h-3 bg-gray-800 rotate-45" />
      </div>
    </div>
  );
};

/* ================= MAIN ================= */

const IconPaperCollection = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* INFO ICON */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="text-green-600 hover:text-green-800"
      >
        <Info size={18} />
      </button>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white w-full max-w-lg rounded-xl shadow-xl relative">

            {/* HEADER */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="text-lg font-semibold text-gray-800">
                Take-back Scheme
              </h2>

              {/* ✅ UPDATED CLOSE BUTTON */}
              <button
                onClick={() => setOpen(false)}
                className="p-2 rounded-full transition 
                           hover:bg-green-600 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* BODY */}
            <div className="px-6 py-5 text-sm text-gray-700 space-y-4 max-h-[70vh] overflow-y-auto">

              <p className="font-medium">
                This protocol aligns with the OPRL Takeback Protocol to maintain
                consistency with industry labelling standards.
              </p>

              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Accessibility:</strong> Collection points must serve at
                  least 75% of the UK population.
                </li>

                <li>
                  <strong>No Conflict with Kerbside Collections:</strong> Must
                  not replace local recycling.
                </li>

                <li><strong>No Brand Restrictions</strong></li>
                <li><strong>No Purchase Necessary</strong></li>
                <li><strong>Traceability</strong></li>
              </ul>

              {/* TOOLTIP LIST */}
              <div className="space-y-3 pt-4">

                <TooltipItem
                  label="Accessibility Details"
                  text="Collection points must serve at least 75% of the UK population, considering travel distance and transport options, within a maximum 5-mile radius. Sites must be signposted, disability-inclusive, and accessible during business hours."
                />

                <TooltipItem
                  label="No Conflict with Kerbside Collections"
                  text="Schemes must not compete with or replace local kerbside recycling services."
                />

                <TooltipItem
                  label="No Brand Restrictions"
                  text="Packaging of similar format must be accepted regardless of brand."
                />

                <TooltipItem
                  label="No Purchase Necessary"
                  text="Users should not need proof of purchase."
                />

                <TooltipItem
                  label="Traceability"
                  text="Scheme must provide evidence of recycled material processing."
                />

              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default IconPaperCollection;
