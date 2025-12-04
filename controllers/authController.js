const User = require("../models/User");
// const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");
const validate_register_user = require("../validations/userValidation");
const validate_login_user = require("../validations/validate_login_user");

const validate_update_profile = require("../validations/validate_update_profile.js");
const validate_change_password = require("../validations/validate_change_password.js");

const hashPassword = require("../hash/hashPassword");
const verifyPassword = require("../hash/comparePassword");

// Register new user
exports.registerUser = async (req, res) => {
  console.log("req.body",req.body);
  try {
    // const { fullName, email, phone, password, referralCode,location } = req.body;
const { fullName, email, phone, password, referralCode, location } = req.body;

    // Validate required fields
   const validation = validate_register_user(req.body);
   console.log("validation",validation);
  if (validation !== true)
    return res.status(400).json({error:true, errMessage: validation });

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: "User already exists." });
 
    // Hash password
    // hashPassword
    const hashedPassword =  await hashPassword(req.body.password);;

    // Generate referral code & link
    const refCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const refLink = `${process.env.BASE_URL}?ref=${refCode}`;

    const user = await User.create({
      fullName,
      email,
      phoneNumber:phone,
      password: hashedPassword,
      referralCode: refCode,

      referralLink: refLink,
      referredBy: referralCode || null,
      location:location||null,
    });

    const token = generateToken(user._id);

    res.status(201).json({
      error:false,
      message: "Registration successful",
      user: { id: user._id, fullName, email, phone, referralCode: refCode, referralLink: refLink },
      token,
    });
  } catch (error) {
    res.status(500).json({error:true, errMessage: error.message });
  }
};

// Login user
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const validation = validate_login_user(req.body);
  if (validation !== true)
    return res.status(400).json({ message: validation });


    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({error:true, errMessage: "Invalid credentials" });

    const isMatch = await verifyPassword(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user._id);
    res.status(200).json({ message: "Login successful", token, user });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.body.user).select("-password");
    if (!user) {
      res.status(404);
      throw new Error("Invalid request-Please login again");
    }
    res.status(200).json({ error: false, user, message: "User profile fetched successfully" });
  } catch (error) {
    next(error);
  }
};



exports.updateUserProfile = async (req, res) => {
  try {
    const request_is_valid=validate_update_profile(req.body);
    if(request_is_valid!==true){
      return res.status(400).json({error:true, errMessage: request_is_valid });
    }
    const user = await User.findById(req.body.user);        
    if (!user) {
      res.status(404);
      throw new Error("Invalid request-Please login again");
    }
    const {email_address, full_name, phone_number, address_input } = req.body;
    user.email = email_address || user.email;
    user.fullName = full_name || user.fullName;
    user.phoneNumber = phone_number || user.phoneNumber;
    user.location = address_input || user.address_input;        
    const updatedUser = await user.save();
    res.status(200).json({ error: false, user: updatedUser, message: "User profile updated successfully" });
  } 
  catch (error) {
    console.error("Error updating user profile:", error);
    res.status(500).json({ error:true, errMessage: error.message });
  }
};


exports.changeUserPassword = async (req, res, next) => {
  try {

    const request_is_valid=validate_change_password(req.body);
    if(request_is_valid!==true){
      return res.status(400).json({error:true, errMessage: request_is_valid });
    } 

    const user = await User.findById(req.body.user);        
    if (!user) {
      res.status(404);
      throw new Error("Invalid request-Please login again");
    }
    const { old_password, new_password } = req.body;

    const isMatch = await verifyPassword(old_password, user.password);
    if (!isMatch) return res.status(400).json({error:true, errMessage: "Current password is incorrect" });    
    const hashedPassword =  await hashPassword(new_password);
    user.password = hashedPassword;

    const updatedUser = await user.save();
    res.status(200).json({ error: false, user: updatedUser, message: "Password changed successfully" });
  } 
  catch (error) {
    res.status(500).json({ error:true, errMessage: error.message });
  } 
};
