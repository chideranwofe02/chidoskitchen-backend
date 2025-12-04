const FoodItem = require('../models/Food');

exports.fetchFoodItems = async (req, res) => {
  try {
    const foodItems = await FoodItem.find();
    if(foodItems.length <1) return res.status(404).json({error:true, errMessage: "No food available at the moment, please try again later "})

    res.status(200).json({ error: false, foodItems, message: "Food items fetched successfully" });
  } catch (error) {
    res.status(500).json({ error: true, errMessage: error.message });
  }
}