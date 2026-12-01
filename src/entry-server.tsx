import { StrictMode } from 'react'
import { renderToString, renderToStaticMarkup } from 'react-dom/server'
import App from './App'
import NotFound from './NotFound'

/** The homepage, rendered for hydration by src/main.tsx. */
export const renderApp = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  )

/** The 404 page, static markup with no client script. */
export const renderNotFound = () => renderToStaticMarkup(<NotFound />)
