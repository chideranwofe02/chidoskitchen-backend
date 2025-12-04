const Admin = require("../models/Admin");
const generateToken = require("../utils/generateToken");
const { hashPassword, matchPassword } = require("../utils/hashPassword");

/**
 * @desc Admin login
 * @route POST /api/admin/login
 */
exports.adminLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(400).json({ message: "Admin not found" });

    const isMatch = await matchPassword(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: "Incorrect password" });

    res.json({
      success: true,
      token: generateToken(admin._id),
      admin: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
