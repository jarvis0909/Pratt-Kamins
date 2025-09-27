const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const mongoose = require('mongoose');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  const { items, shippingAddress, paymentMethod } = req.body;

  // Check inventory
  for (const item of items) {
    const product = await Product.findById(item.product);
    if (!product || product.inventory < item.quantity) {
      return res.status(400).json({ message: `Insufficient inventory for ${product ? product.name : 'product'}` });
    }
  }

  // Calculate total
  const total = items.reduce((acc, item) => acc + (item.quantity * item.price), 0);

  // Create payment intent for Stripe
  let paymentIntent;
  if (paymentMethod === 'stripe') {
    paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(total * 100), // cents
      currency: 'usd',
      metadata: {
        orderId: new mongoose.Types.ObjectId().toString()
      }
    });
  }

  // Create order
  const order = new Order({
    user: req.user._id,
    items: items.map(item => ({
      product: item.product,
      qty: item.quantity,
      size: item.size,
      color: item.color,
      price: item.price
    })),
    total,
    shippingAddress,
    payment: {
      method: paymentMethod,
      id: paymentMethod === 'stripe' ? paymentIntent.id : null,
      status: 'pending'
    }
  });

  const createdOrder = await order.save();

  // Clear cart
  await Cart.findOneAndUpdate(
    { user: req.user._id },
    { items: [] },
    { upsert: true }
  );

  // Update inventory
  for (let item of items) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { inventory: -item.quantity }
    });
  }

  res.status(201).json({
    ...createdOrder._doc,
    clientSecret: paymentMethod === 'stripe' ? paymentIntent.client_secret : null
  });
};

// @desc    Get logged in user orders
// @route   GET /api/orders
// @access  Private
const getUserOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('items.product', 'name images price').sort({ createdAt: -1 });
  res.json(orders);
};

// @desc    Get all orders (admin)
// @route   GET /api/orders/all
// @access  Private/Admin
const getAllOrders = async (req, res) => {
  const orders = await Order.find({}).populate('user', 'name email').populate('items.product', 'name price').sort({ createdAt: -1 });
  res.json(orders);
};

// @desc    Update order status (admin)
// @route   PUT /api/orders/:id
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  const { status } = req.body;
  const order = await Order.findById(req.params.id);

  if (order) {
    order.status = status;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
};

module.exports = { createOrder, getUserOrders, getAllOrders, updateOrderStatus };
