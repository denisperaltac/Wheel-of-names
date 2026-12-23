// Salón del trono: cortinados, estandartes, trompetas y lluvia de monedas.
// Se usa en la pantalla de la rueda (variant="page") y en el cartel (variant="modal").

const Banner = ({ side }) => (
  <svg className={`royal-backdrop__banner royal-backdrop__banner--${side}`} viewBox="0 0 60 150">
    <rect x="0" y="0" width="60" height="7" rx="3" fill="#d4af37" />
    <path d="M 7 7 H 53 V 138 L 30 118 L 7 138 Z" fill="#4c1d95" stroke="#d4af37" strokeWidth="3" />
    <path d="M 15 66 L 18 40 L 25 54 L 30 34 L 35 54 L 42 40 L 45 66 Z" fill="#f5d76e" />
    <rect x="15" y="68" width="30" height="6" fill="#f5d76e" />
  </svg>
);

const Trumpet = ({ side }) => (
  <svg className={`royal-backdrop__trumpet royal-backdrop__trumpet--${side}`} viewBox="0 0 160 80">
    <path d="M 4 34 H 112 Q 128 30 150 8 V 72 Q 128 50 112 46 H 4 Z" fill="#d4af37" stroke="#6b4e0c" strokeWidth="3" strokeLinejoin="round" />
    <path d="M 34 46 H 82 V 74 L 58 64 L 34 74 Z" fill="#991b1b" stroke="#f5d76e" strokeWidth="2.5" />
    <path d="M 10 37 H 108" stroke="#fff1b8" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const COINS = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  delay: -((i * 13) % 70) / 10,
  seconds: 5 + ((i * 7) % 4),
}));

const RoyalBackdrop = ({ variant }) => (
  <div className={`royal-backdrop royal-backdrop--${variant}`} aria-hidden="true">
    {COINS.map((c, i) => (
      <span key={i} className="royal-backdrop__coin" style={{ left: `${c.x}%`, animationDelay: `${c.delay}s`, animationDuration: `${c.seconds}s` }} />
    ))}
    <div className="royal-backdrop__curtain royal-backdrop__curtain--left" />
    <div className="royal-backdrop__curtain royal-backdrop__curtain--right" />
    <Banner side="left" />
    <Banner side="right" />
    <Trumpet side="left" />
    <Trumpet side="right" />
    {variant === "modal" && <p className="royal-backdrop__title">¡Larga vida al rey!</p>}
  </div>
);

export { RoyalBackdrop };
