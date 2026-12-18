import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { searchProducts } from '../api/products'
import FilterBar from '../components/FilterBar/FilterBar'
import ProductCard from '../components/ProductCard/ProductCard'
import RequestStatus from '../components/RequestStatus'
import { categories } from '../data/categories'
import { useDebounce } from '../hooks/useDebounce'
import { useProductRequest } from '../hooks/useProductRequest'
import { parsePrice, validatePriceRange } from '../utils/validators'
import styles from './CatalogPage.module.css'

function readFilters(params) {
  const categoryId = params.get('category')
  return {
    category: Object.hasOwn(categories, categoryId) ? categoryId : '',
    min: params.get('min') || '',
    max: params.get('max') || '',
    inStock: params.get('stock') === '1',
  }
}

function useFilteredProducts(products, { category, min, max, inStock }) {
  return useMemo(() => {
    if (!products) return []
    const minPrice = min ? parsePrice(min) : 0
    const maxPrice = max ? parsePrice(max) : Infinity
    return products.filter(product => {
      if (category && product.category !== category) return false
      if (inStock && !product.inStock) return false
      return product.price >= minPrice && product.price <= maxPrice
    })
  }, [products, category, min, max, inStock])
}

export default function CatalogPage() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const filters = readFilters(params)
  const priceError = validatePriceRange(filters.min, filters.max)
  const search = query.trim()
  const debouncedSearch = useDebounce(search, 300)
  const { data, status, retry } = useProductRequest(
    searchProducts,
    search === debouncedSearch ? search : null,
  )

  const visibleProducts = useFilteredProducts(data, filters)

  function changeFilter(name, value) {
    setParams(previous => {
      const next = new URLSearchParams(previous)
      if (value) next.set(name, value)
      else next.delete(name)
      return next
    }, { replace: true })
  }

  return (
    <>
      <title>Каталог — Клик</title>
      <div className={styles.heading}>
        <h1>Каталог</h1>
        <label className={styles.search}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            type="search"
            aria-label="Поиск по названию"
            placeholder="Поиск по названию"
            value={query}
            onChange={event => changeFilter('q', event.target.value)}
          />
        </label>
      </div>
      <FilterBar
        filters={filters}
        onChange={changeFilter}
        onReset={() => setParams({}, { replace: true })}
        priceError={priceError}
      />
      {!priceError && status !== 'success' && <RequestStatus status={status} retry={retry} />}
      {!priceError && status === 'success' && (
        <section className={styles.products} aria-label="Товары">
          {visibleProducts.length === 0 && (
            <p className={styles.empty} role="status">Ничего не найдено. Измените запрос или фильтры.</p>
          )}
          {visibleProducts.map(product => <ProductCard key={product.id} product={product} />)}
        </section>
      )}
    </>
  )
}
