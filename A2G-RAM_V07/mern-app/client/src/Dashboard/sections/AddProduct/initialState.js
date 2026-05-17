/* =========================
   🔹 Initial state for a new product
========================= */
export const productInitialState = {
  productName: "",          // Product name
  productCategory: "",      // Category or type
  productDescription: "",   // Description text
  productImage: null,       // File object
  productImagePreview: null // Local preview URL for image
};

/* =========================
   🔹 Initial state for a single component row
========================= */
export const componentInitialRow = {
  name: "",                  // Component name
  code: "",                  // Auto-generated component code
  description: "",           // Component description
  separableByHand: "Yes",    // Default yes/no
  image: null,               // File object
  imagePreview: null,        // Local preview URL
  weightPerUnit: 0,          // Numeric value, default 0
  costPerUnit: 0,            // Numeric value, default 0
  salePerUnit: 0,            // Optional sale price, default 0
  volumeUnitPerYear: 0,      // Numeric value, default 0
  supplierName: "",          // Supplier name
  email: ""                  // Supplier email
};
