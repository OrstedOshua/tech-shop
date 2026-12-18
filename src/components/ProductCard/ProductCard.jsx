import { Link, useLocation } from 'react-router-dom'
import { categories } from '../../data/categories'
import ProductImage from '../ProductImage'
import AddToCart from '../AddToCart'
import styles from './ProductCard.module.css'

export default function ProductCard({ product }) {
  const location = useLocation()
  return (
    <article className={`${styles.item} ${styles[product.category]}`}>
      <Link
        to={`/product/${product.id}`}
        state={{ from: location.pathname + location.search }}
        className={styles.card}
      >
        <span className={styles.category}>{categories[product.category]}</span>
        <h2>{product.title}</h2>
        <p>{product.price.toLocaleString('ru-RU')} ₽</p>
        {!product.inStock && <span className={styles.unavailable}>Нет в наличии</span>}
        <ProductImage src={product.image} alt="" />
        {!product.inStock && <span className={styles.arrow} aria-hidden="true">↗</span>}
      </Link>
      <AddToCart product={product} />
    </article>
  )
}
