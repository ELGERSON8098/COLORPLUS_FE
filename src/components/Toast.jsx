import { useEffect, useRef } from 'react';

// Aviso breve en la parte inferior de la pantalla ("Cambios guardados", etc.)
export const Toast = ({ message, onDone }) => {
  const alTerminar = useRef(onDone);

  useEffect(() => {
    alTerminar.current = onDone;
  }, [onDone]);

  useEffect(() => {
    if (!message) return undefined;
    const t = setTimeout(() => alTerminar.current?.(), 2600);
    return () => clearTimeout(t);
  }, [message]);

  return (
    <div className={`toast${message ? ' toast--on' : ''}`} role="status" aria-live="polite">
      {message}
    </div>
  );
};

export default Toast;
