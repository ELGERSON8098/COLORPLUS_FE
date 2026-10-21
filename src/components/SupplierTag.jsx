import { Link } from 'react-router-dom';

// Etiqueta tipo cinta de enmascarar con el nombre del proveedor
export const SupplierTag = ({ name, slug }) => {
  if (!slug) return <span className="tape">{name}</span>;
  return <Link className="tape" to={`/proveedores/${slug}`}>{name}</Link>;
};

export default SupplierTag;
