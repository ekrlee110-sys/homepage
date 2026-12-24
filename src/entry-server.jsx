import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import Home from './pages/Home.jsx'

export { restaurantJsonLd } from './data/store.js'

export function renderHome() {
  return renderToString(
    <StrictMode>
      <StaticRouter location="/">
        <Home />
      </StaticRouter>
    </StrictMode>,
  )
}
