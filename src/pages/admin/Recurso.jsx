import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { recursoApi } from '../../api/adminApi';
import { inkOn } from '../../helpers/formato';
import { urlArchivo } from '../../helpers/api';
import { Toast, ImageField, MediaField } from '../../components';

// Valores por defecto estables (evitan recargar los datos en cada render)
const SIN_VALORES = {};
const SIN_LISTA = [];

// Pantalla genérica de administración: tabla con búsqueda y formulario lateral para crear/editar.
// Se configura con los objetos de constant/recursos.js
export default function Recurso({
  recurso: resource,
  titulo: title,
  singular,
  campos: fields,
  columnas: columns,
  valoresIniciales: defaults = SIN_VALORES,
  catalogos: lookups = SIN_LISTA,
  camposBusqueda: searchKeys = SIN_LISTA,
  filtro,
}) {
  const filter = filtro && { key: filtro.campo, from: filtro.desde, label: filtro.etiqueta };
  const [rows, setRows] = useState([]);
  const [options, setOptions] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);
  const [toast, setToast] = useState('');
  const [term, setTerm] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [params, setParams] = useSearchParams();

  const load = useCallback(
    () => Promise.all([recursoApi.listar(resource), ...lookups.map(l => recursoApi.listar(l))])
      .then(([list, ...lists]) => {
        setRows(list);
        setOptions(Object.fromEntries(lookups.map((l, i) => [l, lists[i]])));
        setError('');
        return list;
      })
      .catch(e => {
        setError(e.message);
        return [];
      })
      .finally(() => setLoading(false)),
    [resource, lookups]
  );

  // Abre el formulario si se llegó con ?nuevo=1 o ?editar=ID (accesos rápidos del inicio)
  const abrirDesdeUrl = useRef({ nuevo: params.get('nuevo'), editar: Number(params.get('editar')) });

  useEffect(() => {
    const { nuevo, editar } = abrirDesdeUrl.current;
    load().then(list => {
      if (nuevo) setEditing({ ...defaults });
      if (editar) setEditing(list.find(r => r.id === editar) || null);
    });
    if (nuevo || editar) setParams({}, { replace: true });
  }, [load, defaults, setParams]);

  const visible = useMemo(() => {
    const t = term.trim().toLowerCase();
    return rows.filter(r =>
      (!filterValue || String(r[filter?.key]) === filterValue) &&
      (!t || searchKeys.some(k => String(r[k] ?? '').toLowerCase().includes(t)))
    );
  }, [rows, term, filterValue, filter?.key, searchKeys]);

  const saved = (message) => { setEditing(null); setToast(message); load(); };

  return (
    <div className="panel">
      <header className="panel__head">
        <div>
          <h1>{title}</h1>
          <p>{rows.length} en total</p>
        </div>
        <button className="btn" onClick={() => setEditing({ ...defaults })}>Agregar {singular}</button>
      </header>

      <div className="toolbar">
        <input type="search" placeholder={`Buscar ${title.toLowerCase()}`} value={term} onChange={e => setTerm(e.target.value)} aria-label={`Buscar ${title.toLowerCase()}`} />
        {filter && (
          <select value={filterValue} onChange={e => setFilterValue(e.target.value)} aria-label="Filtrar">
            <option value="">{filter.label}</option>
            {(options[filter.from] || []).map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
          </select>
        )}
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>{columns.map(c => <th key={c.key} className={c.align === 'end' ? 'num' : ''}>{c.label}</th>)}<th><span className="sr">Acciones</span></th></tr>
          </thead>
          <tbody>
            {loading && <tr><td colSpan={columns.length + 1} className="muted">Cargando…</td></tr>}
            {!loading && !visible.length && (
              <tr><td colSpan={columns.length + 1} className="muted">
                {rows.length ? 'Nada coincide con la búsqueda.' : `Todavía no hay ${title.toLowerCase()}. Usá "Agregar ${singular}" para crear el primero.`}
              </td></tr>
            )}
            {visible.map(r => (
              <tr key={r.id} onClick={() => setEditing(r)}>
                {columns.map(c => <td key={c.key} className={c.align === 'end' ? 'num' : ''}><Cell column={c} row={r} /></td>)}
                <td className="num"><button className="row-edit" onClick={e => { e.stopPropagation(); setEditing(r); }}>Editar</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <Editor
          resource={resource}
          singular={singular}
          fields={fields}
          options={options}
          initial={editing}
          onClose={() => setEditing(null)}
          onSaved={saved}
        />
      )}
      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  );
}

function Cell({ column, row }) {
  const value = row[column.key];
  if (column.render) return column.render(row);
  if (column.type === 'status') return <span className={`status${value ? ' status--on' : ''}`}>{value ? 'Publicado' : 'Oculto'}</span>;
  if (column.type === 'product') {
    return (
      <span className="cell-product">
        {row.image_url
          ? <img src={urlArchivo(row.image_url)} alt="" />
          : <span className="cell-swatch" style={{ background: row.color_hex || row.supplier_color || '#5B6772' }} />}
        <span><b>{value}</b>{row.sku && <small>{row.sku}</small>}</span>
      </span>
    );
  }
  if (column.type === 'supplier') return <span className="cell-supplier"><i style={{ background: row.supplier_color }} />{value}</span>;
  if (column.type === 'supplier-name') {
    return (
      <span className="cell-product">
        <span className="cell-swatch cell-swatch--text" style={{ background: row.accent_color, color: inkOn(row.accent_color) }}>{row.name.slice(0, 2)}</span>
        <b>{value}</b>
      </span>
    );
  }
  if (column.type === 'strong') return <b>{value}</b>;
  return value ?? '—';
}

function Editor({ resource, singular, fields, options, initial, onClose, onSaved }) {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState({ message: '', field: '' });
  const isNew = !initial.id;

  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, []);

  const set = (name, value) => setForm(f => ({ ...f, [name]: value }));

  const save = async e => {
    e.preventDefault();
    const blank = f => (f.type === 'checkbox' ? 0 : f.type === 'media' ? [] : '');
    const body = Object.fromEntries(fields.map(f => [f.name, form[f.name] ?? blank(f)]));
    if (body.media) body.media = body.media.map(({ type, url, title }) => ({ type, url, title }));
    setBusy(true);
    setError({ message: '', field: '' });
    try {
      if (isNew) await recursoApi.crear(resource, body);
      else await recursoApi.actualizar(resource, initial.id, body);
      onSaved(isNew ? `Se creó "${body.name}"` : 'Cambios guardados');
    } catch (err) {
      setError({ message: err.message, field: err.field });
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!window.confirm(`¿Eliminar "${initial.name}"? Esta acción no se puede deshacer.`)) return;
    setBusy(true);
    try {
      await recursoApi.eliminar(resource, initial.id);
      onSaved(`Se eliminó "${initial.name}"`);
    } catch (err) {
      setError({ message: err.message, field: '' });
      setBusy(false);
    }
  };

  return (
    <div className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <div className="drawer__scrim" onClick={onClose} />
      <form className="drawer__panel" onSubmit={save}>
        <header className="drawer__head">
          <h2 id="drawer-title">{isNew ? `Nuevo ${singular}` : initial.name}</h2>
          <button type="button" className="drawer__close" onClick={onClose} aria-label="Cerrar">×</button>
        </header>
        <div className="drawer__body">
          {fields.map(f => (
            <Field key={f.name} field={f} value={form[f.name]} options={options[f.from]} invalid={error.field === f.name} onChange={v => set(f.name, v)} />
          ))}
        </div>
        <footer className="drawer__foot">
          {error.message && <p className="form-error" role="alert">{error.message}</p>}
          <div className="drawer__actions">
            {!isNew && <button type="button" className="btn btn--danger" onClick={remove} disabled={busy}>Eliminar</button>}
            <span className="spacer" />
            <button type="button" className="btn btn--quiet" onClick={onClose}>Cancelar</button>
            <button className="btn" disabled={busy}>{busy ? 'Guardando…' : isNew ? `Crear ${singular}` : 'Guardar cambios'}</button>
          </div>
        </footer>
      </form>
    </div>
  );
}

function Field({ field: f, value, options, invalid, onChange }) {
  const cls = `field${f.wide ? ' field--wide' : ''}${invalid ? ' field--invalid' : ''}`;
  const label = <span>{f.label}{f.required && <em aria-hidden="true"> *</em>}</span>;
  const hint = f.hint && <small>{f.hint}</small>;

  if (f.type === 'checkbox') {
    return (
      <label className="check field--wide">
        <input type="checkbox" checked={Boolean(Number(value))} onChange={e => onChange(e.target.checked ? 1 : 0)} />
        <span>{f.label}</span>
      </label>
    );
  }
  if (f.type === 'media') {
    return <div className={cls}>{label}{hint}<MediaField value={value} onChange={onChange} /></div>;
  }
  if (f.type === 'image') {
    return <div className={cls}>{label}<ImageField value={value} onChange={onChange} />{hint}</div>;
  }
  if (f.type === 'color') {
    return (
      <label className={cls}>
        {label}
        <span className="color-input">
          <input type="color" value={value || '#888888'} onChange={e => onChange(e.target.value)} />
          <input type="text" value={value || ''} placeholder="#1F4E8C" maxLength={7} onChange={e => onChange(e.target.value)} />
          {value && <button type="button" className="link-btn" onClick={() => onChange('')}>Quitar</button>}
        </span>
        {hint}
      </label>
    );
  }
  return (
    <label className={cls}>
      {label}
      {f.type === 'textarea' ? (
        <textarea rows={4} value={value ?? ''} onChange={e => onChange(e.target.value)} />
      ) : f.type === 'select' ? (
        <select value={value ?? ''} required={f.required} onChange={e => onChange(e.target.value)}>
          <option value="">{f.placeholder || 'Elegí una opción'}</option>
          {(options || []).map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
        </select>
      ) : (
        <input type={f.type || 'text'} step={f.step} required={f.required} value={value ?? ''} onChange={e => onChange(e.target.value)} />
      )}
      {hint}
    </label>
  );
}

