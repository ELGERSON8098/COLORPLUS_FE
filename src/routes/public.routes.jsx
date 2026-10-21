// Rutas del sitio público (acceso sin autenticación)
// Se utiliza lazy loading para cargar cada página solo cuando se navega a ella
import { lazy } from 'react';

const Inicio = lazy(() => import('../pages/publico/Inicio'));
const Catalogo = lazy(() => import('../pages/publico/Catalogo'));
const Producto = lazy(() => import('../pages/publico/Producto'));
const Proveedores = lazy(() => import('../pages/publico/Proveedores'));
const Proveedor = lazy(() => import('../pages/publico/Proveedor'));
const Contacto = lazy(() => import('../pages/publico/Contacto'));
const NoEncontrado = lazy(() => import('../pages/publico/NoEncontrado'));

export const publicRoutes = [
  { path: '/', element: Inicio },
  { path: '/catalogo', element: Catalogo },
  { path: '/producto/:slug', element: Producto },
  { path: '/proveedores', element: Proveedores },
  { path: '/proveedores/:slug', element: Proveedor },
  { path: '/contacto', element: Contacto },
  { path: '*', element: NoEncontrado },
];
