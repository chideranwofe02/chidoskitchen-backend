// controllers/walletController.js

const Wallet = require("../models/Wallet");

/**
 * @desc Get wallet balance
 * @route GET /api/wallet
 * @access Private
 */
exports.getWallet = async (req, res) => {
  try {
    const wallet = await Wallet.findOne({ user: req.user.id });
    if (!wallet)
      return res.status(404).json({ message: "Wallet not found" });
    res.status(200).json(wallet);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * @desc Fund wallet
 * @route POST /api/wallet/fund
 * @access Private
 */
exports.fundWallet = async (req, res) => {
  try {
    const { amount } = req.body;
    if (!amount || amount <= 0)
      return res.status(400).json({ message: "Invalid amount" });

    const wallet = await Wallet.findOneAndUpdate(
      { user: req.user.id },
      { $inc: { balance: amount } },
      { new: true, upsert: true }
    );

    res.status(200).json({ message: "Wallet funded successfully", wallet });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
