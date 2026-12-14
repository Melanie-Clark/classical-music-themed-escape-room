import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import './index.css'
import ScrollToTop from './components/ScrollToTop.jsx'

const root = document.getElementById('root')

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <BrowserRouter basename="/classical-music-themed-escape-room">
      <ScrollToTop />
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
