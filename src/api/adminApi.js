// Llamadas del panel administrativo al backend (todas requieren sesión)
import { apiJson } from '../helpers/api';

export const authApi = {
  login: (correo, clave) => apiJson('/auth/login', { method: 'POST', body: { correo, clave } }),
};

/**
 * CRUD genérico de los recursos del panel.
 * @param {'productos'|'proveedores'|'categorias'} recurso
 */
export const recursoApi = {
  listar: (recurso) => apiJson(`/${recurso}`),
  crear: (recurso, datos) => apiJson(`/${recurso}`, { method: 'POST', body: datos }),
  actualizar: (recurso, id, datos) => apiJson(`/${recurso}/${id}`, { method: 'PUT', body: datos }),
  eliminar: (recurso, id) => apiJson(`/${recurso}/${id}`, { method: 'DELETE' }),
};

export const dashboardApi = {
  resumen: () => apiJson('/dashboard'),
};

export const configuracionApi = {
  obtener: () => apiJson('/configuracion'),
  guardar: (datos) => apiJson('/configuracion', { method: 'PUT', body: datos }),
};

export const perfilApi = {
  cambiarClave: (actual, nueva) => apiJson('/perfil/clave', { method: 'PUT', body: { actual, nueva } }),
};

export const archivoApi = {
  subirImagen: (archivo) => {
    const form = new FormData();
    form.append('file', archivo);
    return apiJson('/archivos', { method: 'POST', body: form });
  },
};
