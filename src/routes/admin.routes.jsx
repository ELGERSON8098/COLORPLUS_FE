// Rutas del panel administrativo (requieren sesión)
import { lazy } from 'react';
import { productosConfig, proveedoresConfig, categoriasConfig } from '../constant/recursos';

const Login = lazy(() => import('../pages/admin/Login'));
const Dashboard = lazy(() => import('../pages/admin/Dashboard'));
const Recurso = lazy(() => import('../pages/admin/Recurso'));
const Contenido = lazy(() => import('../pages/admin/Contenido'));
const Cuenta = lazy(() => import('../pages/admin/Cuenta'));

export const loginRoute = { path: '/admin/login', element: Login };

// "props" se pasan a la página; Recurso se reutiliza para productos, proveedores y categorías
export const adminRoutes = [
  { path: '', element: Dashboard },
  { path: 'productos', element: Recurso, props: productosConfig },
  { path: 'proveedores', element: Recurso, props: proveedoresConfig },
  { path: 'categorias', element: Recurso, props: categoriasConfig },
  { path: 'contenido', element: Contenido },
  { path: 'cuenta', element: Cuenta },
];
