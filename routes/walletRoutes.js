const express = require("express");
const {
  getWallet,
  fundWallet,
} = require("../controllers/walletController");
const { verifyToken } = require("../middlewares/authMiddleware");

const router = express.Router();

// Protected routes
router.get("/", verifyToken, getWallet);
router.post("/fund", verifyToken, fundWallet);

module.exports = router;
