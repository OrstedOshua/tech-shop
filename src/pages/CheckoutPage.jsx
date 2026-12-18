import { Link } from 'react-router-dom'
import styles from './Pages.module.css'

export default function CheckoutPage() {
  return (
    <section className={styles.message}>
      <title>Оформление заказа — Клик</title>
      <h1>Оформление заказа</h1>
      <p>Для оформления заказа в корзине должен быть хотя бы один товар.</p>
      <Link to="/" className={styles.link}>Перейти в каталог →</Link>
    </section>
  )
}
