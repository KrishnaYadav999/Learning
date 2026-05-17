import RamAssessment from "../models/RamAssessment.js";

/* =====================================================
   CONSTANTS
===================================================== */
const TOTAL_STEPS = 6;

/* =====================================================
   GET RAM STEPPER
   GET /api/ram/ram-stepper
===================================================== */
export const getRamStepper = (req, res) => {
  try {
    const steps = [
      {
        id: 1,
        key: "material",
        title: "Material",
        subtitle: "Material details",
      },
      {
        id: 2,
        key: "classification",
        title: "Classification",
        subtitle: "Material class",
      },
      {
        id: 3,
        key: "collection",
        title: "Collection",
        subtitle: "Collection process",
      },
      {
        id: 4,
        key: "sortation",
        title: "Sortation",
        subtitle: "Sorting process",
      },
      {
        id: 5,
        key: "reprocessing",
        title: "Reprocessing",
        subtitle: "Reprocessing compatibility",
      },
      {
        id: 6,
        key: "application",
        title: "Application",
        subtitle: "Recyclate quality impact",
      },
    ];

    res.json({
      success: true,
      totalSteps: steps.length,
      steps,
    });
  } catch (err) {
    console.error("Stepper error:", err);
    res.status(500).json({ success: false, message: "Failed to load stepper" });
  }
};

/* =====================================================
   GET PROBLEMATIC PACKAGING
   GET /api/ram/problematic-packaging
===================================================== */
export const getProblematicPackaging = (req, res) => {
  try {
    res.json({
      success: true,
      code: "PROBLEMATIC_CHECK",
      title: "Problematic Packaging Component Check",
      question: "Does your packaging meet any of these conditions?",
      multiSelect: true,

      options: [
        {
          id: "electrical",
          label: "Contains integrated electrical components",
          isProblematic: true,
        },
        {
          id: "svhc",
          label: "Contains SVHCs above thresholds",
          isProblematic: true,
        },
        { id: "ink", label: "Uses non-compliant inks", isProblematic: true },
        {
          id: "unknown",
          label: "Recyclability details not available",
          isProblematic: true,
        },
        { id: "none", label: "None of the above apply", isProblematic: false },
      ],

      result: {
        redMessage: "As per UK RAM 2025, packaging is classified as RED.",
      },
    });
  } catch (err) {
    console.error("Problematic error:", err);
    res
      .status(500)
      .json({ success: false, message: "Failed to load packaging data" });
  }
};

/* =====================================================
   GET RAM EXEMPTIONS
   GET /api/ram/ram-exemptions
===================================================== */
export const getRamExemptions = (req, res) => {
  try {
    res.json({
      success: true,
      code: "RAM_EXEMPTION",
      title: "RAM Exemption",
      question: "Is your packaging exempt from the RAM assessment?",
      multiSelect: true,

      options: [
        {
          id: "reuse",
          label: "Reused packaging (not imported into the UK)",
          isExemption: true,
        },
        {
          id: "export",
          label: "Packaging exported from the UK by the producer",
          isExemption: true,
        },
        {
          id: "drs",
          label: "PET/Steel/Aluminium drinks containers under DRS",
          isExemption: true,
        },
        {
          id: "non-household",
          label: "Non-household packaging",
          isExemption: true,
        },
        { id: "none", label: "None of the above apply", isExemption: false },
      ],

      messages: {
        warning:
          "You have selected a RAM exemption. Verification may be required.",
        success: "Exemption selected — no further RAG classification required.",
      },
    });
  } catch (err) {
    console.error("Exemption error:", err);
    res
      .status(500)
      .json({ success: false, message: "Failed to load exemptions" });
  }
};

/* =====================================================
   GET MATERIAL TYPES
   GET /api/ram/material-types
===================================================== */
export const getMaterialTypes = (req, res) => {
  try {
    res.json({
      success: true,
      code: "MATERIAL_TYPE",
      title: "Material Type",
      subtitle: "Select the primary material used in packaging",

      materials: [
        {
          id: "paper",
          title: "Paper / Cardboard",
          description: "Paper and cardboard packaging materials",
          icon: "📦",
          category: "FIBRE",
          order: 1,
        },
        {
          id: "plastic-flex",
          title: "Plastic (Flexibles)",
          description: "Flexible plastic materials such as films and wraps",
          icon: "🥡",
          category: "PLASTIC",
          order: 2,
        },
        {
          id: "plastic-rigid",
          title: "Plastic (Rigids)",
          description: "Rigid plastics such as bottles and containers",
          icon: "🍼",
          category: "PLASTIC",
          order: 3,
        },
        {
          id: "aluminium",
          title: "Aluminium",
          description: "Aluminium cans, foils and containers",
          icon: "🥫",
          category: "METAL",
          order: 4,
        },
        {
          id: "steel",
          title: "Steel",
          description: "Steel cans and metal packaging",
          icon: "🔧",
          category: "METAL",
          order: 5,
        },
        {
          id: "glass",
          title: "Glass",
          description: "Glass bottles and containers",
          icon: "🥛",
          category: "GLASS",
          order: 6,
        },
        {
          id: "wood",
          title: "Wood",
          description: "Wood-based packaging materials",
          icon: "🪵",
          category: "WOOD",
          order: 7,
        },
        {
          id: "fiber-composite",
          title: "Fibre-based Composite Materials",
          description:
            "Composite materials made from fibers like paper or plastic",
          icon: "🧻",
          category: "COMPOSITE",
          order: 8,
        },
        {
          id: "other",
          title: "Other Materials",
          description: "Materials not categorized above",
          icon: "🗂️",
          category: "OTHER",
          order: 9,
        },
      ],
    });
  } catch (err) {
    console.error("Material error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to load material types",
    });
  }
};

/* =====================================================
   SAVE RAM DATA
   POST /api/ram/save   (protected)
===================================================== */
/* =====================================================
   SAVE RAM DATA
   POST /api/ram/save
===================================================== */
export const saveRamData = async (req, res) => {
  try {
    const {
      productId,
      materialType,
      classificationType,
      plasticPercentage,
      problematicPackaging,
      ramExemptions,
      currentStep,
      snapshots,
      sortationSnapshot,
    } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "productId is required",
      });
    }

    const assignedUser = req.user._id;

    let doc = await RamAssessment.findOne({
      productId,
      assignedUser,
    });

    if (!doc) {
      doc = new RamAssessment({
        productId,
        assignedUser,
      });
    }

    /* ================= NORMALIZE ================= */

    const normalize = (arr, flagKey) =>
      (arr || []).map((x) => {
        if (typeof x === "string") {
          return {
            id: x,
            label: x,
            [flagKey]: true,
          };
        }

        return {
          id: x.id,
          label: x.label,
          isProblematic: !!x.isProblematic,
          isExemption: !!x.isExemption,
          isRed: !!x.isRed,
        };
      });

    /* ================= PROBLEMATIC ================= */

    if (problematicPackaging !== undefined) {
      doc.problematicPackaging = {
        title:
          snapshots?.problematic?.title ||
          "Problematic Packaging Component Check",
        question:
          snapshots?.problematic?.question ||
          "Does your packaging meet any of these conditions?",
        answer: normalize(problematicPackaging, "isProblematic"),
      };
    }

    /* ================= EXEMPTIONS ================= */

    if (ramExemptions !== undefined) {
      doc.ramExemptions = {
        title: snapshots?.exemption?.title || "RAM Exemption",
        question:
          snapshots?.exemption?.question ||
          "Is your packaging exempt from the RAM assessment?",
        answer: normalize(ramExemptions, "isExemption"),
      };
    }

    /* ================= PAPER COLLECTION (STEP 3) ================= */

    if (snapshots?.collection) {
      const collectionData = {
        title: "Paper Packaging Variant Assessment",
        q1: snapshots.collection.q1
          ? {
              question: snapshots.collection.q1.question,
              answer: snapshots.collection.q1.answer || [],
            }
          : null,
        q1_1: snapshots.collection.q1_1
          ? {
              question: snapshots.collection.q1_1.question,
              answer: snapshots.collection.q1_1.answer,
            }
          : null,
      };

      doc.collectionVariants = collectionData;

      const selectedVariants = snapshots.collection.q1?.answer || [];

      const hasRedVariant = selectedVariants.some((v) => v.isRed === true);

      const takeBackId = snapshots.collection.q1_1?.answer?.id;

      let step3Color = "GREEN";

      if (!hasRedVariant) {
        step3Color = "GREEN";
      } else if (takeBackId === "takeback-yes") {
        step3Color = "AMBER";
      } else {
        step3Color = "RED";
      }

      doc.initialCollectionColor = step3Color;
      doc.collectionVariants.calculatedColor = step3Color;

      if (takeBackId === "takeback-yes") {
        doc.takeBackScheme = "YES";
      } else if (takeBackId === "takeback-no") {
        doc.takeBackScheme = "NO";
      } else {
        doc.takeBackScheme = null;
      }
    }

    /* ================= SORTATION (STEP 4) ================= */

    if (sortationSnapshot) {
      let structuredSortation = {
        title: sortationSnapshot.title || "Sortation Assessment",
        q1: sortationSnapshot.q1 || null,
        q2: sortationSnapshot.q2 || null,
        q3: sortationSnapshot.q3 || null,
        calculatedColor: "GREEN",
      };

      let baseColor = doc.initialCollectionColor || "GREEN";
      let step4Color = baseColor;

      const upgradeToRed = () => {
        step4Color = "RED";
      };

      const upgradeToAmber = () => {
        if (baseColor === "GREEN") step4Color = "AMBER";
      };

      /* Q1 RED */
      if (structuredSortation.q1?.answer?.isRed) {
        upgradeToRed();
      }

      /* Q2 RED */
      if (structuredSortation.q2?.answer?.isRed) {
        upgradeToRed();
      }

      /* Q3 takeback override */
      if (
        structuredSortation.q3?.answer?.id === "takeback-yes" &&
        step4Color === "RED"
      ) {
        if (baseColor === "GREEN") {
          step4Color = "AMBER";
        } else {
          step4Color = baseColor;
        }
      }

      structuredSortation.calculatedColor = step4Color;

      doc.sortationSnapshot = structuredSortation;
    }

    /* ================= REPROCESSING (STEP 5) ================= */

    if (snapshots?.reprocessing) {
      const r = snapshots.reprocessing;

      let baseColor = doc.sortationSnapshot?.calculatedColor || "GREEN";
      let step5Color = baseColor;

      const downgradeToRed = () => {
        step5Color = "RED";
      };

      const downgradeToAmber = () => {
        if (baseColor === "GREEN") step5Color = "AMBER";
      };

      /* Q1 */
      if (r.q1?.answer?.isRed) {
        downgradeToRed();
      }

      /* Q2 */
      const q2Red = (r.q2?.answer || []).some((a) => a.isRed);

      if (q2Red) {
        if (r.q3?.answer?.id === "yes") {
          downgradeToAmber();
        } else {
          downgradeToRed();
        }
      }

      /* Q4 */
      const q4Red = (r.q4?.answer || []).some((a) => a.isRed);

      if (q4Red) {
        downgradeToRed();
      }
      doc.reprocessingSnapshot = {
        title: "Reprocessing Compatibility",
        q1: r.q1,
        q2: r.q2,
        q3: r.q3,
        q4: r.q4,
        recyclable: r.q1?.answer?.id || null, // ✅ ADD
        recycledContent: Number(r.recycledContent || 0), // ✅ ADD
        calculatedColor: step5Color,
      };
    }

    /* ================= APPLICATION (STEP 6) ================= */
/* ================= APPLICATION (STEP 6) ================= */

if (
  snapshots?.application &&
  Object.keys(snapshots.application).length > 0
) {
  // 🔴 HARD STOP if Step 5 not completed
  if (!doc.reprocessingSnapshot?.calculatedColor) {
    return res.status(400).json({
      success: false,
      message: "Step 5 (Reprocessing) must be completed before Step 6.",
    });
  }

  const a = snapshots.application;

  const step6Color = doc.reprocessingSnapshot.calculatedColor;

  doc.applicationSnapshot = {
    title: "Application – Recyclate Impact",

    q1: a.q1 ?? null,
    q1_1: a.q1_1 ?? null,
    q2: a.q2 ?? null,
    q2_1: a.q2_1 ?? null,
    q3: a.q3 ?? null,
    q4: a.q4 ?? null,

    // 🔒 LOCKED EXACTLY TO STEP 5
    calculatedColor: step6Color,
  };
}
    /* ================= OTHER FIELDS ================= */

    if (materialType !== undefined) doc.materialType = materialType;
    if (classificationType !== undefined)
      doc.classificationType = classificationType;
    if (plasticPercentage !== undefined)
      doc.plasticPercentage = plasticPercentage;
    if (currentStep !== undefined) doc.currentStep = currentStep;

    /* ================= FINAL RAM COLOR LOGIC ================= */

    /* ================= MONOTONIC RAM LOGIC ================= */

  /* ================= FINAL RAM COLOR (STRICT MONOTONIC) ================= */

const colorPriority = {
  GREEN: 1,
  AMBER: 2,
  RED: 3,
};

const colors = [
  doc.initialCollectionColor,
  doc.sortationSnapshot?.calculatedColor,
  doc.reprocessingSnapshot?.calculatedColor,
  doc.applicationSnapshot?.calculatedColor,
].filter(Boolean);

let worstColor = "GREEN";

for (const color of colors) {
  if (colorPriority[color] > colorPriority[worstColor]) {
    worstColor = color;
  }
}

doc.ramColor = worstColor;
doc.ragStatus = worstColor;

    /* ================= PROGRESS ================= */

    if (typeof doc.currentStep === "number") {
      doc.progressPercent = Math.round((doc.currentStep / TOTAL_STEPS) * 100);
    }

    await doc.save();

    return res.json({
      success: true,
      message: "RAM data saved successfully",
      ramColor: doc.ramColor,
      progress: doc.progressPercent,
      data: doc,
    });
  } catch (err) {
    console.error("Save RAM error:", err);

    return res.status(500).json({
      success: false,
      message: "Failed to save RAM data",
    });
  }
};

/* =====================================================
   GET CLASSIFICATION TYPES
   GET /api/ram/classification-types
===================================================== */
export const getClassificationTypes = (req, res) => {
  try {
    res.json({
      success: true,
      code: "CLASSIFICATION_TYPE",
      title: "Classification Process",

      question:
        "Which of the below best classifies your type of paper/board in packaging?",

      plasticQuestion:
        "Please specify the plastic content in the packaging content (%)",

      plasticWarning:
        "⚠️ If plastic content is more than 5%, this packaging shall be assessed under Fibre-based Composite Material guidance and not under paper and board packaging.",

      multiSelect: false,

      plasticThreshold: 5, // 🔥 important for frontend logic

      options: [
        {
          id: "cardboard-boxes",
          label: "Cardboard boxes and sleeves",
          description:
            "Typical cardboard used for boxes, sleeves and packaging",
        },
        {
          id: "corrugated",
          label: "Corrugated cardboard",
          description:
            "Thick cardboard material commonly used for shipping boxes",
        },
        {
          id: "paperboard",
          label: "Paperboard",
          description: "Thin cardboard material used for lightweight packaging",
        },
        {
          id: "flexible-paper",
          label: "Flexible paper packaging",
          description:
            "Flexible lightweight paper material for wraps and pouches",
        },
        {
          id: "moulded-fibre",
          label: "Moulded fibre",
          description:
            "Shaped fibre materials used for packaging fragile products",
        },
      ],
    });
  } catch (err) {
    console.error("Classification error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to load classification types",
    });
  }
};
/* =====================================================
   GET PAPER COLLECTION OPTIONS
   GET /api/ram/paper-collection
===================================================== */
/* =====================================================
   PAPER COLLECTION + VARIANT CHECK (UPDATED SPEC)
===================================================== */

export const getPaperCollection = (req, res) => {
  try {
    res.json({
      success: true,

      stepKey: "paperCollection",

      title: "Paper Packaging Variant Assessment",

      /* ================= Q1 ================= */

      question:
        "Does your packaging or component has the variants as mentioned below? (Multiple selection)",

      type: "multi-select",

      rules: {
        blockNoneIfOthersSelected: true,
        noneExclusive: true,
        triggerQ2IfAnyRedSelected: true,
      },

      infoText:
        "If any option other than 'None of the above' is selected then 'None of the above' will be blocked.",

      options: [
        {
          id: "laminated-both-sides",
          label:
            "🔴 Fibre-based composite with plastic lamination on both sides",
          isRed: true,
          triggersTakeBack: true,
        },
        {
          id: "glitter-coated",
          label: "🔴 Paper or board with glitter adhered to the surface",
          isRed: true,
          triggersTakeBack: true,
        },
        {
          id: "greaseproof",
          label: "🔴 Greaseproof, siliconised, or waxed paper",
          isRed: true,
          triggersTakeBack: true,
        },
        {
          id: "parchment",
          label: "🔴 Parchment paper",
          isRed: true,
          triggersTakeBack: true,
        },
        {
          id: "poly-lined-envelope",
          label:
            "🔴 Padded polyethylene-lined envelopes that cannot be easily separated by hand",
          isRed: true,
          triggersTakeBack: true,
        },
        {
          id: "none",
          label: "🟢 None of the above apply",
          isNone: true,
          exclusive: true,
          triggersTakeBack: false,
        },
      ],

      /* ================= Q2 ================= */

      takeBackQuestion: {
        showIf: "anyRedSelected",
        question:
          "Is there a dedicated take back scheme meeting the criteria of take-back protocol? (Single Select)",

        type: "single-select",

        options: [
          {
            id: "takeback-yes",
            label:
              "🟠 Yes, Collected through a take-back scheme (protocol-compliant)",
            ramColor: "orange",
          },
          {
            id: "takeback-no",
            label: "🔴 Not collected through any known or certified channel",
            ramColor: "red",
          },
        ],
      },
    });
  } catch (err) {
    console.error("Paper collection error:", err);

    res.status(500).json({
      success: false,
      message: "Failed to load paper collection question",
    });
  }
};
/* =====================================================
   GET RAM BY PRODUCT
   GET /api/ram/product/:productId
===================================================== */
export const getRamByProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "productId is required",
      });
    }

    const assignedUser = req.user._id;

    const data = await RamAssessment.findOne({
      productId,
      assignedUser,
    });

    if (!data) {
      return res.json({
        success: true,
        data: null,
        message: "No RAM data found for this product",
      });
    }

    res.json({
      success: true,
      data,
    });
  } catch (err) {
    console.error("Get RAM error:", err);

    res.status(500).json({
      success: false,
      message: "Failed to fetch RAM data",
    });
  }
};
/* =====================================================
   GET SORTATION QUESTIONS
   GET /api/ram/sortation
===================================================== */

export const getSortationQuestions = (req, res) => {
  try {
    res.json({
      success: true,

      title: "Sortation Assessment",

      q1: {
        question:
          "Q1. Please specify the physical dimensions of the individual packaging or component.",
        type: "single-select",
        options: [
          {
            id: "gt40",
            label: "At least 40mm in two dimensions",
            isRed: false,
          },
          {
            id: "below40",
            label: "Not 40mm in any two dimensions",
            isRed: true,
          },
        ],
      },

      q2: {
        showIf: "q1Red",
        question:
          "Q1.1. Is the component attached to another component within the packaging unit?",
        type: "single-select",
        options: [
          {
            id: "attached-gt40",
            label:
              "Yes- The component is attached to another component, whereby the combined size is greater than 40mm in any two dimensions",
            isRed: false,
          },
          {
            id: "attached-not40",
            label:
              "Yes- The component is attached to another component, but the combined size is not 40mm in any two dimensions",
            isRed: true,
          },
          {
            id: "not-attached",
            label: "No- The component is not attached to another component",
            isRed: true,
          },
        ],
      },

      q3: {
        question: "Q1.2. Is there a dedicated take back scheme?",
        type: "single-select",
        options: [
          {
            id: "takeback-yes",
            label:
              "Yes, Collected through a take-back scheme (protocol-compliant)",
          },
          {
            id: "takeback-no",
            label: "Not collected through any known or certified channel",
          },
        ],
      },
    });
  } catch (err) {
    console.error("Sortation error:", err);

    res.status(500).json({
      success: false,
      message: "Failed to load sortation questions",
    });
  }
};
/* =====================================================
   GET REPROCESSING QUESTIONS
   GET /api/ram/reprocessing
===================================================== */
/* =====================================================
   GET REPROCESSING QUESTIONS (STEP 5)
   GET /api/ram/reprocessing
===================================================== */
export const getReprocessingQuestions = (req, res) => {
  try {
    res.json({
      success: true,

      stepKey: "reprocessing",

      title: "Reprocessing Compatibility",

      /* ================= Q1 ================= */
      q1: {
        code: "NON_PAPER_CONTENT",
        question:
          "What is the estimated non-paper content by weight in the packaging component?",
        type: "single-select",

        options: [
          { id: "lt15", label: "🟢 Less than 15%", isRed: false },
          { id: "gt15", label: "🔴 More than 15%", isRed: true },
        ],
      },

      /* ================= Q2 ================= */
      q2: {
        code: "HIGH_RISK_ADDITIVES",
        question:
          "Whether any of the following high-risk additives are present?",
        type: "multi-select",

        rules: {
          blockNoneIfOthersSelected: true,
          noneExclusive: true,
          triggerQ21IfAnyRedSelected: true, // ✅ renamed
        },

        options: [
          {
            id: "urea-formaldehyde",
            label: "🔴 Urea/formaldehyde",
            isRed: true,
          },
          {
            id: "urea-melamine",
            label: "🔴 Urea/melamine",
            isRed: true,
          },
          {
            id: "none",
            label: "🟢 None of these additives are used",
            isRed: false,
            exclusive: true,
          },
        ],
      },

      /* ================= Q2.1 ================= */
      q2_1: {
        code: "TEST_REPORT_AVAILABLE",
        showIf: "q2Red", // ✅ show only if any RED selected in Q2

        question:
          "Are test reports available proving additives do not hamper recycling?",
        type: "single-select",

        options: [
          { id: "no", label: "🔴 No", isRed: true },
          { id: "yes", label: "🟢 Yes", isRed: false },
        ],
      },

      /* ================= Q3 ================= */
      q3: {
        code: "NON_RECYCLABLE_MATERIALS",
        question: "Does the component contain any of the following materials?",
        type: "multi-select",

        rules: {
          blockNoneIfOthersSelected: true,
          noneExclusive: true,
        },

        options: [
          {
            id: "glass",
            label: "🔴 Glass or carbon fibres",
            isRed: true,
          },
          {
            id: "wax",
            label: "🔴 Two-sided wax coating",
            isRed: true,
          },
          {
            id: "silicon",
            label: "🔴 Siliconising agents",
            isRed: true,
          },
          {
            id: "none",
            label: "🟢 None of the above",
            isRed: false,
            exclusive: true,
          },
        ],
      },
    });
  } catch (err) {
    console.error("Reprocessing Questions error:", err);
    res.status(500).json({
      success: false,
      message: "Failed to load reprocessing questions",
    });
  }
};
/* =====================================================
   GET APPLICATION QUESTIONS (STEP 6)
   GET /api/ram/application
===================================================== */

export const getApplicationQuestions = (req, res) => {
  try {
    res.json({
      success: true,
      stepKey: "application",
      title: "Application – Recyclate Impact Assessment",

      /* ================= Q1 ================= */
      q1: {
        question: "Does the estimated non-paper content hinder recycling?",
        type: "single-select",
        options: [
          { id: "lt10", label: "🟢 Less than 10%", isRed: false },
          {
            id: "btw10_15",
            label: "🟠 Greater than 10% but less than 15%",
            isRed: true,
          },
        ],
      },

      /* ================= Q1.1 ================= */
      q1_1: {
        showIf: "q1Red",
        question:
          "Are test reports available proving non-wood fibres do not hamper recycling?",
        type: "single-select",
        options: [
          { id: "no", label: "🟠 No", isRed: true },
          { id: "yes", label: "🟢 Yes", isRed: false },
        ],
      },

      /* ================= Q2 ================= */
      q2: {
        question:
          "What adhesive or lamination is present inside the packaging?",
        type: "single-select",
        options: [
          {
            id: "pet",
            label: "🟠 PET, mPET, or PET/PE adhesive lamination",
            isRed: true,
          },
          {
            id: "water",
            label: "🟢 No lamination or water-based adhesives",
            isRed: false,
          },
        ],
      },

      /* ================= Q2.1 ================= */
      q2_1: {
        showIf: "q2Red",
        question:
          "Are test reports available proving adhesives do not hamper recycling?",
        type: "single-select",
        options: [
          { id: "no", label: "🟠 No", isRed: true },
          { id: "yes", label: "🟢 Yes", isRed: false },
        ],
      },

      /* ================= Q3 ================= */
      q3: {
        question: "Is any metallisation used as a barrier layer?",
        type: "single-select",
        options: [
          { id: "direct", label: "🟠 Direct metallisation", isRed: true },
          { id: "transfer", label: "🟠 Transfer metallisation", isRed: true },
          { id: "none", label: "🟢 No metallisation applied", isRed: false },
        ],
      },

      /* ================= Q4 ================= */
      q4: {
        question: "What type of barrier coating is applied?",
        type: "single-select",
        options: [
          {
            id: "pvdc",
            label: "🟠 pVDC or PVC polymer dispersion",
            isRed: true,
          },
          {
            id: "aluminium",
            label: "🟠 Aluminium foil ≥6 microns",
            isRed: true,
          },
          { id: "wax", label: "🟠 Wax dispersion coatings", isRed: true },
          {
            id: "none",
            label: "🟢 None of these coatings are used",
            isRed: false,
          },
        ],
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Failed to load application questions",
    });
  }
};
