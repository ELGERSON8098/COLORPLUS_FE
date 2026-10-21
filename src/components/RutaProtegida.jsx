import { Navigate, Outlet } from 'react-router-dom';
import { useUsuario } from '../context/UsuarioContext';

// Deja pasar solo si hay una sesión activa; si no, manda al login del panel
export const RutaProtegida = ({ redireccionarA = '/admin/login' }) => {
  const { usuario } = useUsuario();

  if (!usuario?.token) {
    return <Navigate to={redireccionarA} replace />;
  }

  return <Outlet />;
};

export default RutaProtegida;
