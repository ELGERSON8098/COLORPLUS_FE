import { useState } from 'react';
import { useOutletContext, useSearchParams } from 'react-router-dom';
import { useFetch } from '../../hooks/useFetch';
import { rutasPublicas } from '../../api/publicoApi';
import { ProductGrid, Loading, ErrorNote } from '../../components';

export default function Catalogo() {
  const { suppliers } = useOutletContext();
  const { data: categories } = useFetch(rutasPublicas.categorias);
  const [params, setParams] = useSearchParams();
  const category = params.get('categoria') || '';
  const supplier = params.get('proveedor') || '';
  const q = params.get('q') || '';
  const { data: products, loading, error } = useFetch(rutasPublicas.productos({ categoria: category, proveedor: supplier, q }));

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next, { replace: true });
  };

  const active = [
    categories?.find(c => c.slug === category)?.name,
    suppliers.find(s => s.slug === supplier)?.name
  ].filter(Boolean);

  return (
    <div className="wrap page">
      <header className="page__head">
        <h1 className="page__title">Catálogo</h1>
        <p className="page__lead">
          {loading ? 'Buscando productos…' : `${products?.length || 0} productos${active.length ? ` en ${active.join(' de ')}` : ''}`}
        </p>
      </header>

      <div className="catalog">
        <aside className="filters" aria-label="Filtros">
          <Buscador key={q} inicial={q} onBuscar={valor => update('q', valor)} />

          <fieldset className="filter">
            <legend>Tipo de producto</legend>
            <FilterOption name="categoria" label="Todos" checked={!category} onChange={() => update('categoria', '')} />
            {(categories || []).map(c => (
              <FilterOption key={c.id} name="categoria" label={c.name} count={c.product_count} checked={category === c.slug} onChange={() => update('categoria', c.slug)} />
            ))}
          </fieldset>

          <fieldset className="filter">
            <legend>Proveedor</legend>
            <FilterOption name="proveedor" label="Todos" checked={!supplier} onChange={() => update('proveedor', '')} />
            {suppliers.map(s => (
              <FilterOption key={s.id} name="proveedor" label={s.name} count={s.product_count} color={s.accent_color} checked={supplier === s.slug} onChange={() => update('proveedor', s.slug)} />
            ))}
          </fieldset>

          {(category || supplier || q) && (
            <button className="link-btn" onClick={() => setParams({}, { replace: true })}>Quitar filtros</button>
          )}
        </aside>

        <section className="catalog__results">
          {loading ? <Loading /> : error ? <ErrorNote error={error} /> : (
            <ProductGrid products={products} empty="No hay productos con esos filtros. Probá con otro tipo de producto o quitá la búsqueda." />
          )}
        </section>
      </div>
    </div>
  );
}

function FilterOption({ name, label, count, color, checked, onChange }) {
  return (
    <label className={`filter__opt${checked ? ' is-on' : ''}`}>
      <input type="radio" name={name} checked={checked} onChange={onChange} />
      {color && <span className="filter__dot" style={{ background: color }} />}
      <span className="filter__label">{label}</span>
      {count !== undefined && <span className="filter__count">{count}</span>}
    </label>
  );
}

function Buscador({ inicial, onBuscar }) {
  const [term, setTerm] = useState(inicial);
  return (
    <form className="search" role="search" onSubmit={e => { e.preventDefault(); onBuscar(term.trim()); }}>
      <label htmlFor="buscar">Buscar por nombre o código</label>
      <div className="search__row">
        <input id="buscar" type="search" value={term} onChange={e => setTerm(e.target.value)} placeholder="Ej. transparente, VX-B101" />
        <button className="btn btn--small" type="submit">Buscar</button>
      </div>
    </form>
  );
}
