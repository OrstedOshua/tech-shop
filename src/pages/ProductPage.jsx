import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { getProduct } from '../api/products'
import ProductImage from '../components/ProductImage'
import AddToCart from '../components/AddToCart'
import RequestStatus from '../components/RequestStatus'
import { categories } from '../data/categories'
import { useProductRequest } from '../hooks/useProductRequest'
import NotFoundPage from './NotFoundPage'
import styles from './Pages.module.css'

export default function ProductPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { data: product, status, retry } = useProductRequest(getProduct, id)

  if (status !== 'success') return <RequestStatus status={status} retry={retry} />
  if (!product) return <NotFoundPage />

  function backToCatalog() {
    if (location.state?.from) navigate(-1)
    else navigate('/', { replace: true })
  }

  return (
    <>
      <title>{product.title + ' — Клик'}</title>
      <button type="button" className={styles.link} onClick={backToCatalog}>← В каталог</button>
      <article className={styles.product}>
        <ProductImage src={product.image} alt={product.title} />
        <div>
          <p>{categories[product.category]} · ★ {product.rating.toLocaleString('ru-RU')} из 5</p>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <p className={styles.price}>{product.price.toLocaleString('ru-RU')} ₽</p>
          <p>{product.inStock ? 'В наличии' : 'Нет в наличии'}</p>
          <AddToCart product={product} />
        </div>
      </article>
    </>
  )
}
