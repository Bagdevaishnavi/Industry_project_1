import express from "express";

import {
    addToCart,
    getCart,
    updateCart,
    removeFromCart,
    clearCart
} from "../controllers/cart.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

// ================= Add To Cart =================

router.post(
    "/add",
    authMiddleware,
    addToCart
);

// ================= Get Cart =================

router.get(
    "/",
    authMiddleware,
    getCart
);

// ================= Update Cart =================

router.put(
    "/update/:productId",
    authMiddleware,
    updateCart
);

// ================= Remove Product =================

router.delete(
    "/remove/:productId",
    authMiddleware,
    removeFromCart
);

// ================= Clear Cart =================

router.delete(
    "/clear",
    authMiddleware,
    clearCart
);

export default router;