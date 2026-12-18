import { useState } from 'react'
import { Link } from 'react-router-dom'
import CheckoutForm from '../components/CheckoutForm/CheckoutForm'
import styles from './Pages.module.css'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/calculations'

export default function CheckoutPage() {
  const { totals, clearCart } = useCart()
  const [confirmed, setConfirmed] = useState(null)

  function confirmOrder() {
    setConfirmed(totals)
    clearCart()
    window.scrollTo(0, 0)
  }

  if (confirmed) {
    return (
      <section className={styles.message} role="status">
        <title>Заказ оформлен — Клик</title>
        <h1>Учебный заказ оформлен</h1>
        <p>Товаров в заказе — {confirmed.count}. Сумма — {formatPrice(confirmed.total)}.</p>
        <Link to="/" className={styles.link}>Вернуться в каталог →</Link>
      </section>
    )
  }

  return (
    <section className={styles.message}>
      <title>Оформление заказа — Клик</title>
      <h1>Оформление заказа</h1>
      {totals.count ? (
        <CheckoutForm onConfirm={confirmOrder} />
      ) : (
        <>
          <p>Для оформления заказа в корзине должен быть хотя бы один товар.</p>
          <Link to="/" className={styles.link}>Перейти в каталог →</Link>
        </>
      )}
    </section>
  )
}
