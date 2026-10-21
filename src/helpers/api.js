const BASE_URL = import.meta.env.VITE_BACK_API_URL || '';
const CLAVE_USUARIO = 'usuario';

function leerToken() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_USUARIO))?.token || null;
  } catch {
    return null;
  }
}

export const apiFetch = async (endpoint, options = {}) => {
  const token = leerToken();

  // Si el body es FormData, no agregar Content-Type (el navegador lo pone automáticamente)
  const headers = {
    ...(options.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });

  // Si el backend responde 401 la sesión guardada ya no sirve: se limpia y se manda
  // al login del panel. Se excluye /auth porque ahí un 401 significa
  // "credenciales incorrectas", no "tu sesión expiró".
  if (response.status === 401 && !endpoint.startsWith('/auth')) {
    localStorage.removeItem(CLAVE_USUARIO);
    sessionStorage.setItem('sesionExpirada', '1');
    window.dispatchEvent(new Event('colorplus:sesion-expirada'));
  }

  return response;
};

/**
 * Llama a la API y devuelve "data" de la respuesta { success, data }.
 * Si la respuesta trae error, lanza un Error con el mensaje del backend.
 */
export async function apiJson(endpoint, { method = 'GET', body } = {}) {
  const response = await apiFetch(endpoint, {
    method,
    body: body instanceof FormData ? body : body !== undefined ? JSON.stringify(body) : undefined,
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok || json.success === false) {
    throw Object.assign(new Error(json.error || 'No se pudo completar la acción'), {
      status: response.status,
      field: json.field,
    });
  }
  return json.data !== undefined ? json.data : json;
}

/** Las imágenes subidas desde el panel vienen como "/uploads/...": se completan con la dirección del backend. */
export const urlArchivo = (url) => (url && url.startsWith('/uploads') ? `${BASE_URL}${url}` : url || '');

export { BASE_URL, CLAVE_USUARIO };
