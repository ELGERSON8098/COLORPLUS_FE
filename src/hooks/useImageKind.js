import { useEffect, useState } from 'react';

const cacheTipos = new Map();

function detectarTipo(img, url) {
  try {
    const canvas = document.createElement('canvas');
    const w = (canvas.width = Math.min(img.naturalWidth, 64));
    const h = (canvas.height = Math.max(1, Math.round((img.naturalHeight / img.naturalWidth) * w)));
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, w, h);
    const puntos = [[0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1], [Math.floor(w / 2), 0], [0, Math.floor(h / 2)]];
    const transparentes = puntos.filter(([x, y]) => ctx.getImageData(x, y, 1, 1).data[3] < 40).length;
    return transparentes >= 3 ? 'transparent' : 'opaque';
  } catch {
    return /\.(png|webp|svg)(\?|$)/i.test(url) ? 'transparent' : 'opaque';
  }
}

/**
 * Detecta si una imagen tiene fondo transparente (PNG recortado) o es una foto con fondo.
 * @param {string} url
 * @returns {'transparent'|'opaque'|null} null mientras carga
 */
export const useImageKind = (url) => {
  const [estado, setEstado] = useState({ url: null, kind: null });

  useEffect(() => {
    if (!url || cacheTipos.has(url)) return undefined;
    let activo = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const kind = detectarTipo(img, url);
      cacheTipos.set(url, kind);
      if (activo) setEstado({ url, kind });
    };
    img.onerror = () => activo && setEstado({ url, kind: 'opaque' });
    img.src = url;
    return () => { activo = false; };
  }, [url]);

  if (!url) return null;
  if (cacheTipos.has(url)) return cacheTipos.get(url);
  return estado.url === url ? estado.kind : null;
};

export default useImageKind;
