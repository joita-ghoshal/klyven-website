import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// Self-hosted, subsetted variable fonts (see styles/fonts.css)
import './styles/fonts.css';

// Global design system
import './styles/tokens.css';
import './styles/base.css';
import './styles/utilities.css';

import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
