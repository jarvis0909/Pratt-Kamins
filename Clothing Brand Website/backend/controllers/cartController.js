const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Get user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product', 'name images price sizes colors');
  if (cart) {
    res.json(cart);
  } else {
    res.json({ items: [] });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
  const { product, qty, size, color } = req.body;

  const productDoc = await Product.findById(product);
  if (!productDoc) {
    return res.status(404).json({ message: 'Product not found' });
  }

  if (productDoc.inventory < qty) {
    return res.status(400).json({ message: 'Insufficient inventory' });
  }

  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = new Cart({ user: req.user._id, items: [] });
  }

  const itemIndex = cart.items.findIndex(item =>
    item.product.toString() === product &&
    item.size === size &&
    item.color === color
  );

  if (itemIndex > -1) {
    cart.items[itemIndex].qty += qty;
  } else {
    cart.items.push({
      product,
      qty,
      size,
      color,
      price: productDoc.price
    });
  }

  await cart.save();
  await cart.populate('items.product', 'name images price sizes colors');
  res.json(cart);
};

// @desc    Update cart item
// @route   PUT /api/cart/:id
// @access  Private
const updateCartItem = async (req, res) => {
  const { qty } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    return res.status(404).json({ message: 'Cart not found' });
  }

  const item = cart.items.id(req.params.id);
  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }

  item.qty = qty;
  await cart.save();
  await cart.populate('items.product', 'name images price sizes colors');
  res.json(cart);
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
const removeFromCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    return res.status(404).json({ message: 'Cart not found' });
  }

  cart.items = cart.items.filter(item => item._id.toString() !== req.params.id);
  await cart.save();
  await cart.populate('items.product', 'name images price sizes colors');
  res.json(cart);
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart };
