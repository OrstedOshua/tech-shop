import { Link } from 'react-router-dom'
import styles from './Pages.module.css'

export default function CartPage() {
  return (
    <section className={styles.message}>
      <title>Корзина — Клик</title>
      <h1>Корзина пока пуста</h1>
      <Link to="/" className={styles.link}>Перейти в каталог →</Link>
    </section>
  )
}
