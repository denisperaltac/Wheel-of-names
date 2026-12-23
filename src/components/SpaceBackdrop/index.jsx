// Fondo animado del cartel del ganador en la rueda espacial: planetas y naves

const RingedPlanet = () => (
  <svg className="space-backdrop__planet space-backdrop__planet--ringed" viewBox="0 0 200 140">
    <defs>
      <linearGradient id="space-ringed" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stopColor="#fde68a" />
        <stop offset="0.5" stopColor="#f59e0b" />
        <stop offset="1" stopColor="#7c2d12" />
      </linearGradient>
    </defs>
    <g transform="rotate(-18 100 70)">
      {/* mitad de atrás del anillo, planeta y mitad de adelante */}
      <path d="M 12 70 A 88 24 0 0 1 188 70" fill="none" stroke="#d6b98c" strokeWidth="9" opacity="0.7" />
      <circle cx="100" cy="70" r="46" fill="url(#space-ringed)" />
      <path d="M 58 52 Q 100 66 142 52 M 56 78 Q 100 96 146 76" fill="none" stroke="#fff7ed" strokeOpacity="0.35" strokeWidth="6" />
      <path d="M 12 70 A 88 24 0 0 0 188 70" fill="none" stroke="#f3dfb8" strokeWidth="9" />
    </g>
  </svg>
);

const EarthPlanet = () => (
  <svg className="space-backdrop__planet space-backdrop__planet--earth" viewBox="0 0 100 100">
    <defs>
      <radialGradient id="space-shadow" cx="35%" cy="30%" r="75%">
        <stop offset="0.5" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity="0.65" />
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="46" fill="#2563eb" />
    <path d="M 18 28 Q 34 12 48 22 Q 56 34 42 40 Q 40 54 28 50 Q 12 44 18 28 Z M 56 52 Q 74 44 86 56 Q 84 78 66 86 Q 58 76 62 68 Q 50 62 56 52 Z" fill="#22c55e" />
    <path d="M 14 62 Q 30 58 44 66 M 52 30 Q 68 24 82 32" fill="none" stroke="#fff" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />
    <circle cx="50" cy="50" r="46" fill="url(#space-shadow)" />
  </svg>
);

// Las naves miran hacia la derecha
const Rocket = () => (
  <svg viewBox="0 0 120 50">
    <path d="M 26 17 L 2 25 L 26 33 Z" fill="#f97316" />
    <path d="M 26 21 L 12 25 L 26 29 Z" fill="#fde047" />
    <path d="M 34 14 L 24 2 L 56 12 Z M 34 36 L 24 48 L 56 38 Z" fill="#dc2626" />
    <path d="M 24 14 L 78 11 Q 104 14 116 25 Q 104 36 78 39 L 24 36 Z" fill="#e5e7eb" />
    <circle cx="74" cy="25" r="8" fill="#38bdf8" stroke="#475569" strokeWidth="3" />
  </svg>
);

const Saucer = () => (
  <svg viewBox="0 0 120 60">
    <path d="M 36 30 Q 38 4 60 4 Q 82 4 84 30 Z" fill="#7dd3fc" opacity="0.85" />
    <ellipse cx="60" cy="36" rx="56" ry="15" fill="#94a3b8" />
    <ellipse cx="60" cy="32" rx="40" ry="8" fill="#cbd5e1" />
    {[20, 40, 60, 80, 100].map((x) => (
      <circle key={x} cx={x} cy="40" r="3.5" fill="#fde047" />
    ))}
  </svg>
);

const Fighter = () => (
  <svg viewBox="0 0 120 60">
    <path d="M 22 24 L 0 30 L 22 36 Z" fill="#22d3ee" />
    <path d="M 36 26 L 20 2 L 48 4 L 78 26 Z M 36 34 L 20 58 L 48 56 L 78 34 Z" fill="#6d28d9" />
    <path d="M 20 22 L 76 22 L 118 30 L 76 38 L 20 38 Z" fill="#a78bfa" />
    <path d="M 70 24 L 92 28 L 70 30 Z" fill="#e0f2fe" />
  </svg>
);

const SpaceBackdrop = () => (
  <div className="space-backdrop" aria-hidden="true">
    <RingedPlanet />
    <EarthPlanet />
    <div className="space-backdrop__ship space-backdrop__ship--rocket"><Rocket /></div>
    <div className="space-backdrop__ship space-backdrop__ship--saucer"><Saucer /></div>
    <div className="space-backdrop__ship space-backdrop__ship--fighter"><Fighter /></div>
  </div>
);

export { SpaceBackdrop };
