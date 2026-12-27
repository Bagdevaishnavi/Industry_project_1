import express from "express";

import {
  addCategory,
  getAllCategories,
  getCategory,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const router = express.Router();

// Add Category
router.post(
  "/add",
  authMiddleware,
  adminMiddleware,
  addCategory
);

// Get All Categories
router.get("/", getAllCategories);

// Get Single Category
router.get("/:id", getCategory);

// Update Category
router.put(
  "/update/:id",
  authMiddleware,
  adminMiddleware,
  updateCategory
);

// Delete Category
router.delete(
  "/delete/:id",
  authMiddleware,
  adminMiddleware,
  deleteCategory
);

export default router;