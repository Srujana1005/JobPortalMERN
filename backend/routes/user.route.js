import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import upload from "../middlewares/multer.js";

import {
  login,
  logout,
  register,
  updateprofile
} from "../controllers/user.controller.js";

const router = express.Router();

router.route("/register").post(upload.single("file"), register);
router.route("/login").post(login);
router.route("/profile/update").post(
  isAuthenticated,
  upload.single("file"),
  updateprofile
);
router.route("/logout").get(logout);

export default router;