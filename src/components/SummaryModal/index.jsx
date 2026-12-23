import { useState } from 'react';

const SHOVEL_ALLERGY_SECONDS = 10;

const formatDuration = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

const getStatus = (turn) => {
  if (turn.promoted) return { label: '🍾 Ascendido a Cliente', tone: 'bad' };
  if (turn.over > 0) return { label: `✉️ Se pasó ${formatDuration(turn.over)}`, tone: 'warn' };
  if (turn.seconds < SHOVEL_ALLERGY_SECONDS) return { label: '⛏️ Alérgico a la Pala', tone: 'warn' };
  return { label: '✅ A tiempo', tone: 'ok' };
};

const getStats = (turns) => {
  const total = turns.reduce((sum, t) => sum + t.seconds, 0);
  const sorted = [...turns].sort((a, b) => b.seconds - a.seconds);
  return {
    total,
    average: Math.round(total / turns.length),
    longest: sorted[0],
    shortest: sorted[sorted.length - 1],
  };
};

const toText = (turns) => {
  const { total, average } = getStats(turns);
  const rows = turns.map((t, i) => `${i + 1}. ${t.name} — ${formatDuration(t.seconds)} — ${getStatus(t).label}`);
  return [`Resumen de la daily (${new Date().toLocaleDateString('es-AR')})`, ...rows, `Total: ${formatDuration(total)} · Promedio: ${formatDuration(average)}`].join('\n');
};

const SummaryModal = ({ turns, onClear, onClose }) => {
  const [copied, setCopied] = useState(false);
  const stats = turns.length ? getStats(turns) : null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(toText(turns));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="summary-modal__overlay">
      <div className="summary-modal" role="dialog" aria-modal="true" aria-label="Resumen de la daily">
        <div className="summary-modal__header">
          <h2 className="summary-modal__title">📋 Resumen de la daily</h2>
          <button type="button" className="summary-modal__close" onClick={onClose} aria-label="Cerrar">×</button>
        </div>

        {!stats ? (
          <p className="summary-modal__empty">Todavía no habló nadie hoy.</p>
        ) : (
          <>
            <div className="summary-modal__stats">
              <div><span>Total</span><strong>{formatDuration(stats.total)}</strong></div>
              <div><span>Promedio</span><strong>{formatDuration(stats.average)}</strong></div>
              <div><span>🗣️ Más charlatán</span><strong>{stats.longest.name}</strong></div>
              <div><span>⚡ Más breve</span><strong>{stats.shortest.name}</strong></div>
            </div>
            <ol className="summary-modal__list">
              {turns.map((turn, i) => {
                const status = getStatus(turn);
                return (
                  <li key={`${turn.name}-${i}`} className="summary-modal__row">
                    <span className="summary-modal__order">{i + 1}</span>
                    <span className="summary-modal__name">{turn.name}</span>
                    <span className="summary-modal__time">{formatDuration(turn.seconds)}</span>
                    <span className={`summary-modal__status summary-modal__status--${status.tone}`}>{status.label}</span>
                  </li>
                );
              })}
            </ol>
            <div className="summary-modal__actions">
              <button type="button" onClick={handleCopy}>{copied ? '¡Copiado!' : 'Copiar resumen'}</button>
              <button type="button" className="summary-modal__clear" onClick={onClear}>Borrar</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export { SummaryModal };
