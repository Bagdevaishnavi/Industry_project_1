import express from "express";

import {
    addBanner,
    getBanners,
    getBanner,
    updateBanner,
    deleteBanner
} from "../controllers/banner.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const router = express.Router();

router.post(
    "/add",
    authMiddleware,
    adminMiddleware,
    addBanner
);

router.get("/", getBanners);

router.get("/:id", getBanner);

router.put(
    "/update/:id",
    authMiddleware,
    adminMiddleware,
    updateBanner
);

router.delete(
    "/delete/:id",
    authMiddleware,
    adminMiddleware,
    deleteBanner
);

export default router;