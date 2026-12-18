import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem/CartItem'
import OrderSummary from '../components/OrderSummary'
import styles from './Order.module.css'
import shared from './Pages.module.css'

export default function CartPage() {
  const { items, clearCart } = useCart()

  if (!items.length) {
    return (
      <section className={shared.message}>
        <title>Корзина — Клик</title>
        <h1>Корзина пока пуста</h1>
        <Link to="/" className={shared.link}>Перейти в каталог →</Link>
      </section>
    )
  }

  return (
    <>
      <title>Корзина — Клик</title>
      <h1>Корзина</h1>
      <div className={styles.cart}>
        <section aria-label="Товары в корзине">
          {items.map(item => <CartItem key={item.productId} item={item} />)}
          <div className={styles.actions}>
            <Link to="/" className={shared.link}>← В каталог</Link>
            <button type="button" onClick={clearCart}>Очистить корзину</button>
          </div>
        </section>
        <OrderSummary>
          <Link className="primary" to="/checkout">Перейти к оформлению</Link>
        </OrderSummary>
      </div>
    </>
  )
}
