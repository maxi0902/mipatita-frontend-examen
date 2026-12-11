// Configuracion de Vite (la herramienta que levanta el proyecto en desarrollo
// y lo compila para produccion)
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // el plugin de react permite usar JSX y recarga la pagina al guardar
  plugins: [react()],
  server: {
    port: 5173
  }
});
