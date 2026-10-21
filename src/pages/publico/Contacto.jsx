import { useOutletContext } from 'react-router-dom';
import { whatsappLink } from '../../helpers/formato';

export default function Contacto() {
  const { settings: s } = useOutletContext();
  const wa = whatsappLink(s.whatsapp, 'Hola, quiero información de ColorPlus');
  const items = [
    ['Dirección', s.address],
    ['Horario', s.hours],
    ['Teléfono', s.phone && <a href={`tel:${s.phone.replace(/\s/g, '')}`}>{s.phone}</a>],
    ['Correo', s.email && <a href={`mailto:${s.email}`}>{s.email}</a>]
  ].filter(([, v]) => v);

  return (
    <div className="wrap page">
      <header className="page__head">
        <h1 className="page__title">Contacto</h1>
        <p className="page__lead">{s.about_text}</p>
      </header>
      <div className="contact">
        <dl className="contact__list">
          {items.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        <div className="contact__cta">
          <h2>Cotizá más rápido</h2>
          <p>Escribinos con el nombre o código del producto, la presentación y la cantidad. Si necesitás igualar un color, incluí el código de pintura del vehículo.</p>
          {wa && <a className="btn" href={wa} target="_blank" rel="noreferrer">Escribir por WhatsApp</a>}
        </div>
      </div>
    </div>
  );
}
