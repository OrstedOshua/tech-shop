import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products'
import NotFoundPage from './NotFoundPage'
import styles from './Pages.module.css'

export default function ProductPage() {
  const { id } = useParams()
  const product = products.find(item => item.id === id)

  if (!product) return <NotFoundPage />

  return (
    <>
      <title>{product.title + ' — Клик'}</title>
      <Link to="/" className={styles.link}>← В каталог</Link>
      <article className={styles.product}>
        <img src={product.image} alt={product.title} />
        <div>
          <p>{product.category}</p>
          <h1>{product.title}</h1>
          <p className={styles.price}>{product.price.toLocaleString('ru-RU')} ₽</p>
        </div>
      </article>
    </>
  )
}
