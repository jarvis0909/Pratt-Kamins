'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import Button from './Button'
import Input from './Input'
import Modal from './Modal'

export default function ProductForm() {
  const { user } = useAuth()
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    images: [''],
    sizes: [''],
    colors: [''],
    category: '',
    inventory: ''
  })

  useEffect(() => {
    if (!user || user.role !== 'admin') return

    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/categories`)
        ])

        const productsData = await productsRes.json()
        const categoriesData = await categoriesRes.json()

        if (productsRes.ok) setProducts(productsData.products)
        if (categoriesRes.ok) setCategories(categoriesData.categories)
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    fetchData()
  }, [user])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleArrayChange = (field, index, value) => {
    const newArray = [...formData[field]]
    newArray[index] = value
    setFormData({ ...formData, [field]: newArray })
  }

  const addArrayItem = (field) => {
    setFormData({ ...formData, [field]: [...formData[field], ''] })
  }

  const removeArrayItem = (field, index) => {
    const newArray = formData[field].filter((_, i) => i !== index)
    setFormData({ ...formData, [field]: newArray })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const method = editingProduct ? 'PUT' : 'POST'
      const url = editingProduct
        ? `${process.env.NEXT_PUBLIC_API_URL}/api/products/${editingProduct._id}`
        : `${process.env.NEXT_PUBLIC_API_URL}/api/products`

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      })

      if (res.ok) {
        const updatedProducts = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products`)
        const data = await updatedProducts.json()
        setProducts(data.products)
        setShowModal(false)
        setEditingProduct(null)
        setFormData({
          name: '',
          description: '',
          price: '',
          images: [''],
          sizes: [''],
          colors: [''],
          category: '',
          inventory: ''
        })
      }
    } catch (error) {
      console.error('Error saving product:', error)
    }
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      images: product.images,
      sizes: product.sizes,
      colors: product.colors,
      category: product.category._id,
      inventory: product.inventory
    })
    setShowModal(true)
  }

  const handleDelete = async (productId) => {
    if (!confirm('Are you sure you want to delete this product?')) return

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${productId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
      })

      if (res.ok) {
        setProducts(products.filter(p => p._id !== productId))
      }
    } catch (error) {
      console.error('Error deleting product:', error)
    }
  }

  const openAddModal = () => {
    setEditingProduct(null)
    setFormData({
      name: '',
      description: '',
      price: '',
      images: [''],
      sizes: [''],
      colors: [''],
      category: '',
      inventory: ''
    })
    setShowModal(true)
  }

  if (!user || user.role !== 'admin') {
    return <div className="text-center py-8">Access denied. Admin only.</div>
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Product Management</h2>
        <Button onClick={openAddModal}>Add Product</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product._id} className="border rounded-lg p-4">
            <h3 className="font-semibold">{product.name}</h3>
            <p className="text-gray-600">${product.price}</p>
            <p className="text-sm text-gray-500">Stock: {product.inventory}</p>
            <div className="flex space-x-2 mt-4">
              <Button onClick={() => handleEdit(product)} variant="secondary" className="text-sm">
                Edit
              </Button>
              <Button onClick={() => handleDelete(product._id)} variant="secondary" className="text-sm text-red-600">
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <h3 className="text-xl font-bold mb-4">{editingProduct ? 'Edit Product' : 'Add Product'}</h3>
        <form onSubmit={handleSubmit} className="space-y-4 max-h-96 overflow-y-auto">
          <Input
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <div>
            <label className="block font-medium mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              rows="3"
              required
            />
          </div>
          <Input
            label="Price"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            required
          />
          <Input
            label="Inventory"
            name="inventory"
            type="number"
            value={formData.inventory}
            onChange={handleChange}
            required
          />

          <div>
            <label className="block font-medium mb-2">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Images */}
          <div>
            <label className="block font-medium mb-2">Images</label>
            {formData.images.map((image, index) => (
              <div key={index} className="flex space-x-2 mb-2">
                <Input
                  value={image}
                  onChange={(e) => handleArrayChange('images', index, e.target.value)}
                  placeholder="Image URL"
                />
                <Button type="button" onClick={() => removeArrayItem('images', index)} variant="secondary">
                  Remove
                </Button>
              </div>
            ))}
            <Button type="button" onClick={() => addArrayItem('images')} variant="secondary">
              Add Image
            </Button>
          </div>

          {/* Sizes */}
          <div>
            <label className="block font-medium mb-2">Sizes</label>
            {formData.sizes.map((size, index) => (
              <div key={index} className="flex space-x-2 mb-2">
                <Input
                  value={size}
                  onChange={(e) => handleArrayChange('sizes', index, e.target.value)}
                  placeholder="Size"
                />
                <Button type="button" onClick={() => removeArrayItem('sizes', index)} variant="secondary">
                  Remove
                </Button>
              </div>
            ))}
            <Button type="button" onClick={() => addArrayItem('sizes')} variant="secondary">
              Add Size
            </Button>
          </div>

          {/* Colors */}
          <div>
            <label className="block font-medium mb-2">Colors</label>
            {formData.colors.map((color, index) => (
              <div key={index} className="flex space-x-2 mb-2">
                <Input
                  value={color}
                  onChange={(e) => handleArrayChange('colors', index, e.target.value)}
                  placeholder="Color"
                />
                <Button type="button" onClick={() => removeArrayItem('colors', index)} variant="secondary">
                  Remove
                </Button>
              </div>
            ))}
            <Button type="button" onClick={() => addArrayItem('colors')} variant="secondary">
              Add Color
            </Button>
          </div>

          <div className="flex space-x-2">
            <Button type="submit">{editingProduct ? 'Update' : 'Add'}</Button>
            <Button type="button" onClick={() => setShowModal(false)} variant="secondary">
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
