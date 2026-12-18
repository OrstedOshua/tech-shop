import { Link } from 'react-router-dom'
import styles from './Pages.module.css'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/calculations'

export default function CheckoutPage() {
  const { totals } = useCart()
  return (
    <section className={styles.message}>
      <title>Оформление заказа — Клик</title>
      <h1>Оформление заказа</h1>
      {totals.count ? (
        <>
          <p>Товаров в заказе — {totals.count}. К оплате — {formatPrice(totals.total)}.</p>
          <Link to="/cart" className={styles.link}>← Вернуться в корзину</Link>
        </>
      ) : (
        <>
          <p>Для оформления заказа в корзине должен быть хотя бы один товар.</p>
          <Link to="/" className={styles.link}>Перейти в каталог →</Link>
        </>
      )}
    </section>
  )
}
