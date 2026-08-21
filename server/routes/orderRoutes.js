const express = require("express");
const router = express.Router();

const Order = require("../models/Order");
const Cart = require("../models/Cart");
const protect = require("../middleware/authMiddleware");

// Place order
router.post("/", protect, async (req, res) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;

    // User oda cart ah fetch pannunga, product details kூடа
    const cart = await Cart.findOne({ userId: req.user.userId }).populate("items.productId");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    // Order items build pannunga
    const orderItems = cart.items.map((item) => ({
      productId: item.productId._id,
      name: item.productId.name,
      image: item.productId.image,
      price: item.productId.price,
      quantity: item.quantity
    }));

    const totalAmount = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const order = new Order({
      userId: req.user.userId,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      totalAmount
    });

    const savedOrder = await order.save();

    // Order place aana pinnadi, cart ah empty pannunga
    cart.items = [];
    await cart.save();

    res.status(201).json(savedOrder);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get logged-in user's orders
router.get("/", protect, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single order by ID
router.get("/:id", protect, async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, userId: req.user.userId });
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Buy Now - cart ah touch pannaamal, direct ah oru product order pannunga
router.post("/buy-now", protect, async (req, res) => {
  try {
    const { productId, quantity, shippingAddress, paymentMethod } = req.body;

    const Product = require("../models/Product");
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const orderItems = [{
      productId: product._id,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity: quantity || 1
    }];

    const totalAmount = product.price * (quantity || 1);

    const order = new Order({
      userId: req.user.userId,
      items: orderItems,
      shippingAddress,
      paymentMethod,
      totalAmount
    });

    const savedOrder = await order.save();

    res.status(201).json(savedOrder);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
