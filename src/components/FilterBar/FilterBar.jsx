import { categories } from '../../data/categories'
import styles from './FilterBar.module.css'

export default function FilterBar({ filters, onChange, onReset, priceError }) {
  return (
    <aside className={styles.filters} aria-label="Фильтры каталога">
      <label className={styles.category}>
        Категория
        <select value={filters.category} onChange={event => onChange('category', event.target.value)}>
          <option value="">Все категории</option>
          {Object.entries(categories).map(([id, name]) => (
            <option key={id} value={id}>{name}</option>
          ))}
        </select>
      </label>

      <fieldset className={styles.price}>
        <legend>Цена, ₽</legend>
        <div className={styles.range}>
          <input
            aria-label="Цена от"
            inputMode="decimal"
            placeholder="От"
            value={filters.min}
            onChange={event => onChange('min', event.target.value)}
            aria-invalid={Boolean(priceError)}
            aria-describedby={priceError ? 'price-error' : undefined}
          />
          <span aria-hidden="true">–</span>
          <input
            aria-label="Цена до"
            inputMode="decimal"
            placeholder="До"
            value={filters.max}
            onChange={event => onChange('max', event.target.value)}
            aria-invalid={Boolean(priceError)}
            aria-describedby={priceError ? 'price-error' : undefined}
          />
        </div>
        {priceError && <p id="price-error" role="alert">{priceError}</p>}
      </fieldset>

      <label className={styles.stock}>
        <input
          type="checkbox"
          checked={filters.inStock}
          onChange={event => onChange('stock', event.target.checked ? '1' : '')}
        />
        Только в наличии
      </label>
      <button type="button" className={styles.reset} onClick={onReset}>
        Сбросить всё
      </button>
    </aside>
  )
}
