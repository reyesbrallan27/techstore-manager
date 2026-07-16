# TechStore Manager

Proyecto Full Stack para la Evaluación Sumativa 4 de Programación FrontEnd TI3031.

## Versión para ver directo desde el teléfono

Para revisar el diseño sin instalar nada:

1. Descomprime el ZIP.
2. Abre el archivo `index.html` desde el celular o navegador.
3. También puedes abrir `MOBILE_ADMIN_PREVIEW.html`.

Esa vista es una maqueta funcional tipo panel administrativo moderno, similar a AdminLTE:

- Menú lateral responsive.
- Dashboard con tarjetas de resumen.
- Formulario de productos.
- Tabla responsive.
- Buscar por ID.
- Botones Editar y Eliminar.
- Validaciones básicas en el formulario.

> La vista directa funciona sin backend. Sirve para mostrar el diseño desde el teléfono.

## Ejecutar el proyecto real con React + API

### Backend

```bash
cd backend-techstore
npm install
npm run dev
```

Servidor:

```text
http://localhost:3000
```

Endpoints:

```text
GET    /productos
GET    /productos/:id
POST   /productos
PUT    /productos/:id
DELETE /productos/:id
```

### Frontend

En otra terminal:

```bash
cd frontend-techstore
npm install
npm run dev
```

Abrir:

```text
http://localhost:5173
```

## Diseño usado

La nueva versión usa un estilo tecnológico oscuro:

- Fondo azul oscuro.
- Acentos cyan, verde y morado.
- Menú lateral tipo AdminLTE.
- Topbar superior.
- Tarjetas de estadísticas.
- Panel de actividad.
- Tabla responsive en formato tarjeta para celular.

## Estructura principal

```text
TechStore_Manager/
├─ index.html                  # Vista directa para teléfono
├─ MOBILE_ADMIN_PREVIEW.html   # Misma vista directa alternativa
├─ backend-techstore/
│  ├─ server.js
│  ├─ routes/productos.routes.js
│  ├─ controllers/productos.controller.js
│  ├─ middlewares/logger.js
│  └─ data/productos.js
└─ frontend-techstore/
   ├─ index.html
   └─ src/
      ├─ App.jsx
      ├─ main.jsx
      ├─ styles.css
      ├─ api/productosApi.js
      └─ components/
         ├─ Sidebar.jsx
         ├─ Navbar.jsx
         ├─ StatCard.jsx
         ├─ FormularioProducto.jsx
         ├─ TablaProductos.jsx
         ├─ Producto.jsx
         └─ Footer.jsx
```
