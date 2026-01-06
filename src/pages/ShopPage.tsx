import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getProducts } from '@/services/woocommerce'
import { Product } from '@/types'
import ProductCard from '@/components/ProductCard'
import SEO from '@/components/SEO'
import { Loader } from 'lucide-react'

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    category: '',
    priceRange: 'all',
    sort: 'newest',
  })

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const params: any = { per_page: 100 }
        if (filters.category) {
          params.category = filters.category
        }
        const data = await getProducts(params)
        setProducts(data)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [filters])

  return (
    <div className="min-h-screen py-12">
      <SEO title="Shop" description="Browse our collection of handcrafted crochet fashion." />
      <div className="container-max">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold mb-2"
        >
          Shop Haboya Collections
        </motion.h1>
        <p className="text-neutral-600 mb-12">
          Discover our complete range of handcrafted crochet pieces
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-3">Category</h3>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                  className="input-base"
                >
                  <option value="">All Categories</option>
                  <option value="clothing">Clothing</option>
                  <option value="accessories">Accessories</option>
                </select>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Price Range</h3>
                <select
                  value={filters.priceRange}
                  onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                  className="input-base"
                >
                  <option value="all">All Prices</option>
                  <option value="0-50">Under $50</option>
                  <option value="50-100">$50 - $100</option>
                  <option value="100-200">$100 - $200</option>
                  <option value="200+">$200+</option>
                </select>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Sort By</h3>
                <select
                  value={filters.sort}
                  onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
                  className="input-base"
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="popular">Most Popular</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <Loader className="animate-spin" size={32} />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
