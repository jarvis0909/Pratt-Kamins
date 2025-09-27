import Image from 'next/image'
import Link from 'next/link'
import { StarIcon } from '@heroicons/react/solid'

export default function ProductCard({ product }) {
  return (
    <div className="card overflow-hidden hover:shadow-lg transition-shadow">
      <Link href={`/products/${product._id}`}>
        <div className="relative">
          <Image
            src={product.images[0]}
            alt={product.name}
            width={300}
            height={400}
            className="w-full h-64 object-cover"
          />
          <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded text-sm font-semibold">
            ${product.price}
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2">{product.name}</h3>
          <p className="text-gray-600 text-sm mb-2">{product.description.substring(0, 100)}...</p>
          <div className="flex items-center">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <StarIcon
                  key={i}
                  className={`w-4 h-4 ${i < (product.avgRating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-600">({product.reviews?.length || 0})</span>
          </div>
        </div>
      </Link>
    </div>
  )
}
