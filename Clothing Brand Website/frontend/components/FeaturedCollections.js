import Link from 'next/link'
import Image from 'next/image'

const collections = [
  {
    name: 'Men',
    slug: 'men',
    image: 'https://via.placeholder.com/400x300?text=Men',
    description: 'Modern menswear'
  },
  {
    name: 'Women',
    slug: 'women',
    image: 'https://via.placeholder.com/400x300?text=Women',
    description: 'Elegant womenswear'
  },
  {
    name: 'Streetwear',
    slug: 'streetwear',
    image: 'https://via.placeholder.com/400x300?text=Streetwear',
    description: 'Urban street style'
  },
  {
    name: 'Sportswear',
    slug: 'sportswear',
    image: 'https://via.placeholder.com/400x300?text=Sportswear',
    description: 'Athletic performance'
  }
]

export default function FeaturedCollections() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Collections</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {collections.map((collection) => (
            <Link key={collection.slug} href={`/products?category=${collection.slug}`}>
              <div className="card overflow-hidden hover:shadow-lg transition-shadow">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">{collection.name}</h3>
                  <p className="text-gray-600">{collection.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
