'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { StarIcon } from '@heroicons/react/solid'
import { useCart } from '../hooks/useCart'
import Button from './Button'
import ImageZoom from './ImageZoom'
import { toast } from 'react-hot-toast'

export default function ProductDetail({ product }) {
  const { addToCart } = useCart()
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [currentImage, setCurrentImage] = useState(0)
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    // Fetch reviews for this product
    const fetchReviews = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${product._id}/reviews`)
        const data = await res.json()
        if (res.ok) {
          setReviews(data.reviews)
        }
      } catch (error) {
        console.error('Error fetching reviews:', error)
      }
    }
    fetchReviews()
  }, [product._id])

  const handleAddToCart = async () => {
    if (!selectedSize || !selectedColor) {
      toast.error('Please select size and color')
      return
    }

    try {
      await addToCart(product._id, quantity, selectedSize, selectedColor)
      toast.success('Added to cart!')
    } catch (error) {
      toast.error('Failed to add to cart')
    }
  }

  const handleQuantityChange = (change) => {
    setQuantity(prev => Math.max(1, prev + change))
  }

  if (!product) {
    return <div>Loading...</div>
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Images */}
        <div className="space-y-4">
          <ImageZoom src={product.images[currentImage]} alt={product.name} />
          <div className="flex space-x-2">
            {product.images.map((img, index) => (
              <Image
                key={index}
                src={img}
                alt={`${product.name} ${index + 1}`}
                width={80}
                height={80}
                className={`cursor-pointer rounded ${currentImage === index ? 'ring-2 ring-primary' : ''}`}
                onClick={() => setCurrentImage(index)}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <div className="flex items-center mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <StarIcon
                  key={i}
                  className={`w-5 h-5 ${i < product.avgRating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <span className="ml-2 text-gray-600">({product.reviews?.length || 0} reviews)</span>
          </div>
          <p className="text-3xl font-semibold text-primary mb-4">${product.price}</p>
          <p className="text-gray-600 mb-6">{product.description}</p>

          {/* Size Selection */}
          <div className="mb-4">
            <label className="block font-medium mb-2">Size</label>
            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-3 py-2 border rounded ${
                    selectedSize === size ? 'bg-primary text-white' : 'bg-white'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="mb-6">
            <label className="block font-medium mb-2">Color</label>
            <div className="flex space-x-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full border-2 ${
                    selectedColor === color ? 'border-primary' : 'border-gray-300'
                  }`}
                  style={{ backgroundColor: color.toLowerCase() }}
                />
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="flex items-center mb-6">
            <label className="font-medium mr-4">Quantity</label>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleQuantityChange(-1)}
                className="px-3 py-1 border rounded"
              >
                -
              </button>
              <span className="px-4 py-1 border rounded">{quantity}</span>
              <button
                onClick={() => handleQuantityChange(1)}
                className="px-3 py-1 border rounded"
              >
                +
              </button>
            </div>
            <span className="ml-4 text-sm text-gray-600">
              {quantity * product.price} total
            </span>
          </div>

          <Button onClick={handleAddToCart} className="w-full mb-4">
            Add to Cart
          </Button>

          <div className="text-sm text-gray-600">
            <p>Free shipping on orders over $50</p>
            <p>30-day return policy</p>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Reviews</h2>
        <div className="space-y-4">
          {reviews.map((review) => (
            <div key={review._id} className="border p-4 rounded">
              <div className="flex items-center mb-2">
                <div className="flex mr-2">
                  {[...Array(5)].map((_, i) => (
                    <StarIcon
                      key={i}
                      className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="font-medium">{review.user.name}</span>
                <span className="ml-auto text-sm text-gray-500">{new Date(review.createdAt).toLocaleDateString()}</span>
              </div>
              <p>{review.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
