import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const lookbookImages = [
  'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80', // Crochet bucket hat
  'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800&q=80', // Crochet tote bag
  'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80', // Crochet cardigan
  'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80', // Crochet crop top
]

export default function LookbookPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container-max">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold mb-12 text-center"
        >
          Lookbook Gallery
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {lookbookImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="aspect-square overflow-hidden rounded-lg cursor-pointer image-zoom-wrapper hover-lift"
            >
              <img
                src={img}
                alt={`Collection ${i + 1}`}
                className="w-full h-full object-cover image-zoom"
              />
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/shop" className="btn-primary inline-flex">
            Shop This Look
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </div>
    </div>
  )
}
