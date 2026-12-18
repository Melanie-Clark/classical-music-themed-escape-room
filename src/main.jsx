import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router'
// Global styles first, so page and component styles can override them
import './index.css'
import App from './App.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import GameProgressProvider from './progress/GameProgressProvider.jsx'

const root = document.getElementById('root')

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <GameProgressProvider>
        <App />
      </GameProgressProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
