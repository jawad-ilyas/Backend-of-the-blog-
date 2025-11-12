import { Router } from "express";
import {
  getUserProfile,
  loginUser,
  logoutUser,
  registerUser,
  updateUserProfile,
  getUserProfileById,
  getUserStatsById,
} from "../controllers/user.controller.js";
import { validateLogin, validateRegister } from "../middlerware/validation.middleware.js";
import { authMiddleware } from "../middlerware/auth.middleware.js";

const router = Router();

// ----------------------------
// Auth routes
// ----------------------------
router.route("/register").post(validateRegister, registerUser);
router.route("/login").post(validateLogin, loginUser);
router.route("/logout").post(authMiddleware, logoutUser);

// ----------------------------
// Profile routes
// ----------------------------

// GET /users/profile → logged-in user profile
router.route("/profile").get(authMiddleware, getUserProfile);

// PUT /users/profile → update logged-in user profile (avatar, bio)
router.route("/profile").put(authMiddleware, updateUserProfile);

// GET /users/:id/profile → fetch any user's profile + stats (public)
router.route("/:id/profile").get(getUserProfileById);

// GET /users/:id/stats → fetch only stats (public)
router.route("/:id/stats").get(getUserStatsById);

export default router;
