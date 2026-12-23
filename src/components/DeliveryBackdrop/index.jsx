// Fondo animado del cartel del ganador en la rueda de Mercado Libre: reparto en moto

// La moto y las cajas comparten el ciclo para que cada caja salga del canasto
const RIDE_SECONDS = 9;
const BIKE_START = -30; // % del ancho del cartel
const BIKE_END = 110;
const BASKET_OFFSET = 3; // % entre el borde izquierdo de la moto y el canasto

const PARCELS = [8, 22, 36, 64, 78, 90];

const dropDelay = (x) => ((x - BASKET_OFFSET - BIKE_START) / (BIKE_END - BIKE_START)) * RIDE_SECONDS;

const Wheel = ({ cx }) => (
  <g className="delivery-backdrop__wheel" style={{ transformOrigin: `${cx}px 108px` }}>
    <circle cx={cx} cy="108" r="22" fill="none" stroke="#111827" strokeWidth="9" />
    <path d={`M ${cx - 17} 108 L ${cx + 17} 108 M ${cx} 91 L ${cx} 125`} stroke="#9ca3af" strokeWidth="3" />
    <circle cx={cx} cy="108" r="5" fill="#9ca3af" />
  </g>
);

// Mira hacia la derecha
const Courier = () => (
  <svg viewBox="0 0 200 135">
    <Wheel cx={48} />
    <Wheel cx={164} />
    {/* moto */}
    <path d="M 40 94 L 76 72 L 112 80 L 132 96 L 146 62 L 158 58 L 172 92 L 150 92 L 138 108 L 80 108 Z" fill="#e5e7eb" stroke="#111827" strokeWidth="3" />
    <path d="M 150 62 L 144 44 L 156 42" fill="none" stroke="#111827" strokeWidth="5" strokeLinecap="round" />
    <circle cx="160" cy="62" r="6" fill="#fde047" />
    {/* repartidor */}
    <path d="M 92 78 L 120 80 L 126 108" fill="none" stroke="#1f2937" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 92 76 L 108 42" stroke="#ffe600" strokeWidth="22" strokeLinecap="round" />
    <path d="M 108 48 L 128 62 L 146 46" fill="none" stroke="#ffe600" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="116" cy="24" r="14" fill="#f2c29b" />
    <path d="M 100 24 Q 100 4 118 6 Q 134 8 134 22 L 116 22 L 110 34 Q 102 32 100 24 Z" fill="#ffe600" stroke="#2d3277" strokeWidth="3" />
    {/* canasto amarillo */}
    <path d="M 26 38 L 80 38 L 76 82 L 30 82 Z" fill="#ffe600" stroke="#c9a900" strokeWidth="3" strokeLinejoin="round" />
    <path d="M 30 52 L 76 52 M 31 66 L 75 66 M 44 40 L 45 80 M 62 40 L 61 80" stroke="#c9a900" strokeWidth="2.5" />
    <path d="M 34 38 L 36 24 L 58 24 L 58 38 M 58 38 L 60 28 L 74 28 L 74 38" fill="#c8955c" stroke="#8a5a2b" strokeWidth="2.5" />
  </svg>
);

const Parcel = () => (
  <svg viewBox="0 0 40 34">
    <rect x="2" y="4" width="36" height="28" rx="2" fill="#c8955c" stroke="#8a5a2b" strokeWidth="2" />
    <rect x="15" y="4" width="10" height="28" fill="#ffe600" />
  </svg>
);

const DeliveryBackdrop = () => (
  <div className="delivery-backdrop" aria-hidden="true">
    <div className="delivery-backdrop__city" />
    <div className="delivery-backdrop__road" />
    {PARCELS.map((x) => (
      <div
        key={x}
        className="delivery-backdrop__parcel"
        style={{ left: `${x}%`, animationDuration: `${RIDE_SECONDS}s`, animationDelay: `${dropDelay(x)}s` }}
      >
        <Parcel />
      </div>
    ))}
    <div className="delivery-backdrop__bike" style={{ animationDuration: `${RIDE_SECONDS}s` }}>
      <Courier />
    </div>
  </div>
);

export { DeliveryBackdrop };
