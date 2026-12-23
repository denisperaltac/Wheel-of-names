// Fiesta de River: copas, papelitos, "Madrid 2018" y el grito del gol. Se usa en la pantalla
// de la rueda (variant="page") y en el cartel del ganador (variant="modal").

const Cup = () => (
  <svg viewBox="0 0 80 120">
    <path d="M 16 16 Q -6 18 8 42 Q 16 52 28 54 M 64 16 Q 86 18 72 42 Q 64 52 52 54" fill="none" stroke="url(#river-cup-gold)" strokeWidth="7" />
    <path d="M 14 8 L 66 8 Q 66 58 46 70 L 46 82 L 34 82 L 34 70 Q 14 58 14 8 Z" fill="url(#river-cup-gold)" stroke="#6b4e0c" strokeWidth="2" />
    <rect x="11" y="4" width="58" height="8" rx="3" fill="url(#river-cup-gold)" stroke="#6b4e0c" strokeWidth="2" />
    <path d="M 24 16 Q 24 44 34 58" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="5" strokeLinecap="round" />
    <path d="M 30 82 L 50 82 L 56 94 L 24 94 Z" fill="url(#river-cup-gold)" stroke="#6b4e0c" strokeWidth="2" />
    <rect x="18" y="94" width="44" height="22" rx="3" fill="#3f2a14" stroke="#1c1008" strokeWidth="2" />
    <rect x="28" y="100" width="24" height="9" rx="1.5" fill="#d4af37" />
  </svg>
);

// degradé dorado compartido por todas las copas
const CupGradient = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <defs>
      <linearGradient id="river-cup-gold" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="80" y2="0">
        <stop offset="0" stopColor="#8a6516" />
        <stop offset="0.45" stopColor="#fff1b8" />
        <stop offset="1" stopColor="#b8860b" />
      </linearGradient>
    </defs>
  </svg>
);

// [posición horizontal %, ancho px, altura desde abajo %]
const CUP_ROW = [
  [0, 70, 0], [8, 54, 4], [15, 84, 0], [26, 58, 3], [34, 46, 0], [58, 46, 0],
  [65, 58, 3], [73, 84, 0], [84, 54, 4], [91, 70, 0],
];
const SIDE_CUPS = [
  [3, 46, 36], [88, 46, 36], [8, 34, 58], [87, 34, 58],
];

const CONFETTI = Array.from({ length: 30 }, (_, i) => ({
  x: (i * 37 + 3) % 100,
  delay: -((i * 13) % 80) / 10,
  seconds: 5 + ((i * 7) % 5),
  color: i % 3 === 0 ? "#d00027" : "#ffffff",
}));

const RiverBackdrop = ({ variant }) => (
  <div className={`river-backdrop river-backdrop--${variant}`} aria-hidden="true">
    <CupGradient />
    <div className="river-backdrop__sash" />
    {CONFETTI.map((c, i) => (
      <span
        key={i}
        className="river-backdrop__confetti"
        style={{ left: `${c.x}%`, background: c.color, animationDelay: `${c.delay}s`, animationDuration: `${c.seconds}s` }}
      />
    ))}
    {[...SIDE_CUPS, ...CUP_ROW].map(([x, width, bottom], i) => (
      <div
        key={`${x}-${bottom}`}
        className="river-backdrop__cup"
        style={{ left: `${x}%`, bottom: `${bottom + 1}%`, width: `calc(${width}px * var(--cup-scale))`, animationDelay: `${-i * 0.27}s` }}
      >
        <Cup />
      </div>
    ))}
    <p className="river-backdrop__madrid">MADRID 2018</p>
    <p className="river-backdrop__shout">¡QUINTEROOOOOOO!</p>
  </div>
);

export { RiverBackdrop };
