const { User } = require("../models");

const signup = async (req, res) => {
  try {
    const { name, mobile, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ where: { mobile } });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "Mobile number already registered!" });
    }

    // Create new user
    const user = await User.create({ name, mobile, password });
    console.log("New user created:", user);

    res.json({
      success: true,
      message: "Account created successfully!",
      user: { id: user.id, name: user.name, mobile: user.mobile },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error creating account" });
  }
};

const signin = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    const user = await User.findOne({ where: { mobile } });

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found!" });
    }

    if (user.password !== password) {
      return res
        .status(401)
        .json({ success: false, message: "Incorrect password!" });
    }

    res.json({
      success: true,
      message: "Login successful!",
      user: { id: user.id, name: user.name, mobile: user.mobile },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error signing in" });
  }
};

module.exports = { signup, signin };
