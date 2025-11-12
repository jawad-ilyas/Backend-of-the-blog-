import { Router } from "express";
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controller.js";
import { authMiddleware } from "../middlerware/auth.middleware.js";

const router = Router();

// ----------------------------
// 1️⃣ Public Routes
// ----------------------------

// GET /categories → fetch all categories
router.route("/").get(getCategories);

// GET /categories/:id → fetch single category
router.route("/:id").get(getCategoryById);

// ----------------------------
// 2️⃣ Admin Protected Routes
// ----------------------------

// POST /categories → create new category
router.route("/").post(authMiddleware, createCategory);

// PUT /categories/:id → update category
router.route("/:id").put(authMiddleware, updateCategory);

// DELETE /categories/:id → delete category
router.route("/:id").delete(authMiddleware, deleteCategory);

export default router;
