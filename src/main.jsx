import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import './index.css'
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
