import express from "express";

import {
    addCoupon,
    getCoupons,
    applyCoupon,
    deleteCoupon
} from "../controllers/coupon.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const router = express.Router();

router.post(
    "/add",
    authMiddleware,
    adminMiddleware,
    addCoupon
);

router.get("/", authMiddleware, adminMiddleware, getCoupons);

router.post("/apply", authMiddleware, applyCoupon);

router.delete(
    "/delete/:id",
    authMiddleware,
    adminMiddleware,
    deleteCoupon
);

export default router;