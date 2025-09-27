const express = require('express');
const { getStats, updateInventory } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/stats', protect, adminOnly, getStats);
router.put('/products/:id/inventory', protect, adminOnly, updateInventory);

module.exports = router;
