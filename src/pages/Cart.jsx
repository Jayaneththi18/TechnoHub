import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useProducts } from '../context/ProductsContext.jsx'
import { useState } from 'react'

export default function Cart() {
  const { items, updateQty, remove, total, clear } = useCart()
  const { user } = useAuth()
  const { trackPurchase } = useProducts()
  const navigate = useNavigate()
  const [placed, setPlaced] = useState(false)

  if (items.length === 0 && !placed) return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center">
      <div className="text-6xl">🛒</div>
      <h1 className="mt-4 text-2xl font-bold">Your cart is empty</h1>
      <p className="mt-2 text-slate-500">Time to find your next upgrade.</p>
      <Link to="/products" className="mt-6 inline-block btn-primary">Shop products</Link>
    </div>
  )

  if (placed) return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center">
      <div className="text-6xl">✅</div>
      <h1 className="mt-4 text-3xl font-bold">Order placed!</h1>
      <p className="mt-2 text-slate-500">Thanks {user?.name}. A confirmation has been "sent" to {user?.email}.</p>
      <Link to="/products" className="mt-6 inline-block btn-primary">Keep shopping</Link>
    </div>
  )

  const checkout = () => {
    if (!user) {
      navigate('/login?redirect=/cart')
      return
    }
    trackPurchase(items)
    setPlaced(true)
    clear()
  }

  const shipping = total > 99 ? 0 : 9.99
  const grand = total + shipping

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl md:text-4xl font-bold">Your Cart</h1>
      <div className="mt-8 grid lg:grid-cols-[1fr_360px] gap-8">
        <div className="space-y-4">
          {items.map(item => (
            <div key={item.id} className="card p-4 flex gap-4">
              <img src={item.image} alt={item.name} className="w-24 h-24 rounded-lg object-cover bg-slate-100 dark:bg-slate-800" />
              <div className="flex-1">
                <div className="text-xs uppercase text-slate-500">{item.brand}</div>
                <Link to={`/products/${item.id}`} className="font-semibold hover:text-brand">{item.name}</Link>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-lg">
                    <button className="px-2 py-1" onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                    <span className="px-3 text-sm">{item.qty}</span>
                    <button className="px-2 py-1" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  </div>
                  <button onClick={() => remove(item.id)} className="text-sm text-red-500 hover:underline">Remove</button>
                </div>
              </div>
              <div className="font-bold">${(item.price * item.qty).toFixed(2)}</div>
            </div>
          ))}
        </div>
        <aside className="card p-6 h-fit lg:sticky lg:top-24">
          <h3 className="font-semibold text-lg">Order summary</h3>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span></div>
            <div className="border-t border-slate-200 dark:border-slate-800 mt-2 pt-2 flex justify-between font-bold text-base">
              <span>Total</span><span>${grand.toFixed(2)}</span>
            </div>
          </div>
          {!user && <p className="mt-4 text-xs text-amber-600">You need an account to checkout. <Link to="/login?redirect=/cart" className="underline">Login</Link></p>}
          <button onClick={checkout} className="mt-5 btn-primary w-full">{user ? 'Place order' : 'Login & checkout'}</button>
          <Link to="/products" className="mt-2 text-center text-sm text-slate-500 hover:text-brand block">Continue shopping</Link>
        </aside>
      </div>
    </div>
  )
}
