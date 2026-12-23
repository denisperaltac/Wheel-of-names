// El taller de Claude: destellos que giran, pedacitos de código que suben y una terminal.
// Se usa en la pantalla de la rueda (variant="page") y en el cartel (variant="modal").

// [x %, y %, tamaño px, color]
const SPARKS = [
  [9, 22, 90, "#d97757"], [88, 17, 120, "#d97757"], [17, 56, 46, "#e8dbc5"],
  [85, 55, 60, "#c9b99a"], [72, 30, 34, "#e8dbc5"], [6, 80, 66, "#d97757"], [93, 82, 44, "#d97757"],
];

const RAYS = Array.from({ length: 11 }, (_, i) => (i * 360) / 11);

const Spark = () => (
  <svg viewBox="-50 -50 100 100">
    {RAYS.map((angle, i) => (
      <path key={angle} d={`M 6 0 L ${i % 2 ? 36 : 46} 0`} transform={`rotate(${angle})`} stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
    ))}
  </svg>
);

const SNIPPETS = ["</>", "{ }", "git push", "npm run dev", "=> ✓", "// TODO", "✓ tests"];

const ClaudeBackdrop = ({ variant }) => (
  <div className={`claude-backdrop claude-backdrop--${variant}`} aria-hidden="true">
    {SPARKS.map(([x, y, size, color], i) => (
      <div
        key={`${x}-${y}`}
        className="claude-backdrop__spark"
        style={{ left: `${x}%`, top: `${y}%`, width: size, color, animationDelay: `${-i * 1.3}s` }}
      >
        <Spark />
      </div>
    ))}
    {SNIPPETS.map((text, i) => (
      <span
        key={text}
        className="claude-backdrop__code"
        style={{ left: `${(i * 31 + 4) % 88}%`, animationDelay: `${-i * 1.9}s` }}
      >
        {text}
      </span>
    ))}
    {variant === "modal" && (
      <p className="claude-backdrop__title">
        &gt; tu turno<span className="claude-backdrop__cursor">▌</span>
      </p>
    )}
  </div>
);

export { ClaudeBackdrop };
