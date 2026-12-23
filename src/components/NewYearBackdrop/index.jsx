// Fiesta de Año Nuevo: fuegos artificiales, papelitos y ciudad. Se usa en la pantalla
// de la rueda (variant="page") y en el cartel del ganador (variant="modal"), que suma el brindis.

const BURSTS = [
  { x: 12, y: 18, size: 230, color: "#f5d76e", delay: 0 },
  { x: 84, y: 14, size: 190, color: "#f472b6", delay: -0.8 },
  { x: 24, y: 52, size: 150, color: "#67e8f9", delay: -1.7 },
  { x: 90, y: 50, size: 240, color: "#a78bfa", delay: -2.3 },
  { x: 66, y: 24, size: 130, color: "#86efac", delay: -1.2 },
  { x: 7, y: 72, size: 140, color: "#fb923c", delay: -2.8 },
];

const RAYS = Array.from({ length: 18 }, (_, i) => i * 20);

const Burst = ({ x, y, size, color, delay }) => (
  <svg
    className="newyear-backdrop__burst"
    viewBox="-100 -100 200 200"
    style={{ left: `${x}%`, top: `${y}%`, width: size, color, animationDelay: `${delay}s` }}
  >
    {RAYS.map((angle, i) => (
      <g key={angle} transform={`rotate(${angle})`}>
        <path d={`M ${i % 2 ? 26 : 40} 0 L ${i % 2 ? 58 : 80} 0`} stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <circle cx={i % 2 ? 70 : 93} cy="0" r={i % 2 ? 2.5 : 4} fill="currentColor" />
      </g>
    ))}
    <circle r="7" fill="#fff" />
  </svg>
);

const CONFETTI = Array.from({ length: 26 }, (_, i) => ({
  x: (i * 37 + 5) % 100,
  delay: -((i * 13) % 70) / 10,
  seconds: 6 + ((i * 7) % 5),
  color: ["#f5d76e", "#d4af37", "#f8fafc", "#f472b6"][i % 4],
}));

// [x, ancho, alto] de cada edificio
const BUILDINGS = [
  [0, 60, 90], [64, 44, 140], [112, 70, 70], [186, 40, 110], [230, 56, 60], [290, 36, 100],
  [330, 80, 46], [414, 46, 80], [464, 60, 55], [528, 42, 120], [574, 66, 76], [644, 38, 150],
  [686, 58, 95], [748, 52, 125],
];

const Skyline = () => (
  <svg className="newyear-backdrop__city" viewBox="0 0 800 160" preserveAspectRatio="none">
    {BUILDINGS.map(([x, w, h]) => (
      <g key={x}>
        <rect x={x} y={160 - h} width={w} height={h} fill="#0a0818" />
        {Array.from({ length: Math.floor((h - 14) / 18) }, (_, row) =>
          Array.from({ length: Math.floor((w - 8) / 14) }, (_, col) =>
            (row * 3 + col * 5 + x) % 4 ? (
              <rect key={`${row}-${col}`} x={x + 8 + col * 14} y={160 - h + 10 + row * 18} width="5" height="7" fill="#f5d76e" opacity="0.7" />
            ) : null,
          ),
        )}
      </g>
    ))}
  </svg>
);

const Glass = ({ side }) => (
  <svg className={`newyear-backdrop__glass newyear-backdrop__glass--${side}`} viewBox="0 0 60 150">
    <path d="M 14 8 L 46 8 L 41 76 Q 30 90 19 76 Z" fill="#fff" fillOpacity="0.15" stroke="#e5e7eb" strokeWidth="2.5" />
    <path d="M 16 28 L 44 28 L 41 76 Q 30 90 19 76 Z" fill="#fbd34d" />
    <g fill="#fff" className="newyear-backdrop__bubbles">
      <circle cx="26" cy="66" r="2.5" />
      <circle cx="34" cy="52" r="2" />
      <circle cx="29" cy="40" r="1.8" />
    </g>
    <path d="M 30 85 L 30 132" stroke="#e5e7eb" strokeWidth="4" />
    <ellipse cx="30" cy="138" rx="17" ry="5" fill="#e5e7eb" />
  </svg>
);

const NewYearBackdrop = ({ variant }) => (
  <div className={`newyear-backdrop newyear-backdrop--${variant}`} aria-hidden="true">
    {BURSTS.map((burst) => (
      <Burst key={`${burst.x}-${burst.y}`} {...burst} />
    ))}
    <Skyline />
    {CONFETTI.map((c, i) => (
      <span
        key={i}
        className="newyear-backdrop__confetti"
        style={{ left: `${c.x}%`, background: c.color, animationDelay: `${c.delay}s`, animationDuration: `${c.seconds}s` }}
      />
    ))}
    {variant === "modal" && (
      <>
        <p className="newyear-backdrop__title">¡Feliz 2027!</p>
        <Glass side="left" />
        <Glass side="right" />
      </>
    )}
  </div>
);

export { NewYearBackdrop };
