/** Color de texto (oscuro o blanco) que se lee bien sobre un fondo de color. */
export function inkOn(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex || '')) return '#FFFFFF';
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4 ? '#1B232B' : '#FFFFFF';
}

export const money = (value) =>
  value === null || value === undefined
    ? null
    : new Intl.NumberFormat('es-SV', { style: 'currency', currency: 'USD' }).format(value);

export const whatsappLink = (number, text) =>
  number ? `https://wa.me/${String(number).replace(/\D/g, '')}?text=${encodeURIComponent(text)}` : null;

export const fechaHora = (fecha) =>
  new Intl.DateTimeFormat('es-SV', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(fecha));
