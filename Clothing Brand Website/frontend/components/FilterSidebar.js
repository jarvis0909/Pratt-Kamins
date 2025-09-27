export default function FilterSidebar({ filters, onFilterChange }) {
  const categories = ['men', 'women', 'streetwear', 'sportswear']
  const sizes = ['S', 'M', 'L', 'XL', '30', '32', '34', '8', '9', '10', 'One Size']
  const colors = ['Black', 'White', 'Gray', 'Blue', 'Red', 'Green', 'Navy', 'Pink', 'Brown', 'Purple', 'Yellow', 'Beige']

  const handleCategoryChange = (category) => {
    onFilterChange({ category: filters.category === category ? '' : category })
  }

  const handleSizeChange = (size) => {
    onFilterChange({ size: filters.size === size ? '' : size })
  }

  const handleColorChange = (color) => {
    onFilterChange({ color: filters.color === color ? '' : color })
  }

  const handlePriceChange = (field, value) => {
    onFilterChange({ [field]: value })
  }

  const handleSortChange = (sort) => {
    onFilterChange({ sort })
  }

  return (
    <div className="w-64 bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold mb-4">Filters</h3>

      {/* Categories */}
      <div className="mb-6">
        <h4 className="font-medium mb-2">Category</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <label key={category} className="flex items-center">
              <input
                type="checkbox"
                checked={filters.category === category}
                onChange={() => handleCategoryChange(category)}
                className="mr-2"
              />
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </label>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div className="mb-6">
        <h4 className="font-medium mb-2">Size</h4>
        <div className="grid grid-cols-3 gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => handleSizeChange(size)}
              className={`px-3 py-1 border rounded text-sm ${
                filters.size === size ? 'bg-primary text-white' : 'bg-white'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="mb-6">
        <h4 className="font-medium mb-2">Color</h4>
        <div className="grid grid-cols-4 gap-2">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => handleColorChange(color)}
              className={`w-8 h-8 rounded-full border-2 ${
                filters.color === color ? 'border-primary' : 'border-gray-300'
              }`}
              style={{ backgroundColor: color.toLowerCase() }}
              title={color}
            />
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-6">
        <h4 className="font-medium mb-2">Price Range</h4>
        <div className="space-y-2">
          <input
            type="number"
            placeholder="Min Price"
            value={filters.priceMin}
            onChange={(e) => handlePriceChange('priceMin', e.target.value)}
            className="w-full px-3 py-2 border rounded"
          />
          <input
            type="number"
            placeholder="Max Price"
            value={filters.priceMax}
            onChange={(e) => handlePriceChange('priceMax', e.target.value)}
            className="w-full px-3 py-2 border rounded"
          />
        </div>
      </div>

      {/* Sort */}
      <div className="mb-6">
        <h4 className="font-medium mb-2">Sort By</h4>
        <select
          value={filters.sort}
          onChange={(e) => handleSortChange(e.target.value)}
          className="w-full px-3 py-2 border rounded"
        >
          <option value="name">Name</option>
          <option value="price_low">Price: Low to High</option>
          <option value="price_high">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => onFilterChange({ category: '', size: '', color: '', priceMin: '', priceMax: '', sort: 'name' })}
        className="btn-secondary w-full"
      >
        Clear Filters
      </button>
    </div>
  )
}
