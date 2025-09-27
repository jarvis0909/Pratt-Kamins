'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import Button from './Button'
import Input from './Input'
import Modal from './Modal'

export default function Addresses() {
  const { user, updateUser } = useAuth()
  const [addresses, setAddresses] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingAddress, setEditingAddress] = useState(null)
  const [formData, setFormData] = useState({
    street: '',
    city: '',
    zip: '',
    country: '',
    isDefault: false
  })

  useEffect(() => {
    if (user) {
      setAddresses(user.addresses || [])
    }
  }, [user])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const method = editingAddress ? 'PUT' : 'POST'
      const url = editingAddress
        ? `${process.env.NEXT_PUBLIC_API_URL}/api/auth/addresses/${editingAddress._id}`
        : `${process.env.NEXT_PUBLIC_API_URL}/api/auth/addresses`

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      })

      if (res.ok) {
        const updatedUser = await res.json()
        updateUser(updatedUser.user)
        setShowModal(false)
        setEditingAddress(null)
        setFormData({ street: '', city: '', zip: '', country: '', isDefault: false })
      }
    } catch (error) {
      console.error('Error saving address:', error)
    }
  }

  const handleEdit = (address) => {
    setEditingAddress(address)
    setFormData(address)
    setShowModal(true)
  }

  const handleDelete = async (addressId) => {
    if (!confirm('Are you sure you want to delete this address?')) return

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/addresses/${addressId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      })

      if (res.ok) {
        const updatedUser = await res.json()
        updateUser(updatedUser.user)
      }
    } catch (error) {
      console.error('Error deleting address:', error)
    }
  }

  const openAddModal = () => {
    setEditingAddress(null)
    setFormData({ street: '', city: '', zip: '', country: '', isDefault: false })
    setShowModal(true)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Addresses</h2>
        <Button onClick={openAddModal}>Add Address</Button>
      </div>

      <div className="space-y-4">
        {addresses.map((address) => (
          <div key={address._id} className="border rounded-lg p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-medium">{address.street}</p>
                <p className="text-gray-600">{address.city}, {address.zip}, {address.country}</p>
                {address.isDefault && <span className="text-sm bg-primary text-white px-2 py-1 rounded">Default</span>}
              </div>
              <div className="flex space-x-2">
                <Button onClick={() => handleEdit(address)} variant="secondary" className="text-sm">
                  Edit
                </Button>
                <Button onClick={() => handleDelete(address._id)} variant="secondary" className="text-sm text-red-600">
                  Delete
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <h3 className="text-xl font-bold mb-4">{editingAddress ? 'Edit Address' : 'Add Address'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Street Address"
            name="street"
            value={formData.street}
            onChange={handleChange}
            required
          />
          <Input
            label="City"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
          />
          <Input
            label="ZIP Code"
            name="zip"
            value={formData.zip}
            onChange={handleChange}
            required
          />
          <Input
            label="Country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            required
          />
          <label className="flex items-center">
            <input
              type="checkbox"
              name="isDefault"
              checked={formData.isDefault}
              onChange={handleChange}
              className="mr-2"
            />
            Set as default address
          </label>
          <div className="flex space-x-2">
            <Button type="submit">{editingAddress ? 'Update' : 'Add'}</Button>
            <Button type="button" onClick={() => setShowModal(false)} variant="secondary">
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
