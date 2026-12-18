import { Link } from 'react-router-dom'
import styles from './Pages.module.css'

export default function NotFoundPage() {
  return (
    <section className={styles.message}>
      <title>404 — Клик</title>
      <h1>404. Страница не найдена</h1>
      <Link to="/" className={styles.link}>Вернуться в каталог →</Link>
    </section>
  )
}
