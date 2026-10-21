import { money } from '../helpers/formato';

// Configuración de las pantallas de administración (tabla + formulario) de cada recurso.
// "recurso" es la ruta del backend: /productos, /proveedores, /categorias

export const productosConfig = {
  recurso: 'productos',
  titulo: 'Productos',
  singular: 'producto',
  catalogos: ['proveedores', 'categorias'],
  camposBusqueda: ['name', 'sku', 'supplier_name', 'category_name'],
  filtro: { campo: 'supplier_id', desde: 'proveedores', etiqueta: 'Todos los proveedores' },
  valoresIniciales: { is_active: 1, is_featured: 0 },
  columnas: [
    { key: 'name', label: 'Producto', type: 'product' },
    { key: 'supplier_name', label: 'Proveedor', type: 'supplier' },
    { key: 'category_name', label: 'Categoría' },
    { key: 'price', label: 'Precio', render: (r) => money(r.price) || '—', align: 'end' },
    { key: 'is_active', label: 'Estado', type: 'status' },
  ],
  campos: [
    { name: 'name', label: 'Nombre del producto', required: true, wide: true },
    { name: 'supplier_id', label: 'Proveedor', type: 'select', from: 'proveedores', required: true },
    { name: 'category_id', label: 'Categoría', type: 'select', from: 'categorias', placeholder: 'Sin categoría' },
    { name: 'sku', label: 'Código o SKU' },
    { name: 'presentation', label: 'Presentación', hint: 'Ej. Galón (3.78 L), Litro, Caja 100 discos' },
    { name: 'price', label: 'Precio (USD)', type: 'number', step: '0.01', hint: 'Dejalo vacío si preferís que coticen' },
    { name: 'color_hex', label: 'Color de muestra', type: 'color', hint: 'Se usa cuando el producto no tiene foto' },
    { name: 'image_url', label: 'Foto del producto', type: 'image', wide: true },
    { name: 'description', label: 'Descripción', type: 'textarea', wide: true },
    { name: 'media', label: 'Imágenes y videos de uso', type: 'media', wide: true, hint: 'Pegá links de YouTube, TikTok, Vimeo o de imágenes (.jpg, .png, .webp). No se sube nada al servidor.' },
    { name: 'is_featured', label: 'Destacar en la portada', type: 'checkbox' },
    { name: 'is_active', label: 'Publicado en el sitio', type: 'checkbox' },
  ],
};

export const proveedoresConfig = {
  recurso: 'proveedores',
  titulo: 'Proveedores',
  singular: 'proveedor',
  camposBusqueda: ['name', 'tagline'],
  valoresIniciales: { is_active: 1, accent_color: '#1F4E8C', sort_order: 0 },
  columnas: [
    { key: 'name', label: 'Proveedor', type: 'supplier-name' },
    { key: 'tagline', label: 'Frase principal' },
    { key: 'product_count', label: 'Productos', align: 'end' },
    { key: 'sort_order', label: 'Orden', align: 'end' },
    { key: 'is_active', label: 'Estado', type: 'status' },
  ],
  campos: [
    { name: 'name', label: 'Nombre', required: true },
    { name: 'accent_color', label: 'Color de su espacio', type: 'color', hint: 'Color de fondo de la sección del proveedor' },
    { name: 'tagline', label: 'Frase principal', wide: true, hint: 'Título grande de su tarjeta. Ej. Potencia y estilo en cada acabado' },
    { name: 'banner_text', label: 'Frase corta', wide: true, hint: 'Aparece debajo de la frase principal. Ej. ¡Explorá la línea completa!' },
    { name: 'description', label: 'Descripción completa', type: 'textarea', wide: true },
    { name: 'logo_url', label: 'Logo', type: 'image', wide: true },
    { name: 'banner_image', label: 'Imagen de su tarjeta', type: 'image', wide: true, hint: 'Foto de sus productos, idealmente PNG sin fondo. Si no subís una, se muestran muestras de sus productos' },
    { name: 'website', label: 'Sitio web', type: 'url' },
    { name: 'sort_order', label: 'Orden de aparición', type: 'number', hint: 'Los números menores aparecen primero' },
    { name: 'is_active', label: 'Visible en el sitio', type: 'checkbox' },
  ],
};

export const categoriasConfig = {
  recurso: 'categorias',
  titulo: 'Categorías',
  singular: 'categoría',
  camposBusqueda: ['name', 'description'],
  valoresIniciales: { sort_order: 0 },
  columnas: [
    { key: 'name', label: 'Categoría', type: 'strong' },
    { key: 'description', label: 'Descripción' },
    { key: 'product_count', label: 'Productos', align: 'end' },
    { key: 'sort_order', label: 'Orden', align: 'end' },
  ],
  campos: [
    { name: 'name', label: 'Nombre', required: true, wide: true },
    { name: 'description', label: 'Descripción', wide: true },
    { name: 'image_url', label: 'Imagen', type: 'image', wide: true, hint: 'Opcional. Si no subís una, el sitio muestra una ilustración según el tipo de producto' },
    { name: 'sort_order', label: 'Orden de aparición', type: 'number' },
  ],
};
