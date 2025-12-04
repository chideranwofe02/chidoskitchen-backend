// // controllers/referralController.js

// const Referral = require("../models/Referral");
const User = require("../models/User");
const Wallet = require("../models/Wallet");
const validation=require("../validations/ValidateID.js");



exports.getReferrals = async (req, res) => {
  try {
    // Validate request
    const validationResult = validation(req);
    if (validationResult !== true) {
        return res.status(400).json({ message: validationResult });
    }


    const userId = req.body.user; 
    // const user = await User.findById(userId).populate("referrals");
    const user=await User.findById(userId) 
    if (!user) {
      return res.status(400).json({error:true, errMessage: "Please login again to make this request. Seems you're logged out" });
    }   

    const referrals=await User.find({referredBy:user.referralCode, }).select("fullName walletBalance referralEarningForReferrer totalOrders");
   if(referrals.length<=0){
    return res.status(404).json({ error:true,errMessage:"No referrals found" });
   }   
    res.status(200).json({error:false,message:referrals}); 



    // // Calculate total bonus from referrals
    // let totalBonus = 0;
    // for (const referral of referrals) {
    //   totalBonus += referral.bonusAmount || 0;
    // }
    // // Update user's wallet with total bonus
    // let wallet = await Wallet.findOne({ user: userId });

    // if (!wallet) {
    //   wallet = new Wallet({ user: userId, balance: totalBonus });
    // }
    // else {
    //   wallet.balance += totalBonus;
    // }   

    // await wallet.save();

    // res.status(200).json({ referrals, totalBonus, walletBalance: wallet.balance });
  }
    catch (err) {
    res.status(500).json({ error:true, errMessage: "Server error" });
  } 
};


// /**
//  * @desc Get user referrals and bonuses
//  * @route GET /api/referrals
//  * @access Private
//  */
// exports.getReferrals = async (req, res) => {
//   try {
//     const referrals = await Referral.find({ referrer: req.user.id }).populate("referredUser");
//     res.status(200).json(referrals);
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };
