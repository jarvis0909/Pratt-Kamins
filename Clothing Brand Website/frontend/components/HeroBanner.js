import Image from 'next/image'
import Link from 'next/link'

export default function HeroBanner() {
  return (
    <div className="relative h-screen flex items-center justify-center">
      <Image
        src="/hero-bg.jpg" // Placeholder, will be added to public
        alt="Hero Background"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div className="relative text-center text-white z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">Pratt Kamins</h1>
        <p className="text-xl md:text-2xl mb-8">Discover premium fashion with Pratt Kamins curated collection</p>
        <Link href="/products" className="btn-primary text-lg px-8 py-4">
          Shop Now
        </Link>
      </div>
    </div>
  )
}
