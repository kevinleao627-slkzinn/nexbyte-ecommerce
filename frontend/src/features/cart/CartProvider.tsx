import { useEffect, useState, type ReactNode } from 'react'
import { CartContext, type CartItem } from './CartContext'

const KEY = 'nexbyte-cart'

function loadCart(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '[]')
  } catch {
    return []
  }
}

export default function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState(loadCart)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items))
  }, [items])

  function addItem(productId: number) {
    setItems((current) =>
      current.some((i) => i.productId === productId)
        ? current.map((i) => i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i)
        : [...current, { productId, quantity: 1 }],
    )
  }

  function removeItem(productId: number) {
    setItems((current) => current.filter((i) => i.productId !== productId))
  }

  function changeQuantity(productId: number, quantity: number) {
    if (quantity < 1) return
    setItems((current) =>
      current.map((i) => i.productId === productId ? { ...i, quantity } : i),
    )
  }

  return (
    <CartContext.Provider value={{ items, addItem, changeQuantity, removeItem }}>
      {children}
    </CartContext.Provider>
  )
}