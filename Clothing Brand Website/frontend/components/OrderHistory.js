'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import Image from 'next/image'

export default function OrderHistory() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return

    const fetchOrders = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/orders`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        })
        const data = await res.json()
        if (res.ok) {
          setOrders(data.orders)
        }
      } catch (error) {
        console.error('Error fetching orders:', error)
      }
      setLoading(false)
    }

    fetchOrders()
  }, [user])

  if (loading) return <div className="text-center py-8">Loading orders...</div>

  if (orders.length === 0) return <div className="text-center py-8">No orders found</div>

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold mb-6">Order History</h2>
      {orders.map((order) => (
        <div key={order._id} className="border rounded-lg p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold">Order #{order._id.substring(0, 8)}</h3>
              <p className="text-gray-600">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
              <p className="text-sm font-semibold">Status: <span className={`capitalize ${order.status === 'delivered' ? 'text-green-600' : order.status === 'shipped' ? 'text-blue-600' : 'text-yellow-600'}`}>{order.status}</span></p>
            </div>
            <div className="text-right">
              <p className="text-xl font-bold">${order.total.toFixed(2)}</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {order.items.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <Image
                  src={item.image || '/placeholder.jpg'}
                  alt={item.name}
                  width={60}
                  height={60}
                  className="object-cover rounded"
                />
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-600">Qty: {item.quantity} | Size: {item.size} | Color: {item.color}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-sm text-gray-600">
            <p><strong>Shipping Address:</strong> {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.zip}, {order.shippingAddress.country}</p>
            {order.payment && <p><strong>Payment:</strong> {order.payment.method} - {order.payment.status}</p>}
          </div>
        </div>
      ))}
    </div>
  )
}
