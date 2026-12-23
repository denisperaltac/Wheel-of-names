// El quincho: guirnalda de luces, parrilla con fuego y humo. Se usa en la pantalla de la
// rueda (variant="page") y en el cartel del ganador (variant="modal"), que suma el cartelito.

const LIGHTS = Array.from({ length: 15 }, (_, i) => ({
  x: 25 + i * 54,
  y: 16 + Math.sin(((i % 5) + 0.5) * (Math.PI / 5)) * 26,
  color: ["#fde047", "#fb923c", "#f87171", "#fef9c3"][i % 4],
}));

const Garland = () => (
  <svg className="asado-backdrop__garland" viewBox="0 0 800 70" preserveAspectRatio="none">
    <path d="M 0 8 Q 135 76 270 8 Q 405 76 540 8 Q 675 76 800 8" fill="none" stroke="#1c1917" strokeWidth="3" />
    {LIGHTS.map(({ x, y, color }, i) => (
      <ellipse key={x} className="asado-backdrop__bulb" cx={x} cy={y + 6} rx="6" ry="9" fill={color} style={{ animationDelay: `${-i * 0.23}s` }} />
    ))}
  </svg>
);

const Chorizo = ({ x }) => (
  <g transform={`translate(${x} 34) rotate(-14)`}>
    <rect x="0" y="0" width="70" height="24" rx="12" fill="#9a3412" stroke="#431407" strokeWidth="3" />
    <path d="M 18 4 L 26 20 M 36 4 L 44 20 M 54 4 L 62 20" stroke="#431407" strokeWidth="3" />
    <path d="M 10 6 L 50 6" stroke="#fdba74" strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
  </g>
);

const Steak = ({ x }) => (
  <g transform={`translate(${x} 26)`}>
    <path d="M 6 16 Q 14 -2 44 4 Q 84 2 88 22 Q 84 42 50 38 Q 4 44 6 16 Z" fill="#7f1d1d" stroke="#fde68a" strokeWidth="4" />
    <path d="M 22 12 L 40 32 M 40 10 L 58 30 M 58 12 L 72 28" stroke="#1c1917" strokeOpacity="0.6" strokeWidth="4" strokeLinecap="round" />
  </g>
);

const Grill = () => (
  <svg className="asado-backdrop__grill" viewBox="0 0 800 90" preserveAspectRatio="xMidYMid slice">
    <rect x="0" y="60" width="800" height="9" fill="#52525b" />
    {Array.from({ length: 33 }, (_, i) => (
      <rect key={i} x={i * 25} y="54" width="5" height="36" fill="#3f3f46" />
    ))}
    <Chorizo x={30} />
    <Steak x={130} />
    <Chorizo x={250} />
    <Chorizo x={345} />
    <Steak x={450} />
    <Chorizo x={570} />
    <Steak x={670} />
  </svg>
);

const FLAMES = Array.from({ length: 18 }, (_, i) => ({ x: i * 5.8 - 1, height: 40 + ((i * 29) % 45), delay: -((i * 7) % 10) / 10 }));
const SMOKE = [8, 24, 41, 58, 76, 92];

const AsadoBackdrop = ({ variant }) => (
  <div className={`asado-backdrop asado-backdrop--${variant}`} aria-hidden="true">
    <div className="asado-backdrop__wall" />
    <Garland />
    {SMOKE.map((x, i) => (
      <span key={x} className="asado-backdrop__smoke" style={{ left: `${x}%`, animationDelay: `${-i * 1.1}s` }} />
    ))}
    <div className="asado-backdrop__fire">
      {FLAMES.map(({ x, height, delay }) => (
        <span key={x} style={{ left: `${x}%`, height: `${height}%`, animationDelay: `${delay}s` }} />
      ))}
    </div>
    <Grill />
    {variant === "modal" && <p className="asado-backdrop__title">¡Un aplauso para el asador!</p>}
  </div>
);

export { AsadoBackdrop };
