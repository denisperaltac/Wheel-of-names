// Fondo animado del cartel del ganador en la rueda de Argentina: el 10 patea al arco

// Caricatura vista de costado, mirando a la derecha
const Player = () => (
  <svg viewBox="0 0 130 180">
    {/* brazo de atrás */}
    <path d="M 58 68 L 30 78 L 22 64" fill="none" stroke="#d99b73" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    {/* pierna de apoyo */}
    <path d="M 58 118 L 62 144 L 58 166" fill="none" stroke="#d99b73" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 60 148 L 58 166" stroke="#f8fafc" strokeWidth="13" />
    <path d="M 54 170 L 72 170" stroke="#111827" strokeWidth="10" strokeLinecap="round" />
    {/* pierna que patea */}
    <g className="football-backdrop__kick">
      <path d="M 64 116 L 74 142 L 76 164" fill="none" stroke="#e8ac82" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 75 146 L 76 164" stroke="#f8fafc" strokeWidth="13" />
      <path d="M 74 169 L 92 166" stroke="#fbbf24" strokeWidth="11" strokeLinecap="round" />
    </g>
    {/* pantalón */}
    <path d="M 44 102 L 78 102 L 84 128 L 66 130 L 62 118 L 56 130 L 42 126 Z" fill="#111827" />
    {/* camiseta a rayas */}
    <path d="M 46 58 Q 62 48 78 58 L 80 106 L 44 106 Z" fill="#75aadb" />
    <path d="M 53 55 L 52 106 M 71 55 L 72 106" stroke="#f8fafc" strokeWidth="8" />
    <text x="62" y="90" textAnchor="middle" fontFamily="Impact, 'Arial Black', sans-serif" fontSize="24" fill="#111827" stroke="#f8fafc" strokeWidth="3" paintOrder="stroke">10</text>
    {/* cabeza, pelo y barba */}
    <circle cx="66" cy="34" r="18" fill="#e8ac82" />
    <path d="M 48 36 Q 42 10 66 12 Q 86 10 86 28 Q 72 20 60 26 Q 58 34 48 36 Z" fill="#5b3a1e" />
    <path d="M 60 38 Q 64 58 80 50 Q 86 46 84 36 Q 76 46 68 40 Z" fill="#8a5a2b" />
    <circle cx="76" cy="31" r="2.5" fill="#1c1008" />
    {/* brazo de adelante */}
    <path d="M 70 68 L 92 82 L 106 72" fill="none" stroke="#e8ac82" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 68 66 L 80 74" stroke="#75aadb" strokeWidth="13" strokeLinecap="round" />
  </svg>
);

const Ball = () => (
  <svg viewBox="0 0 40 40">
    <circle cx="20" cy="20" r="18" fill="#f8fafc" stroke="#111827" strokeWidth="2" />
    <path d="M 20 12 L 28 18 L 25 27 L 15 27 L 12 18 Z" fill="#111827" />
    <path d="M 20 12 L 20 2 M 28 18 L 37 15 M 25 27 L 31 35 M 15 27 L 9 35 M 12 18 L 3 15" stroke="#111827" strokeWidth="2" />
  </svg>
);

const Goal = () => (
  <svg className="football-backdrop__goal" viewBox="0 0 110 90" preserveAspectRatio="none">
    <path d="M 0 22 L 110 22 M 0 38 L 110 38 M 0 54 L 110 54 M 0 70 L 110 70 M 22 6 L 22 90 M 44 6 L 44 90 M 66 6 L 66 90 M 88 6 L 88 90" stroke="#fff" strokeOpacity="0.35" strokeWidth="1" />
    <path d="M 3 90 L 3 6 L 107 6 L 107 90" fill="none" stroke="#f8fafc" strokeWidth="6" />
  </svg>
);

const FootballBackdrop = () => (
  <div className="football-backdrop" aria-hidden="true">
    <div className="football-backdrop__lights" />
    <div className="football-backdrop__crowd" />
    <div className="football-backdrop__pitch" />
    <Goal />
    <div className="football-backdrop__player">
      <Player />
    </div>
    <div className="football-backdrop__ball">
      <Ball />
    </div>
    <span className="football-backdrop__shout">¡GOOOL!</span>
  </div>
);

export { FootballBackdrop };
