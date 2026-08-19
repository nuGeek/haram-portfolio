import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/globals.css';
import { applyThemeToDocument } from './utils/applyTheme';
import { portfolioThemes } from './utils/themes';

const savedThemeId = localStorage.getItem('portfolio-theme-id');
const initialTheme =
  portfolioThemes.find((t) => t.id === savedThemeId) ?? portfolioThemes[0];
applyThemeToDocument(initialTheme);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
