const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  id: Number,
  name: String,
  brand: String,
  category: String,
  price: Number,
  rating: Number,
  stock: Boolean,
  description: String,
  image: String
});

module.exports = mongoose.model("Product", productSchema);