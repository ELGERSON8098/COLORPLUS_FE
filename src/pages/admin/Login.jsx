import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { authApi } from '../../api/adminApi';
import { useUsuario } from '../../context/UsuarioContext';
import { Logo, SwatchFan } from '../../components';
import '../../config/css/Admin.css';

export default function Login() {
  const { usuario, iniciarSesion } = useUsuario();
  const navigate = useNavigate();
  const [form, setForm] = useState({ correo: '', clave: '' });
  const [error, setError] = useState(() => (sessionStorage.getItem('sesionExpirada') ? 'Tu sesión expiró. Volvé a iniciar sesión.' : ''));
  const [enviando, setEnviando] = useState(false);

  if (usuario?.token) return <Navigate to="/admin" replace />;

  const entrar = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setError('');
    sessionStorage.removeItem('sesionExpirada');
    try {
      const { token, usuario: datos } = await authApi.login(form.correo, form.clave);
      iniciarSesion(token, datos);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <div className="login">
      <div className="login__art"><SwatchFan /></div>
      <form className="login__card" onSubmit={entrar}>
        <Logo size="lg" />
        <h1>Panel administrativo</h1>
        <p>Entrá para actualizar productos, proveedores y el contenido del sitio.</p>
        <label className="field">
          <span>Correo</span>
          <input type="email" autoComplete="username" required value={form.correo} onChange={(e) => setForm({ ...form, correo: e.target.value })} />
        </label>
        <label className="field">
          <span>Contraseña</span>
          <input type="password" autoComplete="current-password" required value={form.clave} onChange={(e) => setForm({ ...form, clave: e.target.value })} />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn" disabled={enviando}>{enviando ? 'Entrando…' : 'Entrar'}</button>
        <a className="login__back" href="/">Volver al sitio público</a>
      </form>
    </div>
  );
}
