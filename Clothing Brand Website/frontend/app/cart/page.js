'use client'

import { useCart } from '../../hooks/useCart'
import { useAuth } from '../../hooks/useAuth'
import CartItem from '../../components/CartItem'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart()
  const { user } = useAuth()
  const router = useRouter()
  const [promoCode, setPromoCode] = useState('')
  const [discount, setDiscount] = useState(0)

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const total = subtotal - discount

  const handleCheckout = () => {
    if (!user) {
      router.push('/auth/login')
      return
    }
    router.push('/checkout')
  }

  const applyPromo = () => {
    // Simple promo logic - can enhance
    if (promoCode === 'DISCOUNT10') {
      setDiscount(subtotal * 0.1)
    } else {
      setDiscount(0)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {cart.map((item) => (
              <CartItem
                key={`${item.productId}-${item.size}-${item.color}`}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeFromCart}
              />
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="card p-6">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount:</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-semibold">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="w-full px-3 py-2 border rounded mb-2"
                />
                <button onClick={applyPromo} className="btn-secondary w-full">
                  Apply Promo
                </button>
              </div>

              <button onClick={handleCheckout} className="btn-primary w-full">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
