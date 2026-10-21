import { inkOn } from '../helpers/formato';

const CHIPS = [
  { name: 'Blanco perla', code: 'BP-101', hex: '#ECEAE3' },
  { name: 'Plata lunar', code: 'PL-220', hex: '#B9BEC3' },
  { name: 'Grafito', code: 'GR-318', hex: '#4A5058' },
  { name: 'Azul eléctrico', code: 'AE-412', hex: '#1D4FA8' },
  { name: 'Verde bosque', code: 'VB-530', hex: '#2E5E45' },
  { name: 'Amarillo taxi', code: 'AT-604', hex: '#E9B726' },
  { name: 'Naranja cobre', code: 'NC-711', hex: '#C2561F' },
  { name: 'Rojo candy', code: 'RC-204', hex: '#9E1328' }
];

// Abanico de muestras de color (pantalla de inicio de sesión del panel)
export const SwatchFan = () => {
  const spread = 82;
  const step = spread / (CHIPS.length - 1);
  return (
    <div className="fan" aria-hidden="true">
      {CHIPS.map((chip, i) => (
        <div
          key={chip.code}
          className="fan__chip"
          style={{ '--angle': `${-spread / 2 - 6 + i * step}deg`, '--i': i, '--chip': chip.hex, '--chip-ink': inkOn(chip.hex) }}
        >
          <span className="fan__color" />
          <span className="fan__label">
            <b>{chip.name}</b>
            <span>{chip.code}</span>
          </span>
        </div>
      ))}
      <span className="fan__rivet" />
    </div>
  );
};

export default SwatchFan;
