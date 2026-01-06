import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getProductById, getProductReviews } from '@/services/woocommerce'
import { Product, ReviewData } from '@/types'
import { formatPrice } from '@/utils/helpers'
import { useCartStore } from '@/store'
import SEO from '@/components/SEO'
import { Heart, Share2, Loader } from 'lucide-react'

export default function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [reviews, setReviews] = useState<ReviewData[]>([])
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCartStore()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (id) {
          const data = await getProductById(parseInt(id))
          setProduct(data)

          const reviews = await getProductReviews(parseInt(id))
          setReviews(reviews)
        }
      } catch (error) {
        console.error('Error fetching product:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading || !product) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader className="animate-spin" size={32} />
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      product_id: product.id,
      name: product.name,
      price: product.sale_price || product.regular_price,
      quantity,
      image: product.images[0]?.src || '',
    })
  }

  return (
    <div className="min-h-screen py-12">
      <SEO
        title={product.name}
        description={product.short_description?.replace(/<[^>]*>/g, '') || product.description?.replace(/<[^>]*>/g, '').substring(0, 160)}
        image={product.images[0]?.src}
      />
      <div className="container-max">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="aspect-square bg-neutral-100 rounded-lg overflow-hidden">
              <img
                src={product.images[0]?.src}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {product.images.slice(0, 3).map((img, idx) => (
                <div
                  key={idx}
                  className="aspect-square bg-neutral-100 rounded-lg overflow-hidden cursor-pointer hover:opacity-75"
                >
                  <img
                    src={img.src}
                    alt={`${product.name} ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-display font-bold mb-4">{product.name}</h1>

            {/* Price */}
            <div className="mb-6">
              <span className="text-3xl font-bold text-primary-600">
                {formatPrice(product.sale_price || product.regular_price)}
              </span>
              {product.sale_price && (
                <span className="ml-4 text-lg text-neutral-500 line-through">
                  {formatPrice(product.regular_price)}
                </span>
              )}
            </div>

            {/* Rating */}
            <div className="mb-6">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-lg ${i < parseInt(product.average_rating) ? 'text-yellow-400' : 'text-neutral-300'}`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-neutral-600">
                  ({product.rating_count} reviews)
                </span>
              </div>
            </div>

            {/* Description */}
            <div
              className="text-neutral-700 mb-8"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />

            {/* Stock Status */}
            <div className="mb-8">
              <p className={`font-semibold ${product.stock_status === 'instock' ? 'text-green-600' : 'text-red-600'}`}>
                {product.stock_status === 'instock' ? '✓ In Stock' : 'Out of Stock'}
              </p>
            </div>

            {/* Add to Cart */}
            <div className="flex gap-4 mb-8">
              <div className="flex items-center border border-neutral-300 rounded-sm">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-neutral-100"
                >
                  −
                </button>
                <span className="px-6 py-2">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-neutral-100"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={product.stock_status !== 'instock'}
                className="btn-primary flex-1"
              >
                Add to Cart
              </button>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pb-8 border-b border-neutral-200">
              <button className="flex items-center gap-2 text-neutral-700 hover:text-primary-600">
                <Heart size={20} />
                <span>Save</span>
              </button>
              <button className="flex items-center gap-2 text-neutral-700 hover:text-primary-600">
                <Share2 size={20} />
                <span>Share</span>
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-8 space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Materials</h3>
                <p className="text-neutral-600">Premium eco-friendly yarn</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Care Instructions</h3>
                <p className="text-neutral-600">Hand wash in cool water. Lay flat to dry.</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Shipping</h3>
                <p className="text-neutral-600">Free shipping on orders over $50</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Reviews */}
        <div className="mt-16 border-t border-neutral-200 pt-12">
          <h2 className="text-2xl font-display font-bold mb-8">Customer Reviews</h2>
          {reviews.length > 0 ? (
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="border-b border-neutral-200 pb-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-semibold">{review.reviewer}</span>
                    <span className="text-yellow-400">{'★'.repeat(review.rating)}</span>
                  </div>
                  <p className="text-neutral-700">{review.review}</p>
                  <p className="text-sm text-neutral-500 mt-2">{review.date_created}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-neutral-600">No reviews yet. Be the first to review!</p>
          )}
        </div>
      </div>
    </div>
  )
}
