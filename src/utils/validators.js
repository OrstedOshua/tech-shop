export function validatePriceRange(min, max) {
  const prices = [min, max].filter(price => price !== '')
  if (prices.some(price => !/^-?\d+([.,]\d{1,2})?$/.test(price) || !Number.isFinite(parsePrice(price)))) {
    return 'Введите цену числом, например 2500 или 2500,50.'
  }
  if (prices.some(price => parsePrice(price) < 0)) {
    return 'Цена не может быть отрицательной.'
  }
  if (min && max && parsePrice(min) > parsePrice(max)) {
    return 'Цена «от» не может быть больше цены «до».'
  }
  return ''
}

export function parsePrice(value) {
  return Number(value.replace(',', '.'))
}

export const commentLimit = 200

export function validateOrder(order) {
  const errors = {}
  const nameParts = order.fullName.trim().split(/\s+/)
  if (nameParts.length < 2 || nameParts.some(part => !/^\p{L}+([-'’]\p{L}+)*$/u.test(part))) {
    errors.fullName = 'Укажите фамилию и имя. Отчество можно добавить по желанию.'
  }
  if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(order.email.trim())) {
    errors.email = 'Введите адрес почты, например name@example.com.'
  }
  const phone = order.phone.replace(/[\s()-]/g, '')
  if (!/^(?:\+7|7|8)?\d{10}$/.test(phone)) {
    errors.phone = 'Введите 10 цифр номера или 11 цифр с 7 или 8 в начале.'
  }
  if (!['courier', 'pickup'].includes(order.deliveryType)) {
    errors.deliveryType = 'Выберите способ получения.'
  }
  const address = order.address.trim()
  if (order.deliveryType === 'courier' && (address.length < 5 || !/\p{L}/u.test(address) || !/\d/.test(address))) {
    errors.address = 'Укажите город, улицу и дом.'
  }
  if (order.comment.length > commentLimit) {
    errors.comment = `Сократите комментарий до ${commentLimit} символов.`
  }
  return errors
}
