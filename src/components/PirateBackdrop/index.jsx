// Fondo animado del cartel del ganador en la rueda pirata: luna, barco y olas

// El barco navega hacia la derecha
const Ship = () => (
  <svg viewBox="0 0 200 180">
    {/* mástiles */}
    <path d="M 66 20 L 66 130 M 122 8 L 122 130 M 166 112 L 198 90" stroke="#3d2614" strokeWidth="5" strokeLinecap="round" />
    {/* velas infladas */}
    <path d="M 36 34 Q 66 42 96 34 Q 108 66 96 100 Q 66 108 36 100 Q 48 66 36 34 Z" fill="#e7dcc0" />
    <path d="M 90 22 Q 122 30 154 22 Q 170 60 154 104 Q 122 114 90 104 Q 104 62 90 22 Z" fill="#f3ead2" />
    <path d="M 172 104 L 196 92 L 166 62 Z" fill="#d8ccac" />
    {/* bandera con calavera */}
    <path d="M 122 8 L 86 4 L 90 14 L 84 22 L 122 20 Z" fill="#111" />
    <circle cx="104" cy="12" r="4" fill="#f5f0e6" />
    <path d="M 97 17 L 111 9 M 97 9 L 111 17" stroke="#f5f0e6" strokeWidth="1.5" />
    {/* casco */}
    <path d="M 8 112 L 46 122 L 162 122 L 192 108 Q 178 156 146 164 L 52 164 Q 24 152 8 112 Z" fill="#5c3a1e" stroke="#2b180a" strokeWidth="4" strokeLinejoin="round" />
    <path d="M 18 132 L 182 132 M 30 148 L 168 148" stroke="#2b180a" strokeWidth="2.5" />
    {[58, 84, 110, 136].map((x) => (
      <circle key={x} cx={x} cy="140" r="5" fill="#fbbf24" />
    ))}
  </svg>
);

const Waves = ({ className, fill }) => (
  <svg className={`pirate-backdrop__waves ${className}`} viewBox="0 0 800 60" preserveAspectRatio="none">
    <path
      d="M 0 24 Q 50 2 100 24 T 200 24 T 300 24 T 400 24 T 500 24 T 600 24 T 700 24 T 800 24 L 800 60 L 0 60 Z"
      fill={fill}
    />
  </svg>
);

const PirateBackdrop = () => (
  <div className="pirate-backdrop" aria-hidden="true">
    <div className="pirate-backdrop__moon" />
    <Waves className="pirate-backdrop__waves--back" fill="#14485c" />
    <div className="pirate-backdrop__ship">
      <Ship />
    </div>
    <Waves className="pirate-backdrop__waves--front" fill="#0c3142" />
  </div>
);

export { PirateBackdrop };
