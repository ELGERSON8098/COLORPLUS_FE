import { Link } from 'react-router-dom';
import { money } from '../helpers/formato';
import { ProductVisual } from './ProductVisual';
import { SupplierTag } from './SupplierTag';

export const ProductTile = ({ product, showSupplier = true }) => (
  <article className="tile" style={{ '--supplier': product.supplier_color }}>
    <Link to={`/producto/${product.slug}`} className="tile__link">
      <ProductVisual product={product} />
      <div className="tile__body">
        <h3 className="tile__name">{product.name}</h3>
        <p className="tile__meta">{[product.category_name, product.presentation].filter(Boolean).join(', ')}</p>
        {money(product.price) && <p className="tile__price">{money(product.price)}</p>}
      </div>
    </Link>
    {showSupplier && (
      <div className="tile__supplier">
        <SupplierTag name={product.supplier_name} slug={product.supplier_slug} />
      </div>
    )}
  </article>
);

export default ProductTile;
