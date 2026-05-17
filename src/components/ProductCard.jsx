import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800'

function getImg(product) {
  if (product.images && product.images.length && product.images[0]) return product.images[0]
  if (product.image) return product.image
  return FALLBACK_IMG
}

export default function ProductCard({ product }) {
  const { add } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleAdd = () => {
    if (!user) { navigate('/login?redirect=/products'); return }
    add({ ...product, image: getImg(product) })
  }

  return (
    <div className="card group overflow-hidden flex flex-col">
      <Link to={`/products/${product.id}`} className="aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800 block">
        <img
          src={getImg(product)}
          alt={product.name}
          loading="lazy"
          onError={(e) => { e.currentTarget.src = FALLBACK_IMG }}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <div className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{product.brand}</div>
        <Link to={`/products/${product.id}`} className="mt-1 font-semibold leading-snug hover:text-brand line-clamp-2">{product.name}</Link>
        <div className="mt-1 text-xs text-amber-500">★ {product.rating}</div>
        <div className="mt-auto pt-3 flex items-center justify-between">
          <span className="text-lg font-bold">${Number(product.price).toFixed(2)}</span>
          <button onClick={handleAdd} className="btn-primary !py-1.5 !px-3 !text-sm">
            {user ? 'Add' : 'Shop Now'}
          </button>
        </div>
      </div>
    </div>
  )
}
