// Fondos de Fórmula 1, Halloween, Playa y Retro. variant="page" va en la pantalla de la rueda
// y variant="modal" en el cartel del ganador, que suma el título.

const range = (n) => Array.from({ length: n }, (_, i) => i);
const scatter = (n, colors) =>
  range(n).map((i) => ({
    x: (i * 37 + 7) % 100,
    y: (i * 53 + 11) % 70,
    delay: -((i * 13) % 70) / 10,
    seconds: 5 + ((i * 7) % 5),
    color: colors[i % colors.length],
  }));

// ---------- Fórmula 1 ----------
const Podium = () => (
  <svg className="season-backdrop__podium" viewBox="0 0 300 100">
    {[[0, 40, 2, "#c0c0c0"], [100, 10, 1, "#d4af37"], [200, 55, 3, "#cd7f32"]].map(([x, y, n, color]) => (
      <g key={n}>
        <rect x={x + 2} y={y} width="96" height={100 - y} fill="#e5e7eb" />
        <rect x={x + 2} y={y} width="96" height="8" fill={color} />
        <text x={x + 50} y={y + 40} textAnchor="middle" fontSize="30" fontWeight="900" fill="#111">{n}</text>
      </g>
    ))}
  </svg>
);

const Car = ({ color, lane, delay }) => (
  <svg className="season-backdrop__car" viewBox="0 0 160 50" style={{ bottom: lane, animationDelay: `${delay}s` }}>
    <path d="M 6 12 H 24 L 30 28 L 62 24 Q 76 8 92 22 L 140 32 L 156 34 V 40 H 10 Z" fill={color} />
    <path d="M 4 6 H 26 V 13 H 4 Z M 138 40 H 158 V 45 H 138 Z" fill={color} />
    <circle cx="36" cy="37" r="12" fill="#09090b" stroke="#71717a" strokeWidth="3" />
    <circle cx="120" cy="38" r="11" fill="#09090b" stroke="#71717a" strokeWidth="3" />
    <circle cx="76" cy="17" r="6" fill="#fde047" />
  </svg>
);

const Formula1 = () => (
  <>
    <div className="season-backdrop__checkers" />
    <div className="season-backdrop__lights">
      {range(5).map((i) => (
        <span key={i} style={{ animationDelay: `${i * 0.6}s` }} />
      ))}
    </div>
    <Car color="#dc2626" lane="30%" delay={0} />
    <Car color="#2563eb" lane="22%" delay={-1.3} />
    <Podium />
    {scatter(22, ["#fef9c3", "#fde68a", "#ffffff"]).map((b, i) => (
      <span key={i} className="season-backdrop__bubble" style={{ left: `${b.x}%`, animationDelay: `${b.delay}s`, animationDuration: `${b.seconds}s` }} />
    ))}
  </>
);

// ---------- Halloween ----------
const Bat = () => (
  <svg viewBox="0 0 100 40">
    <path d="M 50 14 L 54 6 L 57 14 Q 72 2 98 8 Q 86 14 86 28 Q 76 20 68 30 Q 62 22 56 34 Q 50 28 44 34 Q 38 22 32 30 Q 24 20 14 28 Q 14 14 2 8 Q 28 2 43 14 L 46 6 Z" fill="#09090b" stroke="#a855f7" strokeWidth="1.2" />
  </svg>
);

const Pumpkin = ({ x, size }) => (
  <svg className="season-backdrop__pumpkin" viewBox="0 0 100 90" style={{ left: `${x}%`, width: `clamp(${size * 0.6}px, ${size / 7}%, ${size}px)` }}>
    <path d="M 46 18 Q 44 6 56 2 L 60 7 Q 52 10 54 18 Z" fill="#3f6212" />
    <ellipse cx="50" cy="52" rx="46" ry="36" fill="#ea580c" />
    <ellipse cx="50" cy="52" rx="24" ry="36" fill="none" stroke="#9a3412" strokeWidth="3" />
    <path d="M 26 46 L 34 34 L 42 46 Z M 58 46 L 66 34 L 74 46 Z M 24 62 L 36 66 L 42 60 L 50 68 L 58 60 L 64 66 L 76 62 Q 66 82 50 80 Q 34 82 24 62 Z" fill="#fde047" />
  </svg>
);

const Halloween = () => (
  <>
    <div className="season-backdrop__fullmoon" />
    {[[12, 0, 58], [20, -3, 40], [34, -6, 46], [8, -9, 34]].map(([y, delay, size]) => (
      <div key={y} className="season-backdrop__bat" style={{ top: `${y}%`, width: size * 1.6, animationDelay: `${delay}s` }}>
        <Bat />
      </div>
    ))}
    <div className="season-backdrop__fog" />
    <Pumpkin x={1} size={130} />
    <Pumpkin x={17} size={80} />
    <Pumpkin x={70} size={85} />
    <Pumpkin x={81} size={140} />
  </>
);

// ---------- Playa ----------
const Palm = ({ side }) => (
  <svg className={`season-backdrop__palm season-backdrop__palm--${side}`} viewBox="0 0 120 220">
    <path d="M 46 220 Q 56 130 70 62 L 82 64 Q 68 140 66 220 Z" fill="#92400e" />
    <g fill="#15803d">
      <path d="M 76 62 Q 30 20 0 62 Q 36 48 76 66 Z M 76 62 Q 50 0 12 8 Q 52 24 72 66 Z M 76 62 Q 90 0 120 6 Q 90 24 80 66 Z M 76 62 Q 118 34 120 90 Q 104 62 76 68 Z" />
    </g>
    <circle cx="70" cy="68" r="8" fill="#78350f" />
    <circle cx="84" cy="70" r="8" fill="#78350f" />
  </svg>
);

const Playa = () => (
  <>
    <div className="season-backdrop__beachsun" />
    <div className="season-backdrop__sea" />
    <div className="season-backdrop__sand" />
    <Palm side="left" />
    <Palm side="right" />
    <svg className="season-backdrop__umbrella" viewBox="0 0 100 100">
      <path d="M 50 40 L 62 98" stroke="#e5e7eb" strokeWidth="4" />
      <path d="M 6 44 Q 40 -8 94 30 Q 80 28 72 36 Q 62 30 50 40 Q 40 32 28 42 Q 20 36 6 44 Z" fill="#ef4444" />
      <path d="M 28 42 Q 34 18 52 16 Q 44 26 50 40 Q 40 32 28 42 Z" fill="#fff" />
    </svg>
    <div className="season-backdrop__ball" />
  </>
);

// ---------- Retro 8 bits ----------
// cada letra es un pixel
const INVADER = ["..x.....x..", "...x...x...", "..xxxxxxx..", ".xx.xxx.xx.", "xxxxxxxxxxx", "x.xxxxxxx.x", "x.x.....x.x", "...xx.xx..."];
const HEART = [".xx.xx.", "xxxxxxx", "xxxxxxx", ".xxxxx.", "..xxx..", "...x..."];
const COIN = ["..xx..", ".xxxx.", "xx..xx", "xx..xx", ".xxxx.", "..xx.."];

const Sprite = ({ map, color }) => (
  <svg viewBox={`0 0 ${map[0].length} ${map.length}`} shapeRendering="crispEdges">
    {map.flatMap((row, y) => [...row].map((cell, x) => (cell === "x" ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={color} /> : null)))}
  </svg>
);

const SPRITES = [
  [INVADER, "#4ade80", 8, 20, 64], [INVADER, "#f472b6", 84, 14, 52], [INVADER, "#38bdf8", 76, 58, 44],
  [HEART, "#ef4444", 12, 48, 36], [HEART, "#ef4444", 90, 38, 30], [COIN, "#fde047", 22, 68, 34], [COIN, "#fde047", 68, 24, 30],
];

const Retro = () => (
  <>
    {scatter(30, ["#fff", "#38bdf8", "#f472b6"]).map((s, i) => (
      <span key={i} className="season-backdrop__star" style={{ left: `${s.x}%`, top: `${s.y}%`, background: s.color, animationDelay: `${s.delay}s` }} />
    ))}
    {SPRITES.map(([map, color, x, y, size], i) => (
      <div key={i} className="season-backdrop__sprite" style={{ left: `${x}%`, top: `${y}%`, width: size, animationDelay: `${-i * 0.4}s` }}>
        <Sprite map={map} color={color} />
      </div>
    ))}
    <div className="season-backdrop__ground" />
    <div className="season-backdrop__scanlines" />
  </>
);

const THEMES = {
  formula1: { scene: Formula1, title: "¡Luces fuera!" },
  halloween: { scene: Halloween, title: "¿Truco o trato?" },
  playa: { scene: Playa, title: "¡Modo vacaciones!" },
  retro: { scene: Retro, title: "PLAYER 1 · ¡A JUGAR!" },
};

const SeasonBackdrop = ({ theme, variant }) => {
  const current = THEMES[theme];
  if (!current) return null;
  const Scene = current.scene;
  return (
    <div className={`season-backdrop season-backdrop--${theme} season-backdrop--${variant}`} aria-hidden="true">
      <Scene />
      {variant === "modal" && <p className="season-backdrop__title">{current.title}</p>}
    </div>
  );
};

const SEASON_THEMES = Object.keys(THEMES);

export { SeasonBackdrop, SEASON_THEMES };
