// Fondo animado del cartel del ganador en la rueda gaucha: atardecer en el campo

// Cada pata son dos tramos; se balancean desfasadas para simular el galope
const LEGS = [
  { x: 52, delay: '0s', back: true },
  { x: 62, delay: '-0.1s' },
  { x: 118, delay: '-0.3s', back: true },
  { x: 128, delay: '-0.4s' },
];

const Horse = ({ coat, mane }) => (
  <svg viewBox="0 0 200 150">
    {LEGS.map(({ x, delay, back }) => (
      <g key={x} className="gaucho-backdrop__leg" style={{ animationDelay: delay, transformOrigin: `${x}px 86px` }}>
        <path d={`M ${x} 82 L ${x + 4} 110 L ${x - 2} 136`} fill="none" stroke={coat} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity={back ? 0.75 : 1} />
        <path d={`M ${x - 3} 134 l 2 8`} stroke="#1c1008" strokeWidth="11" strokeLinecap="round" />
      </g>
    ))}
    {/* cola */}
    <path d="M 44 66 C 20 60 14 82 4 100 C 22 94 30 90 46 80 Z" fill={mane} />
    {/* cuerpo, cuello y cabeza (mira a la derecha) */}
    <path d="M 40 74 C 40 56 62 56 80 60 C 100 64 112 62 124 54 C 136 40 146 22 160 18 L 164 6 L 170 18 C 180 26 190 38 196 48 C 194 58 184 58 176 50 L 164 44 C 156 58 154 76 142 88 C 130 98 112 94 90 94 C 66 98 40 94 40 74 Z" fill={coat} />
    {/* crin */}
    <path d="M 162 16 C 146 18 134 34 122 56 C 136 52 138 46 144 40 C 142 50 138 56 134 60 C 148 52 154 34 166 22 Z" fill={mane} />
    <circle cx="172" cy="32" r="2.5" fill="#120a05" />
  </svg>
);

const Windmill = () => (
  <svg className="gaucho-backdrop__windmill" viewBox="0 0 100 180">
    <path d="M 30 180 L 46 50 L 54 50 L 70 180 M 36 134 L 66 150 M 64 134 L 34 150 M 40 100 L 60 112 M 60 100 L 40 112" fill="none" stroke="#2b1608" strokeWidth="4" />
    <g className="gaucho-backdrop__blades">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <path key={a} d="M 50 45 L 43 8 L 57 8 Z" fill="#2b1608" transform={`rotate(${a} 50 45)`} />
      ))}
    </g>
    <circle cx="50" cy="45" r="7" fill="#2b1608" />
  </svg>
);

const GauchoBackdrop = () => (
  <div className="gaucho-backdrop" aria-hidden="true">
    <div className="gaucho-backdrop__sun" />
    <svg className="gaucho-backdrop__hills" viewBox="0 0 800 200" preserveAspectRatio="none">
      <path d="M 0 80 Q 160 30 340 76 T 800 60 L 800 200 L 0 200 Z" fill="#7a4a1e" />
      <path d="M 0 118 Q 240 80 460 112 T 800 108 L 800 200 L 0 200 Z" fill="#4d5a1c" />
      <path d="M 0 160 Q 300 134 800 158 L 800 200 L 0 200 Z" fill="#36420f" />
    </svg>
    <Windmill />
    <div className="gaucho-backdrop__horse gaucho-backdrop__horse--far">
      <Horse coat="#3b2212" mane="#160c05" />
    </div>
    <div className="gaucho-backdrop__horse gaucho-backdrop__horse--near">
      <Horse coat="#8a4b23" mane="#2b1608" />
    </div>
    {/* alambrado */}
    <div className="gaucho-backdrop__fence" />
  </div>
);

export { GauchoBackdrop };
