const Product = require("../models/product.model");

const addProduct = async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    const savedProduct = await newProduct.save();

    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

const getProduct = async (req, res) => {
  try {
    const category = req.query.category;
    let products;
    if (category) {
      products = await Product.find({ category: { $in: [category] } });
    } else {
      products = await Product.find();
    }

    res.status(200).json(products);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

const updateProduct = async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, { $set: req.body });
    res.status(200).json({ message: "updated successfuly" });
  } catch (err) {
    res.status(500).json(err.message);
  }
};
const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "deleted successfuly" });
  } catch (err) {
    res.status(500).json(err.message);
  }
};



module.exports = {
  addProduct,
  getProduct,
  updateProduct,
  deleteProduct,
};
