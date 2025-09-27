'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { useCart } from '../../../hooks/useCart'
import { useAuth } from '../../../hooks/useAuth'
import Image from 'next/image'
import { StarIcon } from 'react-icons/star'
import { useRouter } from 'next/navigation'

export default function ProductDetailPage() {
  const params = useParams()
  const { id } = params
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [reviews, setReviews] = useState([])
  const [reviewText, setReviewText] = useState('')
  const [rating, setRating] = useState(0)
  const { addToCart } = useCart()
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    fetchProduct()
    fetchReviews()
  }, [id])

  const fetchProduct = async () => {
    setLoading(true)
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`)
      const data = await res.json()
      setProduct(data)
    } catch (error) {
      console.error('Error fetching product:', error)
    }
    setLoading(false)
  }

  const fetchReviews = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/reviews/${id}`)
      const data = await res.json()
      setReviews(data)
    } catch (error) {
      console.error('Error fetching reviews:', error)
    }
  }

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color')
      return
    }
    addToCart({
      productId: id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      color: selectedColor,
      quantity
    })
    router.push('/cart')
  }

  const handleSubmitReview = async (e) => {
    e.preventDefault()
    if (!user) {
      alert('Please login to review')
      return
    }
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/reviews/${id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating, comment: reviewText })
      })
      if (res.ok) {
        setReviewText('')
        setRating(0)
        fetchReviews()
        fetchProduct() // Refresh avgRating
      }
    } catch (error) {
      console.error('Error submitting review:', error)
    }
  }

  if (loading) return <div className="container mx-auto px-4 py-8">Loading...</div>
  if (!product) return <div className="container mx-auto px-4 py-8">Product not found</div>

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Images */}
        <div className="relative">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={500}
            height={600}
            className="w-full h-96 object-cover rounded-lg cursor-zoom-in"
          />
          {/* Simple zoom on hover - can enhance with modal */}
          <div className="grid grid-cols-4 gap-2 mt-4">
            {product.images.slice(1).map((img, idx) => (
              <Image key={idx} src={img} alt="" width={100} height={100} className="w-full h-20 object-cover rounded" />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-2xl font-semibold text-primary mb-4">${product.price}</p>
          <p className="text-gray-600 mb-6">{product.description}</p>

          {/* Sizes */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Size:</label>
            <div className="flex gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 border rounded ${selectedSize === size ? 'bg-primary text-white' : 'bg-white'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Color:</label>
            <div className="flex gap-2">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full border-2 ${selectedColor === color ? 'border-primary' : 'border-gray-300'}`}
                  style={{ backgroundColor: color.toLowerCase() }}
                />
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Quantity:</label>
            <input
              type="number"
              min="1"
              max={product.inventory}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-20 px-3 py-2 border rounded"
            />
            <p className="text-sm text-gray-500">In stock: {product.inventory}</p>
          </div>

          <button onClick={handleAddToCart} className="btn-primary w-full mb-4">
            Add to Cart
          </button>

          <div className="flex items-center mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} className={`w-5 h-5 ${i < (product.avgRating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
              ))}
            </div>
            <span className="ml-2 text-gray-600">({reviews.length} reviews)</span>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Reviews</h2>
        {reviews.map((review) => (
          <div key={review._id} className="border-b pb-4 mb-4">
            <div className="flex items-center mb-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
                ))}
              </div>
              <span className="ml-2">{review.user.name}</span>
            </div>
            <p>{review.comment}</p>
          </div>
        ))}

        {user && (
          <form onSubmit={handleSubmitReview} className="mt-8 p-4 border rounded">
            <h3 className="text-lg font-semibold mb-4">Add Review</h3>
            <div className="flex mb-4">
              {[...Array(5)].map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setRating(i + 1)}
                  className={`w-8 h-8 ${rating >= i + 1 ? 'text-yellow-400' : 'text-gray-300'}`}
                >
                  <StarIcon className="w-full h-full" />
                </button>
              ))}
            </div>
            <textarea
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Write your review..."
              className="w-full p-3 border rounded mb-4"
              rows={4}
            />
            <button type="submit" className="btn-primary">Submit Review</button>
          </form>
        )}
      </div>
    </div>
  )
}
