// Archivo principal de rutas de la aplicación
// Se utiliza lazy loading y Suspense para cargar cada página solo cuando se necesita

import { Suspense } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom';
import { Layout, PublicLayout, RutaProtegida } from '../components';
import { publicRoutes } from './public.routes';
import { adminRoutes, loginRoute } from './admin.routes';

const LoadingFallback = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
    <div>Cargando…</div>
  </div>
);

function App() {
  return (
    <Router>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* Login del panel: no requiere sesión */}
          <Route path={loginRoute.path} element={<loginRoute.element />} />

          {/* Panel administrativo: requiere sesión y usa el Layout con barra lateral */}
          <Route element={<RutaProtegida />}>
            <Route path="/admin" element={<Layout />}>
              {adminRoutes.map((route) => (
                <Route
                  key={route.path || 'inicio'}
                  index={route.path === ''}
                  path={route.path || undefined}
                  element={<route.element key={route.path} {...(route.props || {})} />}
                />
              ))}
              <Route path="*" element={<Navigate to="/admin" replace />} />
            </Route>
          </Route>

          {/* Sitio público: encabezado y pie de página compartidos */}
          <Route element={<PublicLayout />}>
            {publicRoutes.map((route) => (
              <Route key={route.path} path={route.path} element={<route.element />} />
            ))}
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
