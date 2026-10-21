# COLORPLUS — Frontend

Sitio web público y panel administrativo de ColorPlus, hecho con **React + Vite**. Consume la API del proyecto **COLORPLUS_BE**. La estructura sigue la de FUSAI_SOPORTE_NEW_FE.

## Requisitos

- Node.js 20+
- COLORPLUS_BE corriendo (por defecto en http://localhost:4000)

## Instalación

```bash
npm install
copy .env.example .env    # macOS/Linux: cp .env.example .env
npm run dev                # http://localhost:5173
npm run build              # Genera dist/ para publicar
npm run lint
```

| Variable | Uso |
|---|---|
| `VITE_BACK_API_URL` | Dirección del backend, por ejemplo `http://localhost:4000` |
| `VITE_APP_NAME` | Nombre de la aplicación |

En el backend, `CORS_ORIGINS` tiene que incluir la dirección de este frontend.

## Rutas

| Ruta | Página |
|---|---|
| `/` | Inicio con el logo animado |
| `/catalogo` | Catálogo con filtros por categoría, proveedor y búsqueda |
| `/producto/:slug` | Detalle del producto con "Cómo usarlo" (videos e imágenes) |
| `/proveedores` | Tarjetas de cada marca |
| `/proveedores/:slug` | Espacio de un proveedor |
| `/contacto` | Datos de contacto |
| `/admin/login` | Inicio de sesión del panel |
| `/admin` | Inicio del panel |
| `/admin/productos`, `/admin/proveedores`, `/admin/categorias` | Administración |
| `/admin/contenido` | Textos de portada, contacto y precios |
| `/admin/cuenta` | Cambio de contraseña |

## Estructura

```
src/
├── main.jsx                 ← Punto de entrada (UsuarioProvider + App)
├── main.css                 ← Variables de color, tipografía y estilos base
├── routes/
│   ├── App.jsx              ← Router principal con lazy loading y Suspense
│   ├── public.routes.jsx    ← Páginas del sitio
│   └── admin.routes.jsx     ← Páginas del panel
├── api/
│   ├── publicoApi.js        ← Rutas del sitio público
│   └── adminApi.js          ← Llamadas del panel (login, CRUD, archivos)
├── helpers/
│   ├── api.js               ← apiFetch / apiJson, token y urlArchivo
│   ├── jwt.js               ← Lee la expiración del token
│   ├── formato.js           ← Precios, colores de texto, WhatsApp, fechas
│   └── videos.js            ← Reconoce links de YouTube, TikTok y Vimeo
├── context/UsuarioContext.jsx   ← Sesión del panel
├── hooks/                   ← useFetch, useVideoThumb, useImageKind
├── constant/recursos.js     ← Columnas y campos de productos, proveedores y categorías
├── components/              ← Layouts, Sidebar, RutaProtegida, tarjetas, galería, campos
├── pages/
│   ├── publico/             ← Inicio, Catalogo, Producto, Proveedores, Proveedor, Contacto
│   └── admin/               ← Login, Dashboard, Recurso, Contenido, Cuenta
├── config/css/              ← Publico.css y Admin.css
└── img/                     ← Logo de ColorPlus
```

`pages/admin/Recurso.jsx` es una sola pantalla que sirve para productos, proveedores y categorías; lo que cambia entre ellas está en `constant/recursos.js`.

Las imágenes que se suben desde el panel se guardan en el backend y la API las devuelve como `/uploads/...`; `urlArchivo()` les agrega `VITE_BACK_API_URL` para mostrarlas.
