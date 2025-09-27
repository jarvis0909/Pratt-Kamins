'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useRouter } from 'next/navigation'

export default function AdminPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      router.push('/')
      return
    }
    fetchStats()
  }, [user, router])

  const fetchStats = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/admin/stats`)
      const data = await res.json()
      setStats(data)
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
    setLoading(false)
  }

  if (!user || user.role !== 'admin') return null
  if (loading) return <div className="container mx-auto px-4 py-8">Loading...</div>

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card p-6 text-center">
          <h3 className="text-lg font-semibold mb-2">Total Users</h3>
          <p className="text-2xl font-bold text-primary">{stats?.totalUsers || 0}</p>
        </div>
        <div className="card p-6 text-center">
          <h3 className="text-lg font-semibold mb-2">Total Products</h3>
          <p className="text-2xl font-bold text-primary">{stats?.totalProducts || 0}</p>
        </div>
        <div className="card p-6 text-center">
          <h3 className="text-lg font-semibold mb-2">Total Orders</h3>
          <p className="text-2xl font-bold text-primary">{stats?.totalOrders || 0}</p>
        </div>
        <div className="card p-6 text-center">
          <h3 className="text-lg font-semibold mb-2">Total Revenue</h3>
          <p className="text-2xl font-bold text-primary">${stats?.totalRevenue?.toFixed(2) || '0.00'}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
          {stats?.recentOrders?.length > 0 ? (
            <div className="space-y-4">
              {stats.recentOrders.map((order) => (
                <div key={order._id} className="border-b pb-2">
                  <p className="font-semibold">Order #{order._id.slice(-6)}</p>
                  <p className="text-sm text-gray-600">{order.user.name} - ${order.total.toFixed(2)}</p>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>No recent orders</p>
          )}
        </div>

        <div className="card p-6">
          <h2 className="text-xl font-semibold mb-4">Low Stock Products</h2>
          {stats?.lowStockProducts?.length > 0 ? (
            <div className="space-y-4">
              {stats.lowStockProducts.map((product) => (
                <div key={product._id} className="border-b pb-2">
                  <p className="font-semibold">{product.name}</p>
                  <p className="text-sm text-red-600">Stock: {product.inventory}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>All products in stock</p>
          )}
        </div>
      </div>
    </div>
  )
}
