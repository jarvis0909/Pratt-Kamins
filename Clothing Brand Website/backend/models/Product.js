const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  images: [{ type: String, required: true }], // Array of image URLs
  sizes: [{ type: String }], // e.g., ['S', 'M', 'L', 'XL']
  colors: [{ type: String }], // e.g., ['Black', 'White', 'Red']
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  inventory: { type: Number, required: true, default: 0 },
  reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }],
  avgRating: { type: Number, default: 0, min: 0, max: 5 }
}, { timestamps: true });

// Index for search and filters
productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ category: 1, price: 1, sizes: 1, colors: 1 });

module.exports = mongoose.model('Product', productSchema);
