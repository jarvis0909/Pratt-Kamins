const Wishlist = require('../models/Wishlist');
const Product = require('../models/Product');

// @desc    Get user wishlist
// @route   GET /api/wishlist
// @access  Private
const getWishlist = async (req, res) => {
  const wishlist = await Wishlist.findOne({ user: req.user._id }).populate('products', 'name images price');
  if (wishlist) {
    res.json(wishlist);
  } else {
    res.json({ products: [] });
  }
};

// @desc    Add product to wishlist
// @route   POST /api/wishlist
// @access  Private
const addToWishlist = async (req, res) => {
  const { product } = req.body;

  const productDoc = await Product.findById(product);
  if (!productDoc) {
    return res.status(404).json({ message: 'Product not found' });
  }

  let wishlist = await Wishlist.findOne({ user: req.user._id });

  if (!wishlist) {
    wishlist = new Wishlist({ user: req.user._id, products: [] });
  }

  if (!wishlist.products.includes(product)) {
    wishlist.products.push(product);
    await wishlist.save();
  }

  await wishlist.populate('products', 'name images price');
  res.json(wishlist);
};

// @desc    Remove product from wishlist
// @route   DELETE /api/wishlist/:id
// @access  Private
const removeFromWishlist = async (req, res) => {
  const wishlist = await Wishlist.findOne({ user: req.user._id });

  if (!wishlist) {
    return res.status(404).json({ message: 'Wishlist not found' });
  }

  wishlist.products = wishlist.products.filter(p => p.toString() !== req.params.id);
  await wishlist.save();
  await wishlist.populate('products', 'name images price');
  res.json(wishlist);
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
