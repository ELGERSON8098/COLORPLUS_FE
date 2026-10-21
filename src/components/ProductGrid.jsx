import { ProductTile } from './ProductTile';

export const ProductGrid = ({ products, showSupplier, empty }) => {
  if (!products?.length) {
    return <div className="empty">{empty || 'Todavía no hay productos en esta sección.'}</div>;
  }
  return (
    <div className="grid">
      {products.map((p) => <ProductTile key={p.id} product={p} showSupplier={showSupplier} />)}
    </div>
  );
};

export default ProductGrid;
