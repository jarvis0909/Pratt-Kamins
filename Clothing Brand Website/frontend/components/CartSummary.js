'use client'

import { useState } from 'react'
import { useCart } from '../hooks/useCart'
import Button from './Button'

export default function CartSummary({ onCheckout }) {
  const { cart } = useCart()
  const [promoCode, setPromoCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [promoError, setPromoError] = useState('')

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0)
  const tax = subtotal * 0.1 // 10% tax
  const shipping = 5.99
  const total = subtotal + tax + shipping - discount

  const handlePromoApply = async () => {
    if (!promoCode) return
    try {
      // Mock API call for promo validation
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/promo/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: promoCode })
      })
      const data = await res.json()
      if (res.ok && data.discount) {
        setDiscount(data.discount)
        setPromoError('')
      } else {
        setDiscount(0)
        setPromoError(data.message || 'Invalid promo code')
      }
    } catch (error) {
      setPromoError('Error applying promo')
    }
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
      
      <div className="space-y-3 mb-6">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax (10%):</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping:</span>
          <span>${shipping.toFixed(2)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-green-600">
            <span>Discount:</span>
            <span>-${discount.toFixed(2)}</span>
          </div>
        )}
      </div>

      <div className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={promoCode}
            onChange={(e) => setPromoCode(e.target.value)}
            placeholder="Promo Code"
            className="flex-1 px-3 py-2 border rounded"
          />
          <Button onClick={handlePromoApply} variant="secondary">
            Apply
          </Button>
        </div>
        {promoError && <p className="text-red-600 text-sm mt-1">{promoError}</p>}
      </div>

      <div className="border-t pt-4 mb-6">
        <div className="flex justify-between text-lg font-semibold">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <Button onClick={onCheckout} className="w-full" disabled={cart.length === 0}>
        Proceed to Checkout
      </Button>
    </div>
  )
}
