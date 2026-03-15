"use client"

import { createContext, useContext, useMemo, useState } from "react"
import { CartItem } from "@/types/cart"

interface CartContextType {
  items: CartItem[]
  totalPrice: number
  addItem: (item: CartItem) => void
  removeItem: (id: number) => void
  decreaseItem: (id: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const exists = prev.find((i) => i.id === Number(item.id))

      if (exists) {
        return prev.map((i) => 
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity} : i
        )
      } else {
        return [...prev, { ...item, quantity: item.quantity}]
      }
    })
  }

  const totalPrice = useMemo(() => {
    return items.reduce((total, item) => {
      return total + item.price * item.quantity
    }, 0) 
  }, [items])

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  const decreaseItem = ((id: number) => {
    setItems((prev) => {
      const exists = prev.find((i) => i.id === id)

      if (exists && exists.quantity > 1) {
        return prev.map((i) => 
          i.id === id ? { ...i, quantity: i.quantity - 1} : i
        )
      } else {
        return prev.filter((i) => i.id !== id)
      }
    })
  })

  const clearCart = () => {
    setItems([])
  }

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, totalPrice, decreaseItem, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used inside CartProvider")
  return ctx
}