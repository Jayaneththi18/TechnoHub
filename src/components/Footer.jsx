import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid md:grid-cols-4 gap-8">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <Logo className="w-8 h-8" />
            <span className="font-display text-lg font-bold">Techno Hub</span>
          </Link>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">Premium gaming & computer accessories, forged for performance.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Shop</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/products" className="hover:text-brand">All Products</Link></li>
            <li><Link to="/products?category=Keyboards" className="hover:text-brand">Keyboards</Link></li>
            <li><Link to="/products?category=Mice" className="hover:text-brand">Mice</Link></li>
            <li><Link to="/products?category=Headsets" className="hover:text-brand">Headsets</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/about" className="hover:text-brand">About</Link></li>
            <li><Link to="/contact" className="hover:text-brand">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Account</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li><Link to="/login" className="hover:text-brand">Login</Link></li>
            <li><Link to="/signup" className="hover:text-brand">Create account</Link></li>
            <li><Link to="/cart" className="hover:text-brand">Cart</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200 dark:border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Techno Hub. Built as a student assignment.
      </div>
    </footer>
  )
}
