const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema({
  enabled: { type: Boolean, default: false }, // user can toggle breakfast/lunch/dinner ON/OFF
  food: { type: mongoose.Schema.Types.ObjectId, ref: "Food" }, // the specific meal chosen
});

const daySchema = new mongoose.Schema({
  day: {
    type: String,
    enum: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    required: true,
  },
  breakfast: mealSchema,
  lunch: mealSchema,
  dinner: mealSchema,
});

const subscriptionSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    days: [daySchema],
    durationWeeks: { type: Number, default: 1 }, // how many weeks to repeat this plan
    startDate: { type: Date, default: Date.now },
    deliveryType: {
      type: String,
      enum: ["pickup", "delivery"],
      default: "delivery",
    },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Subscription = mongoose.model("Subscription", subscriptionSchema);
module.exports = Subscription;
