import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Ict from './Ict.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {window.location.pathname.replace(/\/+$/, '') === '/ict' ? <Ict /> : <App />}
  </StrictMode>,
)
