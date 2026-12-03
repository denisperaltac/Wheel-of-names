import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './styles/app.scss';
import App from './App';
import { PhishingPage } from './pages/PhishingPage';

// Ruteo mínimo: /v2 muestra la página de la broma, todo lo demás la rueda
const path = window.location.pathname.replace(/\/+$/, '') || '/';
const Page = path === '/v2' ? PhishingPage : App;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
