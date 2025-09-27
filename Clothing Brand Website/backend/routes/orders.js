const express = require('express');
const { createOrder, getUserOrders, getAllOrders, updateOrderStatus } = require('../controllers/orderController');
const { protect, adminOnly } = require('../middleware/auth');
const { validate, orderSchema } = require('../middleware/validate');

const router = express.Router();

router.route('/').get(protect, getUserOrders).post(protect, validate(orderSchema), createOrder);
router.get('/all', protect, adminOnly, getAllOrders);
router.put('/:id', protect, adminOnly, updateOrderStatus);

module.exports = router;
