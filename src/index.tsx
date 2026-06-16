import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Game } from './Game'
import './index.css'

document.getElementById('loading')?.remove()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Game />
  </StrictMode>,
)
