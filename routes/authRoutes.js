const express = require("express");
const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  changeUserPassword

} = require("../controllers/authController.js");
// const { verifyToken } = require("../middlewares/authMiddleware");
const verifyToken = require("../utils/verifytoken.js");
// const { updateSearchIndex } = require("../models/User.js");
const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected route
router.post("/profile",verifyToken, getUserProfile);
router.post("/profile/update",verifyToken, updateUserProfile);
router.post("/password/update",verifyToken, changeUserPassword);
module.exports = router;
