// Mensajes de carga y de error para las páginas públicas

export const Loading = () => <div className="loading" role="status">Cargando…</div>;

export const ErrorNote = ({ error }) => (
  <div className="empty empty--error">
    {error?.message || 'No pudimos cargar esta sección. Recargá la página para intentar de nuevo.'}
  </div>
);
