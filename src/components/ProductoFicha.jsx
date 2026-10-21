import { Link } from 'react-router-dom';
import { money, inkOn } from '../helpers/formato';
import { urlArchivo } from '../helpers/api';
import { IconoCategoria } from './IconoCategoria';

const Media = ({ p }) => {
  if (p.image_url) {
    return (
      <div className="ficha__media ficha__media--foto">
        <img src={urlArchivo(p.image_url)} alt={p.name} loading="lazy" />
      </div>
    );
  }
  if (p.color_hex) {
    const claro = inkOn(p.color_hex) !== '#FFFFFF';
    return (
      <div className={`ficha__media ficha__media--color${claro ? ' is-claro' : ''}`} style={{ '--chip': p.color_hex }}>
        <span className="ficha__hex">{p.color_hex.toUpperCase()}</span>
      </div>
    );
  }
  return (
    <div className="ficha__media ficha__media--icono">
      <IconoCategoria categoria={{ slug: p.category_slug, name: p.category_name }} />
    </div>
  );
};

export const ProductoFicha = ({ product: p }) => (
  <Link to={`/producto/${p.slug}`} className="ficha">
    <div className="ficha__frame">
      <Media p={p} />
      {p.sku && <span className="ficha__sku">{p.sku}</span>}
    </div>
    <div className="ficha__body">
      {p.category_name && <span className="ficha__cat">{p.category_name}</span>}
      <h3 className="ficha__name">{p.name}</h3>
      {p.description && <p className="ficha__desc">{p.description}</p>}
    </div>
    <dl className="ficha__spec">
      {p.presentation && (
        <div>
          <dt>Presentación</dt>
          <dd>{p.presentation}</dd>
        </div>
      )}
    </dl>
    <div className="ficha__foot">
      <div>
        <span className="ficha__label">Precio</span>
        <span className="ficha__price">{money(p.price) || 'A consultar'}</span>
      </div>
      <span className="ficha__go">
        Ver
        <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M3 8h9M8.5 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </span>
    </div>
  </Link>
);

export default ProductoFicha;
