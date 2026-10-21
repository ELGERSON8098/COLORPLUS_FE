import { createContext, useContext, useState, useEffect } from 'react';
import { isTokenExpired, msHastaExpirar } from '../helpers/jwt';
import { CLAVE_USUARIO } from '../helpers/api';

const UsuarioContext = createContext();

const marcarSesionExpirada = () => sessionStorage.setItem('sesionExpirada', '1');

// Lee la sesión guardada solo si su token todavía es válido.
function leerUsuarioValido() {
  let usuario;
  try {
    usuario = JSON.parse(localStorage.getItem(CLAVE_USUARIO));
  } catch {
    localStorage.removeItem(CLAVE_USUARIO);
    return null;
  }
  if (!usuario?.token || isTokenExpired(usuario.token)) {
    localStorage.removeItem(CLAVE_USUARIO);
    return null;
  }
  return usuario;
}

export const UsuarioProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(leerUsuarioValido);

  useEffect(() => {
    if (usuario) localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
    else localStorage.removeItem(CLAVE_USUARIO);
  }, [usuario]);

  // Sincroniza la sesión entre pestañas y cierra la sesión cuando la API responde 401.
  useEffect(() => {
    const alCambiarStorage = (event) => {
      if (event.key !== CLAVE_USUARIO) return;
      setUsuario(event.newValue ? leerUsuarioValido() : null);
    };
    const alExpirar = () => setUsuario(null);
    window.addEventListener('storage', alCambiarStorage);
    window.addEventListener('colorplus:sesion-expirada', alExpirar);
    return () => {
      window.removeEventListener('storage', alCambiarStorage);
      window.removeEventListener('colorplus:sesion-expirada', alExpirar);
    };
  }, []);

  // Cierra la sesión automáticamente en el instante en que el token expira.
  useEffect(() => {
    if (!usuario?.token) return undefined;
    const expirar = () => {
      marcarSesionExpirada();
      setUsuario(null);
    };
    const restante = msHastaExpirar(usuario.token);
    if (restante <= 0) {
      expirar();
      return undefined;
    }
    const timeoutId = setTimeout(expirar, restante);
    return () => clearTimeout(timeoutId);
  }, [usuario?.token]);

  const iniciarSesion = (token, datos) => setUsuario({ ...datos, token });
  const cerrarSesion = () => setUsuario(null);

  return (
    <UsuarioContext.Provider value={{ usuario, setUsuario, iniciarSesion, cerrarSesion }}>
      {children}
    </UsuarioContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useUsuario = () => useContext(UsuarioContext);
