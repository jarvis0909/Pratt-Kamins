import Image from 'next/image'

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  const handleQuantityChange = (newQty) => {
    if (newQty < 1) return
    onUpdateQuantity(item.productId, item.size, item.color, newQty)
  }

  return (
    <div className="flex items-center space-x-4 border-b pb-4 mb-4">
      <Image
        src={item.image}
        alt={item.name}
        width={80}
        height={100}
        className="object-cover rounded"
      />
      <div className="flex-1">
        <h3 className="font-semibold">{item.name}</h3>
        <p className="text-sm text-gray-600">Size: {item.size}, Color: {item.color}</p>
        <p className="font-semibold">${item.price.toFixed(2)}</p>
      </div>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          className="px-2 py-1 border rounded"
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          className="px-2 py-1 border rounded"
        >
          +
        </button>
      </div>
      <button
        onClick={() => onRemove(item.productId, item.size, item.color)}
        className="text-red-600 hover:text-red-800"
      >
        Remove
      </button>
    </div>
  )
}
