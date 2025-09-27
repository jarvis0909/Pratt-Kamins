import HeroBanner from '../components/HeroBanner'
import FeaturedCollections from '../components/FeaturedCollections'
import NewsletterSignup from '../components/NewsletterSignup'

export default function Home() {
  return (
    <div>
      <HeroBanner />
      <FeaturedCollections />
      <NewsletterSignup />
    </div>
  )
}
