const express = require("express");
const {
  createSubscription,
  getUserSubscriptions,
} = require("../controllers/subscriptionController");
const { verifyToken } = require("../middlewares/authMiddleware");

const router = express.Router();

// Protected routes
router.post("/", verifyToken, createSubscription);
router.get("/", verifyToken, getUserSubscriptions);

module.exports = router;
