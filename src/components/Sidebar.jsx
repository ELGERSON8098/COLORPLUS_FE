import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useUsuario } from '../context/UsuarioContext';
import { Logo } from './Logo';

const MENU = [
  { to: '/admin', label: 'Inicio', end: true },
  { to: '/admin/productos', label: 'Productos' },
  { to: '/admin/proveedores', label: 'Proveedores' },
  { to: '/admin/categorias', label: 'Categorías' },
  { to: '/admin/contenido', label: 'Contenido del sitio' },
  { to: '/admin/cuenta', label: 'Mi cuenta' },
];

export const Sidebar = () => {
  const { usuario, cerrarSesion } = useUsuario();
  const [abierto, setAbierto] = useState(false);

  return (
    <aside className={`side${abierto ? ' side--open' : ''}`}>
      <div className="side__top">
        <Link to="/admin" className="side__brand"><Logo size="sm" /><span className="side__tag">Panel</span></Link>
        <button className="side__toggle" aria-expanded={abierto} onClick={() => setAbierto((a) => !a)}>
          {abierto ? 'Cerrar' : 'Menú'}
        </button>
      </div>
      <nav className="side__nav" onClick={() => setAbierto(false)}>
        {MENU.map((item) => (
          <NavLink key={item.to} end={item.end} to={item.to}>{item.label}</NavLink>
        ))}
      </nav>
      <div className="side__foot">
        <a href="/" target="_blank" rel="noreferrer">Ver sitio público</a>
        <span className="side__user">{usuario?.name}</span>
        <button onClick={cerrarSesion}>Cerrar sesión</button>
      </div>
    </aside>
  );
};

export default Sidebar;
