const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
const getStats = async (req, res) => {
  const totalProducts = await Product.countDocuments();
  const totalOrders = await Order.countDocuments();
  const totalUsers = await User.countDocuments();
  const totalRevenue = await Order.aggregate([
    { $match: { 'payment.status': 'succeeded' } },
    { $group: { _id: null, total: { $sum: '$total' } } }
  ]);

  res.json({
    totalProducts,
    totalOrders,
    totalUsers,
    totalRevenue: totalRevenue[0]?.total || 0
  });
};

// @desc    Update product inventory
// @route   PUT /api/admin/products/:id/inventory
// @access  Private/Admin
const updateInventory = async (req, res) => {
  const { inventory } = req.body;
  const product = await Product.findById(req.params.id);

  if (product) {
    product.inventory = inventory;
    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

module.exports = { getStats, updateInventory };
