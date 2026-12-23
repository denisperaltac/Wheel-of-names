// Fondo animado del cartel del ganador en la rueda navideña: Papá Noel reparte regalos

// El trineo y los regalos comparten el ciclo para que cada regalo salga del trineo
const FLIGHT_SECONDS = 9;
const SLEIGH_START = -45; // % del ancho del cartel
const SLEIGH_END = 110;
const SACK_OFFSET = 7; // % entre el borde izquierdo del trineo y la bolsa

const GIFTS = [
  { x: 8, box: '#dc2626', ribbon: '#fde047' },
  { x: 24, box: '#16a34a', ribbon: '#f8fafc' },
  { x: 76, box: '#2563eb', ribbon: '#fca5a5' },
  { x: 91, box: '#f59e0b', ribbon: '#b91c1c' },
  { x: 16, box: '#9333ea', ribbon: '#fde047' },
  { x: 84, box: '#dc2626', ribbon: '#f8fafc' },
];

const dropDelay = (x) =>
  ((x - SACK_OFFSET - SLEIGH_START) / (SLEIGH_END - SLEIGH_START)) * FLIGHT_SECONDS;

const Reindeer = ({ x, redNose }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M 14 62 L 6 84 M 24 64 L 28 86 M 50 62 L 46 86 M 58 58 L 72 78" stroke="#6b3f1d" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="36" cy="54" rx="28" ry="14" fill="#8a5a2b" />
    <path d="M 52 50 L 64 28 L 76 32 L 64 58 Z" fill="#8a5a2b" />
    <ellipse cx="74" cy="30" rx="13" ry="9" fill="#9a6a38" />
    <path d="M 66 22 L 60 4 M 62 12 L 52 8 M 72 22 L 76 4 M 74 12 L 84 8" stroke="#d9b98a" strokeWidth="3" strokeLinecap="round" fill="none" />
    <circle cx="74" cy="28" r="2" fill="#1c1008" />
    <circle cx="87" cy="32" r={redNose ? 5 : 3} fill={redNose ? '#ef4444' : '#2b1608'} />
  </g>
);

const Sleigh = () => (
  <svg viewBox="0 0 340 110">
    {/* riendas */}
    <path d="M 100 50 Q 180 66 292 40" fill="none" stroke="#fde047" strokeWidth="2" />
    <Reindeer x={142} />
    <Reindeer x={236} redNose />
    {/* bolsa */}
    <path d="M 14 66 C 0 34 18 18 30 28 L 26 16 L 44 18 L 40 30 C 62 30 66 52 58 66 Z" fill="#7c4a21" />
    {/* Papá Noel */}
    <path d="M 56 68 C 54 38 92 38 92 68 Z" fill="#dc2626" />
    <circle cx="76" cy="34" r="12" fill="#f2c29b" />
    <path d="M 64 36 Q 66 58 78 56 Q 92 54 89 36 Q 76 46 64 36 Z" fill="#f8fafc" />
    <path d="M 63 28 Q 72 6 90 27 Z" fill="#dc2626" />
    <path d="M 63 28 L 90 28" stroke="#f8fafc" strokeWidth="5" strokeLinecap="round" />
    <circle cx="62" cy="14" r="5" fill="#f8fafc" />
    <path d="M 68 17 L 62 14" stroke="#dc2626" strokeWidth="5" strokeLinecap="round" />
    {/* trineo */}
    <path d="M 8 60 L 96 60 Q 108 52 112 42 Q 120 78 90 84 L 30 84 Q 6 82 8 60 Z" fill="#b91c1c" stroke="#fbbf24" strokeWidth="4" strokeLinejoin="round" />
    <path d="M 8 100 L 104 100 Q 124 98 120 82 M 34 84 L 30 100 M 84 84 L 88 100" fill="none" stroke="#fbbf24" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const Gift = ({ box, ribbon }) => (
  <svg viewBox="0 0 40 40">
    <rect x="4" y="14" width="32" height="24" rx="2" fill={box} />
    <rect x="2" y="10" width="36" height="8" rx="2" fill={box} stroke="#000" strokeOpacity="0.2" />
    <rect x="17" y="10" width="6" height="28" fill={ribbon} />
    <path d="M 20 10 C 8 -2 4 10 20 10 C 36 10 32 -2 20 10" fill="none" stroke={ribbon} strokeWidth="3.5" />
  </svg>
);

const XmasBackdrop = () => (
  <div className="xmas-backdrop" aria-hidden="true">
    <div className="xmas-backdrop__snow" />
    {GIFTS.map((gift, i) => (
      <div
        key={i}
        className="xmas-backdrop__gift"
        style={{
          left: `${gift.x}%`,
          animationDuration: `${FLIGHT_SECONDS}s`,
          animationDelay: `${dropDelay(gift.x)}s`,
        }}
      >
        <Gift box={gift.box} ribbon={gift.ribbon} />
      </div>
    ))}
    <div className="xmas-backdrop__sleigh" style={{ animationDuration: `${FLIGHT_SECONDS}s` }}>
      <Sleigh />
    </div>
    <div className="xmas-backdrop__ground" />
  </div>
);

export { XmasBackdrop };
