import express from "express";

import {
    addBrand,
    getAllBrands,
    updateBrand,
    deleteBrand
} from "../controllers/brand.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";
import upload from "../middleware/upload.middleware.js";

const router = express.Router();

router.post("/add", authMiddleware, adminMiddleware, upload.single("logo"), addBrand);

router.get("/", getAllBrands);

router.put("/update/:id", authMiddleware, adminMiddleware, upload.single("logo"), updateBrand);

router.delete("/delete/:id", authMiddleware, adminMiddleware, deleteBrand);

export default router;
