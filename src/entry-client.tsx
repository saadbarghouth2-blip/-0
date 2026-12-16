import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import { LanguageProvider } from './hooks/useLanguage';
import { initializeAnalytics } from './lib/analytics';
import { preloadPath } from './lib/pageLoaders';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Root container was not found.');
}

initializeAnalytics();

const app = (
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>
);

if (container.hasChildNodes()) {
  // Keep the prerendered content visible while the current route and its styles load.
  void preloadPath(location.pathname).then(() => hydrateRoot(container, app));
} else {
  createRoot(container).render(app);
}
