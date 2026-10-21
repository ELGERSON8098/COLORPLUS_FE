import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { inkOn, whatsappLink } from '../../helpers/formato';
import { urlArchivo } from '../../helpers/api';
import { rutasPublicas } from '../../api/publicoApi';
import { HeroLogo, ProductoVitrina, Loading, IconoCategoria } from '../../components';

export default function Inicio() {
  const { settings, suppliers } = useOutletContext();
  const { data: products, loading } = useFetch(rutasPublicas.productos());
  const { data: categories } = useFetch(rutasPublicas.categorias);
  const [marcaElegida, setMarcaElegida] = useState(null);
  const marca = suppliers.find(s => s.slug === marcaElegida) || suppliers[0];
  const elegirMarca = slug => {
    setMarcaElegida(slug);
    document.getElementById('marcas')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const wa = whatsappLink(settings.whatsapp, 'Hola, necesito igualar un color para mi vehículo');

  const bySupplier = id => (products || [])
    .filter(p => p.supplier_slug === id)
    .sort((a, b) => b.is_featured - a.is_featured)
    .slice(0, 4);

  return (
    <>
      <section className="hero">
        <div className="wrap hero__inner">
          <div className="hero__copy">
            <h1 className="hero__title">{settings.hero_title || 'Pintura y acabados automotrices'}</h1>
            <p className="hero__lead">{settings.hero_subtitle}</p>
            <div className="hero__actions">
              <Link className="btn" to="/catalogo">Ver catálogo</Link>
              {wa && <a className="btn btn--ghost" href={wa} target="_blank" rel="noreferrer">Igualar un color</a>}
            </div>
          </div>
          <HeroLogo />
        </div>
        {suppliers.length > 0 && (
          <div className="hero__brands-wrap">
            <div className="hero__brands">
              <span className="hero__brands-glow" aria-hidden="true" />
              <div className="hero__brands-label">
                <span className="hero__brands-eyebrow"><i aria-hidden="true" />Nuestras marcas</span>
                <h2>Distribuimos <em>{suppliers.length} {suppliers.length === 1 ? 'marca' : 'marcas'}</em></h2>
                <p>
                  <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M8 3v9M4 8.5l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  Elegí una para ver su línea
                </p>
              </div>
              <ul className="hero__brands-list">
                {suppliers.map(s => {
                  const activa = s.slug === marca?.slug;
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        className={`brand-chip${activa ? ' is-active' : ''}`}
                        style={{ '--supplier': s.accent_color }}
                        aria-pressed={activa}
                        onClick={() => elegirMarca(s.slug)}
                      >
                        <span className="brand-chip__swatch" aria-hidden="true">
                          {s.logo_url ? <img src={urlArchivo(s.logo_url)} alt="" /> : <b>{s.name.charAt(0)}</b>}
                        </span>
                        <span className="brand-chip__text">
                          <span className="brand-chip__name">{s.name}</span>
                          <span className="brand-chip__count">{s.product_count} {s.product_count === 1 ? 'producto' : 'productos'}</span>
                        </span>
                        <svg className="brand-chip__check" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                          <circle cx="10" cy="10" r="9" fill="currentColor" />
                          <path d="M6 10.3l2.7 2.7L14 7.6" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </section>

      {categories?.length > 0 && (
        <section className="wrap section">
          <h2 className="section__title">Buscá por tipo de producto</h2>
          <ul className="cats">
            {categories.map(c => (
              <li key={c.id}>
                <Link to={`/catalogo?categoria=${c.slug}`}>
                  <span className={`cats__visual${c.image_url ? ' cats__visual--foto' : ''}`}>
                    {c.image_url ? <img src={urlArchivo(c.image_url)} alt="" loading="lazy" /> : <IconoCategoria categoria={c} />}
                  </span>
                  <span className="cats__text">
                    <span className="cats__name">{c.name}</span>
                    {c.description && <span className="cats__desc">{c.description}</span>}
                  </span>
                  <span className="cats__count">{c.product_count} {c.product_count === 1 ? 'producto' : 'productos'}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {marca && (
        <section id="marcas" className="wrap section marcas">
          <div className="marcas__head">
            <div>
              <span className="marcas__eyebrow"><i aria-hidden="true" />Catálogo por marca</span>
              <h2 className="section__title marcas__title">Cada marca, <em>en su propio espacio</em></h2>
              <p className="marcas__lead">Explorá las líneas de cada proveedor que distribuimos, con su código, presentación y precio.</p>
            </div>
            {suppliers.length > 1 && (
              <div className="marcas__tabs" role="tablist" aria-label="Elegí una marca">
                {suppliers.map(s => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={s.slug === marca.slug}
                    className={`marcas__tab${s.slug === marca.slug ? ' is-active' : ''}`}
                    style={{ '--supplier': s.accent_color }}
                    onClick={() => setMarcaElegida(s.slug)}
                  >
                    <span aria-hidden="true" />{s.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <article key={marca.slug} className={`space${inkOn(marca.accent_color) === '#FFFFFF' ? '' : ' space--claro'}`} style={{ '--supplier': marca.accent_color }}>
            <header className="space__head">
              <span className="space__glow" aria-hidden="true" />
              <span className="space__badge">
                {marca.logo_url ? <img src={urlArchivo(marca.logo_url)} alt="" /> : <b>{marca.name.charAt(0)}</b>}
              </span>
              <div className="space__id">
                <h3 className="space__name">{marca.name}</h3>
                {marca.tagline && <p className="space__tagline">{marca.tagline}</p>}
              </div>
              <Link className="space__more" to={`/proveedores/${marca.slug}`}>
                Ver los {marca.product_count} productos
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
            </header>
            {loading ? <Loading /> : (
              <div className="space__products">
                {bySupplier(marca.slug).map(p => <ProductoVitrina key={p.id} product={p} />)}
              </div>
            )}
          </article>
        </section>
      )}

      <section className="band">
        <div className="wrap band__inner">
          <div>
            <h2 className="band__title">¿No encontrás el color exacto?</h2>
            <p>Mandanos el código de pintura de tu vehículo o una foto de la pieza y te ayudamos a encontrar la base correcta.</p>
          </div>
          <div className="band__actions">
            {wa && <a className="btn btn--light" href={wa} target="_blank" rel="noreferrer">Escribir por WhatsApp</a>}
            <Link className="btn btn--ghost-light" to="/contacto">Ver ubicación y horarios</Link>
          </div>
        </div>
      </section>
    </>
  );
}
