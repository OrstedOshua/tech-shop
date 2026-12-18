export const discountThreshold = 5000
export const discountPercent = 5
export const vatPercent = 20

export function calculateCart(items) {
  let count = 0
  let subtotal = 0
  for (const item of items) {
    count += item.quantity
    subtotal += item.price * item.quantity
  }

  // Цены каталога в целых рублях. Скидку и включённый НДС округляем до копеек.
  const discount = subtotal >= discountThreshold ? Math.round(subtotal * discountPercent) / 100 : 0
  const total = subtotal - discount
  const vat = Math.round(total * 100 * vatPercent / (100 + vatPercent)) / 100
  return { count, subtotal, discount, total, vat }
}

export function formatPrice(price) {
  return price.toLocaleString('ru-RU', {
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
    maximumFractionDigits: 2,
  }) + ' ₽'
}
