import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-4xl px-4">
      <div className="bg-white/70 backdrop-blur-md rounded-full border border-white/20 shadow-lg px-6 py-3 transition-all duration-300 hover:bg-white/80 hover:shadow-xl hover:scale-[1.01]">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-neutral-900 font-display">
            Haboya
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/shop" className="text-sm font-medium text-neutral-800 hover:text-orange-600 transition-colors">
              Shop
            </Link>
            <Link to="/lookbook" className="text-sm font-medium text-neutral-800 hover:text-orange-600 transition-colors">
              Lookbook
            </Link>
            <Link to="/how-its-made" className="text-sm font-medium text-neutral-800 hover:text-orange-600 transition-colors">
              How It's Made
            </Link>
            <Link to="/about" className="text-sm font-medium text-neutral-800 hover:text-orange-600 transition-colors">
              About
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link to="/cart" className="flex items-center justify-center w-10 h-10 rounded-full bg-orange-100/50 text-orange-600 hover:bg-orange-600 hover:text-white transition-all duration-300">
              <span className="sr-only">Cart</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
