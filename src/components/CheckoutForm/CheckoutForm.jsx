import { useState } from 'react'
import { Link } from 'react-router-dom'
import { commentLimit, validateOrder } from '../../utils/validators'
import OrderSummary from '../OrderSummary'
import orderStyles from '../../pages/Order.module.css'
import styles from './CheckoutForm.module.css'

const initialOrder = {
  fullName: '',
  email: '',
  phone: '',
  deliveryType: 'courier',
  address: '',
  comment: '',
}

export default function CheckoutForm({ onConfirm }) {
  const [order, setOrder] = useState(initialOrder)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const errors = validateOrder(order)

  function showError(name) {
    return Boolean(errors[name] && (submitted || touched[name] || name === 'comment'))
  }

  function field(name) {
    const invalid = showError(name)
    const descriptions = []
    if (name === 'comment') descriptions.push('counter')
    if (invalid) descriptions.push(name + '-error')
    return {
      id: name,
      name,
      value: order[name],
      required: name !== 'comment',
      onChange: event => setOrder({ ...order, [name]: event.target.value }),
      onBlur: event => {
        // Ошибка под полем может сдвинуть кнопку до завершения клика.
        if (event.relatedTarget?.type === 'submit') return
        setTouched(previous => ({ ...previous, [name]: true }))
      },
      'aria-invalid': invalid,
      'aria-describedby': descriptions.join(' ') || undefined,
    }
  }

  function errorMessage(name) {
    if (!showError(name)) return null
    return <p id={name + '-error'} role="alert">{errors[name]}</p>
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitted(true)
    const firstError = Object.keys(errors)[0]
    if (firstError) {
      event.currentTarget.elements.namedItem(firstError).focus()
      return
    }
    onConfirm()
  }

  return (
    <form className={orderStyles.cart} noValidate onSubmit={handleSubmit}>
      <div className={styles.fields}>
        <h2>Контакты</h2>
        <div>
          <label htmlFor="fullName">ФИО</label>
          <input {...field('fullName')} autoComplete="name" placeholder="Иванов Иван Иванович" />
          {errorMessage('fullName')}
        </div>
        <div className={styles.contacts}>
          <div>
            <label htmlFor="email">Электронная почта</label>
            <input {...field('email')} type="email" autoComplete="email" placeholder="name@example.com" />
            {errorMessage('email')}
          </div>
          <div>
            <label htmlFor="phone">Телефон</label>
            <input {...field('phone')} type="tel" autoComplete="tel" placeholder="+7 (999) 123-45-67" />
            {errorMessage('phone')}
          </div>
        </div>
        <div>
          <label htmlFor="deliveryType">Способ получения</label>
          <select {...field('deliveryType')}>
            <option value="courier">Доставка курьером</option>
            <option value="pickup">Самовывоз из магазина</option>
          </select>
          {errorMessage('deliveryType')}
        </div>
        {order.deliveryType === 'courier' && (
          <div>
            <label htmlFor="address">Адрес доставки</label>
            <input {...field('address')} autoComplete="street-address" placeholder="Город, улица, дом, квартира" />
            {errorMessage('address')}
          </div>
        )}
        <div>
          <label htmlFor="comment">Комментарий к заказу <span>необязательно</span></label>
          <textarea {...field('comment')} rows={3} />
          <div className={styles.feedback}>
            {errorMessage('comment')}
            <span id="counter">{order.comment.length} / {commentLimit}</span>
          </div>
        </div>
      </div>
      <OrderSummary>
        <button type="submit" className="primary">Оформить заказ</button>
        <Link className={styles.back} to="/cart">Вернуться в корзину</Link>
      </OrderSummary>
    </form>
  )
}
