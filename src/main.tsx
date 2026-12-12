import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { validatePortfolioData } from './data/validatePortfolio';
import '@fontsource-variable/geist';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './styles.css';

const validationErrors = validatePortfolioData();
if (validationErrors.length) {
  throw new Error(`Portfolio data validation failed:\n${validationErrors.join('\n')}`);
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
