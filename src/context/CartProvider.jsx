import { useEffect, useMemo, useState } from 'react'
import { calculateCart } from '../utils/calculations'
import { CartContext } from './CartContext'

const storageKey = 'tech-shop-cart'

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (!Array.isArray(saved)) return []

    return saved.filter(item =>
      typeof item?.productId === 'string' &&
      typeof item.title === 'string' &&
      typeof item.image === 'string' &&
      Number.isSafeInteger(item.price) && item.price > 0 &&
      Number.isSafeInteger(item.quantity) && item.quantity > 0
    )
  } catch {
    return []
  }
}

export default function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)
  const totals = useMemo(() => calculateCart(items), [items])

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items))
    } catch {
      console.warn('Браузер не смог сохранить корзину')
    }
  }, [items])

  function addProduct(product) {
    if (!product.inStock) return
    const { id, title, image, price } = product
    setItems(current => {
      if (current.some(item => item.productId === id)) {
        return current.map(item => item.productId === id
          ? { ...item, quantity: item.quantity + 1 }
          : item)
      }
      return [...current, { productId: id, title, image, price, quantity: 1 }]
    })
  }

  function changeQuantity(id, delta) {
    setItems(current => current.map(item => item.productId === id
      ? { ...item, quantity: Math.max(1, item.quantity + delta) }
      : item))
  }

  function removeProduct(id) {
    setItems(current => current.filter(item => item.productId !== id))
  }

  function clearCart() {
    setItems([])
  }

  return (
    <CartContext.Provider value={{ items, totals, addProduct, changeQuantity, removeProduct, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}
