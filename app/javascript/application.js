// Entry point for the build script in your package.json
import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'

// Import all pages
const pages = {
  'Home': () => import('./Pages/Home.jsx'),
}

createInertiaApp({
  resolve: name => {
    return pages[name]().then(module => module.default)
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />)
  },
})
