const Product = require('../models/Product');
const Category = require('../models/Category');

// @desc    Get all products with filters
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  const pageSize = 12;
  const page = Number(req.query.pageNumber) || 1;

  const keyword = req.query.keyword ? {
    $or: [
      { name: { $regex: req.query.keyword, $options: 'i' } },
      { description: { $regex: req.query.keyword, $options: 'i' } }
    ]
  } : {};

  const category = req.query.category ? { category: req.query.category } : {};
  const size = req.query.size ? { sizes: req.query.size } : {};
  const color = req.query.color ? { colors: req.query.color } : {};
  const priceMin = req.query.priceMin ? { price: { $gte: Number(req.query.priceMin) } } : {};
  const priceMax = req.query.priceMax ? { price: { $lte: Number(req.query.priceMax) } } : {};

  const sortOptions = {
    price_low: { price: 1 },
    price_high: { price: -1 },
    newest: { createdAt: -1 },
    rating: { avgRating: -1 }
  };
  const sort = sortOptions[req.query.sort] || { createdAt: -1 };

  const count = await Product.countDocuments({ ...keyword, ...category, ...size, ...color, ...priceMin, ...priceMax });
  const products = await Product.find({ ...keyword, ...category, ...size, ...color, ...priceMin, ...priceMax })
    .populate('category', 'name')
    .sort(sort)
    .limit(pageSize)
    .skip(pageSize * (page - 1));

  res.json({
    products,
    page,
    pages: Math.ceil(count / pageSize),
    total: count
  });
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category', 'name').populate('reviews');
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
  const { name, description, price, images, sizes, colors, category, inventory } = req.body;

  const product = new Product({
    name,
    slug: name.toLowerCase().replace(/ /g, '-'),
    description,
    price,
    images,
    sizes,
    colors,
    category,
    inventory
  });

  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
  const { name, description, price, images, sizes, colors, category, inventory } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = name || product.name;
    product.slug = name ? name.toLowerCase().replace(/ /g, '-') : product.slug;
    product.description = description || product.description;
    product.price = price || product.price;
    product.images = images || product.images;
    product.sizes = sizes || product.sizes;
    product.colors = colors || product.colors;
    product.category = category || product.category;
    product.inventory = inventory !== undefined ? inventory : product.inventory;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.remove();
    res.json({ message: 'Product removed' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
