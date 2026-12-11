// =====================================================
// PUNTO DE ENTRADA DE LA APLICACION
// Aca React se "monta" dentro del <div id="root"> del index.html
// =====================================================
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

// primero importamos Bootstrap y despues nuestros estilos,
// asi nuestros estilos pueden cambiar los colores de Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/estilos.css';

import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter permite navegar entre paginas sin recargar (SPA) */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
