import { Link } from 'react-router-dom';
import { inkOn } from '../helpers/formato';
import { urlArchivo } from '../helpers/api';
import { useImageKind } from '../hooks/useImageKind';

// Tarjeta de un proveedor en la página de Proveedores
export function BrandCard({ supplier: s }) {
  const banner = urlArchivo(s.banner_image);
  const logo = urlArchivo(s.logo_url);
  const artKind = useImageKind(banner);
  const logoKind = useImageKind(logo);
  const photo = s.banner_image && artKind === 'opaque';

  return (
    <Link
      to={`/proveedores/${s.slug}`}
      className={`brand-card${photo ? ' brand-card--photo' : ''}`}
      style={{ '--supplier': s.accent_color, '--supplier-ink': inkOn(s.accent_color) }}
    >
      {photo && <img className="brand-card__photo" src={banner} alt="" loading="lazy" />}
      <div className="brand-card__text">
        <span className={`brand-card__badge${s.logo_url && logoKind === 'opaque' ? ' brand-card__badge--light' : ''}`}>
          {s.logo_url ? <img src={logo} alt={s.name} /> : s.name}
        </span>
        <h2 className="brand-card__title">{s.tagline || s.name}</h2>
        {s.banner_text && <p className="brand-card__sub">{s.banner_text}</p>}
        <span className="brand-card__cta">
          Ver todos
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </span>
      </div>
      {!photo && (
        <div className="brand-card__art" aria-hidden="true">
          {s.banner_image
            ? artKind && <img src={banner} alt="" loading="lazy" />
            : <ChipStack items={s.preview || []} name={s.name} />}
        </div>
      )}
    </Link>
  );
}

function ChipStack({ items, name }) {
  if (!items.length) return <span className="brand-card__mono">{name.slice(0, 2)}</span>;
  return (
    <div className="chip-stack">
      {items.map((p, i) => (
        <span key={i} className="chip-stack__chip" style={{ '--i': i, '--n': items.length, '--chip': p.color_hex || '#E3E7EA' }}>
          {p.image_url && <img src={urlArchivo(p.image_url)} alt="" loading="lazy" />}
        </span>
      ))}
    </div>
  );
}

export default BrandCard;
