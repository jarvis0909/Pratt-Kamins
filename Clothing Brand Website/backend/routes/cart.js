const express = require('express');
const { getCart, addToCart, updateCartItem, removeFromCart } = require('../controllers/cartController');
const { protect } = require('../middleware/auth');
const { validate, cartItemSchema } = require('../middleware/validate');

const router = express.Router();

router.route('/').get(protect, getCart).post(protect, validate(cartItemSchema), addToCart);
router.route('/:id').put(protect, updateCartItem).delete(protect, removeFromCart);

module.exports = router;
