'use client'

import { useState, useEffect } from 'react'
import { loadStripe } from '@stripe/stripe-js'
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'
import Button from './Button'
import Input from './Input'
import { toast } from 'react-hot-toast'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)

function CheckoutFormInner({ onSuccess, total }) {
  const stripe = useStripe()
  const elements = useElements()
  const { user } = useAuth()
  const { cart, clearCart } = useCart()

  const [address, setAddress] = useState({
    street: '',
    city: '',
    zip: '',
    country: '',
    name: user?.name || ''
  })
  const [loading, setLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('card') // card or razorpay

  const handleAddressChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!stripe || !elements) return

    setLoading(true)
    try {
      // Create payment intent on backend
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/orders`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ 
          items: cart, 
          shippingAddress: address, 
          total,
          paymentMethod
        })
      })

      const { clientSecret, orderId } = await res.json()

      if (!res.ok) throw new Error('Failed to create order')

      // Confirm payment
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: elements.getElement(CardElement),
          billing_details: {
            name: address.name,
            address: {
              line1: address.street,
              city: address.city,
              postal_code: address.zip,
              country: address.country
            }
          }
        }
      })

      if (result.error) {
        toast.error(result.error.message)
      } else {
        // Payment successful
        await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/orders/${orderId}/confirm`, {
          method: 'PUT',
          headers: { 
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        })
        clearCart()
        onSuccess(orderId)
        toast.success('Order placed successfully!')
      }
    } catch (error) {
      toast.error(error.message)
    }
    setLoading(false)
  }

  const handleRazorpay = () => {
    // Razorpay integration stub - implement similarly
    const options = {
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: total * 100, // in paise
      currency: 'USD',
      name: 'Clothing Brand',
      description: 'Order Payment',
      handler: function (response) {
        // Verify payment on backend
        toast.success('Payment successful!')
        onSuccess(response.razorpay_order_id)
      },
      prefill: {
        name: address.name,
        contact: user?.email
      }
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Address Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          name="name"
          value={address.name}
          onChange={handleAddressChange}
          required
        />
        <Input
          label="Street Address"
          name="street"
          value={address.street}
          onChange={handleAddressChange}
          required
        />
        <Input
          label="City"
          name="city"
          value={address.city}
          onChange={handleAddressChange}
          required
        />
        <Input
          label="ZIP Code"
          name="zip"
          value={address.zip}
          onChange={handleAddressChange}
          required
        />
        <Input
          label="Country"
          name="country"
          value={address.country}
          onChange={handleAddressChange}
          required
        />
      </div>

      {/* Payment Method */}
      <div className="mb-6">
        <label className="block font-medium mb-2">Payment Method</label>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="card"
              checked={paymentMethod === 'card'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="mr-2"
            />
            Credit/Debit Card (Stripe)
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="razorpay"
              checked={paymentMethod === 'razorpay'}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="mr-2"
            />
            Razorpay
          </label>
        </div>
      </div>

      {/* Card Element */}
      {paymentMethod === 'card' && (
        <div className="mb-6">
          <label className="block font-medium mb-2">Card Details</label>
          <div className="p-3 border rounded">
            <CardElement
              options={{
                style: {
                  base: {
                    fontSize: '16px',
                    color: '#424770',
                    '::placeholder': {
                      color: '#aab7c4',
                    },
                  },
                },
              }}
            />
          </div>
        </div>
      )}

      {/* Order Summary */}
      <div className="bg-gray-50 p-4 rounded">
        <h3 className="font-semibold mb-2">Order Summary</h3>
        <p>Total: ${total.toFixed(2)}</p>
      </div>

      <Button type="submit" disabled={!stripe || loading} className="w-full">
        {loading ? 'Processing...' : 'Complete Order'}
      </Button>

      {paymentMethod === 'razorpay' && (
        <Button onClick={handleRazorpay} variant="secondary" className="w-full">
          Pay with Razorpay
        </Button>
      )}
    </form>
  )
}

export default function CheckoutForm({ onSuccess, total }) {
  return (
    <Elements stripe={stripePromise}>
      <CheckoutFormInner onSuccess={onSuccess} total={total} />
    </Elements>
  )
}
