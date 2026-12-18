import { useCart } from '../context/CartContext'
import { discountPercent, discountThreshold, formatPrice, vatPercent } from '../utils/calculations'
import styles from '../pages/Order.module.css'

export default function OrderSummary({ children }) {
  const { totals } = useCart()

  return (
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
      {children}
    </aside>
  )
}
