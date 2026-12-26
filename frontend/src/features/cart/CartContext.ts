import { createContext, useContext } from 'react'

export type CartItem = { productId: number; quantity: number }

export type CartContextValue = {
  items: CartItem[]
  addItem: (productId: number) => void
  changeQuantity: (productId: number, quantity: number) => void
  removeItem: (productId: number) => void
}

export const CartContext = createContext<CartContextValue | null>(null)

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart precisa do CartProvider')
  return context
}