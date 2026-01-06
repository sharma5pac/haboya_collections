import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Loading from './components/Loading'

const HomePage = React.lazy(() => import('./pages/HomePage'))
const ShopPage = React.lazy(() => import('./pages/ShopPage'))
const ProductPage = React.lazy(() => import('./pages/ProductPage'))
const LookbookPage = React.lazy(() => import('./pages/LookbookPage'))
const AboutPage = React.lazy(() => import('./pages/AboutPage'))
const HowItsMatePage = React.lazy(() => import('./pages/HowItsMatePage'))
const BlogPage = React.lazy(() => import('./pages/BlogPage'))
const CartPage = React.lazy(() => import('./pages/CartPage'))
const CheckoutPage = React.lazy(() => import('./pages/CheckoutPage'))
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'))

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/lookbook" element={<LookbookPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/how-its-made" element={<HowItsMatePage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
