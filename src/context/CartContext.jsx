import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    const raw = localStorage.getItem('gf_cart')
    return raw ? JSON.parse(raw) : []
  })

  useEffect(() => {
    localStorage.setItem('gf_cart', JSON.stringify(items))
  }, [items])

  const add = (product, qty = 1) => {
    setItems(curr => {
      const found = curr.find(i => i.id === product.id)
      if (found) return curr.map(i => i.id === product.id ? { ...i, qty: i.qty + qty } : i)
      return [...curr, { ...product, qty }]
    })
  }
  const remove = id => setItems(curr => curr.filter(i => i.id !== id))
  const updateQty = (id, qty) => setItems(curr => curr.map(i => i.id === id ? { ...i, qty: Math.max(1, qty) } : i))
  const clear = () => setItems([])
  const count = items.reduce((s, i) => s + i.qty, 0)
  const total = items.reduce((s, i) => s + i.qty * i.price, 0)

  return <CartContext.Provider value={{ items, add, remove, updateQty, clear, count, total }}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
