# MiPatita Shop 🐾 — Evaluación Sumativa 2 (Fullstack II)

Tienda de artículos para mascotas hecha con **React**, **Bootstrap** y probada con **Karma + Jasmine**.
Es la evolución del sitio de la Sumativa 1 (que estaba hecho con HTML, CSS y JavaScript).

**Equipo:** Camila, Constanza, Maximiliano y Rodrigo.

---

## Cómo ejecutar el proyecto

> Necesitas tener instalado **Node.js** (versión 18 o superior).

```bash
# 1. instalar las dependencias (crea la carpeta node_modules)
npm install

# 2. levantar la página en modo desarrollo -> abrir http://localhost:5173
npm run dev
```

## Cómo ejecutar las pruebas

```bash
# abre Chrome con Karma + Jasmine y se queda mirando los cambios
npm test

# corre las 10 pruebas una sola vez y se cierra
npm run test:una-vez
```

- Los resultados se ven en la **terminal** y en la **ventana de Chrome** que abre Karma.
- El reporte de cobertura queda en `coverage/html/index.html` (se abre con el navegador).
- Karma usa el Chrome que descarga **puppeteer** al hacer `npm install`, así funciona aunque el computador no tenga Google Chrome.

---

## Estructura del proyecto

```
mipatita-react/
├── public/                  archivos que se sirven tal cual
│   ├── assets/              imágenes de los productos
│   └── data/productos.json  "API" con la lista de productos
├── src/
│   ├── components/          componentes ordenados con Atomic Design
│   │   ├── atoms/           Precio, MensajeError
│   │   ├── molecules/       ProductoCard, TarjetaIntegrante
│   │   └── organisms/       Navbar, Footer, Carrito, SeccionProductos, FormularioContacto
│   ├── pages/               Inicio, Productos, Nosotros, Contacto
│   ├── services/            productosService (trae los productos con fetch)
│   ├── utils/               lógica pura: carrito.js y validaciones.js
│   ├── styles/              estilos.css (colores de la marca)
│   ├── tests/               las 10 pruebas (.spec.js / .spec.jsx)
│   ├── App.jsx              componente principal: rutas + estado del carrito
│   └── main.jsx             punto de entrada (monta React en index.html)
├── index.html
├── karma.conf.cjs           configuración de Karma + Jasmine + cobertura
├── vite.config.js           configuración de Vite
└── package.json             dependencias y comandos
```

## Las 10 pruebas

| # | Archivo | Qué verifica |
|---|---------|--------------|
| 1 | carrito.spec.js | `calcularTotal` suma los precios (y da 0 con el carrito vacío) |
| 2 | carrito.spec.js | agregar/eliminar devuelven un carrito nuevo sin cambiar el original |
| 3 | validaciones.spec.js | `validarCorreo` solo acepta @duoc.cl, @profesor.duoc.cl y @gmail.com |
| 4 | validaciones.spec.js | `validarMensaje` es obligatorio y máximo 500 caracteres |
| 5 | ProductoCard.spec.jsx | la tarjeta muestra los datos que recibe por props |
| 6 | ProductoCard.spec.jsx | el botón llama a `onAgregar` (mock con `jasmine.createSpy`) |
| 7 | Carrito.spec.jsx | muestra cantidad y total, y la X avisa qué producto quitar |
| 8 | FormularioContacto.spec.jsx | enviar vacío muestra 4 errores y marca los campos en rojo |
| 9 | Productos.spec.jsx | muestra los productos del servicio simulado (mock con `spyOn`) |
| 10 | App.spec.jsx | flujo: ir a Productos, agregar y el contador del Navbar sube a 1 |

---

## Entrega (.ZIP)

Comprimir la carpeta **sin** `node_modules` (tampoco hace falta `coverage` ni `dist`).
Quien reciba el proyecto solo tiene que hacer `npm install` y después `npm run dev` o `npm test`.
