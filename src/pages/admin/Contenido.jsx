import { useEffect, useState } from 'react';
import { configuracionApi } from '../../api/adminApi';
import { Toast } from '../../components';

const GROUPS = [
  { title: 'Portada', note: 'Lo primero que ve cualquier visitante.', fields: [
    { name: 'hero_title', label: 'Título principal', type: 'textarea', rows: 2 },
    { name: 'hero_subtitle', label: 'Texto de apoyo', type: 'textarea', rows: 3 }
  ] },
  { title: 'Sobre la empresa', note: 'Aparece en el pie de página y en Contacto.', fields: [
    { name: 'about_text', label: 'Descripción breve', type: 'textarea', rows: 3 }
  ] },
  { title: 'Contacto', note: 'Los botones de WhatsApp usan este número.', fields: [
    { name: 'whatsapp', label: 'WhatsApp', hint: 'Con código de país y sin espacios. Ej. 50370000000' },
    { name: 'phone', label: 'Teléfono' },
    { name: 'email', label: 'Correo', type: 'email' },
    { name: 'address', label: 'Dirección' },
    { name: 'hours', label: 'Horario', wide: true }
  ] },
  { title: 'Redes sociales', note: 'Dejalas vacías para ocultarlas.', fields: [
    { name: 'facebook', label: 'Facebook', type: 'url' },
    { name: 'instagram', label: 'Instagram', type: 'url' }
  ] },
  { title: 'Catálogo', fields: [
    { name: 'show_prices', label: 'Mostrar precios en el sitio público', type: 'checkbox' }
  ] }
];

export default function Contenido() {
  const [form, setForm] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => { configuracionApi.obtener().then(setForm).catch(e => setError(e.message)); }, []);

  const save = async e => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      setForm(await configuracionApi.guardar(form));
      setToast('Contenido actualizado');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  if (!form) return <div className="panel">{error ? <p className="form-error">{error}</p> : <p className="muted">Cargando…</p>}</div>;

  return (
    <form className="panel" onSubmit={save}>
      <header className="panel__head">
        <div>
          <h1>Contenido del sitio</h1>
          <p>Textos de la portada, datos de contacto y opciones del catálogo.</p>
        </div>
        <button className="btn" disabled={busy}>{busy ? 'Guardando…' : 'Guardar cambios'}</button>
      </header>
      {error && <p className="form-error">{error}</p>}
      <div className="settings">
        {GROUPS.map(g => (
          <section key={g.title} className="box settings__group">
            <div className="settings__intro">
              <h2>{g.title}</h2>
              {g.note && <p className="muted">{g.note}</p>}
            </div>
            <div className="settings__fields">
              {g.fields.map(f => f.type === 'checkbox' ? (
                <label key={f.name} className="check field--wide">
                  <input type="checkbox" checked={form[f.name] === '1'} onChange={e => setForm({ ...form, [f.name]: e.target.checked ? '1' : '0' })} />
                  <span>{f.label}</span>
                </label>
              ) : (
                <label key={f.name} className={`field${f.wide || f.type === 'textarea' ? ' field--wide' : ''}`}>
                  <span>{f.label}</span>
                  {f.type === 'textarea'
                    ? <textarea rows={f.rows} value={form[f.name] || ''} onChange={e => setForm({ ...form, [f.name]: e.target.value })} />
                    : <input type={f.type || 'text'} value={form[f.name] || ''} onChange={e => setForm({ ...form, [f.name]: e.target.value })} />}
                  {f.hint && <small>{f.hint}</small>}
                </label>
              ))}
            </div>
          </section>
        ))}
      </div>
      <Toast message={toast} onDone={() => setToast('')} />
    </form>
  );
}
