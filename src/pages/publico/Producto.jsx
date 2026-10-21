import { Link, useOutletContext, useParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { money, whatsappLink } from '../../helpers/formato';
import { rutasPublicas } from '../../api/publicoApi';
import { ProductVisual, ProductGrid, SupplierTag, Loading, ErrorNote, MediaGallery } from '../../components';

export default function Producto() {
  const { slug } = useParams();
  const { settings } = useOutletContext();
  const { data: p, loading, error } = useFetch(rutasPublicas.producto(slug));

  if (loading) return <div className="wrap page"><Loading /></div>;
  if (error) return <div className="wrap page"><ErrorNote error={error} /><Link className="link-btn" to="/catalogo">Volver al catálogo</Link></div>;

  const wa = whatsappLink(settings.whatsapp, `Hola, quiero cotizar: ${p.name}${p.sku ? ` (${p.sku})` : ''}${p.presentation ? `, ${p.presentation}` : ''}`);
  const specs = [
    ['Proveedor', p.supplier_name],
    ['Tipo', p.category_name],
    ['Presentación', p.presentation],
    ['Código', p.sku]
  ].filter(([, v]) => v);

  return (
    <div className="wrap page">
      <nav className="crumbs" aria-label="Ruta">
        <Link to="/catalogo">Catálogo</Link>
        {p.category_slug && <Link to={`/catalogo?categoria=${p.category_slug}`}>{p.category_name}</Link>}
        <span aria-current="page">{p.name}</span>
      </nav>

      <article className="product" style={{ '--supplier': p.supplier_color }}>
        <ProductVisual product={p} large />
        <div className="product__info">
          <SupplierTag name={p.supplier_name} slug={p.supplier_slug} />
          <h1 className="product__name">{p.name}</h1>
          {money(p.price) && <p className="product__price">{money(p.price)}</p>}
          {p.description && <p className="product__desc">{p.description}</p>}
          <dl className="specs">
            {specs.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <div className="product__actions">
            {wa && <a className="btn" href={wa} target="_blank" rel="noreferrer">Cotizar por WhatsApp</a>}
            {settings.phone && <a className="btn btn--ghost" href={`tel:${settings.phone.replace(/\s/g, '')}`}>Llamar a {settings.phone}</a>}
          </div>
        </div>
      </article>

      <MediaGallery items={p.media || []} />

      {p.related?.length > 0 && (
        <section className="section">
          <h2 className="section__title">También te puede servir</h2>
          <ProductGrid products={p.related} />
        </section>
      )}
    </div>
  );
}
