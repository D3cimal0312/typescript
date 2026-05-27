import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import {ProductsProvider} from './context/ProductsProvider.tsx'
import {CartProvider} from './context/CartProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    
    <CartProvider>
      <ProductsProvider>
    <App />
    </ProductsProvider>
    </CartProvider>
  </StrictMode>,
)
