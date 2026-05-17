import React, { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";

/* ================= FALLBACK STEPS ================= */
/* Backend fail ho to ye default steps dikhenge */
const FALLBACK_STEPS = [
  { id: 1, key: "material", title: "Material", subtitle: "Material details" },
  { id: 2, key: "classification", title: "Classification", subtitle: "Material class" },
  { id: 3, key: "collection", title: "Collection", subtitle: "Collection process" },
  { id: 4, key: "sortation", title: "Sortation", subtitle: "Sorting process" },
  { id: 5, key: "reprocessing", title: "Reprocessing", subtitle: "Recycling stage" },
  { id: 6, key: "application", title: "Application", subtitle: "End-use stage" },
];

/* ================= API BASE ================= */
const API_BASE =
  (typeof import.meta !== "undefined" &&
    import.meta.env &&
    import.meta.env.VITE_API_BASE) ||
  "http://localhost:5000";

/* ===================================================== */

const StepperProgress = ({
  currentStep = 1,
  onStepClick = null,
  allowFutureNavigation = false,
}) => {
  const [steps, setSteps] = useState(FALLBACK_STEPS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const containerRef = useRef(null);

  /* ================= LOAD STEPS FROM API ================= */
  useEffect(() => {
    const loadSteps = async () => {
      try {
        setLoading(true);
        setError(false);

        const token = localStorage.getItem("token");

        const res = await axios.get(`${API_BASE}/api/ram/ram-stepper`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        let stepList = [];

        if (res?.data?.success && Array.isArray(res.data.steps)) {
          stepList = res.data.steps;
        }

        if (!stepList.length) {
          stepList = FALLBACK_STEPS;
        }

        /* normalize + sort */
        stepList = stepList
          .map((s, index) => ({
            id: Number(s.id ?? index + 1),
            key: s.key ?? `step-${index + 1}`,
            title: s.title ?? `Step ${index + 1}`,
            subtitle: s.subtitle ?? "",
          }))
          .sort((a, b) => a.id - b.id);

        setSteps(stepList);
      } catch (err) {
        console.error("Stepper API error:", err);
        setError(true);
        setSteps(FALLBACK_STEPS);
      } finally {
        setLoading(false);
      }
    };

    loadSteps();
  }, []);

  /* ================= SAFE STEP ================= */
  const safeStep = useMemo(() => {
    if (!steps.length) return 1;
    if (currentStep < 1) return 1;
    if (currentStep > steps.length) return steps.length;
    return currentStep;
  }, [currentStep, steps]);

  /* ================= PROGRESS ================= */
  const progress = useMemo(() => {
    if (steps.length <= 1) return 0;
    return Math.round(((safeStep - 1) / (steps.length - 1)) * 100);
  }, [safeStep, steps]);

  /* ================= AUTO SCROLL ================= */
  useEffect(() => {
    if (!containerRef.current) return;

    const el = containerRef.current.querySelector(
      `[data-step="${safeStep}"]`
    );

    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [safeStep]);

  /* ================= LOADING UI ================= */
  if (loading) {
    return (
      <div className="w-full rounded-xl border bg-white p-6 animate-pulse">
        <div className="h-3 w-1/3 bg-gray-200 rounded mb-4" />
        <div className="flex gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-12 w-40 bg-gray-200 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  /* ================= MAIN UI ================= */
  return (
    <div className="w-full rounded-xl border bg-white p-4 sm:p-6 shadow-sm">
      {/* ===== PROGRESS BAR ===== */}
      <div className="relative mb-6">
        <div className="h-2 w-full rounded-full bg-gray-200" />
        <div
          className="absolute left-0 top-0 h-2 rounded-full bg-green-600 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
        <span className="absolute right-0 -top-6 text-xs font-medium text-green-600">
          {progress}% complete
        </span>
      </div>

      {/* ===== STEPS ===== */}
      <div className="relative">
        <div className="absolute left-0 right-0 top-[28px] h-[2px] bg-gray-200" />
        <div
          className="absolute left-0 top-[28px] h-[2px] bg-green-600 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />

        <div
          ref={containerRef}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 scrollbar-hide"
        >
          {steps.map((step) => {
            const isActive = step.id === safeStep;
            const isCompleted = step.id < safeStep;
            const isFuture = step.id > safeStep;
            const isClickable =
              onStepClick && (allowFutureNavigation || !isFuture);

            return (
              <div
                key={step.id}
                data-step={step.id}
                onClick={() => isClickable && onStepClick(step.id)}
                className={`relative z-10 min-w-[190px] sm:min-w-0 sm:flex-1 snap-center flex flex-col items-center text-center transition-all duration-300 ${
                  isClickable ? "cursor-pointer" : "cursor-default"
                }`}
              >
                <div
                  className={`w-full flex items-center gap-3 rounded-lg px-4 py-3 transition-all duration-300
                  ${
                    isActive
                      ? "bg-green-600 text-white shadow-md scale-[1.03]"
                      : isCompleted
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold
                    ${
                      isActive
                        ? "bg-white text-green-600"
                        : isCompleted
                        ? "bg-green-600 text-white"
                        : "bg-gray-200 text-gray-500"
                    }`}
                  >
                    {isCompleted ? "✓" : step.id}
                  </div>

                  <span className="truncate text-sm font-medium">
                    {step.title}
                  </span>
                </div>

                {step.subtitle && (
                  <p className="mt-2 text-xs text-gray-600 px-1">
                    {step.subtitle}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ===== FOOTER ===== */}
      <div className="mt-4 text-center text-xs text-gray-400">
        Steps: {steps.length} | Current: {safeStep}
        {error && (
          <span className="ml-2 text-red-500">
            (API unavailable – fallback used)
          </span>
        )}
      </div>
    </div>
  );
};

export default StepperProgress;