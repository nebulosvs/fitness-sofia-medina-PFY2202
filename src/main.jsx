import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { PlanProvider } from './context/PlanContext.jsx';
import './styles.css';

const Router = import.meta.env.PROD
  ? HashRouter
  : BrowserRouter;

/**
 * Activa MSW antes de montar la aplicación.
 * Compatible con desarrollo local y GitHub Pages.
 */
async function enableMocking() {
  const { worker } = await import('./mocks/browser.js');

  return worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    },
  });
}

enableMocking().then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <PlanProvider>
          <App />
        </PlanProvider>
      </Router>
    </StrictMode>,
  );
});