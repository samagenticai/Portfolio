import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

console.log(
  '%cSyed Ahmad Digital Solutions%c\nWebsites, creative design and digital marketing support for growing businesses.\nVisit: https://syedadmad.site',
  'font:700 20px Space Grotesk,sans-serif;color:#67e8f9',
  'font:13px monospace;color:#999',
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
