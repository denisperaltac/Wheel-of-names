// Fondos de Game of Thrones. En la pantalla de la rueda (variant="page") se ve la noche del
// Norte; en el cartel (variant="modal") cambia según la casa que salga (house).

const Dragon = ({ eye }) => (
  <svg className="thrones-backdrop__dragon" viewBox="0 0 200 90">
    <g fill="#05070a">
      <path d="M 20 52 Q 60 40 96 46 Q 120 36 150 30 L 176 20 L 196 28 L 178 32 L 188 40 L 164 40 Q 140 56 112 58 Q 70 62 44 58 L 4 72 L 2 62 L 20 52 Z" />
      <path className="thrones-backdrop__wing" d="M 92 48 L 62 2 Q 80 16 86 14 Q 92 28 104 24 Q 108 36 124 34 L 128 48 Z" />
    </g>
    <circle cx="178" cy="26" r="2.6" fill={eye} />
  </svg>
);

const Castle = ({ stone, light }) => (
  <svg className="thrones-backdrop__castle" viewBox="0 0 800 150" preserveAspectRatio="none">
    <path
      d="M 0 150 V 50 H 20 V 62 H 40 V 50 H 60 V 62 H 80 V 50 H 100 V 100 H 180 V 70 L 210 30 L 240 70 V 110 H 560 V 70 L 590 30 L 620 70 V 100 H 700 V 50 H 720 V 62 H 740 V 50 H 760 V 62 H 780 V 50 H 800 V 150 Z"
      fill={stone}
    />
    {[30, 75, 210, 590, 725, 775].map((x) => (
      <rect key={x} x={x - 4} y="84" width="8" height="14" rx="4" fill={light} className="thrones-backdrop__window" />
    ))}
  </svg>
);

// estandarte con la cabeza de un león
const LionBanner = ({ side }) => (
  <svg className={`thrones-backdrop__banner thrones-backdrop__banner--${side}`} viewBox="0 0 100 170">
    <rect width="100" height="8" rx="4" fill="#d4af37" />
    <path d="M 8 8 H 92 V 158 L 50 136 L 8 158 Z" fill="#9b111e" stroke="#d4af37" strokeWidth="4" />
    <g transform="translate(50 70)">
      <path
        d={`M ${Array.from({ length: 28 }, (_, i) => {
          const r = i % 2 ? 24 : 36;
          const a = (i * Math.PI) / 14;
          return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
        }).join(" L ")} Z`}
        fill="#d4af37"
      />
      <circle cx="-13" cy="-18" r="6" fill="#f5d76e" />
      <circle cx="13" cy="-18" r="6" fill="#f5d76e" />
      <path d="M -18 -14 Q 0 -26 18 -14 Q 20 8 8 20 Q 0 26 -8 20 Q -20 8 -18 -14 Z" fill="#f5d76e" />
      <path d="M -12 -7 L -5 -4 M 12 -7 L 5 -4" stroke="#5c0a0f" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M -5 4 H 5 L 0 10 Z M 0 10 V 15 M -8 17 Q 0 12 8 17" fill="#5c0a0f" stroke="#5c0a0f" strokeWidth="2" />
    </g>
  </svg>
);

// lobo huargo aullando sobre una roca
const Wolf = () => (
  <svg className="thrones-backdrop__wolf" viewBox="0 0 160 170">
    <path d="M 0 170 L 18 140 L 52 130 L 120 134 L 160 170 Z" fill="#11161c" />
    <path
      d="M 44 136 L 50 112 Q 44 92 62 78 Q 78 66 84 50 L 92 36 L 86 20 L 100 28 L 118 4 L 124 8 L 112 28 L 116 34 L 108 40 Q 108 62 104 76 Q 112 96 104 112 L 108 134 L 96 135 L 92 110 L 80 106 Q 76 118 86 128 L 90 135 L 70 135 Q 56 122 58 108 L 54 136 Z M 50 118 Q 20 126 10 104 Q 28 112 48 98 Z"
      fill="#05070a"
      stroke="#c8c8c8"
      strokeOpacity="0.45"
      strokeWidth="1.5"
    />
  </svg>
);

const Pines = () => (
  <svg className="thrones-backdrop__pines" viewBox="0 0 800 150" preserveAspectRatio="none">
    {Array.from({ length: 27 }, (_, i) => {
      const x = i * 31 - 10;
      const h = 60 + ((i * 47) % 80);
      return <path key={i} d={`M ${x} 150 L ${x + 22} ${150 - h} L ${x + 44} 150 Z`} fill={i % 2 ? "#0b1015" : "#151d26"} />;
    })}
  </svg>
);

// picos de hielo y ojos azules que se asoman en la oscuridad
const IceSpikes = () => (
  <svg className="thrones-backdrop__ice" viewBox="0 0 800 150" preserveAspectRatio="none">
    <path
      d={`M 0 150 ${Array.from({ length: 21 }, (_, i) => `L ${i * 40} 120 L ${i * 40 + 20} ${20 + ((i * 53) % 80)}`).join(" ")} L 800 150 Z`}
      fill="#a8c8e8"
      fillOpacity="0.55"
      stroke="#e8f4fc"
      strokeWidth="2"
    />
  </svg>
);

// [x %, desde abajo %]
const EYES = [[8, 34], [22, 24], [76, 28], [90, 40], [63, 20]];

const FLAKES = Array.from({ length: 34 }, (_, i) => ({
  x: (i * 37 + 7) % 100,
  size: 3 + (i % 4),
  delay: -((i * 13) % 110) / 10,
  seconds: 8 + ((i * 7) % 6),
}));

const Snow = ({ fast }) =>
  FLAKES.map((f, i) => (
    <span
      key={i}
      className="thrones-backdrop__flake"
      style={{
        left: `${f.x}%`,
        width: f.size,
        height: f.size,
        animationDelay: `${f.delay}s`,
        animationDuration: `${fast ? f.seconds / 2.5 : f.seconds}s`,
      }}
    />
  ));

const HOUSES = {
  lannister: {
    title: "Un Lannister siempre paga sus deudas",
    scene: () => (
      <>
        <div className="thrones-backdrop__sun" />
        <Castle stone="#2a0508" light="#fde68a" />
        <LionBanner side="left" />
        <LionBanner side="right" />
        {FLAKES.slice(0, 20).map((f, i) => (
          <span
            key={i}
            className="thrones-backdrop__coin"
            style={{ left: `${f.x}%`, animationDelay: `${f.delay}s`, animationDuration: `${f.seconds * 0.7}s` }}
          />
        ))}
      </>
    ),
  },
  stark: {
    title: "El Norte recuerda",
    scene: () => (
      <>
        <div className="thrones-backdrop__moon" />
        <Pines />
        <Wolf />
        <Snow />
      </>
    ),
  },
  whitewalker: {
    title: "Llega la larga noche",
    scene: () => (
      <>
        <div className="thrones-backdrop__aurora" />
        <Dragon eye="#38bdf8" />
        <IceSpikes />
        {EYES.map(([x, bottom], i) => (
          <span
            key={x}
            className="thrones-backdrop__eyes"
            style={{ left: `${x}%`, bottom: `${bottom}%`, animationDelay: `${-i * 0.9}s` }}
          />
        ))}
        <Snow fast />
      </>
    ),
  },
};

const North = () => (
  <>
    <div className="thrones-backdrop__moon" />
    <Dragon eye="#f97316" />
    <Castle stone="#05070a" light="#f59e0b" />
    <Snow />
  </>
);

const ThronesBackdrop = ({ variant, house }) => {
  const theme = HOUSES[house];
  return (
    <div className={`thrones-backdrop thrones-backdrop--${variant} thrones-backdrop--${house ?? "north"}`} aria-hidden="true">
      {theme ? theme.scene() : <North />}
      {variant === "modal" && <p className="thrones-backdrop__title">{theme?.title ?? "Se acerca el invierno"}</p>}
    </div>
  );
};

export { ThronesBackdrop };
