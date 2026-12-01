import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

document.addEventListener('DOMContentLoaded', () => {
  const rootElement = document.getElementById('root');
  if (rootElement && !rootElement._reactRootContainer) {
    ReactDOM.createRoot(rootElement).render(<App />);
  }
});

// Fallback if DOM already loaded
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  const rootElement = document.getElementById('root');
  if (rootElement) {
    try {
      ReactDOM.createRoot(rootElement).render(<App />);
    } catch (e) {
      console.error(e);
    }
  }
}
