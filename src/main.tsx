// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { UnderDevelopment } from 'react-under-dev'

createRoot(document.getElementById('root')!).render(

    <UnderDevelopment enabled={false}>
      <>
    <App />
      </>
    </UnderDevelopment>
 
)
