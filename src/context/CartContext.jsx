import { createContext, useContext, useState, useEffect } from 'react'
import { getCart } from '../api/services'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [cart, setCart] = useState(null)

  useEffect(() => {
    if (user) fetchCart()
    else setCart(null)
  }, [user])

  const fetchCart = async () => {
    try {
      const res = await getCart()
      setCart(res.data)
    } catch {
      setCart(null)
    }
  }

  const cartCount = cart?.items?.reduce((sum, i) => sum + i.quantity, 0) ?? 0

  return (
    <CartContext.Provider value={{ cart, fetchCart, cartCount }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
