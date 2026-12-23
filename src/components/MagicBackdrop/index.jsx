// Fondo animado del cartel del ganador en la rueda de magia: castillo, velas, lechuzas y escoba

const CANDLES = [
  { x: 6, y: 10, delay: 0 },
  { x: 15, y: 26, delay: -1.2 },
  { x: 26, y: 8, delay: -2.1 },
  { x: 72, y: 7, delay: -0.6 },
  { x: 83, y: 24, delay: -1.8 },
  { x: 93, y: 11, delay: -2.7 },
  { x: 9, y: 46, delay: -0.9 },
  { x: 90, y: 44, delay: -1.5 },
];

// [x, ancho, alto] de cada torre del castillo
const TOWERS = [
  [20, 36, 90],
  [70, 26, 130],
  [120, 50, 100],
  [590, 46, 110],
  [660, 28, 150],
  [710, 40, 85],
  [755, 24, 115],
];

const Castle = () => (
  <svg className="magic-backdrop__castle" viewBox="0 0 800 220" preserveAspectRatio="xMidYMax slice">
    <g fill="#0a0a1c">
      <path d="M 0 180 Q 100 140 210 176 Q 400 215 590 170 Q 700 135 800 172 L 800 220 L 0 220 Z" />
      <rect x="30" y="140" width="130" height="60" />
      <rect x="600" y="135" width="160" height="60" />
      {TOWERS.map(([x, w, h]) => (
        <path key={x} d={`M ${x} 190 L ${x} ${190 - h} L ${x - 5} ${190 - h} L ${x + w / 2} ${190 - h - w * 1.3} L ${x + w + 5} ${190 - h} L ${x + w} ${190 - h} L ${x + w} 190 Z`} />
      ))}
    </g>
    <g className="magic-backdrop__windows" fill="#ffd56a">
      {TOWERS.map(([x, w, h]) => (
        <g key={x}>
          <rect x={x + w / 2 - 4} y={190 - h + 14} width="8" height="13" rx="4" />
          <rect x={x + w / 2 - 4} y={190 - h + 48} width="8" height="13" rx="4" />
        </g>
      ))}
    </g>
  </svg>
);

const Owl = () => (
  <svg viewBox="0 0 90 60">
    <path className="magic-backdrop__wing magic-backdrop__wing--left" d="M 38 30 Q 18 4 2 16 Q 16 20 12 28 Q 22 28 20 36 Q 30 34 40 40 Z" fill="#d9d4c7" />
    <path className="magic-backdrop__wing magic-backdrop__wing--right" d="M 52 30 Q 72 4 88 16 Q 74 20 78 28 Q 68 28 70 36 Q 60 34 50 40 Z" fill="#d9d4c7" />
    <ellipse cx="45" cy="36" rx="13" ry="18" fill="#f1ede2" />
    <circle cx="40" cy="28" r="5" fill="#fbbf24" />
    <circle cx="50" cy="28" r="5" fill="#fbbf24" />
    <circle cx="40" cy="28" r="2.2" fill="#111" />
    <circle cx="50" cy="28" r="2.2" fill="#111" />
    <path d="M 42 33 L 48 33 L 45 39 Z" fill="#a16207" />
    {/* carta en las patas */}
    <rect x="36" y="50" width="18" height="10" rx="1" fill="#fde9c8" stroke="#7c2d12" />
    <circle cx="45" cy="55" r="2.5" fill="#b91c1c" />
  </svg>
);

// Mira hacia la derecha
const Flyer = () => (
  <svg viewBox="0 0 140 80">
    <path d="M 6 58 L 36 46 L 40 58 Z M 2 66 L 36 50 L 30 68 Z" fill="#a16207" />
    <path d="M 34 52 L 134 38" stroke="#7c4a21" strokeWidth="5" strokeLinecap="round" />
    {/* capa al viento, cuerpo y sombrero en punta */}
    <path d="M 82 26 Q 50 24 28 40 Q 54 38 48 50 Q 70 44 84 48 Z" fill="#4c1d95" />
    <path d="M 70 48 Q 70 26 90 24 L 98 44 L 112 56" fill="none" stroke="#1f1b4b" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 90 30 L 108 40" stroke="#1f1b4b" strokeWidth="7" strokeLinecap="round" />
    <circle cx="94" cy="18" r="9" fill="#f2c29b" />
    <path d="M 80 14 L 108 14 L 100 10 L 82 -4 L 88 10 Z" fill="#1f1b4b" />
  </svg>
);

const MagicBackdrop = () => (
  <div className="magic-backdrop" aria-hidden="true">
    <div className="magic-backdrop__moon" />
    <Castle />
    {CANDLES.map(({ x, y, delay }) => (
      <span key={`${x}-${y}`} className="magic-backdrop__candle" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s` }} />
    ))}
    <div className="magic-backdrop__flyer">
      <Flyer />
    </div>
    <div className="magic-backdrop__owl magic-backdrop__owl--first">
      <Owl />
    </div>
    <div className="magic-backdrop__owl magic-backdrop__owl--second">
      <Owl />
    </div>
  </div>
);

export { MagicBackdrop };
