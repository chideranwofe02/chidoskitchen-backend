const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Food name is required"],
      trim: true,
      // unique: true,
    },

    category: {
      type: String,
      required: [true, "Food category is required"],
      enum: [
        "Main Dish",
        "Swallow",
        "Soup",
        "Side",
        "Snack",
        "Drink",
        "Grill",
        "Combo",
      ],
    },

    mealType: {
      type: String,
      required: [true, "Meal type is required"],
      enum: ["Breakfast", "Lunch", "Dinner"],
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },

    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description too long"],
    },

    image: {
      type: String,
      default: "https://via.placeholder.com/500x300?text=Chidos+Kitchen",
    },

    available: {
      type: Boolean,
      default: true,
    },

    ingredients: {
      type: [String],
      default: [],
    },

    nutrition: {
      calories: { type: Number, default: 0 },
      protein: { type: Number, default: 0 }, // in grams
      carbs: { type: Number, default: 0 },
      fat: { type: Number, default: 0 },
    },

    tags: {
      type: [String], // e.g. ["spicy", "vegan", "family"]
      default: [],
    },

    preparationTime: {
      type: Number, // in minutes
      default: 15,
    },

    dailyStock: {
      type: Number,
      default: 0,
    },

    discount: {
      type: Number, // percentage
      default: 0,
      min: [0, "Discount cannot be negative"],
      max: [100, "Discount cannot exceed 100%"],
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Food", foodSchema);
