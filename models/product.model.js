const mongoose = require("mongoose");

const productModel = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "title is required"],
      minLength: [10, "length is less than 10"],
    },
    description: {
      type: String,
      required: [true, "description is required"],
    },
    image: {
      type: String,
      required: [true, "image is required"],
    },
    price: {
      type: Number,
      required: [true, "price is required"],
    },
    category: {
      type: [String],
      required: [true, "category is required"],
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Product", productModel);
