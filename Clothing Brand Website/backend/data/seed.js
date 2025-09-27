const mongoose = require('mongoose');
const Category = require('../models/Category');
const Product = require('../models/Product');
const User = require('../models/User');
const Review = require('../models/Review');
require('dotenv').config();

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('MongoDB connected for seeding');

    // Clear existing data
    await Product.deleteMany();
    await Category.deleteMany();
    await Review.deleteMany();
    await User.deleteMany();

    // Create categories
    const categories = await Category.insertMany([
      { name: 'Men', slug: 'men', image: 'https://via.placeholder.com/300x200?text=Men', description: 'Men\'s clothing collection' },
      { name: 'Women', slug: 'women', image: 'https://via.placeholder.com/300x200?text=Women', description: 'Women\'s clothing collection' },
      { name: 'Streetwear', slug: 'streetwear', image: 'https://via.placeholder.com/300x200?text=Streetwear', description: 'Streetwear fashion' },
      { name: 'Sportswear', slug: 'sportswear', image: 'https://via.placeholder.com/300x200?text=Sportswear', description: 'Sportswear essentials' }
    ]);

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    });

    // Create test user
    const user = await User.create({
      name: 'Test User',
      email: 'user@example.com',
      password: 'user123',
      role: 'user'
    });

    // Sample products
    const products = await Product.insertMany([
      {
        name: 'Men\'s Classic T-Shirt',
        slug: 'mens-classic-t-shirt',
        description: 'Comfortable cotton t-shirt for everyday wear.',
        price: 29.99,
        images: ['https://via.placeholder.com/400x500?text=Mens+T-Shirt'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Black', 'White', 'Gray'],
        category: categories[0]._id,
        inventory: 100
      },
      {
        name: 'Women\'s Summer Dress',
        slug: 'womens-summer-dress',
        description: 'Light and breezy dress perfect for summer.',
        price: 49.99,
        images: ['https://via.placeholder.com/400x500?text=Womens+Dress'],
        sizes: ['S', 'M', 'L'],
        colors: ['Red', 'Blue', 'Green'],
        category: categories[1]._id,
        inventory: 50
      },
      {
        name: 'Streetwear Hoodie',
        slug: 'streetwear-hoodie',
        description: 'Oversized hoodie with urban style.',
        price: 69.99,
        images: ['https://via.placeholder.com/400x500?text=Streetwear+Hoodie'],
        sizes: ['M', 'L', 'XL'],
        colors: ['Black', 'Gray'],
        category: categories[2]._id,
        inventory: 75
      },
      {
        name: 'Sportswear Joggers',
        slug: 'sportswear-joggers',
        description: 'Flexible joggers for workouts.',
        price: 39.99,
        images: ['https://via.placeholder.com/400x500?text=Sportswear+Joggers'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Black', 'Navy'],
        category: categories[3]._id,
        inventory: 80
      },
      // Add more products to reach 20+
      {
        name: 'Men\'s Denim Jeans',
        slug: 'mens-denim-jeans',
        description: 'Slim fit denim jeans.',
        price: 59.99,
        images: ['https://via.placeholder.com/400x500?text=Mens+Jeans'],
        sizes: ['30', '32', '34'],
        colors: ['Blue', 'Black'],
        category: categories[0]._id,
        inventory: 60
      },
      {
        name: 'Women\'s Blouse',
        slug: 'womens-blouse',
        description: 'Elegant silk blouse.',
        price: 34.99,
        images: ['https://via.placeholder.com/400x500?text=Womens+Blouse'],
        sizes: ['S', 'M', 'L'],
        colors: ['White', 'Pink'],
        category: categories[1]._id,
        inventory: 40
      },
      {
        name: 'Streetwear Sneakers',
        slug: 'streetwear-sneakers',
        description: 'High-top sneakers for street style.',
        price: 89.99,
        images: ['https://via.placeholder.com/400x500?text=Streetwear+Sneakers'],
        sizes: ['8', '9', '10'],
        colors: ['White', 'Black'],
        category: categories[2]._id,
        inventory: 30
      },
      {
        name: 'Sportswear Tank Top',
        slug: 'sportswear-tank-top',
        description: 'Breathable tank for gym.',
        price: 19.99,
        images: ['https://via.placeholder.com/400x500?text=Sportswear+Tank'],
        sizes: ['S', 'M', 'L'],
        colors: ['Black', 'Gray'],
        category: categories[3]._id,
        inventory: 90
      },
      // Continue with more...
      {
        name: 'Men\'s Polo Shirt',
        slug: 'mens-polo-shirt',
        description: 'Classic polo for casual outings.',
        price: 44.99,
        images: ['https://via.placeholder.com/400x500?text=Mens+Polo'],
        sizes: ['S', 'M', 'L', 'XL'],
        colors: ['Navy', 'White'],
        category: categories[0]._id,
        inventory: 55
      },
      {
        name: 'Women\'s Skirt',
        slug: 'womens-skirt',
        description: 'A-line skirt for all occasions.',
        price: 39.99,
        images: ['https://via.placeholder.com/400x500?text=Womens+Skirt'],
        sizes: ['S', 'M', 'L'],
        colors: ['Black', 'Red'],
        category: categories[1]._id,
        inventory: 45
      },
      {
        name: 'Streetwear Jacket',
        slug: 'streetwear-jacket',
        description: 'Bomber jacket with patches.',
        price: 79.99,
        images: ['https://via.placeholder.com/400x500?text=Streetwear+Jacket'],
        sizes: ['M', 'L'],
        colors: ['Green', 'Black'],
        category: categories[2]._id,
        inventory: 25
      },
      {
        name: 'Sportswear Shorts',
        slug: 'sportswear-shorts',
        description: 'Quick-dry shorts for running.',
        price: 24.99,
        images: ['https://via.placeholder.com/400x500?text=Sportswear+Shorts'],
        sizes: ['S', 'M', 'L'],
        colors: ['Black', 'Blue'],
        category: categories[3]._id,
        inventory: 70
      },
      {
        name: 'Men\'s Sweater',
        slug: 'mens-sweater',
        description: 'Cozy knit sweater.',
        price: 54.99,
        images: ['https://via.placeholder.com/400x500?text=Mens+Sweater'],
        sizes: ['M', 'L', 'XL'],
        colors: ['Gray', 'Brown'],
        category: categories[0]._id,
        inventory: 35
      },
      {
        name: 'Women\'s Pants',
        slug: 'womens-pants',
        description: 'Wide-leg pants.',
        price: 64.99,
        images: ['https://via.placeholder.com/400x500?text=Womens+Pants'],
        sizes: ['S', 'M', 'L'],
        colors: ['Black', 'Beige'],
        category: categories[1]._id,
        inventory: 50
      },
      {
        name: 'Streetwear Cap',
        slug: 'streetwear-cap',
        description: 'Adjustable snapback cap.',
        price: 19.99,
        images: ['https://via.placeholder.com/400x500?text=Streetwear+Cap'],
        sizes: ['One Size'],
        colors: ['Black', 'White'],
        category: categories[2]._id,
        inventory: 100
      },
      {
        name: 'Sportswear Socks',
        slug: 'sportswear-socks',
        description: 'Cushioned athletic socks.',
        price: 9.99,
        images: ['https://via.placeholder.com/400x500?text=Sportswear+Socks'],
        sizes: ['S', 'M', 'L'],
        colors: ['White', 'Black'],
        category: categories[3]._id,
        inventory: 200
      },
      {
        name: 'Men\'s Jacket',
        slug: 'mens-jacket',
        description: 'Water-resistant jacket.',
        price: 99.99,
        images: ['https://via.placeholder.com/400x500?text=Mens+Jacket'],
        sizes: ['M', 'L', 'XL'],
        colors: ['Black', 'Blue'],
        category: categories[0]._id,
        inventory: 20
      },
      {
        name: 'Women\'s Top',
        slug: 'womens-top',
        description: 'Crop top for casual wear.',
        price: 29.99,
        images: ['https://via.placeholder.com/400x500?text=Womens+Top'],
        sizes: ['S', 'M'],
        colors: ['Pink', 'Yellow'],
        category: categories[1]._id,
        inventory: 60
      },
      {
        name: 'Streetwear T-Shirt',
        slug: 'streetwear-t-shirt',
        description: 'Graphic print t-shirt.',
        price: 34.99,
        images: ['https://via.placeholder.com/400x500?text=Streetwear+T-Shirt'],
        sizes: ['S', 'M', 'L'],
        colors: ['White', 'Black'],
        category: categories[2]._id,
        inventory: 85
      },
      {
        name: 'Sportswear Bra',
        slug: 'sportswear-bra',
        description: 'Sports bra for support.',
        price: 44.99,
        images: ['https://via.placeholder.com/400x500?text=Sportswear+Bra'],
        sizes: ['S', 'M', 'L'],
        colors: ['Black', 'Purple'],
        category: categories[3]._id,
        inventory: 40
      }
    ]);

    // Add sample reviews
    await Review.insertMany([
      {
        product: products[0]._id,
        user: user._id,
        rating: 5,
        comment: 'Great quality t-shirt!'
      },
      {
        product: products[1]._id,
        user: user._id,
        rating: 4,
        comment: 'Beautiful dress, fits well.'
      }
    ]);

    // Update products with reviews
    for (let product of products) {
      const reviews = await Review.find({ product: product._id });
      if (reviews.length > 0) {
        const avgRating = reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
        await Product.findByIdAndUpdate(product._id, { reviews: reviews.map(r => r._id), avgRating });
      }
    }

    console.log('Sample data seeded successfully');
    process.exit();
  })
  .catch(err => {
    console.error('Seeding error:', err);
    process.exit(1);
  });
