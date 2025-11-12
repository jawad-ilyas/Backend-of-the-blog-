import { Router } from "express";
import {
  createBlog,
  getBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
  likeBlog,
  addComment,
  searchBlogs,
} from "../controllers/blog.controller.js";
import { authMiddleware } from "../middlerware/auth.middleware.js";

const router = Router();

// ----------------------------
// Public routes
// ----------------------------

// GET /blogs → fetch all blogs
router.route("/").get(getBlogs);

// GET /blogs/:id → fetch single blog
router.route("/:id").get(getBlogById);

// ----------------------------
// Protected routes
// ----------------------------

// POST /blogs → create blog
router.route("/").post(authMiddleware, createBlog);

// PUT /blogs/:id → update blog (author/admin)
router.route("/:id").put(authMiddleware, updateBlog);

// DELETE /blogs/:id → delete blog (author/admin)
router.route("/:id").delete(authMiddleware, deleteBlog);

// POST /blogs/:id/like → like/unlike blog
router.route("/:id/like").post(authMiddleware, likeBlog);

// POST /blogs/:id/comment → add comment
router.route("/:id/comment").post(authMiddleware, addComment);
router.route("/search").get(searchBlogs);

export default router;
