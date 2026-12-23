// Fondo animado del cartel del ganador en la rueda de equipos: estadio con los colores del que salió

const FLARES = [8, 24, 76, 92];

const FLAGS = [
  { x: 3, bottom: 24, delay: 0 },
  { x: 17, bottom: 18, delay: -0.7 },
  { x: 73, bottom: 18, delay: -1.1 },
  { x: 87, bottom: 24, delay: -0.4 },
];

// colors: los dos primeros colores del equipo
const StadiumBackdrop = ({ colors }) => (
  <div
    className="stadium-backdrop"
    style={{ "--team-main": colors?.[0] ?? "#75aadb", "--team-alt": colors?.[1] ?? "#ffffff" }}
    aria-hidden="true"
  >
    <div className="stadium-backdrop__lights" />
    <div className="stadium-backdrop__stand stadium-backdrop__stand--back" />
    <div className="stadium-backdrop__stand stadium-backdrop__stand--front" />
    {FLARES.map((x, i) => (
      <div
        key={x}
        className={`stadium-backdrop__smoke${i % 2 ? " stadium-backdrop__smoke--alt" : ""}`}
        style={{ left: `${x}%` }}
      >
        {[0, 1, 2, 3].map((puff) => (
          <span key={puff} style={{ animationDelay: `${-puff * 0.9 - i * 0.3}s` }} />
        ))}
      </div>
    ))}
    {FLAGS.map(({ x, bottom, delay }) => (
      <div key={x} className="stadium-backdrop__flag" style={{ left: `${x}%`, bottom: `${bottom}%`, animationDelay: `${delay}s` }}>
        <span style={{ animationDelay: `${delay}s` }} />
      </div>
    ))}
    <div className="stadium-backdrop__pitch" />
  </div>
);

export { StadiumBackdrop };
