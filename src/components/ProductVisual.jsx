import { inkOn } from '../helpers/formato';
import { urlArchivo } from '../helpers/api';

// Foto del producto; si no tiene, muestra su color de muestra o un bloque neutro
export const ProductVisual = ({ product, large = false }) => {
  const tamano = large ? ' visual--large' : '';

  if (product.image_url) {
    return (
      <div className={`visual${tamano}`}>
        <img src={urlArchivo(product.image_url)} alt={product.name} loading="lazy" />
      </div>
    );
  }

  if (!product.color_hex) {
    return (
      <div className={`visual visual--plain${tamano}`}>
        <span className="visual__initial">{product.name.charAt(0)}</span>
        <span className="visual__code">{product.sku || product.presentation}</span>
      </div>
    );
  }

  return (
    <div className={`visual visual--chip${tamano}`} style={{ '--chip': product.color_hex, '--chip-ink': inkOn(product.color_hex) }}>
      <span className="visual__swatch" />
      <span className="visual__code">{product.sku || product.presentation}</span>
    </div>
  );
};

export default ProductVisual;
