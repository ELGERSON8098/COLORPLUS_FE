import { useState } from 'react';
import { parseVideo } from '../helpers/videos';
import { useVideoThumb } from '../hooks/useVideoThumb';

let mediaKey = 0;
const withKey = m => ({ ...m, _k: m._k ?? ++mediaKey });

// Editor de imágenes y videos de uso de un producto, separado en dos bloques
export function MediaField({ value, onChange }) {
  const items = (Array.isArray(value) ? value : []).map(withKey);
  const set = (k, patch) => onChange(items.map(m => (m._k === k ? { ...m, ...patch } : m)));
  const remove = k => onChange(items.filter(m => m._k !== k));
  const add = type => onChange([...items, withKey({ type, url: '', title: '' })]);
  const move = (group, i, step) => {
    const a = items.indexOf(group[i]);
    const b = items.indexOf(group[i + step]);
    const next = [...items];
    [next[a], next[b]] = [next[b], next[a]];
    onChange(next);
  };

  const groups = [
    { type: 'video', title: 'Videos', add: 'Agregar video por link', placeholder: 'https://www.youtube.com/watch?v=…  o  https://www.tiktok.com/@…/video/…', empty: 'Sin videos. Acepta YouTube, TikTok, Vimeo o archivos .mp4.' },
    { type: 'image', title: 'Imágenes', add: 'Agregar imagen por link', placeholder: 'https://…/imagen.jpg', empty: 'Sin imágenes. Usá el link directo de la imagen (.jpg, .png, .webp).' }
  ];

  return (
    <div className="media-field">
      {groups.map(g => {
        const list = items.filter(m => m.type === g.type);
        return (
          <div key={g.type} className="media-group">
            <div className="media-group__head">
              <h3>{g.title} <span>{list.length}</span></h3>
              <button type="button" className="btn btn--quiet btn--small" onClick={() => add(g.type)}>{g.add}</button>
            </div>
            {list.length === 0 && <p className="media-field__empty">{g.empty}</p>}
            {list.map((m, i) => (
              <div key={m._k} className="media-row">
                <MediaPreview item={m} />
                <div className="media-row__inputs">
                  <input type="url" value={m.url} placeholder={g.placeholder} onChange={e => set(m._k, { url: e.target.value })} aria-label="Link" />
                  <input type="text" value={m.title || ''} placeholder="Título (opcional), ej. Cómo mezclar 2:1" onChange={e => set(m._k, { title: e.target.value })} aria-label="Título" />
                </div>
                <div className="media-row__tools">
                  <button type="button" onClick={() => move(list, i, -1)} disabled={i === 0} aria-label="Subir">↑</button>
                  <button type="button" onClick={() => move(list, i, 1)} disabled={i === list.length - 1} aria-label="Bajar">↓</button>
                  <button type="button" className="danger" onClick={() => remove(m._k)} aria-label="Quitar">×</button>
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

function MediaPreview({ item }) {
  const url = item.url.trim();
  const [urlRota, setUrlRota] = useState(null);
  const broken = urlRota === url;
  const video = item.type === 'video' ? parseVideo(url) : null;
  const thumb = useVideoThumb(video, url);

  if (!url) return <div className="media-thumb media-thumb--empty">Vista previa</div>;
  if (!/^https?:\/\//i.test(url)) return <div className="media-thumb media-thumb--warn">El link tiene que empezar con https://</div>;

  if (item.type === 'image') {
    return broken
      ? <div className="media-thumb media-thumb--warn">No carga. Usá el link directo de la imagen</div>
      : <div className="media-thumb"><img src={url} alt="" onError={() => setUrlRota(url)} /></div>;
  }

  if (!video) return <div className="media-thumb media-thumb--warn">No es YouTube, TikTok ni Vimeo. Se mostrará como enlace</div>;
  if (video.kind === 'tiktok-short') return <div className="media-thumb media-thumb--video"><span>TikTok, link corto</span><i aria-hidden="true">▶</i><small>Se completa al guardar</small></div>;
  if (video.kind === 'file') return <div className="media-thumb"><video src={video.src} muted preload="metadata" /></div>;
  return (
    <div className="media-thumb media-thumb--video">
      {thumb && <img src={thumb} alt="" onError={e => { e.currentTarget.style.display = 'none'; }} />}
      {video.kind !== 'youtube' && <span>{video.kind === 'tiktok' ? 'TikTok' : 'Vimeo'}</span>}
      <i aria-hidden="true">▶</i>
    </div>
  );
}

export default MediaField;
