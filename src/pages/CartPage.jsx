import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import CartItem from '../components/CartItem/CartItem'
import { discountPercent, discountThreshold, formatPrice, vatPercent } from '../utils/calculations'
import styles from './CartPage.module.css'
import shared from './Pages.module.css'

export default function CartPage() {
  const { items, totals, clearCart } = useCart()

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
        <aside className={styles.summary} aria-label="Расчёт стоимости">
          <h2>Ваш заказ</h2>
          <div className={styles.row}>
            <span>Товары ({totals.count})</span>
            <span>{formatPrice(totals.subtotal)}</span>
          </div>
          <div className={styles.row}>
            <span>Скидка {discountPercent}% от {formatPrice(discountThreshold)}</span>
            <span>{totals.discount > 0 && '−'}{formatPrice(totals.discount)}</span>
          </div>
          <div className={styles.total} aria-live="polite">
            <span>Итого</span>
            <span>{formatPrice(totals.total)}</span>
          </div>
          <div className={styles.tax}>
            <span>В том числе НДС {vatPercent}%</span>
            <span>{formatPrice(totals.vat)}</span>
          </div>
          <Link className="primary" to="/checkout">Перейти к оформлению</Link>
        </aside>
      </div>
    </>
  )
}
