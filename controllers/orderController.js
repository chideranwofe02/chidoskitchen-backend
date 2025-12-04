const User = require("../models/User");
const Order = require("../models/Order");
const Wallet = require("../models/Wallet");
const validate_place_order = require("../validations/validate_place_order");

// Place a new order
exports.placeOrder = async (req, res) => {
  try {
    const { userId, items, deliveryType, address, paymentMethod } = req.body;   
    const request_is_valid=validate_place_order(req.body);
    if(request_is_valid!==true){
      return res.status(400).json({error:true, errMessage: request_is_valid });
    }   
    const user = await User.findBy
Id(userId);
    if (!user) {
      res.status(404);
      throw new Error("Invalid request-Please login again");
    }
    // Calculate totals
    let subtotal = 0;   
    items.forEach((item) => {
      subtotal += item.price * item.qty;
    });
    const deliveryFee = deliveryType === "delivery" ? 500 : 0;      
    const totalAmount = subtotal + deliveryFee;

    // Handle wallet payment    
    if (paymentMethod === "wallet") {
      const wallet = await Wallet.findOne({ user: userId });            
        if (!wallet || wallet.balance < totalAmount) {      
            return res.status(400).json({error:true, errMessage: "Insufficient wallet balance" });
        wallet.balance -= totalAmount;
        wallet.transactions.push({
          type: "debit",
          amount: totalAmount,  
            description: "Order payment",
        });
        await wallet.save();
      } 
    }

    // Create order 
    const newOrder = new Order({
      user: userId,
      items,    
        deliveryType,   
        address: deliveryType === "delivery" ? address : "",    
        paymentMethod,
        paymentStatus: paymentMethod === "wallet" ? "paid" : "pending",
        subtotal,
        deliveryFee,
        totalAmount,
    });
    const savedOrder = await newOrder.save();
    res.status(201).json({ error: false, order: savedOrder, message: "Order placed successfully" });
    } catch (error) {

    console.error("Error placing order:", error);
    res.status(500).json({ error:true, errMessage: error.message });
    }

};

// Additional order-related controllers can be added here (e.g., getOrderStatus, cancelOrder, etc.) 

// Fetch orders for a user
