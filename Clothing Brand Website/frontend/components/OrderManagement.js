'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import Button from './Button'

export default function OrderManagement() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user || user.role !== 'admin') return

    const fetchOrders = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/orders/all`, {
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

  const updateOrderStatus = async (orderId, status) => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/orders/${orderId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ status })
      })

      if (res.ok) {
        setOrders(orders.map(order =>
          order._id === orderId ? { ...order, status } : order
        ))
      }
    } catch (error) {
      console.error('Error updating order:', error)
    }
  }

  if (!user || user.role !== 'admin') {
    return <div className="text-center py-8">Access denied. Admin only.</div>
  }

  if (loading) return <div className="text-center py-8">Loading orders...</div>

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Order Management</h2>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="border rounded-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold">Order #{order._id.substring(0, 8)}</h3>
                <p className="text-gray-600">Customer: {order.user.name} ({order.user.email})</p>
                <p className="text-sm text-gray-600">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
                <p className="text-xl font-bold">${order.total.toFixed(2)}</p>
              </div>
              <div className="text-right">
                <select
                  value={order.status}
                  onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                  className="px-3 py-2 border rounded"
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
                <p className="text-sm text-gray-600 mt-2">Status: <span className={`capitalize ${order.status === 'delivered' ? 'text-green-600' : order.status === 'shipped' ? 'text-blue-600' : 'text-yellow-600'}`}>{order.status}</span></p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <img
                    src={item.image || '/placeholder.jpg'}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded"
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
              <p><strong>Payment:</strong> {order.payment.method} - {order.payment.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
