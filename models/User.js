const mongoose = require("mongoose");
const { hashPassword } = require("../utils/hashPassword");

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phoneNumber: { type: String, required: true },
    password: { type: String, required: true },
    referralCode: { type: String, unique: true },
    referredBy: { type: String }, // code of person who referred them
    referralLink: { type: String },
    totalReferrals: { type: Number, default: 0 },
    referralEarningForReferrer: {type: Number, default: 0,},
    location: { type: String },
    walletBalance: { type: Number, default: 0 },
    referralBonus: { type: Number, default: 0 },
    ActiveSubscription: { type: String, enum: ["Weekly Plan", "Monthly Plan", "No Active subscription"], default: "No Active subscription" },
    totalOrders: { type: Number, default: 0 },
    isAdmin: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Generate referral code and link before saving
userSchema.pre("save", async function (next) {
  if (this.isNew) {
    this.referralCode = this._id.toString().slice(-6);
    this.referralLink = `${process.env.FRONTEND_URL}/register.html?ref=${this.referralCode}`;
  }

  // if (this.isModified("password")) {
  //   this.password = await hashPassword(this.password);
  // }
  next();
});

const User = mongoose.model("User", userSchema);
module.exports = User;
