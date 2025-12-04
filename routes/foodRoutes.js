const express = require("express");
const {
  fetchFoodItems
} = require("../controllers/foodController.js");

const router = express.Router();

// Public route
router.get("/", fetchFoodItems);

// Admin-only route
// router.post("/", verifyToken, verifyAdmin, addFood);

module.exports = router;
