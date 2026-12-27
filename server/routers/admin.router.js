import express from "express";

import {
    getUsers,
    getOrders,
    lowStockProducts,
    toggleBlockUser,
    deleteUser
} from "../controllers/admin.controller.js";

import { getDashboard } from "../controllers/dashboard.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const router = express.Router();

router.get("/dashboard", authMiddleware, adminMiddleware, getDashboard);

router.get("/users", authMiddleware, adminMiddleware, getUsers);

router.get("/orders", authMiddleware, adminMiddleware, getOrders);

router.get("/low-stock", authMiddleware, adminMiddleware, lowStockProducts);

router.put("/users/:id/block", authMiddleware, adminMiddleware, toggleBlockUser);

router.delete("/users/:id", authMiddleware, adminMiddleware, deleteUser);

export default router;
