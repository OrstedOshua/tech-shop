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
