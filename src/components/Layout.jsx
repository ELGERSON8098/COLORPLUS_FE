// Estructura del panel administrativo: barra lateral y área donde se renderizan las páginas hijas
import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import '../config/css/Admin.css';

export const Layout = () => {
  useEffect(() => {
    const tituloAnterior = document.title;
    document.title = 'Panel ColorPlus';
    return () => { document.title = tituloAnterior; };
  }, []);

  return (
    <div className="admin">
      <Sidebar />
      <main className="admin__main">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
