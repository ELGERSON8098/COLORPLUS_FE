import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { dashboardApi } from '../../api/adminApi';
import { fechaHora as when } from '../../helpers/formato';
import { useUsuario } from '../../context/UsuarioContext';

export default function Dashboard() {
  const { usuario: admin } = useUsuario();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => { dashboardApi.resumen().then(setStats).catch(e => setError(e.message)); }, []);

  return (
    <div className="panel">
      <header className="panel__head">
        <div>
          <h1>Hola, {admin.name.split(' ')[0]}</h1>
          <p>Lo que cambies aquí se ve en el sitio público al instante.</p>
        </div>
        <Link className="btn" to="/admin/productos?nuevo=1">Agregar producto</Link>
      </header>

      {error && <p className="form-error">{error}</p>}

      {stats && (
        <>
          <dl className="stats">
            <div><dt>Productos publicados</dt><dd>{stats.active_products}<small> de {stats.products}</small></dd></div>
            <div><dt>Proveedores</dt><dd>{stats.suppliers}</dd></div>
            <div><dt>Categorías</dt><dd>{stats.categories}</dd></div>
          </dl>

          <div className="dash">
            <section className="box">
              <h2>Últimos cambios en productos</h2>
              {stats.recent.length ? (
                <ul className="recent">
                  {stats.recent.map(r => (
                    <li key={r.id}>
                      <Link to={`/admin/productos?editar=${r.id}`}>{r.name}</Link>
                      <span>{r.supplier_name}</span>
                      <time>{when(r.updated_at)}</time>
                    </li>
                  ))}
                </ul>
              ) : <p className="muted">Todavía no hay productos. Empezá agregando el primero.</p>}
            </section>

            <section className="box">
              <h2>Accesos rápidos</h2>
              <ul className="quick">
                <li><Link to="/admin/proveedores?nuevo=1">Agregar un proveedor</Link><span>Cada proveedor tiene su propio espacio en el sitio, con su color y logo.</span></li>
                <li><Link to="/admin/contenido">Editar portada y contacto</Link><span>Título principal, teléfono, WhatsApp, horario y dirección.</span></li>
                <li><Link to="/admin/categorias">Ordenar categorías</Link><span>Definen los filtros del catálogo.</span></li>
              </ul>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
