import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Client-side safeguard against unhandled WebSocket connection dropouts
if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    if (
      event.reason &&
      (typeof event.reason === 'string'
        ? event.reason.includes('WebSocket') || event.reason.includes('vite')
        : event.reason.message &&
          (event.reason.message.includes('WebSocket') || event.reason.message.includes('vite')))
    ) {
      event.preventDefault();
    }
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

