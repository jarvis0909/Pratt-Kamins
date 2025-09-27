const Review = require('../models/Review');
const Product = require('../models/Product');

// @desc    Get reviews for a product
// @route   GET /api/reviews/:productId
// @access  Public
const getReviews = async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId })
    .populate('user', 'name')
    .sort({ createdAt: -1 });
  res.json(reviews);
};

// @desc    Add review to product
// @route   POST /api/reviews/:productId
// @access  Private
const addReview = async (req, res) => {
  const { rating, comment } = req.body;

  const review = new Review({
    product: req.params.productId,
    user: req.user._id,
    rating,
    comment
  });

  const createdReview = await review.save();

  // Update product avg rating
  const reviews = await Review.find({ product: req.params.productId });
  const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;

  await Product.findByIdAndUpdate(req.params.productId, { avgRating });

  await createdReview.populate('user', 'name');
  res.status(201).json(createdReview);
};

module.exports = { getReviews, addReview };
