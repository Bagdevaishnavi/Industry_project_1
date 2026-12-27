import express from "express";

import {
    createOrder,
    verifyPayment,
    confirmCodOrder,
    paymentStatus
} from "../controllers/payment.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import { paymentLimiter } from "../middleware/rateLimiter.middleware.js";

const router = express.Router();

// NOTE: POST /api/payment/webhook is registered directly in server.js
// with express.raw() BEFORE express.json() is applied, because
// signature verification needs the exact raw request bytes. It is
// intentionally NOT duplicated here.

router.post("/create-order", authMiddleware, paymentLimiter, createOrder);

router.post("/verify", authMiddleware, paymentLimiter, verifyPayment);

router.post("/cod-confirm", authMiddleware, confirmCodOrder);

router.get("/status/:id", authMiddleware, paymentStatus);

export default router;
