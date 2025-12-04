const express = require("express");
const {
  getReferrals,
} = require("../controllers/referralController");
// const { verifyToken } = require("../middlewares/authMiddleware");
const verifyToken = require("../utils/verifytoken.js");


const Router = express.Router();

// Protected route
// router.get("/", verifyToken, getReferrals);
Router.post("/", verifyToken, getReferrals);

module.exports = Router;
