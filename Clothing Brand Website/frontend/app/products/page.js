'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import ProductList from '../../components/ProductList'
import FilterSidebar from '../../components/FilterSidebar'

export default function ProductsPage() {
  const searchParams = useSearchParams()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    category: searchParams.get('category') || '',
    size: searchParams.get('size') || '',
    color: searchParams.get('color') || '',
    priceMin: searchParams.get('priceMin') || '',
    priceMax: searchParams.get('priceMax') || '',
    sort: searchParams.get('sort') || 'name'
  })

  useEffect(() => {
    fetchProducts()
  }, [filters])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const query = new URLSearchParams(filters).toString()
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products?${query}`)
      const data = await res.json()
      setProducts(data.products || [])
    } catch (error) {
      console.error('Error fetching products:', error)
    }
    setLoading(false)
  }

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters })
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex gap-8">
        <FilterSidebar filters={filters} onFilterChange={handleFilterChange} />
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-6">Products</h1>
          <ProductList products={products} loading={loading} />
        </div>
      </div>
    </div>
  )
}
