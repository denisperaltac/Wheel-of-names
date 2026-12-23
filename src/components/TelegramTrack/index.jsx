// El cartero corre con el telegrama hasta la casa; al llegar se abre la puerta y lo entrega

const House = () => (
  <svg className="telegram-track__house" viewBox="0 0 80 80">
    <path d="M 58 14 L 68 14 L 68 34 L 58 26 Z" fill="#7c2d12" />
    <path d="M 2 40 L 40 8 L 78 40 Z" fill="#b91c1c" stroke="#450a0a" strokeWidth="3" strokeLinejoin="round" />
    <rect x="12" y="40" width="56" height="36" fill="#fde9c8" stroke="#7c2d12" strokeWidth="3" />
    <rect x="18" y="48" width="14" height="13" rx="1" fill="#fde047" stroke="#7c2d12" strokeWidth="2.5" />
    {/* vano iluminado y hoja de la puerta, que gira al entregar */}
    <rect x="42" y="50" width="18" height="26" fill="#fbbf24" />
    <g className="telegram-track__door">
      <rect x="42" y="50" width="18" height="26" fill="#7c3f12" />
      <circle cx="56" cy="64" r="2" fill="#fde047" />
    </g>
  </svg>
);

// progress va de 0 (sale) a 1 (llega a la puerta)
const TelegramTrack = ({ progress, delivered, secondsLeft }) => (
  <div
    className={`telegram-track${delivered ? " telegram-track--delivered" : ""}${progress > 0.75 && !delivered ? " telegram-track--close" : ""}`}
    style={{ "--progress": progress }}
  >
    <span className="telegram-track__label" aria-live="polite">
      {delivered ? "¡Telegrama entregado!" : `El telegrama llega en ${secondsLeft} s`}
    </span>
    <div className="telegram-track__road">
      <div className="telegram-track__trail" />
    </div>
    <div className="telegram-track__runner">
      <div className="telegram-track__dust">
        <span />
        <span />
        <span />
      </div>
      <img src="/Cartero.png" alt="Cartero" />
    </div>
    <House />
    {delivered && <img className="telegram-track__letter" src="/Telegrama.png" alt="Telegrama" />}
  </div>
);

export { TelegramTrack };
