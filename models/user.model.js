const mongoose = require("mongoose");

const userModel = mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "username is required"],
    },
    email: {
      type: String,
      required: [true, "email is required"],
      match: [/^\S+@\S+\.\S+$/, "no matching"],
    },
    password: {
      type: String,
      required: [true, "password is required"],
      minLength: 8,
    },
    phone: String,
    image: String,
    country: String,
    role: {
      type: String,
      enum: ["admin", "user"],
      default: "user",
    },
    status: {
      type: String,
      enum: ["active", "inActive"],
      default: "inActive",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("User", userModel);
