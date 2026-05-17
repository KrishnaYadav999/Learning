import React from "react";

const A2GORATAssessmentManual = () => {
  return (
    <section className="w-full flex justify-center px-4 py-24 bg-gray-50">
      <div className="max-w-5xl w-full">

        {/* Card */}
        <div
          className="bg-white rounded-2xl p-10
                     border-b-4 border-green-700
                     shadow-lg
                     transition-all duration-300 ease-in-out
                     hover:-translate-y-1 hover:shadow-2xl"
        >

          {/* Header */}
          <div className="flex items-start gap-4 mb-6">
            {/* Book Icon */}
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-green-50">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-7 h-7 text-green-600"
              >
                <path d="M12 7v14" />
                <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
              </svg>
            </div>

            <h1 className="text-3xl font-bold text-gray-900">
              A2G ORAT: Assessment Manual
            </h1>
          </div>

          {/* Content */}
          <div className="space-y-6 text-gray-700 leading-relaxed text-base">
            <p>
              This brief introduction to A2G’s Online Recyclability Assessment
              Tool (A2G ORAT) explains the methodology and process. You can
              access this information anytime by clicking the{" "}
              <span className="font-semibold">Manual</span> button at the top of
              the screen once logged in.
            </p>

            <p className="font-semibold text-gray-800">
              A2G ORAT evaluates packaging recyclability according to the{" "}
              <span className="font-bold">
                UK RAM v1.1 methodology
              </span>{" "}
              and provides a recyclability rating using a{" "}
              <span className="font-bold">
                Red, Amber, and Green (RAG) classification
              </span>{" "}
              to indicate the suitability of packaging for recycling.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default A2GORATAssessmentManual;
