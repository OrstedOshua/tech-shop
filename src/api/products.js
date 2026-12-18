// Локальный JSON играет роль базы товаров. Задержка имитирует ожидание ответа сервера.
async function loadProducts(signal) {
  signal.throwIfAborted()
  await new Promise((resolve, reject) => {
    function cancel() {
      clearTimeout(timer)
      reject(signal.reason)
    }

    const timer = setTimeout(() => {
      signal.removeEventListener('abort', cancel)
      resolve()
    }, 350)
    signal.addEventListener('abort', cancel, { once: true })
  })

  const response = await fetch('/products.json', { signal })
  if (!response.ok) throw new Error('Не удалось загрузить товары')
  return response.json()
}

export async function searchProducts(query, signal) {
  const products = await loadProducts(signal)
  const search = query.trim().toLowerCase()
  return products.filter(product => product.title.toLowerCase().includes(search))
}

export async function getProduct(id, signal) {
  const products = await loadProducts(signal)
  return products.find(product => product.id === id)
}
