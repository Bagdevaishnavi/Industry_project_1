import express from "express";

import {
    addProduct,
    getAllProducts,
    getProduct,
    updateProduct,
    deleteProduct,
    searchProducts,
    filterProducts,
    featuredProducts,
    relatedProducts
} from "../controllers/product.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";
import upload from "../middleware/upload.middleware.js";

const router = express.Router();

// ================= Add Product =================

router.post(
    "/add",
    authMiddleware,
    adminMiddleware,
    upload.array("images", 10),
    addProduct
);

// ================= Get All Products (search/pagination/sort/filter via query params) =================
// /api/product?search=iphone&category=&brand=&minPrice=&maxPrice=&rating=&sort=price_asc&page=1&limit=12

router.get("/", getAllProducts);

// ================= Autosuggest Search =================

router.get("/search", searchProducts);

// ================= Filter =================

router.get("/filter", filterProducts);

// ================= Featured =================

router.get("/featured", featuredProducts);

// ================= Related Products =================

router.get("/related/:id", relatedProducts);

// ================= Single Product =================

router.get("/:id", getProduct);

// ================= Update Product =================

router.put(
    "/update/:id",
    authMiddleware,
    adminMiddleware,
    upload.array("images", 10),
    updateProduct
);

// ================= Delete Product =================

router.delete(
    "/delete/:id",
    authMiddleware,
    adminMiddleware,
    deleteProduct
);

export default router;
