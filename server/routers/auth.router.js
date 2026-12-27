import express from "express";

import {
    register,
    login,
    logout,
    getProfile,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword,
    refreshToken,
    verifyEmail
} from "../controllers/auth.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import { authLimiter } from "../middleware/rateLimiter.middleware.js";

const router = express.Router();

router.post("/register", authLimiter, register);

router.get("/verify-email/:token", verifyEmail);

router.post("/login", authLimiter, login);

router.post("/logout", logout);

router.get("/profile", authMiddleware, getProfile);

router.put("/update-profile", authMiddleware, updateProfile);

router.put("/change-password", authMiddleware, changePassword);

router.post("/forgot-password", authLimiter, forgotPassword);

router.put("/reset-password/:token", authLimiter, resetPassword);

router.post("/refresh-token", refreshToken);

export default router;
