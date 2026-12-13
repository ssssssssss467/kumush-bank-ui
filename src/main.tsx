import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* useTransitions={false}: адрес меняется сразу вместе с остальным состоянием.
        Иначе при выходе защищённый /dashboard успевает перекинуть на /login вместо главной. */}
    <BrowserRouter useTransitions={false}>
      <App />
    </BrowserRouter>
  </StrictMode>
)
