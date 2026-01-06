import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 pb-12 border-b border-neutral-800">
          <div>
            <h4 className="font-bold text-lg mb-4">Haboya</h4>
            <p className="text-neutral-400 text-sm">Crochet crafted for everyday style.</p>
          </div>

          <div>
            <h5 className="font-semibold mb-4">Shop</h5>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li><Link to="/shop" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Clothing</Link></li>
              <li><Link to="/shop" className="hover:text-white transition-colors">Accessories</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-4">Company</h5>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/how-its-made" className="hover:text-white transition-colors">How It's Made</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold mb-4">Support</h5>
            <ul className="space-y-2 text-sm text-neutral-400">
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
            </ul>
          </div>
        </div>

        <div className="text-center text-neutral-400 text-sm">
          <p>&copy; {currentYear} Haboya Collections. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
