// Entry point for the build script in your package.json
import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'

// Import all pages
const pages = {
  'Home':           () => import('./Pages/Home.jsx'),
  'Auth/Signup':    () => import('./Pages/Auth/Signup.jsx'),
  'Auth/Login':     () => import('./Pages/Auth/Login.jsx'),
  'Dashboard':      () => import('./Pages/Dashboard.jsx'),
}

createInertiaApp({
  resolve: name => {
    return pages[name]().then(module => module.default)
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />)
  },
})
