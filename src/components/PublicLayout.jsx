// Estructura del sitio público: encabezado, contenido de la página y pie de página.
// Comparte la configuración y los proveedores con las páginas hijas mediante <Outlet context>.
import { useEffect, useState } from 'react';
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { whatsappLink } from '../helpers/formato';
import { rutasPublicas } from '../api/publicoApi';
import { Logo } from './Logo';
import '../config/css/Publico.css';

export const PublicLayout = () => {
  const { data: configuracion } = useFetch(rutasPublicas.configuracion);
  const { data: proveedores } = useFetch(rutasPublicas.proveedores);
  const { pathname } = useLocation();
  const [menuEn, setMenuEn] = useState(null);
  const menuAbierto = menuEn === pathname;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const s = configuracion || {};
  const lista = proveedores || [];
  const wa = whatsappLink(s.whatsapp, 'Hola, quiero cotizar productos de ColorPlus');

  return (
    <div className="site">
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header className="header">
        <div className="wrap header__inner">
          <Link to="/" aria-label="ColorPlus, inicio"><Logo /></Link>
          <button className="header__toggle" aria-expanded={menuAbierto} aria-controls="menu" onClick={() => setMenuEn(menuAbierto ? null : pathname)}>
            {menuAbierto ? 'Cerrar' : 'Menú'}
          </button>
          <nav id="menu" className={`nav${menuAbierto ? ' nav--open' : ''}`} aria-label="Principal">
            <NavLink to="/catalogo">Catálogo</NavLink>
            <NavLink to="/proveedores">Proveedores</NavLink>
            <NavLink to="/contacto">Contacto</NavLink>
            {wa && <a className="btn btn--small" href={wa} target="_blank" rel="noreferrer">Cotizar por WhatsApp</a>}
          </nav>
        </div>
      </header>

      <main id="contenido">
        <Outlet context={{ settings: s, suppliers: lista }} />
      </main>

      <footer className="footer">
        <div className="wrap footer__grid">
          <div>
            <Logo size="lg" />
            <p className="footer__about">{s.about_text}</p>
          </div>
          <div>
            <h2 className="footer__title">Proveedores</h2>
            <ul className="footer__list">
              {lista.map((sp) => <li key={sp.id}><Link to={`/proveedores/${sp.slug}`}>{sp.name}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="footer__title">Dónde estamos</h2>
            <ul className="footer__list">
              {s.address && <li>{s.address}</li>}
              {s.hours && <li>{s.hours}</li>}
              {s.phone && <li><a href={`tel:${s.phone.replace(/\s/g, '')}`}>{s.phone}</a></li>}
              {s.email && <li><a href={`mailto:${s.email}`}>{s.email}</a></li>}
            </ul>
          </div>
        </div>
        <div className="wrap footer__base">
          <span>© {new Date().getFullYear()} ColorPlus</span>
          <span className="footer__social">
            {s.facebook && <a href={s.facebook} target="_blank" rel="noreferrer">Facebook</a>}
            {s.instagram && <a href={s.instagram} target="_blank" rel="noreferrer">Instagram</a>}
          </span>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
