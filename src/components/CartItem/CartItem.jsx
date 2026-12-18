import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/calculations'
import ProductImage from '../ProductImage'
import styles from './CartItem.module.css'

export default function CartItem({ item }) {
  const { changeQuantity, removeProduct } = useCart()
  const { productId, title, image, price, quantity } = item

  return (
    <article className={styles.item}>
      <ProductImage src={image} alt="" />
      <div className={styles.info}>
        <h2><Link to={`/product/${productId}`}>{title}</Link></h2>
        <p>{formatPrice(price)} за шт.</p>
        <button type="button" onClick={() => removeProduct(productId)} aria-label={`Удалить ${title}`}>
          Удалить
        </button>
      </div>
      <div className={styles.quantity}>
        <button
          type="button"
          onClick={() => changeQuantity(productId, -1)}
          disabled={quantity === 1}
          aria-label={`Уменьшить количество ${title}`}
        >−</button>
        <span>{quantity}</span>
        <button
          type="button"
          onClick={() => changeQuantity(productId, 1)}
          aria-label={`Увеличить количество ${title}`}
        >+</button>
      </div>
      <strong>{formatPrice(price * quantity)}</strong>
    </article>
  )
}
