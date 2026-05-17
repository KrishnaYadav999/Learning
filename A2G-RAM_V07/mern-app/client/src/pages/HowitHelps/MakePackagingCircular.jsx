import React from "react";

const MakePackagingCircular = () => {
  return (
    <section className="w-full bg-green-800 py-24 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-14">
          Make Your Packaging Circular Again
        </h2>

        {/* Points */}
        <div className="space-y-6">
          {[
            "Obtain complimentary access to our online assessment platform, including your initial packaging evaluation at no cost.",
            "Identify design modifications that can enhance the recyclability of your packaging within UK systems.",
            "Model expected recyclability outcomes based on the UK Recycling Assessment Methodology (RAM v1.1) to support compliance and strategic decisions.",
            "Gain insight into how different packaging materials and types are processed through UK collection, sorting, and recycling infrastructures.",
            "Learn how your packaging aligns with the latest standards and criteria established by DEFRA, WRAP, and the UK Extended Producer Responsibility regulations.",
            "Receive updates on developments in recyclability standards, testing protocols, and material-specific regulations.",
          ].map((text, index) => (
            <div
              key={index}
              className="relative bg-green-700 rounded-xl px-6 py-5
                         flex items-start gap-4 shadow-sm overflow-hidden"
            >
              {/* White Left Strip */}
              <span className="absolute left-0 top-0 h-full w-1 bg-white rounded-l-xl" />

              {/* Check Icon */}
              <div className="flex-shrink-0 mt-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6 text-white"
                >
                  <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                  <path d="m9 11 3 3L22 4" />
                </svg>
              </div>

              {/* Text */}
              <p className="text-white text-base leading-relaxed">{text}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 flex justify-center">
          <button
            className="group bg-white text-green-700 font-semibold
               px-8 py-4 rounded-xl
               shadow-md transition-all duration-300 ease-out
               hover:-translate-y-1 hover:shadow-xl hover:bg-gray-100
               inline-flex items-center gap-3"
          >
            Access the Platform &amp; Get Your Free Assessment
            <span
              className="text-xl transition-transform duration-300 ease-out
                 group-hover:translate-x-1"
            >
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default MakePackagingCircular;
