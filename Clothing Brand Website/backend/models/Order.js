const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  qty: { type: Number, required: true },
  size: { type: String },
  color: { type: String },
  price: { type: Number, required: true }
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [orderItemSchema],
  total: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
  shippingAddress: {
    street: { type: String, required: true },
    city: { type: String, required: true },
    zip: { type: String, required: true },
    country: { type: String, required: true }
  },
  payment: {
    method: { type: String, enum: ['stripe', 'razorpay'], required: true },
    id: { type: String, required: true }, // Payment intent ID
    status: { type: String, enum: ['pending', 'succeeded', 'failed'], default: 'pending' }
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
