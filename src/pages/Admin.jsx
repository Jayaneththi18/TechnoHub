import { useState, useMemo } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useProducts } from '../context/ProductsContext.jsx'
import { categories } from '../data/products.js'

function readMap(key) { return JSON.parse(localStorage.getItem(key) || '{}') }

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600'

export default function Admin() {
  const { user, isAdmin, logout } = useAuth()
  const { products, addProduct, deleteProduct, resetProducts } = useProducts()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '', brand: '', category: categories[0], price: '', image1: '', image2: '', desc: '',
  })
  const [tick, setTick] = useState(0)

  if (!user) return <Navigate to="/login?redirect=/admin" replace />
  if (!isAdmin) return (
    <div className="max-w-2xl mx-auto px-6 py-20 text-center">
      <h1 className="text-2xl font-bold">Access denied</h1>
      <p className="mt-2 text-slate-500">You need an admin account to view this page.</p>
      <Link to="/" className="mt-6 inline-block btn-primary">Go home</Link>
    </div>
  )

  const users = JSON.parse(localStorage.getItem('gf_users') || '[]')
  const userCount = users.filter(u => u.role !== 'admin').length
  const adminCount = users.filter(u => u.role === 'admin').length

  const views = readMap('th_views')
  const orders = readMap('th_orders')

  const productById = useMemo(
    () => Object.fromEntries(products.map(p => [p.id, p])),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [products, tick]
  )

  const topBy = (map, n = 5) => Object.entries(map)
    .map(([id, c]) => ({ id: Number(id), count: c, product: productById[Number(id)] }))
    .filter(x => x.product)
    .sort((a, b) => b.count - a.count)
    .slice(0, n)

  const topViewed = topBy(views)
  const topPurchased = topBy(orders)
  const totalViews = Object.values(views).reduce((a, b) => a + b, 0)
  const totalSales = Object.values(orders).reduce((a, b) => a + b, 0)

  const submit = (e) => {
    e.preventDefault()
    if (!form.name || !form.price || !form.brand) return
    const images = [form.image1, form.image2].map(s => s.trim()).filter(Boolean)
    const finalImages = images.length ? images : [FALLBACK_IMG]
    addProduct({
      name: form.name,
      brand: form.brand.trim(),
      category: form.category,
      price: parseFloat(form.price),
      desc: form.desc,
      image: finalImages[0],
      images: finalImages,
    })
    setForm({ ...form, name: '', brand: '', price: '', image1: '', image2: '', desc: '' })
    setTick(t => t + 1)
  }

  const onDelete = (id) => {
    if (confirm('Delete this product?')) { deleteProduct(id); setTick(t => t + 1) }
  }

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold">Admin Dashboard</h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400">Manage products, users and view store analytics.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => { resetProducts(); setTick(t => t + 1) }} className="btn-outline !py-2 !text-sm">Reset catalog</button>
          <Link to="/" className="btn-outline !py-2 !text-sm">← Back to site</Link>
          <button onClick={handleLogout} className="!py-2 !text-sm inline-flex items-center justify-center gap-2 rounded-lg bg-red-500 text-white font-semibold px-4 hover:bg-red-600 transition">
            Logout
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Registered users', value: userCount },
          { label: 'Admins',           value: adminCount },
          { label: 'Total products',   value: products.length },
          { label: 'Total views',      value: totalViews },
          { label: 'Items sold',       value: totalSales },
        ].map(s => (
          <div key={s.label} className="card p-5">
            <div className="text-xs uppercase tracking-wide text-slate-500">{s.label}</div>
            <div className="mt-2 text-3xl font-bold text-brand">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="mt-10 grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-lg font-bold">🔥 Most viewed products</h2>
          {topViewed.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No views yet.</p>
          ) : (
            <ol className="mt-4 space-y-3">
              {topViewed.map((x, i) => (
                <li key={x.id} className="flex items-center gap-3">
                  <span className="w-6 text-sm font-bold text-brand">#{i + 1}</span>
                  <img src={x.product.image || FALLBACK_IMG} alt="" onError={(e)=>{e.currentTarget.src=FALLBACK_IMG}} className="w-10 h-10 rounded object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{x.product.name}</div>
                    <div className="text-xs text-slate-500">{x.product.category}</div>
                  </div>
                  <span className="text-sm font-bold">{x.count} views</span>
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="card p-6">
          <h2 className="text-lg font-bold">💰 Best-selling products</h2>
          {topPurchased.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">No sales yet.</p>
          ) : (
            <ol className="mt-4 space-y-3">
              {topPurchased.map((x, i) => (
                <li key={x.id} className="flex items-center gap-3">
                  <span className="w-6 text-sm font-bold text-brand">#{i + 1}</span>
                  <img src={x.product.image || FALLBACK_IMG} alt="" onError={(e)=>{e.currentTarget.src=FALLBACK_IMG}} className="w-10 h-10 rounded object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{x.product.name}</div>
                    <div className="text-xs text-slate-500">{x.product.category}</div>
                  </div>
                  <span className="text-sm font-bold">{x.count} sold</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      <div className="mt-10 card p-6">
        <h2 className="text-lg font-bold">Add new product</h2>
        <p className="text-xs text-slate-500 mt-1">Type the brand freely. Add up to 2 image URLs — they'll be auto-resized to fit the product grid.</p>
        <form onSubmit={submit} className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <input className="input" placeholder="Product name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
          <input
            className="input"
            placeholder="Brand (type any brand)"
            value={form.brand}
            onChange={e => setForm({ ...form, brand: e.target.value })}
            required
            list="brand-suggestions"
          />
          <datalist id="brand-suggestions">
            {Array.from(new Set(products.map(p => p.brand))).map(b => <option key={b} value={b} />)}
          </datalist>
          <select className="input" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
          <input className="input" type="number" min="0" step="0.01" placeholder="Price (USD)" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
          <input className="input" placeholder="Image 1 (URL)" value={form.image1} onChange={e => setForm({ ...form, image1: e.target.value })} />
          <input className="input" placeholder="Image 2 (URL, optional)" value={form.image2} onChange={e => setForm({ ...form, image2: e.target.value })} />
          <input className="input lg:col-span-3" placeholder="Short description" value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} />

          {(form.image1 || form.image2) && (
            <div className="lg:col-span-3 flex gap-3 items-center">
              <span className="text-xs text-slate-500">Preview:</span>
              {[form.image1, form.image2].filter(Boolean).map((src, i) => (
                <div key={i} className="w-20 h-20 rounded-lg overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <img src={src} alt={`preview ${i+1}`} className="w-full h-full object-cover" onError={(e)=>{e.currentTarget.src=FALLBACK_IMG}} />
                </div>
              ))}
            </div>
          )}

          <div className="lg:col-span-3">
            <button type="submit" className="btn-primary">Add product</button>
          </div>
        </form>
      </div>

      <div className="mt-10 card p-6">
        <h2 className="text-lg font-bold">All products ({products.length})</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-200 dark:border-slate-800">
                <th className="py-2 pr-2">Image</th>
                <th className="py-2 pr-2">Name</th>
                <th className="py-2 pr-2">Brand</th>
                <th className="py-2 pr-2">Category</th>
                <th className="py-2 pr-2">Price</th>
                <th className="py-2 pr-2">Views</th>
                <th className="py-2 pr-2">Sold</th>
                <th className="py-2 pr-2"></th>
              </tr>
            </thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id} className="border-b border-slate-100 dark:border-slate-800/60">
                  <td className="py-2 pr-2">
                    <img src={(p.images && p.images[0]) || p.image || FALLBACK_IMG}
                      onError={(e)=>{e.currentTarget.src=FALLBACK_IMG}} alt=""
                      className="w-10 h-10 rounded object-cover" />
                  </td>
                  <td className="py-2 pr-2 font-medium">{p.name}</td>
                  <td className="py-2 pr-2">{p.brand}</td>
                  <td className="py-2 pr-2">{p.category}</td>
                  <td className="py-2 pr-2">${Number(p.price).toFixed(2)}</td>
                  <td className="py-2 pr-2">{views[p.id] || 0}</td>
                  <td className="py-2 pr-2">{orders[p.id] || 0}</td>
                  <td className="py-2 pr-2 text-right">
                    <button onClick={() => onDelete(p.id)} className="text-red-500 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
