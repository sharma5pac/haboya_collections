import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useUIStore } from '@/store'

export default function MobileMenu() {
  const { isMenuOpen, closeMenu } = useUIStore()

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  if (!isMenuOpen) return null

  return (
    <div className="fixed inset-0 top-16 z-30 bg-white md:hidden">
      <nav className="container-max py-8 flex flex-col gap-6">
        <Link
          to="/shop"
          className="text-lg font-semibold text-neutral-900"
          onClick={closeMenu}
        >
          Shop
        </Link>
        <Link
          to="/lookbook"
          className="text-lg font-semibold text-neutral-900"
          onClick={closeMenu}
        >
          Lookbook
        </Link>
        <Link
          to="/how-its-made"
          className="text-lg font-semibold text-neutral-900"
          onClick={closeMenu}
        >
          How It's Made
        </Link>
        <Link
          to="/about"
          className="text-lg font-semibold text-neutral-900"
          onClick={closeMenu}
        >
          About
        </Link>
        <Link
          to="/blog"
          className="text-lg font-semibold text-neutral-900"
          onClick={closeMenu}
        >
          Blog
        </Link>
        <Link
          to="/support"
          className="text-lg font-semibold text-neutral-900"
          onClick={closeMenu}
        >
          Support
        </Link>
      </nav>
    </div>
  )
}
