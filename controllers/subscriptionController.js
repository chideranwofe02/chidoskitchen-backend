// controllers/subscriptionController.js

const Subscription = require("../models/Subscription");

/**
 * @desc Create a subscription plan
 * @route POST /api/subscriptions
 * @access Private (Students only)
 */
exports.createSubscription = async (req, res) => {
  try {
    const { days, durationWeeks, deliveryType } = req.body;

    if (!days || !Array.isArray(days))
      return res.status(400).json({ message: "Invalid subscription data" });

    const newSub = await Subscription.create({
      user: req.user.id,
      days,
      durationWeeks,
      deliveryType,
    });

    res
      .status(201)
      .json({ message: "Subscription created successfully", subscription: newSub });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

/**
 * @desc Get logged-in user's subscriptions
 * @route GET /api/subscriptions/my
 * @access Private
 */
exports.getMySubscriptions = async (req, res) => {
  try {
    const subs = await Subscription.find({ user: req.user.id }).populate("days.breakfast lunch dinner");
    res.status(200).json(subs);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
