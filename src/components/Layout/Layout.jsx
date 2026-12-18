import { Link, NavLink, Outlet, useMatch } from 'react-router-dom'
import styles from './Layout.module.css'
import { useCart } from '../../context/CartContext'

export default function Layout() {
  const productMatch = useMatch('/product/:id')
  const { totals } = useCart()

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <Link className={styles.logo} to="/" aria-label="Клик, на главную">
          <img src="/click.svg" width="36" height="36" alt="" />
          Клик
        </Link>
        <nav className={styles.nav} aria-label="Основное меню">
          <NavLink to="/" end className={productMatch ? styles.currentSection : undefined}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <rect x="14" y="14" width="7" height="7" rx="1.5" />
            </svg>
            Каталог
          </NavLink>
          <NavLink to="/cart">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2 3h3l3 13h11l3-10H6" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
            Корзина
            {totals.count > 0 && <span className={styles.count}>{totals.count}</span>}
          </NavLink>
          <NavLink to="/checkout">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21zM9 8h6M9 12h4" />
            </svg>
            Оформление
          </NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <span>© 2026 Клик</span>
        <span>Компьютерные аксессуары</span>
      </footer>
    </div>
  )
}
