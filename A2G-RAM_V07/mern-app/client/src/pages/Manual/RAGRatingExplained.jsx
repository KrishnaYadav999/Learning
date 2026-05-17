import React from "react";

const RAGRatingExplained = () => {
  return (
    <section className="w-full bg-white py-20 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          RAG Rating Explained (RAM v1.1 Grading Logic)
        </h2>

        <div className="h-px w-full bg-gray-200 mb-6"></div>

        {/* Intro */}
        <p className="text-gray-600 mb-10 leading-relaxed">
          The tool assigns a Red–Amber–Green (RAG) rating to each component
          assessed. These ratings indicate the recyclability performance of the
          packaging at each stage of the assessment, in line with the UK RAM v1.1
          framework.
        </p>

        {/* GREEN */}
        <div className="mb-8 rounded-xl bg-green-50 border-l-8 border-green-600 shadow-sm p-6">
          <div className="flex items-start gap-4">
            {/* Green Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-8 h-8 text-green-700 flex-shrink-0"
            >
              <path d="M21.801 10A10 10 0 1 1 17 3.335"></path>
              <path d="m9 11 3 3L22 4"></path>
            </svg>

            <div>
              <h3 className="text-xl font-semibold text-green-700 mb-2">
                Green
              </h3>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-semibold text-green-700">Green:</span>{" "}
                Indicates <strong>no significant recyclability barriers</strong>.
                The item is widely collected, sortable, and reprocessable into
                high-quality recyclate. Suitable for closed-loop
                manufacturing.
              </p>
            </div>
          </div>
        </div>

        {/* AMBER */}
        <div className="mb-8 rounded-xl bg-amber-50 border-l-8 border-amber-500 shadow-sm p-6">
          <div className="flex items-start gap-4">
            {/* Amber Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-8 h-8 text-amber-700 flex-shrink-0"
            >
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path>
              <path d="M12 9v4"></path>
              <path d="M12 17h.01"></path>
            </svg>

            <div>
              <h3 className="text-xl font-semibold text-amber-700 mb-2">
                Amber
              </h3>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-semibold text-amber-700">Amber:</span>{" "}
                Reflects <strong>minor limitations in recyclability</strong>.
                The component is still recyclable, but may result in moderate
                material loss or reduced quality. Typically supports open-loop
                or, in some cases, closed-loop reuse.
              </p>
            </div>
          </div>
        </div>

        {/* RED */}
        <div className="rounded-xl bg-red-50 border-l-8 border-red-600 shadow-sm p-6">
          <div className="flex items-start gap-4">
            {/* Red Icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-8 h-8 text-red-700 flex-shrink-0"
            >
              <path d="m15 9-6 6"></path>
              <path d="M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z"></path>
              <path d="m9 9 6 6"></path>
            </svg>

            <div>
              <h3 className="text-xl font-semibold text-red-700 mb-2">
                Red
              </h3>
              <p className="text-gray-700 leading-relaxed">
                <span className="font-semibold text-red-700">Red:</span>{" "}
                Signifies <strong>major recyclability issues</strong>. This may
                include lack of collection infrastructure, failure in
                sortation, or technical incompatibility with reprocessing.
                These items often end up in landfill or incineration.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default RAGRatingExplained;
