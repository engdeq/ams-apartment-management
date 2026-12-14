import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { UIProvider } from './components/UIProvider.jsx';
import { I18nProvider } from './utils/i18n.jsx';
import './styles.css';

window.__API_URL__ = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

createRoot(document.getElementById('root')).render(
  <I18nProvider>
    <UIProvider>
      <App />
    </UIProvider>
  </I18nProvider>
);
