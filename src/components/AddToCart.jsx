import { useCart } from '../context/CartContext'

export default function AddToCart({ product }) {
  const { items, addProduct } = useCart()
  const item = items.find(row => row.productId === product.id)
  if (!product.inStock) return null

  return (
    <button
      type="button"
      className="primary"
      onClick={() => addProduct(product)}
      aria-label={`Добавить в корзину ${product.title}`}
    >
      {item ? `В корзине ${item.quantity} · +1` : 'В корзину'}
    </button>
  )
}
