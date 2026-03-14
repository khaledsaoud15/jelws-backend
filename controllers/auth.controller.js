const User = require("../models/user.model");
const CryptoJS = require("crypto-js");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { username, email, password, phone, address, image } = req.body;
    const user = await User.findOne({ email });
    if (user) {
      res.status(401).json({ message: "User already exists" });
    } else {
      const encryptedPassword = CryptoJS.AES.encrypt(
        password,
        process.env.PASS_KEY,
      ).toString();

      const newUser = new User({
        username,
        email,
        password: encryptedPassword,
        phone,
        address,
        image,
      });
      await newUser.save();
      res.status(201).json({ message: "user created" });
    }
  } catch (err) {
    res.status(500).json(err.message);
  }
};

const login = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    !user && res.status(401).json("User not found");

    const decryptedPassword = CryptoJS.AES.decrypt(
      user.password,
      process.env.PASS_KEY,
    ).toString(CryptoJS.enc.Utf8);

    if (decryptedPassword !== req.body.password) {
      res.status(401).json("Incorrect password");
    }

    const payload = {
      role: user.role,
      id: user.id,
    };

    const accessToken = jwt.sign(payload, process.env.JWT_SECRET);

    const { password, ...others } = user._doc;

    res.status(200).json({ ...others, token: accessToken });
  } catch (err) {
    res.status(500).json(err.message);
  }
};

module.exports = {
  register,
  login,
};
