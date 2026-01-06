import axios from 'axios'
import { Product, Order, ReviewData, BlogPost } from '@/types'
import { mockProducts } from '@/data/mockProducts'

// Replace with your WordPress/WooCommerce site URL
const WC_API_URL = import.meta.env.VITE_WC_API_URL || 'https://your-woocommerce-site.com/wp-json/wc/v3'
const CONSUMER_KEY = import.meta.env.VITE_WC_CONSUMER_KEY || ''
const CONSUMER_SECRET = import.meta.env.VITE_WC_CONSUMER_SECRET || ''

const USE_MOCK_DATA = !CONSUMER_KEY || !CONSUMER_SECRET || WC_API_URL.includes('your-woocommerce-site')

const api = axios.create({
  baseURL: WC_API_URL,
  auth: {
    username: CONSUMER_KEY,
    password: CONSUMER_SECRET,
  },
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000, // 5 second timeout
})

// Product endpoints
export const getProducts = async (params?: Record<string, any>) => {
  if (USE_MOCK_DATA) {
    console.warn('Using mock product data - WordPress API not configured')
    return mockProducts
  }

  try {
    const response = await api.get<Product[]>('/products', { params })
    return response.data
  } catch (error) {
    console.error('Error fetching products from WordPress:', error)
    console.warn('Falling back to mock product data')
    return mockProducts
  }
}

export const getProductById = async (id: number) => {
  if (USE_MOCK_DATA) {
    const product = mockProducts.find(p => p.id === id)
    if (product) return product
    throw new Error('Product not found')
  }

  try {
    const response = await api.get<Product>(`/products/${id}`)
    return response.data
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error)
    // Try to find in mock data as fallback
    const product = mockProducts.find(p => p.id === id)
    if (product) {
      console.warn('Falling back to mock product data')
      return product
    }
    throw error
  }
}

export const getProductsByCategory = async (categoryId: number, params?: Record<string, any>) => {
  const response = await api.get<Product[]>('/products', {
    params: { category: categoryId, ...params },
  })
  return response.data
}

export const searchProducts = async (search: string, params?: Record<string, any>) => {
  const response = await api.get<Product[]>('/products', {
    params: { search, ...params },
  })
  return response.data
}

// Category endpoints
export const getCategories = async () => {
  const response = await api.get('/products/categories')
  return response.data
}

// Order endpoints
export const createOrder = async (orderData: any) => {
  const response = await api.post<Order>('/orders', orderData)
  return response.data
}

export const getOrder = async (orderId: number) => {
  const response = await api.get<Order>(`/orders/${orderId}`)
  return response.data
}

export const getOrders = async (params?: Record<string, any>) => {
  const response = await api.get<Order[]>('/orders', { params })
  return response.data
}

// Customer endpoints
export const createCustomer = async (customerData: any) => {
  const response = await api.post('/customers', customerData)
  return response.data
}

export const getCustomer = async (customerId: number) => {
  const response = await api.get(`/customers/${customerId}`)
  return response.data
}

// Review endpoints
export const getProductReviews = async (productId: number) => {
  if (USE_MOCK_DATA) {
    return [] // No reviews in mock mode
  }

  try {
    const response = await api.get<ReviewData[]>(`/products/${productId}/reviews`)
    return response.data
  } catch (error) {
    console.error(`Error fetching reviews for product ${productId}:`, error)
    return [] // Return empty array instead of throwing
  }
}

export const createReview = async (productId: number, reviewData: any) => {
  const response = await api.post<ReviewData>(`/products/${productId}/reviews`, reviewData)
  return response.data
}

// Attribute endpoints
export const getAttributes = async () => {
  const response = await api.get('/products/attributes')
  return response.data
}

export const getAttributeTerms = async (attributeId: number) => {
  const response = await api.get(`/products/attributes/${attributeId}/terms`)
  return response.data
}

// Coupon endpoints
export const validateCoupon = async (code: string) => {
  const response = await api.get(`/coupons`, {
    params: { code },
  })
  return response.data[0]
}

// Helper function for image optimization
export const getOptimizedImageUrl = (url: string, size: 'thumbnail' | 'medium' | 'large' = 'large') => {
  if (!url) return ''
  // This can be customized based on your image hosting solution
  return url
}

export default api
