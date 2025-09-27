import ProductCard from './ProductCard'

export default function ProductList({ products, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="card animate-pulse">
            <div className="bg-gray-300 h-64"></div>
            <div className="p-4">
              <div className="bg-gray-300 h-6 mb-2"></div>
              <div className="bg-gray-300 h-4 mb-2"></div>
              <div className="bg-gray-300 h-4"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return <p className="text-gray-600">No products found</p>
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  )
}
