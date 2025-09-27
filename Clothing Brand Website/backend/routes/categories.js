const express = require('express');
const Category = require('../models/Category');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
router.get('/', async (req, res) => {
  const categories = await Category.find({});
  res.json(categories);
});

// @desc    Create category
// @route   POST /api/categories
// @access  Private/Admin
router.post('/', protect, adminOnly, async (req, res) => {
  const { name, image, description } = req.body;
  const category = new Category({
    name,
    slug: name.toLowerCase().replace(/ /g, '-'),
    image,
    description
  });
  const createdCategory = await category.save();
  res.status(201).json(createdCategory);
});

module.exports = router;
