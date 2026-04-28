import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { EntriesProvider } from './context/EntriesContext'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <EntriesProvider>
        <App />
      </EntriesProvider>
    </BrowserRouter>
  </StrictMode>,
)
