/**
 * Reconoce links de YouTube, TikTok, Vimeo o archivos de video y devuelve cómo mostrarlos.
 * @param {string} url
 * @returns {{kind: string, embed?: string, src?: string, thumb: string|null, vertical?: boolean}|null}
 */
export function parseVideo(url) {
  const u = String(url || '').trim();

  let m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/i);
  if (m) {
    return {
      kind: 'youtube',
      embed: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0`,
      thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`,
    };
  }

  m = u.match(/tiktok\.com\/(?:@[\w.-]+\/video|embed(?:\/v2)?|player\/v1|v)\/(\d{15,22})/i);
  if (m) {
    return {
      kind: 'tiktok',
      vertical: true,
      embed: `https://www.tiktok.com/player/v1/${m[1]}?autoplay=1&rel=0&description=1&music_info=1`,
      thumb: null,
    };
  }

  if (/(?:vm|vt)\.tiktok\.com\/|tiktok\.com\/t\//i.test(u)) return { kind: 'tiktok-short', vertical: true, thumb: null };

  m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (m) return { kind: 'vimeo', embed: `https://player.vimeo.com/video/${m[1]}?autoplay=1`, thumb: null };

  if (/\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(u)) return { kind: 'file', src: u, thumb: null };

  return null;
}
