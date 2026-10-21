import { useRef, useState } from 'react';
import { archivoApi } from '../api/adminApi';
import { urlArchivo } from '../helpers/api';

// Campo para subir una imagen al backend (logos, fotos de productos, imágenes de tarjetas)
export const ImageField = ({ value, onChange }) => {
  const input = useRef(null);
  const [subiendo, setSubiendo] = useState(false);
  const [error, setError] = useState('');

  const elegirArchivo = async (e) => {
    const archivo = e.target.files?.[0];
    e.target.value = '';
    if (!archivo) return;
    setSubiendo(true);
    setError('');
    try {
      const { url } = await archivoApi.subirImagen(archivo);
      onChange(url);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubiendo(false);
    }
  };

  return (
    <div className="image-field">
      <div className="image-field__preview">
        {value ? <img src={urlArchivo(value)} alt="Vista previa" /> : <span>Sin imagen</span>}
      </div>
      <div className="image-field__actions">
        <input ref={input} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden onChange={elegirArchivo} />
        <button type="button" className="btn btn--quiet btn--small" onClick={() => input.current.click()} disabled={subiendo}>
          {subiendo ? 'Subiendo…' : value ? 'Cambiar imagen' : 'Subir imagen'}
        </button>
        {value && <button type="button" className="link-btn" onClick={() => onChange('')}>Quitar</button>}
        <small>PNG, JPG, WEBP o SVG, hasta 5 MB</small>
        {error && <small className="form-error">{error}</small>}
      </div>
    </div>
  );
};

export default ImageField;
