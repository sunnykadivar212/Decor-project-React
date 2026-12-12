import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/index.css'
import './styles/animations.css'

const rootElement = document.getElementById('root')
const normalizePath = (path) => (path.length > 1 ? path.replace(/\/+$/, '') : path)
const prerenderedPath = rootElement.dataset.prerenderedPath
const currentPath = normalizePath(window.location.pathname)

const appTree = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

if (prerenderedPath && normalizePath(prerenderedPath) === currentPath) {
  ReactDOM.hydrateRoot(rootElement, appTree)
} else {
  if (rootElement.hasChildNodes()) {
    rootElement.innerHTML = ''
  }
  ReactDOM.createRoot(rootElement).render(appTree)
}
