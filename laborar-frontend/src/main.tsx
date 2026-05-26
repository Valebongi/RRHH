import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { useThemeStore } from './store/theme.store'
import './styles/globals.css'

// Aplicar tema inicial
const theme = useThemeStore.getState().theme
document.documentElement.setAttribute('data-theme', theme)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
