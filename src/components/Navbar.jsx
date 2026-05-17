import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext.jsx'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import Logo from './Logo.jsx'

export default function Navbar() {
  const { theme, toggle } = useTheme()
  const { count } = useCart()
  const { user, logout, isAdmin } = useAuth()
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const submit = e => {
    e.preventDefault()
    navigate(`/products?q=${encodeURIComponent(q)}`)
    setOpen(false)
  }

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition hover:text-brand ${isActive ? 'text-brand' : 'text-slate-700 dark:text-slate-300'}`

  const isDark = theme === 'dark'

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="Techno Hub — Home">
          <Logo className="w-9 h-9" />
          <span className="font-display text-xl font-bold tracking-tight">Techno Hub</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 ml-6">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/products" className={linkClass}>Products</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          {isAdmin && <NavLink to="/admin" className={linkClass}>Admin</NavLink>}
        </nav>

        <form onSubmit={submit} className="hidden md:flex flex-1 max-w-sm ml-auto">
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search keyboards, mice, GPUs…" className="input" />
        </form>

        <div className="flex items-center gap-2 md:gap-3 ml-auto md:ml-0">
          {/* Theme toggle switch */}
          <button
            onClick={toggle}
            aria-label="Toggle dark mode"
            role="switch"
            aria-checked={isDark}
            className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${isDark ? 'bg-brand' : 'bg-slate-300'}`}
          >
            <span className="sr-only">Toggle theme</span>
            <span
              className={`inline-flex h-5 w-5 items-center justify-center transform rounded-full bg-white shadow transition-transform text-[10px] ${isDark ? 'translate-x-8' : 'translate-x-1'}`}
            >
              {isDark ? '🌙' : '☀️'}
            </span>
          </button>

          <Link to="/cart" className="relative p-2 rounded-lg transition-all duration-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:scale-110 hover:shadow-lg animate-pulse" aria-label="Cart">
           <span className="text-2xl font-bold drop-shadow-md">🛒</span>
            {count > 0 && <span className="absolute -top-1 -right-1 bg-brand text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">{count}</span>}
          </Link>
          {user ? (
            <div className="hidden sm:flex items-center gap-2">
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400 text-lg"> Hey, {user.name} </span>
              <button onClick={logout} className="px-4 py-2 rounded-xl bg-red-500 text-white font-semibold shadow-md transition-all duration-300 hover:bg-red-600 hover:scale-105 hover:shadow-red-400/50" > Logout </button>
            </div>
          ) : (
           <Link to="/login" className="hidden sm:inline-flex items-center px-5 py-2 rounded-xl bg-red-500 text-white font-semibold transition-all duration-300 hover:bg-blue-700 hover:scale-105 hover:shadow-lg" > Login </Link>
          )}
          <button className="md:hidden p-2" onClick={() => setOpen(o => !o)} aria-label="Menu">☰</button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 px-4 py-3 space-y-3">
          <form onSubmit={submit}><input value={q} onChange={e => setQ(e.target.value)} placeholder="Search…" className="input" /></form>
          <div className="flex flex-col gap-2">
            <NavLink to="/" end className={linkClass} onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/products" className={linkClass} onClick={() => setOpen(false)}>Products</NavLink>
            <NavLink to="/about" className={linkClass} onClick={() => setOpen(false)}>About</NavLink>
            <NavLink to="/contact" className={linkClass} onClick={() => setOpen(false)}>Contact</NavLink>
            {isAdmin && <NavLink to="/admin" className={linkClass} onClick={() => setOpen(false)}>Admin</NavLink>}
            {!user && <NavLink to="/login" className={linkClass} onClick={() => setOpen(false)}>Login</NavLink>}
            {user && <button onClick={() => { logout(); setOpen(false) }} className="text-left text-sm font-medium">Logout</button>}
          </div>
        </div>
      )}
    </header>
  )
}
