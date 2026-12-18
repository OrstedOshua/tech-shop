import { useEffect, useState } from 'react'

export function useProductRequest(request, value) {
  const [result, setResult] = useState({ status: 'idle' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    // Пока пользователь печатает, отменяем прежний запрос и ждём паузу.
    if (value === null) return

    const controller = new AbortController()
    const { signal } = controller
    request(value, signal)
      .then(data => {
        if (!signal.aborted) setResult({ status: 'success', value, data })
      })
      .catch(() => {
        if (!signal.aborted) setResult({ status: 'error', value })
      })

    return () => controller.abort()
  }, [request, value, attempt])

  function retry() {
    setResult({ status: 'loading', value })
    setAttempt(count => count + 1)
  }

  const current = result.value === value ? result : { status: 'loading' }
  return { ...current, retry }
}
