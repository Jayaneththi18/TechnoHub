import { useParams, Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useProducts } from '../context/ProductsContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useState, useEffect, useRef } from 'react'

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200'

export default function ProductDetail() {
  const { id } = useParams()
  const { products, trackView } = useProducts()
  const product = products.find(p => p.id === Number(id))
  const { add } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [qty, setQty] = useState(1)
  const [activeIdx, setActiveIdx] = useState(0)
  const [zoom, setZoom] = useState({ active: false, x: 50, y: 50 })
  const imgWrapRef = useRef(null)

  useEffect(() => { if (product) trackView(product.id) }, [product?.id])

  if (!product) return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center">
      <h1 className="text-2xl font-bold">Product not found</h1>
      <Link to="/products" className="mt-4 inline-block btn-primary">Back to products</Link>
    </div>
  )

  const gallery = (product.images && product.images.length ? product.images : [product.image]).filter(Boolean)
  const activeImg = gallery[activeIdx] || FALLBACK_IMG

  const handleMove = (e) => {
    const rect = imgWrapRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoom({ active: true, x, y })
  }

  const requireLogin = (next) => {
    if (!user) { navigate(`/login?redirect=/products/${product.id}`); return false }
    return true
  }

  const handleAdd = () => {
    if (!requireLogin()) return
    add({ ...product, image: gallery[0] || FALLBACK_IMG }, qty)
  }
  const handleBuy = () => {
    if (!requireLogin()) return
    add({ ...product, image: gallery[0] || FALLBACK_IMG }, qty)
    navigate('/cart')
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/products" className="text-sm text-slate-500 hover:text-brand">← Back to products</Link>
      <div className="mt-6 grid md:grid-cols-2 gap-10">
        <div>
          <div
            ref={imgWrapRef}
            onMouseEnter={() => setZoom(z => ({ ...z, active: true }))}
            onMouseLeave={() => setZoom(z => ({ ...z, active: false }))}
            onMouseMove={handleMove}
            className="card overflow-hidden bg-slate-100 dark:bg-slate-800 relative cursor-zoom-in aspect-square"
          >
            <img
              src={activeImg}
              alt={product.name}
              onError={(e)=>{e.currentTarget.src=FALLBACK_IMG}}
              className="w-full h-full object-cover transition-transform duration-200"
              style={zoom.active ? { transform: 'scale(2)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : {}}
            />
          </div>
          <div className="mt-3 flex gap-3">
            {gallery.map((src, i) => (
              <button key={i} onClick={() => setActiveIdx(i)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition ${activeIdx === i ? 'border-brand' : 'border-transparent opacity-70 hover:opacity-100'}`}>
                <img src={src} alt={`${product.name} view ${i + 1}`} onError={(e)=>{e.currentTarget.src=FALLBACK_IMG}} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-sm uppercase tracking-wide text-slate-500">{product.brand} · {product.category}</div>
          <h1 className="mt-2 text-3xl md:text-4xl font-bold">{product.name}</h1>
          <div className="mt-2 text-amber-500">★ {product.rating} <span className="text-slate-500 text-sm">/ 5</span></div>
          <p className="mt-5 text-slate-600 dark:text-slate-300">{product.desc}</p>
          <div className="mt-6 text-4xl font-bold text-brand">${Number(product.price).toFixed(2)}</div>

          <div className="mt-6 flex items-center gap-3 flex-wrap">
            <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-lg">
              <button className="px-3 py-2" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
              <span className="px-3 font-semibold">{qty}</span>
              <button className="px-3 py-2" onClick={() => setQty(q => q + 1)}>+</button>
            </div>
            <button onClick={handleAdd} className="btn-primary">{user ? 'Add to cart' : 'Login to add'}</button>
            <button onClick={handleBuy} className="btn-outline">{user ? 'Buy now' : 'Login to buy'}</button>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-3 text-sm">
            <li className="card p-3">🚚 Free shipping over $99</li>
            <li className="card p-3">↩️ 30-day returns</li>
            <li className="card p-3">🔒 Secure checkout</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
