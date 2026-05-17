import Product from "../models/Product.js";
import fs from "fs";
import path from "path";

/* =====================================================
   🔹 HELPERS
===================================================== */

const makeFileUrl = (req, filePath) => {
  if (!filePath) return null;
  return `${req.protocol}://${req.get("host")}/${filePath.replace(/\\/g, "/")}`;
};

const safeDeleteFile = (req, url) => {
  try {
    if (!url) return;

    const relative = url.replace(`${req.protocol}://${req.get("host")}/`, "");
    const fullPath = path.join(process.cwd(), relative);

    if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
  } catch (err) {
    console.warn("⚠️ File delete failed:", err.message);
  }
};

const generateComponentCode = (index) => {
  return `CMP-${Date.now().toString().slice(-6)}-${index + 1}`;
};

/* =====================================================
   🔹 Generate Product Code (USER-WISE UNIQUE)
===================================================== */
export const generateProductCode = async (req, res) => {
  try {
    let code;
    let exists = true;

    while (exists) {
      const randomNumber = Math.floor(100000 + Math.random() * 900000);
      code = `PR-${randomNumber}`;

      exists = await Product.exists({
        productCode: code,
        user: req.user._id,
      });
    }

    return res.status(200).json({ productCode: code });
  } catch (error) {
    console.error("❌ Generate Product Code Error:", error);
    return res.status(500).json({ message: "Error generating product code" });
  }
};

/* =====================================================
   🔹 Get All Products (ONLY OWNER)
===================================================== */
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    return res.status(200).json(products);
  } catch (err) {
    console.error("❌ Get Products Error:", err);
    return res.status(500).json({ message: "Failed to fetch products" });
  }
};

/* =====================================================
   🔹 Add Product
===================================================== */
export const addProduct = async (req, res) => {
  try {
    const {
      productName,
      productCode,
      productCategory,
      productDescription,
    } = req.body;

    if (!productName?.trim()) {
      return res.status(400).json({ message: "Product name is required" });
    }

    /* ------------------ Parse Components ------------------ */
    let components = [];
    if (req.body.components) {
      try {
        components = JSON.parse(req.body.components);
      } catch {
        return res.status(400).json({ message: "Invalid components JSON" });
      }
    }

    if (!Array.isArray(components) || components.length === 0) {
      return res.status(400).json({
        message: "At least one component is required",
      });
    }

    /* ------------------ Images ------------------ */
    const componentImages = Array.isArray(req.files?.componentImages)
      ? req.files.componentImages
      : [];

    const normalizedComponents = components.map((c, index) => {
      if (!c.name?.trim() || !c.description?.trim()) {
        throw new Error(`Component row ${index + 1} is incomplete`);
      }

      return {
        code: c.code || generateComponentCode(index), // 🔥 IMPORTANT
        name: c.name.trim(),
        description: c.description.trim(),
        separableByHand: c.separableByHand || "Yes",
        image: makeFileUrl(req, componentImages[index]?.path),
        weightPerUnit: Number(c.weightPerUnit) || 0,
        costPerUnit: Number(c.costPerUnit) || 0,
        salePerUnit: c.salePerUnit ? Number(c.salePerUnit) : undefined,
        volumeUnitPerYear: Number(c.volumeUnitPerYear) || 0,
        supplierName: c.supplierName?.trim() || "",
        email: c.email?.trim() || "",
        status: "Pending",
      };
    });

    const productImage = makeFileUrl(
      req,
      req.files?.productImage?.[0]?.path
    );

    /* ------------------ Save ------------------ */
    const product = new Product({
      user: req.user._id,
      productName: productName.trim(),
      productCode: productCode || undefined,
      productCategory,
      productDescription,
      productImage,
      components: normalizedComponents,
    });

    await product.save();

    return res.status(201).json({
      message: "✅ Product added successfully",
      product,
    });
  } catch (error) {
    console.error("❌ Add Product Error:", error);

    if (error.code === 11000) {
      return res.status(400).json({
        message: "Product code already exists",
      });
    }

    return res.status(500).json({
      message: error.message || "Failed to add product",
    });
  }
};

/* =====================================================
   🔹 Delete Product
===================================================== */
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    safeDeleteFile(req, product.productImage);
    product.components.forEach((c) => safeDeleteFile(req, c.image));

    await Product.deleteOne({ _id: id });

    return res.status(200).json({
      message: "✅ Product deleted successfully",
    });
  } catch (error) {
    console.error("❌ Delete Product Error:", error);
    return res.status(500).json({
      message: "Failed to delete product",
    });
  }
};

/* =====================================================
   🔹 Delete Single Component
===================================================== */
export const deleteComponent = async (req, res) => {
  try {
    const { productId, componentId } = req.params;

    const product = await Product.findOne({
      _id: productId,
      user: req.user._id,
    });

    if (!product)
      return res.status(404).json({ message: "Product not found" });

    const index = product.components.findIndex(
      (c) => c._id.toString() === componentId
    );

    if (index === -1)
      return res.status(404).json({ message: "Component not found" });

    safeDeleteFile(req, product.components[index].image);

    product.components.splice(index, 1);
    product.markModified("components");

    await product.save({ validateBeforeSave: false });

    return res.status(200).json({
      message: "✅ Component deleted permanently",
    });
  } catch (error) {
    console.error("❌ Delete Component Error:", error);
    return res.status(500).json({
      message: error.message || "Failed to delete component",
    });
  }
};

/* =====================================================
   🔹 UPDATE COMPONENT STATUS (Used by Assessment Flow)
===================================================== */
export const updateComponentStatus = async (
  productId,
  componentCode,
  status
) => {
  const product = await Product.findById(productId);
  if (!product) return;

  const component = product.components.find(
    (c) => c.code === componentCode
  );

  if (!component) return;

  component.status = status;
  await product.save();
};
