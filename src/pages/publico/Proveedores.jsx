import { useOutletContext } from 'react-router-dom';
import { BrandCard } from '../../components';

export default function Proveedores() {
  const { suppliers } = useOutletContext();
  return (
    <div className="wrap page">
      <header className="page__head">
        <h1 className="page__title">Proveedores</h1>
        <p className="page__lead">Trabajamos con {suppliers.length} marcas. Entrá a cada una para ver su línea completa.</p>
      </header>
      <ul className="brand-cards">
        {suppliers.map(s => <li key={s.id}><BrandCard supplier={s} /></li>)}
      </ul>
    </div>
  );
}
