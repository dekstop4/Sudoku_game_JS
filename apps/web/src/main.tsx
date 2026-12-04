import { createRoot } from 'react-dom/client'

import { App } from './app'
import './styles.css'

const rootElement = document.querySelector<HTMLDivElement>('#app')

if (!rootElement) {
  throw new Error('Не найден корневой элемент #app')
}

createRoot(rootElement).render(<App />)
