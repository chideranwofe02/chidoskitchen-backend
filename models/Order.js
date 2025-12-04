const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: [
      {
        foodId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Food",
          required: true,
        },
        name: String,
        price: Number,
        qty: Number,
        total: Number, // price * qty
      },
    ],

    // Delivery Information
    deliveryType: {
      type: String,
      enum: ["pickup", "delivery"],
      required: true,
    },

    address: { type: String, default: "" },

    // Payment Info
    paymentMethod: {
      type: String,
      enum: ["wallet", "transfer"],
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },

    orderStatus: {
      type: String,
      enum: ["received", "preparing", "enroute", "completed", "cancelled"],
      default: "received",
    },

    subtotal: { type: Number, required: true },
    deliveryFee: { type: Number, default: 0 },
    totalAmount: { type: Number, required: true },

    // Referral Tracking (optional)
    referredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    referralEarned: {
      type: Number,
      default: 0, // eg: if you give 5% or 10% referral bonus
    },
  },

  { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);
