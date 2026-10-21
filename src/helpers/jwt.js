// Utilidades para trabajar con JWT en el cliente sin dependencias externas.
// Solo se usa para leer el claim "exp" y decidir si una sesión guardada en
// localStorage ya venció; la validación real de firma la hace el backend.

/**
 * Decodifica el payload de un JWT (sin verificar la firma).
 * @param {string} token
 * @returns {object|null} payload decodificado o null si el token es inválido
 */
export function decodeJwt(token) {
  if (!token || typeof token !== 'string') return null;

  const parts = token.split('.');
  if (parts.length !== 3) return null;

  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const json = decodeURIComponent(
      atob(padded)
        .split('')
        .map((c) => '%' + c.charCodeAt(0).toString(16).padStart(2, '0'))
        .join('')
    );
    return JSON.parse(json);
  } catch {
    return null;
  }
}

/**
 * Indica si un JWT ya expiró (o es inválido/no trae "exp").
 * @param {string} token
 * @returns {boolean}
 */
export function isTokenExpired(token) {
  const payload = decodeJwt(token);
  if (!payload || !payload.exp) return true;
  return Date.now() >= payload.exp * 1000;
}

/**
 * Milisegundos que faltan para que el token expire. Negativo si ya expiró.
 * @param {string} token
 * @returns {number}
 */
export function msHastaExpirar(token) {
  const payload = decodeJwt(token);
  if (!payload || !payload.exp) return -1;
  return payload.exp * 1000 - Date.now();
}
