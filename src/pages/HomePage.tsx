import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

export default function HomePage() {
  return (
    <div className="w-full">
      <SEO title="Home" description="Discover modern, warm, and fashion-forward crochet pieces made for Black women and men." />
      {/* Hero Section */}
      <section className="relative w-full h-screen flex items-center justify-center overflow-hidden animated-gradient-warm">
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center max-w-2xl">
          <h1 className="text-5xl md:text-7xl font-bold text-neutral-900 mb-6 drop-shadow-sm">
            Crochet Crafted for Everyday Style
          </h1>

          <p className="text-lg md:text-xl text-neutral-700 mb-8 leading-relaxed drop-shadow-sm">
            Discover modern, warm, and fashion-forward crochet pieces made for Black women and men who celebrate craft and culture.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop" className="px-8 py-4 bg-orange-600 text-white font-semibold rounded hover:bg-orange-700 transition-all duration-300 inline-block hover:scale-105 shadow-lg">
              Shop Now
            </Link>
            <Link to="/lookbook" className="px-8 py-4 bg-white/80 backdrop-blur-sm border-2 border-orange-600/20 text-neutral-900 font-semibold rounded hover:bg-white transition-all duration-300 inline-block hover:scale-105 shadow-lg">
              Explore Lookbook
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-12 text-center">Featured Collections</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Summer Breeze',
                description: 'Light, breathable pieces perfect for warm weather',
                image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&q=80',
              },
              {
                title: 'Urban Chic',
                description: 'Bold, modern crochet for the contemporary woman',
                image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80',
              },
              {
                title: 'Heritage Lines',
                description: 'Traditional patterns with a modern twist',
                image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&q=80',
              },
            ].map((collection, i) => (
              <Link
                key={i}
                to="/shop"
                className="group relative rounded-lg overflow-hidden cursor-pointer hover-lift image-zoom-wrapper h-96"
              >
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover image-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold mb-2">{collection.title}</h3>
                    <p className="text-white/90">{collection.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It's Made */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Crafted with Care</h2>
              <p className="text-lg text-neutral-700 mb-4">
                Every piece is handmade using sustainable, ethically-sourced yarn. We partner with local artisans and small businesses to create crochet that tells a story.
              </p>
              <Link to="/how-its-made" className="px-6 py-3 bg-orange-600 text-white font-semibold rounded inline-flex hover:bg-orange-700 transition-colors">
                Learn More
              </Link>
            </div>
            <div className="rounded-lg overflow-hidden h-96 image-zoom-wrapper hover-lift">
              <img
                src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&q=80"
                alt="Artisan crafting crochet"
                className="w-full h-full object-cover image-zoom"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-neutral-900 to-neutral-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Join the Haboya Community</h2>
          <p className="text-lg text-neutral-300 mb-8 max-w-2xl mx-auto">
            Get first access to new collections, styling tips, and exclusive member-only events.
          </p>
          <form className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email"
              className="flex-1 px-4 py-3 rounded bg-neutral-700 text-white placeholder-neutral-400 focus:outline-none focus:bg-neutral-600"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-orange-600 hover:bg-orange-700 rounded font-semibold transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
