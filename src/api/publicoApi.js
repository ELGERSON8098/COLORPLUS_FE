// Rutas del sitio público. Se usan con el hook useFetch.

export const rutasPublicas = {
  configuracion: '/publico/configuracion',
  proveedores: '/publico/proveedores',
  proveedor: (slug) => `/publico/proveedores/${slug}`,
  categorias: '/publico/categorias',
  producto: (slug) => `/publico/productos/${slug}`,

  /**
   * @param {{categoria?: string, proveedor?: string, q?: string, destacados?: boolean}} filtros
   */
  productos: (filtros = {}) => {
    const params = new URLSearchParams();
    if (filtros.categoria) params.set('categoria', filtros.categoria);
    if (filtros.proveedor) params.set('proveedor', filtros.proveedor);
    if (filtros.q) params.set('q', filtros.q);
    if (filtros.destacados) params.set('destacados', '1');
    const query = params.toString();
    return `/publico/productos${query ? `?${query}` : ''}`;
  },
};
