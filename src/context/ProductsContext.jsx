import { createContext, useContext, useEffect, useState } from 'react'
import { products as defaultProducts } from '../data/products.js'

const ProductsContext = createContext()

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const raw = localStorage.getItem('th_products')
    return raw ? JSON.parse(raw) : defaultProducts
  })

  useEffect(() => {
    localStorage.setItem('th_products', JSON.stringify(products))
  }, [products])

  const addProduct = (p) => {
    setProducts(curr => {
      const id = curr.length ? Math.max(...curr.map(x => x.id)) + 1 : 1
      return [...curr, { ...p, id, rating: p.rating || 4.5 }]
    })
  }

  const deleteProduct = (id) => setProducts(curr => curr.filter(p => p.id !== id))

  const resetProducts = () => setProducts(defaultProducts)

  // Analytics tracking
  const trackView = (id) => {
    const v = JSON.parse(localStorage.getItem('th_views') || '{}')
    v[id] = (v[id] || 0) + 1
    localStorage.setItem('th_views', JSON.stringify(v))
  }

  const trackPurchase = (items) => {
    const o = JSON.parse(localStorage.getItem('th_orders') || '{}')
    items.forEach(i => { o[i.id] = (o[i.id] || 0) + (i.qty || 1) })
    localStorage.setItem('th_orders', JSON.stringify(o))
  }

  return (
    <ProductsContext.Provider value={{ products, addProduct, deleteProduct, resetProducts, trackView, trackPurchase }}>
      {children}
    </ProductsContext.Provider>
  )
}

export const useProducts = () => useContext(ProductsContext)
