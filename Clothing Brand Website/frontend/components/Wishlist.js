'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import ProductCard from './ProductCard'

export default function Wishlist() {
  const { user } = useAuth()
  const [wishlist, setWishlist] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    const fetchWishlist = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/wishlist`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        })
        const data = await res.json()
        if (res.ok) {
          setWishlist(data.wishlist.products)
        }
      } catch (error) {
        console.error('Error fetching wishlist:', error)
      }
      setLoading(false)
    }

    fetchWishlist()
  }, [user])

  if (loading) return <div className="text-center py-8">Loading wishlist...</div>

  if (wishlist.length === 0) return <div className="text-center py-8">Your wishlist is empty</div>

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">My Wishlist</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {wishlist.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  )
}
