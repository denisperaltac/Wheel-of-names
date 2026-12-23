// Fondo animado del cartel del ganador en la rueda de Las Vegas: tragamonedas y fichas

const SYMBOLS = ['7', '🍒', '💎', '🔔', '🍋'];

const SlotMachine = ({ side }) => (
  <div className={`vegas-backdrop__slot vegas-backdrop__slot--${side}`}>
    <div className="vegas-backdrop__slot-top">SLOTS</div>
    <div className="vegas-backdrop__reels">
      {[0, 1, 2].map((reel) => (
        <div key={reel} className="vegas-backdrop__reel">
          <div className="vegas-backdrop__strip" style={{ animationDuration: `${0.7 + reel * 0.25}s` }}>
            {/* dos vueltas iguales para que el giro no tenga cortes */}
            {[...SYMBOLS, ...SYMBOLS].map((symbol, i) => (
              <span key={i}>{symbol}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
    <div className="vegas-backdrop__tray" />
    <div className="vegas-backdrop__lever" />
  </div>
);

const CHIPS = [
  { x: 3, color: '#dc2626', delay: 0, seconds: 5 },
  { x: 14, color: '#2563eb', delay: -2.5, seconds: 6.5 },
  { x: 24, color: '#16a34a', delay: -1, seconds: 4.5 },
  { x: 33, color: '#111827', delay: -3.8, seconds: 7 },
  { x: 63, color: '#7c3aed', delay: -0.5, seconds: 6 },
  { x: 72, color: '#dc2626', delay: -3, seconds: 5.5 },
  { x: 83, color: '#16a34a', delay: -4.2, seconds: 6.8 },
  { x: 92, color: '#2563eb', delay: -1.8, seconds: 4.8 },
];

const Chip = ({ color }) => (
  <svg viewBox="0 0 40 40">
    <circle cx="20" cy="20" r="19" fill={color} />
    <circle cx="20" cy="20" r="16" fill="none" stroke="#f8fafc" strokeWidth="5" strokeDasharray="7 9.75" />
    <circle cx="20" cy="20" r="10" fill={color} stroke="#f8fafc" strokeWidth="1.5" />
    <text x="20" y="25" textAnchor="middle" fontSize="14" fill="#f8fafc">♠</text>
  </svg>
);

const VegasBackdrop = () => (
  <div className="vegas-backdrop" aria-hidden="true">
    {CHIPS.map((chip) => (
      <div
        key={chip.x}
        className="vegas-backdrop__chip"
        style={{ left: `${chip.x}%`, animationDuration: `${chip.seconds}s`, animationDelay: `${chip.delay}s` }}
      >
        <Chip color={chip.color} />
      </div>
    ))}
    <SlotMachine side="left" />
    <SlotMachine side="right" />
  </div>
);

export { VegasBackdrop };
