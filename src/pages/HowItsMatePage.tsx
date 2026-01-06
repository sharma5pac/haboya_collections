import { motion } from 'framer-motion'

export default function HowItsMatePage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container-max">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold mb-12 text-center"
        >
          How It's Made
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="aspect-square rounded-lg overflow-hidden image-zoom-wrapper"
          >
            <img
              src="https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800&q=80"
              alt="Premium eco-friendly yarn materials"
              className="w-full h-full object-cover image-zoom"
            />
          </motion.div>
          <div>
            <h2 className="text-2xl font-display font-bold mb-4">Materials & Sourcing</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              We source premium eco-friendly yarn from certified suppliers who prioritize worker welfare and environmental responsibility.
            </p>
            <p className="text-neutral-700 leading-relaxed">
              Every skein is chosen for quality, durability, and sustainable production practices.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-2xl font-display font-bold mb-4">The Production Process</h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Each piece is hand-crafted by our skilled artisans using traditional and modern crochet techniques.
            </p>
            <p className="text-neutral-700 leading-relaxed">
              Quality control at every step ensures each item meets our high standards for craftsmanship.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="aspect-square rounded-lg overflow-hidden image-zoom-wrapper"
          >
            <img
              src="https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&q=80"
              alt="Artisan hands crocheting"
              className="w-full h-full object-cover image-zoom"
            />
          </motion.div>
        </div>

        <div className="bg-neutral-50 rounded-lg p-8">
          <h2 className="text-2xl font-display font-bold mb-6">Care Instructions</h2>
          <ul className="space-y-4 text-neutral-700">
            <li className="flex gap-3">
              <span className="font-semibold min-w-max">Hand Wash:</span>
              <span>Use cool water and gentle detergent</span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold min-w-max">Dry:</span>
              <span>Lay flat to dry away from direct sunlight</span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold min-w-max">Storage:</span>
              <span>Store in a cool, dry place away from moths</span>
            </li>
            <li className="flex gap-3">
              <span className="font-semibold min-w-max">Pilling:</span>
              <span>Light pilling is normal; gently remove with a fabric comb</span>
            </li>
          </ul>
        </div>

        <div className="bg-neutral-50 rounded-lg p-8 mt-12">
          <h2 className="text-2xl font-display font-bold mb-6">Ethical Sourcing</h2>
          <p className="text-neutral-700 leading-relaxed mb-4">
            We are committed to fair labor practices and transparent supply chains. Our makers are paid fairly for their skilled work, and we maintain ongoing relationships built on respect and mutual growth.
          </p>
          <p className="text-neutral-700 leading-relaxed">
            We're proud to support local and global artisan communities through ethical business practices.
          </p>
        </div>
      </div>
    </div>
  )
}
