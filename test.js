// const mongoose = require("mongoose");
// const Food = require("./models/Food");
// require("dotenv").config();

// mongoose
//   .connect(process.env.MONGO_URI, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//   })
//   .then(async () => {
  

//       try {
//     const food = new Food({
//       name: "Yam and Egg Sauce",
//       category: "Main Dish",
//       mealType: "Breakfast",
//       price: 1800,
//       description: "Boiled yam served with spicy tomato and egg sauce.",
//       image: "https://chidoskitchen.com/images/yam-egg.jpg",
//       ingredients: ["Yam", "Eggs", "Tomato", "Onion", "Pepper", "Oil"],
//       nutrition: {
//         calories: 520,
//         protein: 20,
//         carbs: 60,
//         fat: 15,
//       },
//       tags: ["spicy", "local", "popular"],
//       preparationTime: 20,
//       dailyStock: 30,
//       discount: 0,
//     });

//     await food.save();
//     console.log("✅ Food item saved:", food);
//   } catch (err) {
//     console.error("❌ Error saving food:", err.message);
//   }

    
//   })
//   .catch((err) => console.error("❌ MongoDB Connection Error:", err.message));




// // const Food = require("./models/Food");
// // const mongoose = require("mongoose");

// // async function createBreakfastFood() {
// //   try {
// //     const food = new Food({
// //       name: "Yam and Egg Sauce",
// //       category: "Main Dish",
// //       mealType: "Breakfast",
// //       price: 1800,
// //       description: "Boiled yam served with spicy tomato and egg sauce.",
// //       image: "https://chidoskitchen.com/images/yam-egg.jpg",
// //       ingredients: ["Yam", "Eggs", "Tomato", "Onion", "Pepper", "Oil"],
// //       nutrition: {
// //         calories: 520,
// //         protein: 20,
// //         carbs: 60,
// //         fat: 15,
// //       },
// //       tags: ["spicy", "local", "popular"],
// //       preparationTime: 20,
// //       dailyStock: 30,
// //       discount: 0,
// //     });

// //     await food.save();
// //     console.log("✅ Food item saved:", food);
// //   } catch (err) {
// //     console.error("❌ Error saving food:", err.message);
// //   }
// // }

// // createBreakfastFood();









const mongoose = require("mongoose");
const Food = require("./models/Food");
require("dotenv").config();

mongoose
  .connect(process.env.db_Url)
  .then(async () => {
    console.log("✅ MongoDB Connected");

   const food = new Food({
      name: "Yam and Egg Sauce",
      category: "Main Dish",
      mealType: "Breakfast",
      price: 1800,
      description: "Boiled yam served with spicy tomato and egg sauce.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnP0TAu517OEisSkWK-30aBo_s3sqxSrIxCQ&s",
      ingredients: ["Yam", "Eggs", "Tomato", "Onion", "Pepper", "Oil"],
      nutrition: {
        calories: 520,
        protein: 20,
        carbs: 60,
        fat: 15,
      },
      tags: ["spicy", "local", "popular"],
      preparationTime: 20,
      dailyStock: 30,
      discount: 0,
    });


    await food.save();
    console.log("✅ Food item saved:", food);

    await mongoose.disconnect();
  })
  .catch((err) => console.error("❌ MongoDB Connection Error:", err.message));
