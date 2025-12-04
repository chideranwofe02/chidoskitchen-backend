const express = require("express");
const {
  createOrder,
} = require("../controllers/orderController");
const { verifyToken } = require("../middlewares/authMiddleware");

const router = express.Router();

// Protected route — must be logged in
router.post("/", verifyToken, createOrder);

module.exports = router;
