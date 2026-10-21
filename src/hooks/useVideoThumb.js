import { useEffect, useState } from 'react';
import { apiJson } from '../helpers/api';

const cacheMiniaturas = new Map();

/**
 * Miniatura de un video. YouTube la trae directo; TikTok se pide al backend (oEmbed).
 * @param {ReturnType<import('../helpers/videos').parseVideo>} video
 * @param {string} url
 */
export const useVideoThumb = (video, url) => {
  const [estado, setEstado] = useState({ url: null, thumb: null });
  const esTikTok = video?.kind === 'tiktok';

  useEffect(() => {
    if (!esTikTok || cacheMiniaturas.has(url)) return undefined;
    let activo = true;
    apiJson(`/publico/video-miniatura?url=${encodeURIComponent(url)}`)
      .then((d) => d.thumbnail_url || null)
      .catch(() => null)
      .then((thumb) => {
        cacheMiniaturas.set(url, thumb);
        if (activo) setEstado({ url, thumb });
      });
    return () => { activo = false; };
  }, [url, esTikTok]);

  if (video?.thumb) return video.thumb;
  if (!esTikTok) return null;
  if (cacheMiniaturas.has(url)) return cacheMiniaturas.get(url);
  return estado.url === url ? estado.thumb : null;
};

export default useVideoThumb;
