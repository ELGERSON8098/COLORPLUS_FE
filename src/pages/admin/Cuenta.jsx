import { useState } from 'react';
import { perfilApi } from '../../api/adminApi';
import { useUsuario } from '../../context/UsuarioContext';
import { Toast } from '../../components';

export default function Cuenta() {
  const { usuario: admin } = useUsuario();
  const [form, setForm] = useState({ current: '', next: '', confirm: '' });
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [busy, setBusy] = useState(false);

  const save = async e => {
    e.preventDefault();
    if (form.next !== form.confirm) return setError('La confirmación no coincide con la nueva contraseña');
    setBusy(true);
    setError('');
    try {
      await perfilApi.cambiarClave(form.current, form.next);
      setForm({ current: '', next: '', confirm: '' });
      setToast('Contraseña actualizada');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const input = (name, label, auto) => (
    <label className="field field--wide">
      <span>{label}</span>
      <input type="password" autoComplete={auto} required value={form[name]} onChange={e => setForm({ ...form, [name]: e.target.value })} />
    </label>
  );

  return (
    <div className="panel">
      <header className="panel__head">
        <div>
          <h1>Mi cuenta</h1>
          <p>{admin.name}, {admin.email}</p>
        </div>
      </header>
      <form className="box narrow" onSubmit={save}>
        <h2>Cambiar contraseña</h2>
        <div className="settings__fields">
          {input('current', 'Contraseña actual', 'current-password')}
          {input('next', 'Nueva contraseña', 'new-password')}
          {input('confirm', 'Repetir nueva contraseña', 'new-password')}
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn" disabled={busy}>{busy ? 'Guardando…' : 'Cambiar contraseña'}</button>
      </form>
      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  );
}
