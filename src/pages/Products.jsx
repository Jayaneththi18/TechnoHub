import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { categories, brands } from '../data/products.js'
import { useProducts } from '../context/ProductsContext.jsx'
import ProductCard from '../components/ProductCard.jsx'



export default function Products() {
  const { products } = useProducts()
  const MAX = Math.ceil(Math.max(...products.map(p => p.price), 100))
  const [params, setParams] = useSearchParams()
  const initialCat = params.get('category') || ''
  const initialQ = params.get('q') || ''

  const [selectedCats, setSelectedCats] = useState(initialCat ? [initialCat] : [])
  const [selectedBrands, setSelectedBrands] = useState([])
  const [maxPrice, setMaxPrice] = useState(MAX)
  const [q, setQ] = useState(initialQ)
  const [sort, setSort] = useState('featured')

  useEffect(() => {
    const cat = params.get('category')
    const query = params.get('q')
    if (cat) setSelectedCats([cat])
    if (query !== null) setQ(query)
  }, [params])

  const toggle = (arr, setArr, val) => {
    setArr(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val])
  }

  const filtered = useMemo(() => {
    let list = products.filter(p => {
      if (selectedCats.length && !selectedCats.includes(p.category)) return false
      if (selectedBrands.length && !selectedBrands.includes(p.brand)) return false
      if (p.price > maxPrice) return false
      if (q && !(`${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q.toLowerCase()))) return false
      return true
    })
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [products, selectedCats, selectedBrands, maxPrice, q, sort])

  const clearAll = () => {
    setSelectedCats([]); setSelectedBrands([]); setMaxPrice(MAX); setQ('')
    setParams({})
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl md:text-4xl font-bold">All Products</h1>
      <p className="mt-1 text-slate-600 dark:text-slate-400">Gaming & computer accessories — {filtered.length} item{filtered.length !== 1 && 's'}</p>

      <div className="mt-8 grid lg:grid-cols-[260px_1fr] gap-8">
        {/* Filters */}
        <aside className="card p-5 h-fit lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Filters</h3>
            <button onClick={clearAll} className="text-xs text-brand hover:underline">Clear all</button>
          </div>

          <div className="mt-5">
            <input className="input" placeholder="Search…" value={q} onChange={e => setQ(e.target.value)} />
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-semibold mb-2">Category</h4>
            <div className="space-y-1.5">
              {categories.map(c => (
                <label key={c} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={selectedCats.includes(c)} onChange={() => toggle(selectedCats, setSelectedCats, c)} className="accent-brand" />
                  {c}
                </label>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-semibold mb-2">Brand</h4>
            <div className="space-y-1.5 max-h-48 overflow-auto pr-1">
              {brands.map(b => (
                <label key={b} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" checked={selectedBrands.includes(b)} onChange={() => toggle(selectedBrands, setSelectedBrands, b)} className="accent-brand" />
                  {b}
                </label>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-semibold mb-2">Max Price: <span className="text-brand">${maxPrice}</span></h4>
            <input type="range" min="50" max={MAX} step="10" value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} className="w-full accent-brand" />
            <div className="flex justify-between text-xs text-slate-500 mt-1"><span>$50</span><span>${MAX}</span></div>
          </div>
        </aside>

        {/* Grid */}
        <div>
          <div className="flex justify-end mb-4">
            <select value={sort} onChange={e => setSort(e.target.value)} className="input max-w-xs">
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          {filtered.length === 0 ? (
            <div className="card p-10 text-center">
              <p className="text-lg font-semibold">No products match your filters</p>
              <button onClick={clearAll} className="mt-3 btn-outline">Reset filters</button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
