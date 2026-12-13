
import express from "express";

import isAuthenticated from "../middlewares/isAuthenticated.js";
import upload from "../middlewares/multer.js";

import {
  login,
  logout,
  register,
  updateprofile,
} from "../controllers/user.controller.js";

const router = express.Router();

// Register
router.route("/register").post(
  upload.single("file"),
  register
);

// Login
router.route("/login").post(login);

// Update profile: Resume + Profile Photo
router.route("/profile/update").post(
  isAuthenticated,
  upload.fields([
    {
      name: "file",
      maxCount: 1,
    },
    {
      name: "profilePhoto",
      maxCount: 1,
    },
  ]),
  updateprofile
);

// Logout
router.route("/logout").get(logout);

export default router;
