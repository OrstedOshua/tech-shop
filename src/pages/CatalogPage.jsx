import { Link } from 'react-router-dom'
import { products } from '../data/products'
import styles from './CatalogPage.module.css'

export default function CatalogPage() {
  return (
    <>
      <title>Каталог — Клик</title>
      <h1>Каталог</h1>
      <section className={styles.products} aria-label="Товары">
        {products.map(product => (
          <article key={product.id} className={styles.item}>
            <Link to={`/product/${product.id}`} className={styles.card}>
              <span className={styles.category}>{product.category}</span>
              <h2>{product.title}</h2>
              <p>{product.price.toLocaleString('ru-RU')} ₽</p>
              <img src={product.image} alt="" />
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </Link>
          </article>
        ))}
      </section>
    </>
  )
}
