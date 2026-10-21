// Ilustraciones de las categorías. Se elige por palabras del slug o del nombre.
// Trazo en grafito y un acento en el rojo de la marca (currentColor = --candy).

const TRAZO = { fill: 'none', stroke: '#1B232B', strokeWidth: 2.2, strokeLinecap: 'round', strokeLinejoin: 'round' };

const ICONOS = {
  pintura: (
    <>
      <g className="ci-lata">
      <path d="M15 19C15 7 41 7 41 19" {...TRAZO} strokeWidth="1.8" />
      <rect x="12" y="19" width="32" height="30" rx="3" {...TRAZO} />
      <path d="M10 19h36" {...TRAZO} />
      <path d="M12 29h32v11H12z" fill="currentColor" />
      <path className="ci-chorreo" d="M17 20h6v8a3 3 0 0 1-6 0v-8Z" fill="currentColor" />
      <circle cx="28" cy="34.5" r="2.6" fill="#FFFFFF" />
      </g>
    </>
  ),
  barniz: (
    <>
      <g className="ci-gota">
        <path d="M28 8c7 10 12 17 12 24a12 12 0 0 1-24 0c0-7 5-14 12-24Z" {...TRAZO} />
        <path d="M28 8c7 10 12 17 12 24a12 12 0 0 1-12 12" fill="currentColor" opacity=".9" />
        <path d="M22 31c0 4 2 7 5 8" {...TRAZO} stroke="#FFFFFF" />
      </g>
      <path d="M10 50h36" {...TRAZO} />
      <path className="ci-capa" d="M14 46h28" {...TRAZO} opacity=".45" />
    </>
  ),
  primer: (
    <>
      <g className="ci-aerosol">
        <rect x="17" y="18" width="20" height="32" rx="4" {...TRAZO} />
        <path d="M17 30h20v10H17z" fill="currentColor" />
        <path d="M21 18v-4h12v4M24 14V9h6v5" {...TRAZO} />
        <path d="M33 11h4" {...TRAZO} />
      </g>
      <g className="ci-rocio">
        <circle cx="43" cy="10" r="1.4" fill="#1B232B" />
        <circle cx="47" cy="14" r="1.4" fill="#1B232B" />
        <circle cx="46" cy="7" r="1.4" fill="#1B232B" />
        <circle cx="50" cy="10" r="1.4" fill="#1B232B" />
      </g>
    </>
  ),
  masilla: (
    <>
      <path d="M8 51c5-4 10-4 15 0s10 4 15 0 8-3 10-1" {...TRAZO} />
      <g className="ci-espatula">
      <g transform="translate(0 -3) rotate(-32 28 26)">
        <rect x="24" y="4" width="8" height="17" rx="3" {...TRAZO} />
        <path d="M23 21h10v4H23z" fill="#1B232B" />
        <path d="M20 25h16l3 19H17l3-19Z" fill="currentColor" />
        <path d="M20 25h16l3 19H17l3-19Z" {...TRAZO} />
      </g>
      </g>
    </>
  ),
  diluyente: (
    <>
      <path d="M16 20h20l6 8v20a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V20Z" {...TRAZO} />
      <path d="M16 34h26v8H16z" fill="currentColor" />
      <path d="M22 20v-6h8v6" {...TRAZO} />
      <path d="M36 20h4a4 4 0 0 1 4 4v2" {...TRAZO} />
      <path className="ci-goteo" d="M46 34c2 3 3 5 3 6.5a3 3 0 0 1-6 0c0-1.5 1-3.5 3-6.5Z" {...TRAZO} />
    </>
  ),
  abrasivo: (
    <>
      <g className="ci-disco">
      <circle cx="28" cy="29" r="19" {...TRAZO} />
      <circle cx="28" cy="29" r="19" fill="currentColor" opacity=".12" />
      <circle cx="28" cy="29" r="5" fill="currentColor" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle
          key={a}
          cx={28 + 12 * Math.cos((a * Math.PI) / 180)}
          cy={29 + 12 * Math.sin((a * Math.PI) / 180)}
          r="2.2"
          fill="#1B232B"
        />
      ))}
      </g>
    </>
  ),
  muestra: (
    <>
      <g className="ci-abanico-izq"><rect x="14" y="10" width="14" height="36" rx="3" fill="currentColor" transform="rotate(-14 21 46)" /></g>
      <rect x="22" y="10" width="14" height="36" rx="3" {...TRAZO} fill="#FFFFFF" />
      <g className="ci-abanico-der"><rect x="30" y="10" width="14" height="36" rx="3" {...TRAZO} fill="#ECEEF0" transform="rotate(14 37 46)" /></g>
    </>
  ),
};

const REGLAS = [
  ['barniz', /barniz|transparente|clear|laca/],
  ['primer', /primer|fondo|sellador|anticorros/],
  ['masilla', /masilla|resana|pasta/],
  ['diluyente', /diluyente|thinner|reductor|aditivo|catalizador|solvente/],
  ['abrasivo', /abrasivo|lija|disco|pulido|pulimento/],
  ['pintura', /pintura|base|color|esmalte/],
];

function tipoIconoCategoria(categoria) {
  const texto = `${categoria.slug || ''} ${categoria.name || ''}`.toLowerCase();
  return REGLAS.find(([, regla]) => regla.test(texto))?.[0] || 'muestra';
}

export const IconoCategoria = ({ categoria }) => (
  <svg className="cat-icon" viewBox="0 0 56 56" aria-hidden="true">
    {ICONOS[tipoIconoCategoria(categoria)]}
  </svg>
);

export default IconoCategoria;
