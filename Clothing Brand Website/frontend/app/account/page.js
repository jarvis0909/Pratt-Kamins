'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../../hooks/useAuth'
import { useRouter } from 'next/navigation'
import OrderHistory from '../../components/OrderHistory'
import Wishlist from '../../components/Wishlist'
import Addresses from '../../components/Addresses'

export default function AccountPage() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('orders')

  useEffect(() => {
    if (!user) {
      router.push('/auth/login')
    }
  }, [user, router])

  if (!user) return null

  const tabs = [
    { id: 'orders', label: 'Order History', component: OrderHistory },
    { id: 'wishlist', label: 'Wishlist', component: Wishlist },
    { id: 'addresses', label: 'Addresses', component: Addresses }
  ]

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">My Account</h1>
        <button onClick={logout} className="btn-secondary">
          Logout
        </button>
      </div>

      <div className="mb-6">
        <p className="text-lg">Welcome, {user.name}!</p>
      </div>

      <div className="flex space-x-4 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded ${activeTab === tab.id ? 'bg-primary text-white' : 'bg-gray-200'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div>
        {ActiveComponent && <ActiveComponent />}
      </div>
    </div>
  )
}
