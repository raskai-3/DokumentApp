import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { DocumentProvider } from './providers/DocumentProvider.tsx'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <DocumentProvider>
        <App />
      </DocumentProvider>
  </StrictMode>,
)
