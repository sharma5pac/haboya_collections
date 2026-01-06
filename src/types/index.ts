// WooCommerce Product Type
export interface Product {
  id: number
  name: string
  slug: string
  description: string
  short_description: string
  price: string
  regular_price: string
  sale_price: string
  status?: 'publish' | 'draft'
  stock_quantity?: number
  stock_status: 'instock' | 'outofstock' | 'onbackorder'
  images: {
    id?: number
    date_created?: string
    date_modified?: string
    src: string
    name?: string
    alt: string
  }[]
  attributes?: {
    id: number
    name: string
    option: string
  }[]
  variations?: number[]
  related_ids?: number[]
  categories: {
    id: number
    name: string
    slug: string
  }[]
  tags?: {
    id: number
    name: string
  }[]
  reviews_allowed?: boolean
  rating_count: number
  average_rating: string
  on_sale?: boolean
  featured?: boolean
}

export interface CartItem {
  id: number
  product_id: number
  name: string
  price: string
  quantity: number
  image: string
  variations?: Record<string, string>
}

export interface Cart {
  items: CartItem[]
  total: number
}

export interface Customer {
  id: number
  email: string
  first_name: string
  last_name: string
  billing: Address
  shipping: Address
}

export interface Address {
  first_name: string
  last_name: string
  company: string
  address_1: string
  address_2: string
  city: string
  state: string
  postcode: string
  country: string
  email: string
  phone: string
}

export interface Order {
  id: number
  number: string
  status: string
  date_created: string
  total: string
  currency: string
  payment_method: string
  line_items: {
    id: number
    name: string
    product_id: number
    quantity: number
    price: string
  }[]
  shipping_address: Address
  billing_address: Address
}

export interface BlogPost {
  id: number
  title: string
  slug: string
  content: string
  excerpt: string
  featured_image: string
  date: string
  author: string
  category: string
  tags: string[]
}

export interface Collection {
  id: number
  name: string
  slug: string
  description: string
  image: string
  products: Product[]
}

export interface ReviewData {
  id: number
  product_id: number
  rating: number
  review: string
  reviewer: string
  date_created: string
  verified: boolean
}
