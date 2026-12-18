import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import CartProvider from './context/CartProvider'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Поля каталога читают значения из URL, поэтому обновляем его синхронно с вводом. */}
    <BrowserRouter useTransitions={false}>
      <CartProvider>
        <App />
      </CartProvider>
    </BrowserRouter>
  </StrictMode>,
)
