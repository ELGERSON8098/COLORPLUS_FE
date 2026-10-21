import { useEffect, useState } from 'react';
import { parseVideo } from '../helpers/videos';
import { useVideoThumb } from '../hooks/useVideoThumb';

// Sección "Cómo usarlo" de un producto: videos e imágenes por link
export function MediaGallery({ items }) {
  const [open, setOpen] = useState(null);
  const videos = items.filter(m => m.type === 'video');
  const images = items.filter(m => m.type === 'image');

  if (!items.length) return null;

  return (
    <section className="section media">
      <h2 className="section__title">Cómo usarlo</h2>

      {videos.length > 0 && (
        <div className="media__group">
          <h3 className="media__heading">Videos <span>{videos.length}</span></h3>
          <div className="media__grid media__grid--videos">
            {videos.map(m => (
              <figure key={m.id ?? m.url} className={`media__item${parseVideo(m.url)?.vertical ? ' media__item--vertical' : ''}`}>
                <VideoFrame item={m} />
                {m.title && <figcaption>{m.title}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      )}

      {images.length > 0 && (
        <div className="media__group">
          <h3 className="media__heading">Imágenes <span>{images.length}</span></h3>
          <div className="media__grid media__grid--images">
            {images.map((m, i) => (
              <figure key={m.id ?? m.url} className="media__item">
                <ImageFrame item={m} onOpen={() => setOpen(i)} />
                {m.title && <figcaption>{m.title}</figcaption>}
              </figure>
            ))}
          </div>
        </div>
      )}

      {open !== null && images[open] && (
        <Lightbox images={images} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
      )}
    </section>
  );
}

function VideoFrame({ item }) {
  const [playing, setPlaying] = useState(false);
  const video = parseVideo(item.url);
  const thumb = useVideoThumb(video, item.url);

  if (!video || video.kind === 'tiktok-short') {
    return (
      <a className="media__frame media__frame--link" href={item.url} target="_blank" rel="noreferrer">
        <PlayIcon />
        <span>Ver video en otra pestaña</span>
      </a>
    );
  }
  if (video.kind === 'file') {
    return <div className="media__frame"><video src={video.src} controls preload="metadata" /></div>;
  }
  if (playing) {
    return (
      <div className="media__frame">
        <iframe
          src={video.embed}
          title={item.title || 'Video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }
  return (
    <button type="button" className="media__frame media__poster" onClick={() => setPlaying(true)} aria-label={`Reproducir ${item.title || 'video'}`}>
      {thumb && <img src={thumb} alt="" loading="lazy" onError={e => { e.currentTarget.style.display = 'none'; }} />}
      <PlayIcon />
      {video.kind !== 'youtube' && <span className="media__source">Video de {video.kind === 'tiktok' ? 'TikTok' : 'Vimeo'}</span>}
    </button>
  );
}

function ImageFrame({ item, onOpen }) {
  const [broken, setBroken] = useState(false);
  if (broken) {
    return (
      <a className="media__frame media__frame--link" href={item.url} target="_blank" rel="noreferrer">
        <span>Abrir imagen en otra pestaña</span>
      </a>
    );
  }
  return (
    <button type="button" className="media__frame media__zoom" onClick={onOpen} aria-label={`Ampliar ${item.title || 'imagen'}`}>
      <img src={item.url} alt={item.title || ''} loading="lazy" onError={() => setBroken(true)} />
    </button>
  );
}

function Lightbox({ images, index, onChange, onClose }) {
  const go = step => onChange((index + step + images.length) % images.length);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [index]);

  const img = images[index];
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={img.title || 'Imagen'} onClick={onClose}>
      <figure onClick={e => e.stopPropagation()}>
        <img src={img.url} alt={img.title || ''} />
        <figcaption>
          {img.title && <span>{img.title}</span>}
          {images.length > 1 && <span className="lightbox__count">{index + 1} de {images.length}</span>}
        </figcaption>
      </figure>
      <button className="lightbox__close" onClick={onClose} aria-label="Cerrar">×</button>
      {images.length > 1 && (
        <>
          <button className="lightbox__nav lightbox__nav--prev" onClick={e => { e.stopPropagation(); go(-1); }} aria-label="Imagen anterior">‹</button>
          <button className="lightbox__nav lightbox__nav--next" onClick={e => { e.stopPropagation(); go(1); }} aria-label="Imagen siguiente">›</button>
        </>
      )}
    </div>
  );
}

function PlayIcon() {
  return (
    <span className="media__play" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
    </span>
  );
}

export default MediaGallery;
