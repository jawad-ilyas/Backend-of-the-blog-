import { Router } from "express";
import {
  addComment,
  getComments,
  updateComment,
  deleteComment,
} from "../controllers/comment.controller.js";
import { authMiddleware } from "../middlerware/auth.middleware.js";

const router = Router();

// ----------------------------
// 1️⃣ Add Comment (Protected)
// POST /blogs/:id/comment
// ----------------------------
router.route("/:id/comment").post(authMiddleware, addComment);

// ----------------------------
// 2️⃣ Get Comments (Public)
// GET /blogs/:id/comments
// ----------------------------
router.route("/:id/comments").get(getComments);

// ----------------------------
// 3️⃣ Update Comment (Protected: Author/Admin)
// PUT /blogs/:id/comment/:commentId
// ----------------------------
router.route("/:id/comment/:commentId").put(authMiddleware, updateComment);

// ----------------------------
// 4️⃣ Delete Comment (Protected: Author/Admin)
// DELETE /blogs/:id/comment/:commentId
// ----------------------------
router.route("/:id/comment/:commentId").delete(authMiddleware, deleteComment);

export default router;
