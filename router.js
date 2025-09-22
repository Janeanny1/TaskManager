const Product = require("./Product");
const express = require("express");
const router = express.Router();

// Create a new product
router.post("/products", async (req, res, next) => {
  try {
    const newProduct = new Product(req.body);
  const savedProduct = await newProduct.save();
  console.log('Product saved:', savedProduct);
  res.status(201).json(savedProduct);
  } catch (err) {
    next(err);
  }
});

// Get all products
router.get("/products", async (req, res, next) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    next(err);
  }
});

// Get a product by ID
router.get("/products/:id", async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    next(err);
  }
});

// Update a product by ID
router.put("/products/:id", async (req, res, next) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedProduct) return res.status(404).json({ error: "Product not found" });
    res.json(updatedProduct);
  } catch (err) {
    next(err);
  }
});

// Delete a product by ID
router.delete("/products/:id", async (req, res, next) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) return res.status(404).json({ error: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

