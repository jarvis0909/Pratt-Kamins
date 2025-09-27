const express = require('express');
const { getReviews, addReview } = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');
const { validate, reviewSchema } = require('../middleware/validate');

const router = express.Router();

router.route('/:productId').get(getReviews).post(protect, validate(reviewSchema), addReview);

module.exports = router;
