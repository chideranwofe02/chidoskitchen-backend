const express = require("express");
const { verifyToken, verifyAdmin } = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/stats", verifyToken, verifyAdmin, async (req, res) => {
  res.json({ message: "Admin stats endpoint (to be implemented)" });
});

module.exports = router;
