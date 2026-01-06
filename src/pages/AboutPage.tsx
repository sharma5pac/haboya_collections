import { motion } from 'framer-motion'

export default function AboutPage() {
  return (
    <div className="min-h-screen py-12">
      {/* Hero Image */}
      <div className="w-full h-96 mb-12 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80"
          alt="Haboya Collections artisans at work"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container-max max-w-3xl">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold mb-8"
        >
          About Haboya Collections
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="prose max-w-none text-neutral-700 space-y-6"
        >
          <p className="text-lg leading-relaxed">
            Haboya Collections celebrates the artistry, culture, and contemporary style of Black women and men through handcrafted crochet pieces.
          </p>

          <h2 className="text-2xl font-display font-bold mt-12 mb-4 text-neutral-900">Our Story</h2>
          <p>
            Founded on the belief that crochet is more than craft—it's cultural expression. Every piece tells a story of heritage, skill, and pride in work.
          </p>

          <h2 className="text-2xl font-display font-bold mt-12 mb-4 text-neutral-900">Our Mission</h2>
          <p>
            To create beautiful, wearable crochet that celebrates Black creativity and craftsmanship while supporting sustainable, ethical production.
          </p>

          <h2 className="text-2xl font-display font-bold mt-12 mb-4 text-neutral-900">Maker Profiles</h2>
          <p>
            Our team of skilled artisans brings decades of combined experience in crochet and textile arts. Each maker brings their unique style and perspective to our collections.
          </p>

          <h2 className="text-2xl font-display font-bold mt-12 mb-4 text-neutral-900">Sustainability</h2>
          <p>
            We partner with suppliers committed to ethical sourcing of sustainable yarns. We believe in transparency about our materials and production practices.
          </p>
        </motion.div>
      </div>
    </div>
  )
}
