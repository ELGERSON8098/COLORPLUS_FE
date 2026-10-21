import { useEffect, useState } from 'react';
import { apiJson } from '../helpers/api';

/**
 * Hook para leer datos de la API.
 * @param {string|null} endpoint - Ruta del backend, por ejemplo "/publico/productos". null no consulta.
 * @returns {{data: any, error: Error|null, loading: boolean}}
 */
export const useFetch = (endpoint) => {
  const [estado, setEstado] = useState({ endpoint: null, data: null, error: null });

  useEffect(() => {
    if (!endpoint) return undefined;
    let activo = true;
    apiJson(endpoint)
      .then((data) => activo && setEstado({ endpoint, data, error: null }))
      .catch((error) => activo && setEstado({ endpoint, data: null, error }));
    return () => { activo = false; };
  }, [endpoint]);

  const loading = Boolean(endpoint) && estado.endpoint !== endpoint;
  return { data: estado.data, error: loading ? null : estado.error, loading };
};

export default useFetch;
