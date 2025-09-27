const Joi = require('joi');

// User registration validation
const userRegistrationSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});

// User login validation
const userLoginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

// Product creation validation
const productSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  description: Joi.string().min(10).required(),
  price: Joi.number().positive().required(),
  images: Joi.array().items(Joi.string().uri()).min(1).required(),
  sizes: Joi.array().items(Joi.string().valid('S', 'M', 'L', 'XL', 'XXL')).optional(),
  colors: Joi.array().items(Joi.string()).optional(),
  category: Joi.string().required(),
  inventory: Joi.number().integer().min(0).required()
});

// Cart item validation
const cartItemSchema = Joi.object({
  product: Joi.string().required(),
  qty: Joi.number().integer().min(1).required(),
  size: Joi.string().optional(),
  color: Joi.string().optional()
});

// Order creation validation
const orderSchema = Joi.object({
  items: Joi.array().items(cartItemSchema).required(),
  shippingAddress: Joi.object({
    street: Joi.string().required(),
    city: Joi.string().required(),
    zip: Joi.string().required(),
    country: Joi.string().required()
  }).required(),
  paymentMethod: Joi.string().valid('stripe', 'razorpay').required()
});

// Review validation
const reviewSchema = Joi.object({
  rating: Joi.number().integer().min(1).max(5).required(),
  comment: Joi.string().min(10).required()
});

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({ message: error.details[0].message });
  }
  next();
};

module.exports = {
  userRegistrationSchema,
  userLoginSchema,
  productSchema,
  cartItemSchema,
  orderSchema,
  reviewSchema,
  validate
};
