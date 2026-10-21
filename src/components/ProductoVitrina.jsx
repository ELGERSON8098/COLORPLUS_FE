import { Link } from 'react-router-dom';
import { money } from '../helpers/formato';
import { urlArchivo } from '../helpers/api';
import { IconoCategoria } from './IconoCategoria';

const Flecha = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
    <path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Visual = ({ p }) => {
  if (p.image_url) {
    return (
      <div className="vitrina__visual vitrina__visual--foto">
        <img src={urlArchivo(p.image_url)} alt={p.name} loading="lazy" />
      </div>
    );
  }
  if (p.color_hex) {
    return (
      <div className="vitrina__visual vitrina__visual--color" style={{ '--chip': p.color_hex }}>
        <span className="vitrina__brillo" aria-hidden="true" />
        <span className="vitrina__hex">{p.color_hex.toUpperCase()}</span>
      </div>
    );
  }
  return (
    <div className="vitrina__visual vitrina__visual--icono">
      <IconoCategoria categoria={{ slug: p.category_slug, name: p.category_name }} />
    </div>
  );
};

export const ProductoVitrina = ({ product: p }) => (
  <Link to={`/producto/${p.slug}`} className="vitrina">
    <div className="vitrina__top">
      {p.sku && <span className="vitrina__sku">{p.sku}</span>}
      {p.category_name && <span className="vitrina__cat">{p.category_name}</span>}
    </div>
    <Visual p={p} />
    <h3 className="vitrina__name">{p.name}</h3>
    {p.presentation && <p className="vitrina__meta">{p.presentation}</p>}
    <div className="vitrina__foot">
      <div>
        <span className="vitrina__label">Precio</span>
        <span className="vitrina__price">{money(p.price) || 'Consultar'}</span>
      </div>
      <span className="vitrina__go" aria-hidden="true"><Flecha /></span>
    </div>
  </Link>
);

export default ProductoVitrina;
