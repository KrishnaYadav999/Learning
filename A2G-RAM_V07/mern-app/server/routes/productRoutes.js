import express from "express";
import {
  addProduct,
  generateProductCode,
  getAllProducts,
  deleteProduct,
  deleteComponent, // Delete single component from a product
} from "../controllers/productController.js";

import { upload } from "../middleware/upload.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

/* =====================================================
   🔹 Get All Products (USER-WISE)
   Method : GET
   Endpoint : /api/products
   Description: Returns all products of the logged-in user
===================================================== */
router.get("/", authMiddleware, getAllProducts);

/* =====================================================
   🔹 Generate Product Code (USER-WISE UNIQUE)
   Method : GET
   Endpoint : /api/products/generate-code
   Description: Generates a unique product code for the user
===================================================== */
router.get("/generate-code", authMiddleware, generateProductCode);

/* =====================================================
   🔹 Add Product (Product Image + Component Images)
   Method : POST
   Endpoint : /api/products/add
   Middleware : upload.fields handles multiple images
===================================================== */
router.post(
  "/add",
  authMiddleware,
  upload.fields([
    { name: "productImage", maxCount: 1 },
    { name: "componentImages", maxCount: 20 },
  ]),
  addProduct
);

/* =====================================================
   🔹 Delete Whole Product (OWNER ONLY)
   Method : DELETE
   Endpoint : /api/products/delete/:id
   Description: Only the product owner can delete the product and its images
===================================================== */
router.delete("/delete/:id", authMiddleware, deleteProduct);

/* =====================================================
   🔹 Delete Single Component (ROW-WISE)
   Method : DELETE
   Endpoint : /api/products/delete-component/:productId/:componentId
   Description: Delete a specific component from a product
===================================================== */
router.delete(
  "/delete-component/:productId/:componentId",
  authMiddleware,
  deleteComponent
);

export default router;
