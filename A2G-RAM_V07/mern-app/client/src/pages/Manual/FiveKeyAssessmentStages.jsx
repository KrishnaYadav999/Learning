import React from "react";

const FiveKeyAssessmentStages = () => {
  return (
    <section className="w-full flex justify-center px-4 py-24 bg-white">
      <div className="max-w-6xl w-full">

        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          The 5 Key Assessment Stages
        </h2>
        <div className="h-px bg-gray-200 mb-8" />

        {/* Intro */}
        <p className="text-gray-700 max-w-4xl mb-16 leading-relaxed">
          The recyclability analysis within A2G ORAT follows the official RAM
          v1.1 structure and is conducted in five key stages. Each stage
          evaluates a specific phase of a packaging component’s recyclability
          journey, from material composition to end-use.
        </p>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-5 top-0 h-full w-1 bg-green-200" />

          {/* STEP 1 */}
          <div className="relative flex gap-8 mb-14">
            <div className="flex-shrink-0 z-10">
              <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white shadow">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round"
                  className="w-6 h-6">
                  <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/>
                  <path d="M12 22V12"/>
                  <path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/>
                  <path d="m7.5 4.27 9 5.15"/>
                </svg>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md border-t-4 border-green-600 p-6 w-full">
              <p className="text-green-700 font-semibold mb-1">Step 1</p>
              <h3 className="text-xl font-bold mb-3">Classification</h3>
              <p className="text-gray-700 leading-relaxed">
                Enter basic information (product name, image, configuration)
                and classify all components based on material type, format, and
                structure. This ensures the packaging is within the scope of UK
                Packaging EPR and RAM v1.1.
              </p>
            </div>
          </div>

          {/* STEP 2 */}
          <div className="relative flex gap-8 mb-14">
            <div className="flex-shrink-0 z-10">
              <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white shadow">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round"
                  className="w-6 h-6">
                  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
                  <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                </svg>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md border-t-4 border-green-600 p-6 w-full">
              <p className="text-green-700 font-semibold mb-1">Step 2</p>
              <h3 className="text-xl font-bold mb-3">Collection</h3>
              <p className="text-gray-700 leading-relaxed">
                Assesses the most likely collection method in the UK (e.g.
                kerbside, limited/take-back schemes, or not collected).
              </p>
            </div>
          </div>

          {/* STEP 3 */}
          <div className="relative flex gap-8 mb-14">
            <div className="flex-shrink-0 z-10">
              <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white shadow">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round"
                  className="w-6 h-6">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
                </svg>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md border-t-4 border-green-600 p-6 w-full">
              <p className="text-green-700 font-semibold mb-1">Step 3</p>
              <h3 className="text-xl font-bold mb-3">Sortation</h3>
              <p className="text-gray-700 leading-relaxed">
                Evaluates compatibility with existing sorting processes,
                including material detectability and separability.
              </p>
            </div>
          </div>

          {/* STEP 4 */}
          <div className="relative flex gap-8 mb-14">
            <div className="flex-shrink-0 z-10">
              <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white shadow">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round"
                  className="w-6 h-6">
                  <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"/>
                  <path d="M8.5 2h7"/>
                  <path d="M7 16h10"/>
                </svg>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md border-t-4 border-green-600 p-6 w-full">
              <p className="text-green-700 font-semibold mb-1">Step 4</p>
              <h3 className="text-xl font-bold mb-3">Reprocessing</h3>
              <p className="text-gray-700 leading-relaxed">
                Assesses whether the material can be effectively reprocessed
                into a secondary raw material.
              </p>
            </div>
          </div>

          {/* STEP 5 */}
          <div className="relative flex gap-8">
            <div className="flex-shrink-0 z-10">
              <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center text-white shadow">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="2"
                  strokeLinecap="round" strokeLinejoin="round"
                  className="w-6 h-6">
                  <path d="m2 9 3-3 3 3"/>
                  <path d="M13 18H7a2 2 0 0 1-2-2V6"/>
                  <path d="m22 15-3 3-3-3"/>
                  <path d="M11 6h6a2 2 0 0 1 2 2v10"/>
                </svg>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md border-t-4 border-green-600 p-6 w-full">
              <p className="text-green-700 font-semibold mb-1">Step 5</p>
              <h3 className="text-xl font-bold mb-3">End-Use</h3>
              <p className="text-gray-700 leading-relaxed">
                Evaluates the likelihood that recycled material is used in
                meaningful end-markets.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FiveKeyAssessmentStages;
