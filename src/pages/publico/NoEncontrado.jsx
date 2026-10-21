import { Link } from 'react-router-dom';

export default function NoEncontrado() {
  return (
    <div className="wrap page">
      <header className="page__head">
        <h1 className="page__title">Esta página no existe</h1>
        <p className="page__lead">Puede que el enlace esté incompleto o que el producto ya no esté publicado.</p>
      </header>
      <Link className="btn" to="/catalogo">Ir al catálogo</Link>
    </div>
  );
}
