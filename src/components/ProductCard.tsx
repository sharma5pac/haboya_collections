import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, ShoppingBag } from 'lucide-react'
import { Product } from '@/types'
import { formatPrice } from '@/utils/helpers'
import { useCartStore } from '@/store'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCartStore()

  const handleQuickAdd = () => {
    addToCart({
      id: product.id,
      product_id: product.id,
      name: product.name,
      price: product.sale_price || product.regular_price,
      quantity: 1,
      image: product.images[0]?.src || '',
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="card overflow-hidden group hover-lift"
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-neutral-100 image-zoom-wrapper">
          <img
            src={product.images[0]?.src}
            alt={product.name}
            className="w-full h-full object-cover image-zoom"
            loading="lazy"
          />
          {product.sale_price && (
            <div className="absolute top-4 right-4 bg-gradient-warm text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg animate-scale-in">
              Sale
            </div>
          )}

          {/* Quick view overlay */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="text-white font-semibold bg-white/20 backdrop-blur-sm px-4 py-2 rounded-sm">
              Quick View
            </span>
          </div>
        </div>
      </Link>

      <div className="p-4">
        <Link to={`/product/${product.id}`} className="hover:text-primary-600">
          <h3 className="font-semibold text-sm mb-2 line-clamp-2 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-bold text-primary-600">
            {formatPrice(product.sale_price || product.regular_price)}
          </span>
          {product.sale_price && (
            <span className="text-sm text-neutral-500 line-through">
              {formatPrice(product.regular_price)}
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`text-sm transition-colors ${i < parseInt(product.average_rating) ? 'text-yellow-400' : 'text-neutral-300'}`}
            >
              ★
            </span>
          ))}
          <span className="text-xs text-neutral-500 ml-1">({product.rating_count})</span>
        </div>

        {/* Stock Status */}
        <p className={`text-xs font-semibold mb-4 flex items-center gap-1 ${product.stock_status === 'instock' ? 'text-green-600' : 'text-red-600'}`}>
          {product.stock_status === 'instock' ? (
            <>
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse-slow"></span>
              In Stock
            </>
          ) : (
            'Out of Stock'
          )}
        </p>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            onClick={handleQuickAdd}
            disabled={product.stock_status !== 'instock'}
            className="flex-1 flex items-center justify-center gap-2 bg-primary-600 text-white py-2.5 rounded-sm hover:bg-primary-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-semibold hover:scale-105 hover:shadow-lg active:scale-95"
          >
            <ShoppingBag size={16} className="transition-transform group-hover:rotate-12" />
            Add
          </button>
          <button className="p-2.5 border border-neutral-300 rounded-sm hover:border-primary-600 hover:text-primary-600 transition-all duration-300 hover:scale-110 active:scale-95">
            <Heart size={16} className="transition-transform hover:scale-110" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
