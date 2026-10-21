import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { inkOn } from '../../helpers/formato';
import { urlArchivo } from '../../helpers/api';
import { rutasPublicas } from '../../api/publicoApi';
import { ProductoFicha, Loading, ErrorNote } from '../../components';

const dominio = url => {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
};

export default function Proveedor() {
  const { slug } = useParams();
  const { data: s, loading, error } = useFetch(rutasPublicas.proveedor(slug));
  const [category, setCategory] = useState('');

  if (loading) return <div className="wrap page"><Loading /></div>;
  if (error) return <div className="wrap page"><ErrorNote error={error} /><Link className="link-btn" to="/proveedores">Ver todos los proveedores</Link></div>;

  const conteo = new Map();
  s.products.forEach(p => {
    if (!p.category_slug) return;
    const actual = conteo.get(p.category_slug) || { name: p.category_name, total: 0 };
    conteo.set(p.category_slug, { ...actual, total: actual.total + 1 });
  });
  const categories = [...conteo.entries()];
  const visible = category ? s.products.filter(p => p.category_slug === category) : s.products;
  const colores = s.products.map(p => p.color_hex).filter(Boolean);
  const claro = inkOn(s.accent_color) !== '#FFFFFF';
  const total = s.products.length;

  return (
    <>
      <section className="wrap prov">
        <div className={`prov__card${claro ? ' is-claro' : ''}`} style={{ '--supplier': s.accent_color }}>
          <nav className="prov__crumbs" aria-label="Ruta">
            <Link to="/proveedores">Proveedores</Link>
            <svg viewBox="0 0 16 16" width="10" height="10" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span aria-current="page">{s.name}</span>
          </nav>

          <div className="prov__main">
            <div className="prov__id">
              <div className="prov__logo">
                {s.logo_url ? <img src={urlArchivo(s.logo_url)} alt={`Logo de ${s.name}`} /> : <b>{s.name.charAt(0)}</b>}
              </div>
              <div>
                {s.tagline && <p className="prov__tagline">{s.tagline}</p>}
                <h1 className="prov__name">{s.name}</h1>
                {s.description && <p className="prov__desc">{s.description}</p>}
              </div>
            </div>

            <aside className="prov__side">
              <dl className="prov__facts">
                <div>
                  <dt>Productos</dt>
                  <dd>{total}</dd>
                </div>
                <div>
                  <dt>Categorías</dt>
                  <dd>{categories.length}</dd>
                </div>
              </dl>
              {s.website && (
                <a className="prov__web" href={s.website} target="_blank" rel="noreferrer">
                  <span>
                    <small>Sitio oficial</small>
                    {dominio(s.website)}
                  </span>
                  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M5 11l6-6M6 4.5h5.5V10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
              )}
            </aside>
          </div>

          {colores.length > 0 && (
            <div className="prov__muestras" aria-hidden="true">
              {colores.map((c, i) => <span key={i} style={{ background: c }} />)}
            </div>
          )}
        </div>
      </section>

      <div className="wrap page prov__page">
        <div className="prov__bar">
          {categories.length > 1 ? (
            <div className="prov__filtros" role="group" aria-label="Filtrar por tipo de producto">
              <button type="button" className={!category ? 'is-on' : ''} aria-pressed={!category} onClick={() => setCategory('')}>
                Todos<span>{total}</span>
              </button>
              {categories.map(([slugC, c]) => (
                <button key={slugC} type="button" className={category === slugC ? 'is-on' : ''} aria-pressed={category === slugC} onClick={() => setCategory(slugC)}>
                  {c.name}<span>{c.total}</span>
                </button>
              ))}
            </div>
          ) : <span />}
          <p className="prov__mostrando">
            {visible.length === total ? `${total} ${total === 1 ? 'producto' : 'productos'}` : `${visible.length} de ${total} productos`}
          </p>
        </div>

        {visible.length ? (
          <div className="prov__grid">
            {visible.map(p => <ProductoFicha key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="empty">{s.name} todavía no tiene productos publicados.</div>
        )}
      </div>
    </>
  );
}
