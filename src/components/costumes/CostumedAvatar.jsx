import { useId } from 'react';

import FACE_META from './faceMeta.json';
import FACE_TONES from './faceTones.json';

// Lienzo del avatar. La cara (public/faces/<Nombre>.png, 400x700, con la línea
// boca/mentón en y=460) se ubica para que esa línea quede en y≈343. Debajo trae
// el cuello real, que el traje tapa en la parte de abajo.
const VIEW_W = 460;
const VIEW_H = 620;
const CX = VIEW_W / 2;
const FACE = { x: 94, y: 12, width: 272, height: 476 };
const ANCHOR_CHIN = 500; // mentón aproximado en el lienzo de la cara

const TORSO =
  'M 18 620 L 26 508 C 30 446 56 414 104 400 L 186 376 Q 230 424 274 376 ' +
  'L 356 400 C 404 414 430 446 434 508 L 442 620 Z';
const LEFT_SLEEVE =
  'M 0 620 L 26 508 C 30 446 56 414 104 400 L 150 388 C 120 450 96 520 84 620 Z';
const RIGHT_SLEEVE =
  'M 460 620 L 434 508 C 430 446 404 414 356 400 L 310 388 C 340 450 364 520 376 620 Z';
const NECKLINE = 'M 186 376 Q 230 424 274 376';
const BACK_COLLAR = 'M 190 380 Q 230 350 270 380';

const hasFace = (name) => Boolean(name && FACE_TONES[name]);

const shade = (hex, amount) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (shift) => {
    const v = (n >> shift) & 255;
    const out = amount < 0 ? v * (1 + amount) : v + (255 - v) * amount;
    return Math.round(Math.max(0, Math.min(255, out)));
  };
  return `#${((ch(16) << 16) | (ch(8) << 8) | ch(0)).toString(16).padStart(6, '0')}`;
};

const NECK = 'M 198 340 C 198 356 194 368 186 384 Q 230 410 274 384 C 266 368 262 356 262 340 Z';

const Neck = ({ tone, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}-neck-x`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity="0.4" />
        <stop offset="0.3" stopColor="#000" stopOpacity="0.05" />
        <stop offset="0.7" stopColor="#000" stopOpacity="0.05" />
        <stop offset="1" stopColor="#000" stopOpacity="0.4" />
      </linearGradient>
      <linearGradient id={`${id}-neck-y`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0.4" stopColor="#000" stopOpacity="0.3" />
        <stop offset="0.75" stopColor="#000" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d={NECK} fill={tone} />
    <path d={NECK} fill={`url(#${id}-neck-x)`} />
    <path d={NECK} fill={`url(#${id}-neck-y)`} />
  </g>
);

const JerseyPattern = ({ costume }) => {
  const { pattern, accent } = costume;

  if (pattern === 'band') {
    return <rect x="0" y="452" width={VIEW_W} height="64" fill={accent} />;
  }

  if (pattern === 'sash') {
    return <polygon points="58,412 132,384 470,600 470,700" fill={accent} />;
  }

  if (pattern === 'halves') {
    return <rect x={CX} y="0" width={CX} height={VIEW_H} fill={accent} />;
  }

  if (pattern === 'stripes') {
    const w = costume.stripeWidth ?? 46;
    return Array.from({ length: 13 }, (_, i) => i - 6)
      .filter((i) => Math.abs(i) % 2 === 1)
      .map((i) => (
        <rect key={i} x={CX - w / 2 + i * w} y="0" width={w} height={VIEW_H} fill={accent} />
      ));
  }

  return null;
};

const Jersey = ({ costume, id }) => {
  const { base, sleeves, collar, trim } = costume;

  return (
    <g>
      <defs>
        <clipPath id={`${id}-torso`}>
          <path d={TORSO} />
        </clipPath>
        <linearGradient id={`${id}-side`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.38" />
          <stop offset="0.22" stopColor="#000" stopOpacity="0.05" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="0.78" stopColor="#000" stopOpacity="0.05" />
          <stop offset="1" stopColor="#000" stopOpacity="0.38" />
        </linearGradient>
        <linearGradient id={`${id}-top`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0.6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${id}-torso)`}>
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={base} />
        <JerseyPattern costume={costume} />
        {sleeves && (
          <>
            <path d={LEFT_SLEEVE} fill={sleeves} />
            <path d={RIGHT_SLEEVE} fill={sleeves} />
          </>
        )}
        <path
          d="M 150 388 C 120 450 96 520 84 620 M 310 388 C 340 450 364 520 376 620"
          fill="none"
          stroke="#000"
          strokeOpacity="0.18"
          strokeWidth="3"
        />
        <path
          d="M 170 470 C 190 520 186 580 196 620 M 300 480 C 284 530 292 580 280 620"
          fill="none"
          stroke="#000"
          strokeOpacity="0.07"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={`url(#${id}-side)`} />
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={`url(#${id}-top)`} />
      </g>

      <path d={NECKLINE} fill="none" stroke={collar} strokeWidth="14" strokeLinecap="round" />
      {trim && (
        <path
          d="M 180 380 Q 230 438 280 380"
          fill="none"
          stroke={trim}
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

const JerseyBack = ({ costume }) => (
  <path
    d={BACK_COLLAR}
    fill="none"
    stroke={shade(costume.collar, -0.35)}
    strokeWidth="14"
    strokeLinecap="round"
  />
);

const ROBE_LEFT =
  'M 18 620 L 26 508 C 30 446 56 414 104 400 L 186 372 C 196 430 186 540 170 620 Z';
const ROBE_RIGHT =
  'M 442 620 L 434 508 C 430 446 404 414 356 400 L 274 372 C 264 430 274 540 290 620 Z';

const RobeBack = ({ costume }) => (
  <g>
    <path d="M 112 412 C 114 356 170 338 230 338 C 290 338 346 356 348 412 Z" fill="#121216" />
    <path d="M 134 412 C 138 368 182 356 230 356 C 278 356 322 368 326 412 Z" fill={costume.primary} />
    <path
      d="M 134 412 C 138 368 182 356 230 356 C 278 356 322 368 326 412 Z"
      fill="#000"
      opacity="0.4"
    />
  </g>
);

const Robe = ({ costume, id }) => {
  const { primary, secondary } = costume;

  return (
    <g>
      <defs>
        <pattern
          id={`${id}-tie`}
          width="22"
          height="22"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(40)"
        >
          <rect width="22" height="22" fill={primary} />
          <rect width="22" height="6" fill={secondary} />
        </pattern>
        <linearGradient id={`${id}-robe`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.45" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="0.65" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* Suéter gris con escote en V */}
      <path d={TORSO} fill="#45464d" />
      {/* Camisa blanca + corbata */}
      <path d="M 192 374 L 230 470 L 268 374 Q 230 396 192 374 Z" fill="#f1f1f1" />
      <path d="M 220 404 L 240 404 L 246 470 L 230 482 L 214 470 Z" fill={`url(#${id}-tie)`} />
      <path d="M 218 392 L 242 392 L 238 408 L 222 408 Z" fill={shade(primary, -0.2)} />
      <path d="M 192 372 L 222 396 L 204 410 Z" fill="#ffffff" stroke="#d6d6d6" strokeWidth="1.5" />
      <path d="M 268 372 L 238 396 L 256 410 Z" fill="#ffffff" stroke="#d6d6d6" strokeWidth="1.5" />
      {/* Vivos del escote del suéter */}
      <path d="M 188 380 L 230 484 L 272 380" fill="none" stroke={primary} strokeWidth="12" />
      <path d="M 182 382 L 230 498 L 278 382" fill="none" stroke={secondary} strokeWidth="5" />

      {/* Túnica negra abierta */}
      <path d={ROBE_LEFT} fill="#2a2a33" />
      <path d={ROBE_RIGHT} fill="#2a2a33" />
      <path d={ROBE_LEFT} fill={`url(#${id}-robe)`} />
      <path d={ROBE_RIGHT} fill={`url(#${id}-robe)`} />
      <path
        d="M 120 470 C 110 530 116 580 110 620 M 340 470 C 350 530 344 580 350 620"
        fill="none"
        stroke="#000"
        strokeOpacity="0.4"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Forro de la casa en el borde de la túnica */}
      <path d="M 186 372 C 196 430 186 540 170 620" fill="none" stroke={primary} strokeWidth="10" />
      <path d="M 274 372 C 264 430 274 540 290 620" fill="none" stroke={primary} strokeWidth="10" />
    </g>
  );
};

const Croupier = ({ costume, id, name }) => {
  const { vest, tie, tag } = costume;
  const VEST_L = 'M 62 620 L 70 480 C 76 432 108 408 150 394 L 194 384 L 226 528 L 228 620 Z';
  const VEST_R = 'M 398 620 L 390 480 C 384 432 352 408 310 394 L 266 384 L 234 528 L 232 620 Z';
  const label = (name ?? '').toUpperCase().slice(0, 10);

  return (
    <g>
      <defs>
        <clipPath id={`${id}-torso`}>
          <path d={TORSO} />
        </clipPath>
        <linearGradient id={`${id}-side`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.35" />
          <stop offset="0.25" stopColor="#000" stopOpacity="0.04" />
          <stop offset="0.75" stopColor="#000" stopOpacity="0.04" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${id}-tag`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={shade(tag, 0.35)} />
          <stop offset="1" stopColor={shade(tag, -0.2)} />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${id}-torso)`}>
        {/* Camisa blanca */}
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill="#f4f4f4" />
        <path d="M 230 400 L 230 620" stroke="#d9d9d9" strokeWidth="3" />
        {[440, 480, 520].map((y) => (
          <circle key={y} cx="236" cy={y} r="3.5" fill="#cfcfcf" />
        ))}
        {/* Ligas de las mangas */}
        <path d="M 22 560 Q 50 548 78 556 M 438 560 Q 410 548 382 556" stroke={tie} strokeWidth="9" fill="none" />
        {/* Chaleco */}
        <path d={VEST_L} fill={vest} />
        <path d={VEST_R} fill={vest} />
        <path d="M 194 384 L 226 528 M 266 384 L 234 528" stroke="#000" strokeWidth="2" opacity="0.6" />
        {[548, 584].map((y) => (
          <circle key={y} cx="230" cy={y} r="5" fill={tag} />
        ))}
        <path d="M 96 520 L 150 512 M 310 512 L 364 520" stroke="#2c2c2c" strokeWidth="3" />
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={`url(#${id}-side)`} />
      </g>

      {/* Cuello de camisa + moño */}
      <path d="M 186 376 L 222 402 L 202 414 Z" fill="#ffffff" stroke="#d0d0d0" strokeWidth="1.5" />
      <path d="M 274 376 L 238 402 L 258 414 Z" fill="#ffffff" stroke="#d0d0d0" strokeWidth="1.5" />
      <g transform="translate(230 399) scale(1.35) translate(-230 -399)">
        <path d="M 230 398 L 198 384 L 200 414 Z" fill={tie} />
        <path d="M 230 398 L 262 384 L 260 414 Z" fill={tie} />
        <path d="M 198 384 L 200 414 M 262 384 L 260 414" stroke={shade(tie, -0.35)} strokeWidth="2" />
        <rect x="222" y="390" width="16" height="16" rx="4" fill={shade(tie, -0.15)} />
      </g>

      {/* Credencial con el nombre */}
      {label && (
        <g>
          <rect x="268" y="438" width="104" height="32" rx="5" fill={`url(#${id}-tag)`} stroke={shade(tag, -0.4)} strokeWidth="1.5" />
          <text
            x="320"
            y="459"
            textAnchor="middle"
            fontFamily="'Segoe UI', system-ui, sans-serif"
            fontWeight="800"
            fontSize={label.length > 7 ? 13 : 16}
            letterSpacing="1"
            fill="#2b1d00"
          >
            {`♠ ${label}`}
          </text>
        </g>
      )}
    </g>
  );
};

const HoodieBack = ({ costume }) => (
  <g>
    <path d="M 120 410 C 118 350 172 330 230 330 C 288 330 342 350 340 410 Z" fill={shade(costume.base, -0.25)} />
    <path d="M 146 410 C 150 366 190 352 230 352 C 270 352 310 366 314 410 Z" fill={shade(costume.base, -0.55)} />
  </g>
);

const Hoodie = ({ costume, id }) => {
  const { base, strings } = costume;

  return (
    <g>
      <defs>
        <clipPath id={`${id}-torso`}>
          <path d={TORSO} />
        </clipPath>
        <linearGradient id={`${id}-side`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.38" />
          <stop offset="0.25" stopColor="#000" stopOpacity="0.05" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.07" />
          <stop offset="0.75" stopColor="#000" stopOpacity="0.05" />
          <stop offset="1" stopColor="#000" stopOpacity="0.38" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}-torso)`}>
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={base} />
        {/* Bolsillo canguro */}
        <path d="M 150 620 L 168 540 L 292 540 L 310 620" fill="none" stroke={shade(base, -0.3)} strokeWidth="4" />
        <path
          d="M 150 388 C 120 450 96 520 84 620 M 310 388 C 340 450 364 520 376 620"
          fill="none"
          stroke="#000"
          strokeOpacity="0.15"
          strokeWidth="3"
        />
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={`url(#${id}-side)`} />
      </g>
      {/* Borde de la capucha alrededor del cuello */}
      <path d="M 176 374 Q 230 440 284 374" fill="none" stroke={shade(base, -0.15)} strokeWidth="18" strokeLinecap="round" />
      {/* Cordones */}
      <path d="M 210 408 C 208 440 212 470 206 500 M 250 408 C 252 440 248 470 254 500" stroke={strings} strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x="201" y="496" width="10" height="16" rx="3" fill={shade(strings, -0.2)} />
      <rect x="249" y="496" width="10" height="16" rx="3" fill={shade(strings, -0.2)} />
    </g>
  );
};

// Pasa coordenadas del lienzo de la cara (400x700) al lienzo del avatar
const faceToView = (x, y) => [FACE.x + (x * FACE.width) / 400, FACE.y + (y * FACE.height) / 700];

const FurTrim = ({ d, width, id }) => (
  <g>
    <path d={d} fill="none" stroke="#f3f1ec" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
    <path
      d={d}
      fill="none"
      stroke={`url(#${id}-fur)`}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

const FurDefs = ({ id }) => (
  <pattern id={`${id}-fur`} width="14" height="14" patternUnits="userSpaceOnUse">
    <circle cx="3" cy="4" r="4" fill="#e2ddd3" opacity="0.22" />
    <circle cx="10" cy="10" r="4.5" fill="#d6d0c4" opacity="0.2" />
    <circle cx="11" cy="3" r="2.5" fill="#ffffff" opacity="0.8" />
  </pattern>
);

const SantaCoat = ({ costume, id }) => {
  const { coat, belt, buckle } = costume;

  return (
    <g>
      <defs>
        <clipPath id={`${id}-torso`}>
          <path d={TORSO} />
        </clipPath>
        <linearGradient id={`${id}-side`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.42" />
          <stop offset="0.25" stopColor="#000" stopOpacity="0.05" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.08" />
          <stop offset="0.75" stopColor="#000" stopOpacity="0.05" />
          <stop offset="1" stopColor="#000" stopOpacity="0.42" />
        </linearGradient>
        <FurDefs id={id} />
      </defs>
      <g clipPath={`url(#${id}-torso)`}>
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={coat} />
        <path
          d="M 150 388 C 120 450 96 520 84 620 M 310 388 C 340 450 364 520 376 620"
          fill="none"
          stroke="#000"
          strokeOpacity="0.2"
          strokeWidth="3"
        />
        {/* Cinturón */}
        <rect x="0" y="556" width={VIEW_W} height="38" fill={belt} />
        <rect x="0" y="556" width={VIEW_W} height="4" fill="#fff" opacity="0.12" />
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={`url(#${id}-side)`} />
        {/* Franja de piel al centro */}
        <FurTrim d="M 230 400 L 230 640" width={34} id={id} />
      </g>
      {/* Hebilla */}
      <rect x="203" y="550" width="54" height="50" rx="6" fill="none" stroke={buckle} strokeWidth="9" />
      <rect x="203" y="550" width="54" height="50" rx="6" fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
      {/* Cuello de piel */}
      <FurTrim d="M 178 378 Q 230 440 282 378" width={30} id={id} />
    </g>
  );
};

const SantaHat = ({ face, costume, id }) => {
  const meta = FACE_META[face];
  if (!meta) return null;

  const [l, top] = faceToView(meta.left - 14, meta.top);
  const [r] = faceToView(meta.right + 14, meta.top);
  const bandY = top + 58;
  const w = r - l;
  const cx = (l + r) / 2;
  const tipX = r + w * 0.32;
  const tipY = top + 20;

  return (
    <g>
      <defs>
        <linearGradient id={`${id}-hat`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor={shade(costume.coat, 0.15)} />
          <stop offset="1" stopColor={shade(costume.coat, -0.35)} />
        </linearGradient>
        <FurDefs id={`${id}-h`} />
      </defs>
      {/* Gorro: cono que cae hacia la derecha */}
      <path
        d={`M ${l + 6} ${bandY} C ${l + w * 0.05} ${top - w * 0.6} ${cx + w * 0.3} ${top - w * 0.85} ${tipX} ${tipY}
            C ${cx + w * 0.42} ${top - w * 0.3} ${r - w * 0.05} ${top - w * 0.1} ${r - 4} ${bandY} Z`}
        fill={`url(#${id}-hat)`}
      />
      <path
        d={`M ${cx - w * 0.05} ${top - w * 0.42} C ${cx + w * 0.2} ${top - w * 0.55} ${cx + w * 0.4} ${top - w * 0.35} ${tipX - 6} ${tipY - 4}`}
        fill="none"
        stroke="#000"
        strokeOpacity="0.18"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Pompón */}
      <circle cx={tipX} cy={tipY + 4} r={w * 0.11} fill="#f3f1ec" />
      <circle cx={tipX} cy={tipY + 4} r={w * 0.11} fill={`url(#${id}-h-fur)`} />
      {/* Banda de piel */}
      <rect x={l - 4} y={bandY - 18} width={w + 8} height="38" rx="19" fill="#f3f1ec" />
      <rect x={l - 4} y={bandY - 18} width={w + 8} height="38" rx="19" fill={`url(#${id}-h-fur)`} />
      <rect x={l - 4} y={bandY + 10} width={w + 8} height="10" rx="5" fill="#000" opacity="0.08" />
    </g>
  );
};

// ---------- Superhéroe ----------
const HERO_VARIANTS = [
  { suit: '#1d4ed8', cape: '#dc2626', emblem: '#facc15', letter: '#dc2626', belt: '#facc15' },
  { suit: '#15803d', cape: '#7c3aed', emblem: '#fde047', letter: '#7c3aed', belt: '#fde047' },
  { suit: '#111827', cape: '#f59e0b', emblem: '#f59e0b', letter: '#111827', belt: '#f59e0b' },
  { suit: '#dc2626', cape: '#1e3a8a', emblem: '#ffffff', letter: '#dc2626', belt: '#1e3a8a' },
  { suit: '#7c3aed', cape: '#06b6d4', emblem: '#22d3ee', letter: '#3b0764', belt: '#22d3ee' },
  { suit: '#0f766e', cape: '#f97316', emblem: '#fed7aa', letter: '#c2410c', belt: '#f97316' },
];

const hashName = (name) => [...(name ?? '')].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

// Disfraces distintos al clásico (antifaz + inicial), con sus propios colores
const HERO_STYLES = {
  night: { suit: '#1e1b4b', cape: '#4c1d95', emblem: '#c4b5fd', belt: '#a78bfa' },
  speed: { suit: '#c2185b', cape: '#831843', emblem: '#fde047', belt: '#fde047' },
  archer: { suit: '#166534', cape: '#14532d', emblem: '#d9a441', belt: '#78350f' },
  warrior: { suit: '#7c2d12', cape: '#b91c1c', emblem: '#fbbf24', belt: '#d97706' },
  tech: { suit: '#64748b', cape: '#334155', emblem: '#22d3ee', belt: '#0e7490' },
};
const HERO_STYLE_BY_FACE = {
  Jose: 'archer',
  Marian: 'warrior',
  Ivan: 'night',
  Juanma: 'night',
  Fran: 'speed',
  Pelu: 'speed',
  Chamo: 'tech',
  Exequi: 'tech',
};
const baseName = (face) => (face ?? '').replace(/Old$/, '');
const heroStyle = (face) => HERO_STYLE_BY_FACE[baseName(face)] ?? 'classic';
const heroColors = (face) =>
  HERO_STYLES[heroStyle(face)] ?? HERO_VARIANTS[hashName(baseName(face)) % HERO_VARIANTS.length];

const HeroEmblem = ({ style, c, initial }) => {
  if (style === 'warrior') {
    return (
      <g>
        {/* Pectoral y hombreras de bronce */}
        <path d="M 150 440 Q 230 470 310 440 L 298 560 Q 230 600 162 560 Z" fill="#b45309" stroke="#451a03" strokeWidth="5" strokeLinejoin="round" />
        <path d="M 40 480 Q 62 404 150 406 Q 148 452 126 480 Q 84 462 40 480 Z M 420 480 Q 398 404 310 406 Q 312 452 334 480 Q 376 462 420 480 Z" fill="#d97706" stroke="#451a03" strokeWidth="5" strokeLinejoin="round" />
        {/* Escudo redondo */}
        <circle cx="230" cy="506" r="46" fill="#991b1b" stroke={c.emblem} strokeWidth="9" />
        <path d="M 230 474 L 239 497 L 263 498 L 244 513 L 251 536 L 230 523 L 209 536 L 216 513 L 197 498 L 221 497 Z" fill={c.emblem} />
      </g>
    );
  }
  if (style === 'archer') {
    return (
      <g>
        {/* Correa del carcaj cruzada */}
        <path d="M 118 402 L 330 620" stroke="#78350f" strokeWidth="24" />
        <circle cx="230" cy="488" r="50" fill="#14532d" stroke={c.emblem} strokeWidth="8" />
        {/* Flecha en diagonal */}
        <path d="M 204 514 L 250 468" stroke={c.emblem} strokeWidth="8" strokeLinecap="round" />
        <path d="M 264 454 L 232 464 L 254 486 Z" fill={c.emblem} />
        <path d="M 204 514 L 188 512 M 204 514 L 206 530 M 214 504 L 198 502 M 214 504 L 216 520" stroke={c.emblem} strokeWidth="5" strokeLinecap="round" />
      </g>
    );
  }
  if (style === 'night') {
    return (
      <g>
        <circle cx="230" cy="486" r="48" fill={c.emblem} stroke="#111" strokeWidth="6" />
        {/* Luna creciente */}
        <path d="M 240 458 A 30 30 0 1 0 240 514 A 38 38 0 0 1 240 458 Z" fill="#111827" />
      </g>
    );
  }
  if (style === 'speed') {
    return (
      <g>
        <circle cx="230" cy="488" r="52" fill="#fff" stroke="#111" strokeWidth="6" />
        <path d="M 248 444 L 204 494 L 228 494 L 212 534 L 258 478 L 233 478 Z" fill={c.emblem} stroke="#111" strokeWidth="4" strokeLinejoin="round" />
      </g>
    );
  }
  if (style === 'tech') {
    return (
      <g>
        <path d="M 230 434 L 278 462 L 278 516 L 230 544 L 182 516 L 182 462 Z" fill="#1e293b" stroke="#cbd5e1" strokeWidth="6" strokeLinejoin="round" />
        <circle cx="230" cy="489" r="30" fill={c.emblem} opacity="0.35" />
        <circle cx="230" cy="489" r="18" fill={c.emblem} />
        <circle cx="230" cy="489" r="8" fill="#ecfeff" />
        <path d="M 182 489 L 120 489 L 96 530 M 278 489 L 340 489 L 364 530" stroke={c.emblem} strokeWidth="4" fill="none" />
      </g>
    );
  }
  return (
    <g>
      <path d="M 230 430 L 292 452 L 282 506 L 230 548 L 178 506 L 168 452 Z" fill={c.emblem} stroke="#111" strokeWidth="6" strokeLinejoin="round" />
      <text
        x="230"
        y="508"
        textAnchor="middle"
        fontFamily="Impact, 'Arial Black', sans-serif"
        fontWeight="900"
        fontSize="64"
        fill={c.letter}
        stroke="#111"
        strokeWidth="2"
      >
        {initial}
      </text>
    </g>
  );
};

const HeroBack = ({ face }) => {
  const c = heroColors(face);
  return (
    <g>
      {/* Carcaj con flechas asomando por el hombro */}
      {heroStyle(face) === 'archer' && (
        <g>
          {[[372, 262], [398, 270], [421, 288]].map(([x, y]) => (
            <g key={x}>
              <path d={`M 350 420 L ${x} ${y}`} stroke="#d6b37a" strokeWidth="6" />
              <path d={`M ${x - 13} ${y + 8} L ${x + 3} ${y - 26} L ${x + 13} ${y + 14} L ${x} ${y + 6} Z`} fill="#dc2626" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
            </g>
          ))}
          <path d="M 326 420 L 372 330 L 428 356 L 392 450 Z" fill="#78350f" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
        </g>
      )}
      {/* Capa */}
      <path d="M 92 404 C 30 470 0 560 -20 640 L 480 640 C 460 560 430 470 368 404 Z" fill={shade(c.cape, -0.25)} />
      {/* Cuello alto de la capa */}
      <path d="M 166 396 L 132 318 C 160 330 182 352 198 380 Z" fill={c.cape} />
      <path d="M 294 396 L 328 318 C 300 330 278 352 262 380 Z" fill={c.cape} />
      <path d="M 166 396 L 132 318 C 160 330 182 352 198 380 Z" fill="#000" opacity="0.15" />
    </g>
  );
};

const HeroSuit = ({ id, face }) => {
  const c = heroColors(face);
  const initial = (face ?? '?').charAt(0).toUpperCase();
  return (
    <g>
      <defs>
        <clipPath id={`${id}-torso`}>
          <path d={TORSO} />
        </clipPath>
        <linearGradient id={`${id}-side`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.45" />
          <stop offset="0.25" stopColor="#000" stopOpacity="0.05" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="0.75" stopColor="#000" stopOpacity="0.05" />
          <stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}-torso)`}>
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={c.suit} />
        {/* Músculos marcados */}
        <path
          d="M 120 470 Q 175 500 228 476 M 340 470 Q 285 500 232 476 M 230 480 L 230 600 M 190 560 L 270 560"
          fill="none"
          stroke="#000"
          strokeOpacity="0.18"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M 150 388 C 120 450 96 520 84 620 M 310 388 C 340 450 364 520 376 620" fill="none" stroke="#000" strokeOpacity="0.2" strokeWidth="3" />
        {/* Cinturón */}
        <rect x="0" y="590" width={VIEW_W} height="30" fill={c.belt} />
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={`url(#${id}-side)`} />
      </g>
      <path d={NECKLINE} fill="none" stroke={shade(c.suit, -0.3)} strokeWidth="10" strokeLinecap="round" />
      {/* Escudo del pecho */}
      <HeroEmblem style={heroStyle(face)} c={c} initial={initial} />
    </g>
  );
};

// Capucha con orejas en punta: tapa de la nariz para arriba
const NightCowl = ({ face }) => {
  const b = headBox(face);
  if (!b) return null;
  const { l, r, top, w, cx } = b;
  const [, eyeLine] = faceToView(0, FACE_META[face].eyeY);
  const eye = eyeLine + 9;
  const ex = w * 0.23;
  const nose = eye + w * 0.2;
  const eyeHole = (side) => {
    const x = cx + side * ex;
    return `M ${x - side * w * 0.18} ${eye + w * 0.04}
      Q ${x - side * w * 0.06} ${eye - w * 0.15} ${x + side * w * 0.19} ${eye - w * 0.13}
      Q ${x + side * w * 0.13} ${eye + w * 0.17} ${x - side * w * 0.18} ${eye + w * 0.04} Z`;
  };
  const cowl = `M ${l - 8} ${nose + w * 0.12}
    C ${l - 20} ${eye - w * 0.3} ${l - 10} ${top + w * 0.1} ${l + w * 0.08} ${top + w * 0.06}
    L ${l + w * 0.04} ${top - w * 0.42}
    L ${l + w * 0.3} ${top - w * 0.07}
    Q ${cx} ${top - w * 0.16} ${r - w * 0.3} ${top - w * 0.07}
    L ${r - w * 0.04} ${top - w * 0.42}
    L ${r - w * 0.08} ${top + w * 0.06}
    C ${r + 10} ${top + w * 0.1} ${r + 20} ${eye - w * 0.3} ${r + 8} ${nose + w * 0.12}
    L ${r - w * 0.12} ${nose - w * 0.02}
    L ${cx + w * 0.1} ${nose}
    L ${cx} ${nose - w * 0.1}
    L ${cx - w * 0.1} ${nose}
    L ${l + w * 0.12} ${nose - w * 0.02} Z`;
  return (
    <g>
      <path d={`${cowl} ${eyeHole(-1)} ${eyeHole(1)}`} fill="#111827" fillRule="evenodd" stroke="#000" strokeWidth="3" strokeLinejoin="round" />
      <path d={`M ${l + w * 0.12} ${top + w * 0.16} Q ${cx} ${top - w * 0.04} ${r - w * 0.12} ${top + w * 0.16}`} fill="none" stroke="#fff" strokeOpacity="0.14" strokeWidth="7" strokeLinecap="round" />
    </g>
  );
};

// Capucha en punta que enmarca la cara
const ArcherHood = ({ face }) => {
  const b = headBox(face);
  if (!b) return null;
  const { l, r, top, w, cx } = b;
  const [, chin] = faceToView(0, ANCHOR_CHIN);
  const outer = `M ${l - 20} ${chin + 14}
    C ${l - w * 0.34} ${chin - w * 0.55} ${l - w * 0.3} ${top - w * 0.12} ${cx - w * 0.08} ${top - w * 0.24}
    L ${cx} ${top - w * 0.38}
    L ${cx + w * 0.08} ${top - w * 0.24}
    C ${r + w * 0.3} ${top - w * 0.12} ${r + w * 0.34} ${chin - w * 0.55} ${r + 20} ${chin + 14}
    Q ${cx} ${chin + 70} ${l - 20} ${chin + 14} Z`;
  const opening = `M ${cx} ${top + w * 0.1}
    C ${r - w * 0.05} ${top + w * 0.12} ${r + 14} ${chin - w * 0.6} ${r - 2} ${chin - w * 0.16}
    Q ${r - w * 0.16} ${chin + 22} ${cx} ${chin + 30}
    Q ${l + w * 0.16} ${chin + 22} ${l + 2} ${chin - w * 0.16}
    C ${l - 14} ${chin - w * 0.6} ${l + w * 0.05} ${top + w * 0.12} ${cx} ${top + w * 0.1} Z`;
  return (
    <g>
      <path d={`${outer} ${opening}`} fill="#166534" fillRule="evenodd" stroke="#052e16" strokeWidth="4" strokeLinejoin="round" />
      <path d={opening} fill="none" stroke="#000" strokeOpacity="0.3" strokeWidth="9" />
    </g>
  );
};

// Casco con penacho: deja la cara libre entre las dos carrilleras
const WarriorHelmet = ({ face, id }) => {
  const b = headBox(face);
  if (!b) return null;
  const { l, r, top, w, cx } = b;
  const [, eyeLine] = faceToView(0, FACE_META[face].eyeY);
  const brow = eyeLine - w * 0.14;
  const chin = faceToView(0, ANCHOR_CHIN)[1];
  const crest = `M ${l + w * 0.06} ${top + w * 0.06}
    C ${l - w * 0.02} ${top - w * 0.52} ${r + w * 0.02} ${top - w * 0.52} ${r - w * 0.06} ${top + w * 0.06}
    Q ${cx} ${top + w * 0.1} ${l + w * 0.06} ${top + w * 0.06} Z`;
  const helmet = `M ${l - 8} ${brow}
    C ${l - 14} ${top - w * 0.22} ${r + 14} ${top - w * 0.22} ${r + 8} ${brow}
    L ${r + 8} ${chin - w * 0.2}
    L ${r - w * 0.1} ${chin - w * 0.04}
    L ${r - w * 0.07} ${brow + w * 0.12}
    Q ${r - w * 0.2} ${brow - w * 0.04} ${cx + w * 0.07} ${brow}
    L ${cx} ${brow + w * 0.14}
    L ${cx - w * 0.07} ${brow}
    Q ${l + w * 0.2} ${brow - w * 0.04} ${l + w * 0.07} ${brow + w * 0.12}
    L ${l + w * 0.1} ${chin - w * 0.04}
    L ${l - 8} ${chin - w * 0.2} Z`;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#92400e" />
          <stop offset="0.45" stopColor="#fde68a" />
          <stop offset="1" stopColor="#b45309" />
        </linearGradient>
      </defs>
      <path d={crest} fill="#dc2626" stroke="#450a0a" strokeWidth="4" strokeLinejoin="round" />
      <path d={helmet} fill={`url(#${id}-gold)`} stroke="#451a03" strokeWidth="4" strokeLinejoin="round" />
      <path d={`M ${l} ${brow - w * 0.12} Q ${cx} ${brow - w * 0.24} ${r} ${brow - w * 0.12}`} fill="none" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
};

// Antifaz de velocista con alitas a los costados
const SpeedWings = ({ face, color }) => {
  const b = headBox(face);
  if (!b) return null;
  const [, eyeLine] = faceToView(0, FACE_META[face].eyeY);
  const eye = eyeLine + 9;
  // ala de tres plumas
  const wing = (x, side) =>
    `M ${x - side * 2} ${eye - 8}
     Q ${x + side * 22} ${eye - 56} ${x + side * 66} ${eye - 62}
     Q ${x + side * 52} ${eye - 44} ${x + side * 34} ${eye - 36}
     Q ${x + side * 50} ${eye - 38} ${x + side * 60} ${eye - 34}
     Q ${x + side * 46} ${eye - 16} ${x + side * 28} ${eye - 14}
     Q ${x + side * 40} ${eye - 14} ${x + side * 46} ${eye - 8}
     Q ${x + side * 28} ${eye + 16} ${x - side * 2} ${eye + 12} Z`;
  return (
    <g>
      <path d={`${wing(b.l, -1)} ${wing(b.r, 1)}`} fill={color} stroke="#111" strokeWidth="3" strokeLinejoin="round" />
    </g>
  );
};

// Visor translúcido: los ojos se siguen viendo
const TechVisor = ({ face, color }) => {
  const b = headBox(face);
  if (!b) return null;
  const { l, r, w, cx } = b;
  const [, eyeLine] = faceToView(0, FACE_META[face].eyeY);
  const eye = eyeLine + 9;
  const h = w * 0.15;
  return (
    <g>
      <path d={`M ${l - 4} ${eye - h} L ${r + 4} ${eye - h} L ${r - w * 0.04} ${eye + h} L ${cx + w * 0.1} ${eye + h} L ${cx} ${eye + h * 0.4} L ${cx - w * 0.1} ${eye + h} L ${l + w * 0.04} ${eye + h} Z`} fill={color} fillOpacity="0.32" stroke="#cbd5e1" strokeWidth="5" strokeLinejoin="round" />
      <path d={`M ${l + w * 0.1} ${eye - h * 0.55} L ${l + w * 0.38} ${eye - h * 0.55}`} stroke="#fff" strokeOpacity="0.8" strokeWidth="4" strokeLinecap="round" />
      {[l - 8, r + 8].map((x) => (
        <g key={x}>
          <circle cx={x} cy={eye} r="17" fill="#334155" stroke="#cbd5e1" strokeWidth="4" />
          <circle cx={x} cy={eye} r="6" fill={color} />
        </g>
      ))}
      <path d={`M ${r + 8} ${eye - 16} L ${r + 22} ${eye - 66}`} stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
      <circle cx={r + 22} cy={eye - 70} r="7" fill={color} />
    </g>
  );
};

const HeroMask = ({ face, id }) => {
  const meta = FACE_META[face];
  if (!meta) return null;
  const c = heroColors(face);
  const style = heroStyle(face);
  if (style === 'warrior') return <WarriorHelmet face={face} id={id} />;
  if (style === 'night') return <NightCowl face={face} />;
  if (style === 'tech') return <TechVisor face={face} color={c.emblem} />;
  const [l, eyeLine] = faceToView(meta.left + 2, meta.eyeY);
  const [r] = faceToView(meta.right - 2, meta.eyeY);
  // Agujeros grandes: aunque la línea de ojos no sea exacta, los ojos siempre quedan adentro
  const eye = eyeLine + 9;
  const cx = (l + r) / 2;
  const w = r - l;
  const ex = w * 0.23; // distancia de cada ojo al centro
  const hx = w * 0.15; // radio horizontal del agujero
  const hy = w * 0.11; // radio vertical del agujero
  const mask = `M ${l - 4} ${eye - hy * 0.6}
    C ${l + w * 0.12} ${eye - hy * 2.6} ${cx - w * 0.12} ${eye - hy * 2.3} ${cx} ${eye - hy * 1.2}
    C ${cx + w * 0.12} ${eye - hy * 2.3} ${r - w * 0.12} ${eye - hy * 2.6} ${r + 4} ${eye - hy * 0.6}
    C ${r - w * 0.02} ${eye + hy * 2.2} ${cx + w * 0.18} ${eye + hy * 2.4} ${cx + 7} ${eye + hy * 1.1}
    Q ${cx} ${eye + hy * 0.5} ${cx - 7} ${eye + hy * 1.1}
    C ${cx - w * 0.18} ${eye + hy * 2.4} ${l + w * 0.02} ${eye + hy * 2.2} ${l - 4} ${eye - hy * 0.6} Z
    M ${cx - ex - hx} ${eye} a ${hx} ${hy} 0 1 0 ${hx * 2} 0 a ${hx} ${hy} 0 1 0 ${-hx * 2} 0 Z
    M ${cx + ex - hx} ${eye} a ${hx} ${hy} 0 1 0 ${hx * 2} 0 a ${hx} ${hy} 0 1 0 ${-hx * 2} 0 Z`;
  return (
    <g>
      {style === 'speed' && <SpeedWings face={face} color={c.emblem} />}
      {style === 'archer' && <ArcherHood face={face} />}
      <path d={mask} fill={shade(c.cape, -0.15)} fillRule="evenodd" stroke="#111" strokeWidth="2.5" opacity="0.96" />
    </g>
  );
};

// ---------- Astronauta ----------
const AstroBack = () => (
  <g>
    <rect x="96" y="360" width="268" height="280" rx="34" fill="#c9d0d8" />
    <rect x="96" y="360" width="268" height="280" rx="34" fill="#000" opacity="0.12" />
  </g>
);

const AstroSuit = ({ id }) => (
  <g>
    <defs>
      <clipPath id={`${id}-torso`}>
        <path d={TORSO} />
      </clipPath>
      <linearGradient id={`${id}-side`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#3b4552" stopOpacity="0.45" />
        <stop offset="0.25" stopColor="#3b4552" stopOpacity="0.06" />
        <stop offset="0.75" stopColor="#3b4552" stopOpacity="0.06" />
        <stop offset="1" stopColor="#3b4552" stopOpacity="0.45" />
      </linearGradient>
    </defs>
    <g clipPath={`url(#${id}-torso)`}>
      <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill="#f2f4f7" />
      <path
        d="M 150 388 C 120 450 96 520 84 620 M 310 388 C 340 450 364 520 376 620 M 40 540 L 110 548 M 420 540 L 350 548"
        fill="none"
        stroke="#8a96a5"
        strokeWidth="3"
      />
      {/* Franja naranja de los brazos */}
      <path d="M 26 508 L 92 520 L 86 560 L 20 552 Z M 434 508 L 368 520 L 374 560 L 440 552 Z" fill="#f97316" opacity="0.9" />
      <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={`url(#${id}-side)`} />
    </g>
    {/* Anillo del cuello donde engancha el casco */}
    <ellipse cx={CX} cy="392" rx="92" ry="22" fill="none" stroke="#9aa5b1" strokeWidth="16" />
    <ellipse cx={CX} cy="388" rx="92" ry="22" fill="none" stroke="#dfe4ea" strokeWidth="6" />
    {/* Panel de control */}
    <rect x="176" y="466" width="108" height="76" rx="10" fill="#8f9aa7" stroke="#5b6675" strokeWidth="3" />
    <rect x="188" y="478" width="52" height="24" rx="4" fill="#0f172a" />
    <path d="M 192 494 L 200 486 L 208 492 L 218 482 L 226 490 L 236 484" stroke="#4ade80" strokeWidth="2.5" fill="none" />
    <circle cx="258" cy="486" r="7" fill="#ef4444" />
    <circle cx="272" cy="486" r="5" fill="#facc15" />
    <circle cx="200" cy="524" r="7" fill="#22c55e" />
    <circle cx="222" cy="524" r="7" fill="#3b82f6" />
    <rect x="240" y="516" width="34" height="14" rx="4" fill="#e5e7eb" />
    {/* Parche de misión (genérico) */}
    <circle cx="352" cy="452" r="26" fill="#1e3a8a" stroke="#f2f4f7" strokeWidth="4" />
    <ellipse cx="352" cy="452" rx="20" ry="8" fill="none" stroke="#f97316" strokeWidth="3" transform="rotate(-25 352 452)" />
    <circle cx="352" cy="452" r="6" fill="#facc15" />
  </g>
);

const AstroHelmet = ({ face, id }) => {
  const meta = FACE_META[face];
  if (!meta) return null;
  const [l, top] = faceToView(meta.left, meta.top);
  const [r] = faceToView(meta.right, meta.top);
  const [, chin] = faceToView(0, ANCHOR_CHIN);
  const cx = (l + r) / 2;
  const cy = (top + chin) / 2 + 8;
  const rad = Math.max(((r - l) / 2) * 1.32, ((chin - top) / 2) * 1.18);
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-glass`} cx="50%" cy="45%" r="55%">
          <stop offset="0.6" stopColor="#bfe3ff" stopOpacity="0.06" />
          <stop offset="1" stopColor="#7cc4ff" stopOpacity="0.35" />
        </radialGradient>
      </defs>
      <circle cx={cx} cy={cy} r={rad} fill={`url(#${id}-glass)`} />
      <path
        d={`M ${cx - rad * 0.72} ${cy - rad * 0.3} A ${rad * 0.8} ${rad * 0.8} 0 0 1 ${cx - rad * 0.1} ${cy - rad * 0.78}`}
        stroke="#fff"
        strokeOpacity="0.7"
        strokeWidth="9"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M ${cx + rad * 0.55} ${cy + rad * 0.45} A ${rad * 0.75} ${rad * 0.75} 0 0 0 ${cx + rad * 0.74} ${cy + rad * 0.1}`}
        stroke="#fff"
        strokeOpacity="0.45"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx={cx} cy={cy} r={rad} fill="none" stroke="#e7ebf0" strokeWidth="12" />
      <circle cx={cx} cy={cy} r={rad + 6} fill="none" stroke="#8a96a5" strokeWidth="3" />
      <rect x={cx - 12} y={cy - rad - 14} width="24" height="16" rx="4" fill="#cbd2da" stroke="#8a96a5" strokeWidth="2" />
      <circle cx={cx} cy={cy - rad - 6} r="4" fill="#ef4444" />
    </g>
  );
};

// ---------- Pirata ----------
const PIRATE_L = 'M 18 620 L 26 508 C 30 446 56 414 104 400 L 182 374 C 196 440 190 540 178 620 Z';
const PIRATE_R = 'M 442 620 L 434 508 C 430 446 404 414 356 400 L 278 374 C 264 440 270 540 282 620 Z';

const PirateCoat = ({ costume, id }) => {
  const { coat, trim } = costume;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-coat`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.45" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0.07" />
          <stop offset="0.65" stopColor="#fff" stopOpacity="0.07" />
          <stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      {/* Camisa blanca con volados */}
      <path d={TORSO} fill="#efe6d2" />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M ${204 - i * 2} ${396 + i * 30} Q 218 ${412 + i * 30} 230 ${398 + i * 30} Q 242 ${412 + i * 30} ${256 + i * 2} ${396 + i * 30} Q 252 ${426 + i * 30} 230 ${432 + i * 30} Q 208 ${426 + i * 30} ${204 - i * 2} ${396 + i * 30} Z`}
          fill="#fbf7ee"
          stroke="#cdbf9f"
          strokeWidth="2"
        />
      ))}
      {/* Casaca */}
      <path d={PIRATE_L} fill={coat} />
      <path d={PIRATE_R} fill={coat} />
      <path d={PIRATE_L} fill={`url(#${id}-coat)`} />
      <path d={PIRATE_R} fill={`url(#${id}-coat)`} />
      {/* Solapas y vivos dorados */}
      <path d="M 182 374 C 196 440 190 540 178 620" fill="none" stroke={trim} strokeWidth="9" />
      <path d="M 278 374 C 264 440 270 540 282 620" fill="none" stroke={trim} strokeWidth="9" />
      <path d="M 182 374 L 140 400 L 168 470 Z" fill={shade(coat, -0.25)} stroke={trim} strokeWidth="4" />
      <path d="M 278 374 L 320 400 L 292 470 Z" fill={shade(coat, -0.25)} stroke={trim} strokeWidth="4" />
      {[490, 530, 570].map((y) => (
        <g key={y}>
          <circle cx="160" cy={y} r="7" fill={trim} stroke="#6b4e0c" strokeWidth="2" />
          <circle cx="300" cy={y} r="7" fill={trim} stroke="#6b4e0c" strokeWidth="2" />
        </g>
      ))}
      {/* Tahalí de cuero cruzado */}
      <path d="M 104 404 L 380 620 L 340 620 L 76 420 Z" fill="#5c3a1e" />
      <path d="M 104 404 L 380 620" stroke="#3d2614" strokeWidth="2" />
      <rect x="216" y="502" width="38" height="30" rx="4" fill="none" stroke={trim} strokeWidth="6" transform="rotate(38 235 517)" />
    </g>
  );
};

const PirateHat = ({ face, costume }) => {
  const meta = FACE_META[face];
  if (!meta) return null;
  const [l0, top0] = faceToView(meta.left, meta.top);
  const [r0] = faceToView(meta.right, meta.top);
  // un poco más ancho que la cabeza y bajado para que se calce sobre el pelo
  const l = l0 - 6;
  const r = r0 + 6;
  const top = top0 + 30;
  const w = r - l;
  const cx = (l + r) / 2;
  const base = top + 40;
  const hat = `M ${l - w * 0.28} ${top - 6}
    Q ${l - w * 0.1} ${base - 4} ${cx} ${base + 10}
    Q ${r + w * 0.1} ${base - 4} ${r + w * 0.28} ${top - 6}
    Q ${r + w * 0.05} ${top - w * 0.1} ${cx + w * 0.25} ${top - w * 0.42}
    Q ${cx} ${top - w * 0.3} ${cx - w * 0.25} ${top - w * 0.42}
    Q ${l - w * 0.05} ${top - w * 0.1} ${l - w * 0.28} ${top - 6} Z`;
  const sy = top - w * 0.08;
  return (
    <g>
      <path d={hat} fill="#16120f" stroke={costume.trim} strokeWidth="5" strokeLinejoin="round" />
      {/* Calavera */}
      <g transform={`translate(${cx} ${sy})`}>
        <path d="M -22 18 L 22 -10 M -22 -10 L 22 18" stroke="#f5f0e6" strokeWidth="6" strokeLinecap="round" />
        <circle cx="0" cy="-2" r="13" fill="#f5f0e6" />
        <rect x="-7" y="6" width="14" height="9" rx="2" fill="#f5f0e6" />
        <circle cx="-5" cy="-3" r="3.5" fill="#16120f" />
        <circle cx="5" cy="-3" r="3.5" fill="#16120f" />
      </g>
    </g>
  );
};

const EyePatch = ({ face }) => {
  const meta = FACE_META[face];
  if (!meta) return null;
  const [l, eye] = faceToView(meta.left, meta.eyeY);
  const [r] = faceToView(meta.right, meta.eyeY);
  const w = r - l;
  const px = (l + r) / 2 + w * 0.24;
  return (
    <g>
      <path d={`M ${l - 2} ${eye - w * 0.28} L ${r + 2} ${eye + w * 0.06}`} stroke="#16120f" strokeWidth="4" />
      <ellipse cx={px} cy={eye + 2} rx={w * 0.14} ry={w * 0.11} fill="#16120f" />
      <ellipse cx={px - 3} cy={eye - 2} rx={w * 0.06} ry={w * 0.03} fill="#fff" opacity="0.15" />
    </g>
  );
};

// Caja de la cabeza en el lienzo del avatar (para gorros y coronas)
const headBox = (face) => {
  const meta = FACE_META[face];
  if (!meta) return null;
  const [l, top] = faceToView(meta.left, meta.top);
  const [r] = faceToView(meta.right, meta.top);
  return { l, r, top, w: r - l, cx: (l + r) / 2 };
};

const SimpleTorso = ({ id, fill, children, sideOpacity = 0.4 }) => (
  <g>
    <defs>
      <clipPath id={`${id}-torso`}>
        <path d={TORSO} />
      </clipPath>
      <linearGradient id={`${id}-side`} x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#000" stopOpacity={sideOpacity} />
        <stop offset="0.25" stopColor="#000" stopOpacity="0.05" />
        <stop offset="0.5" stopColor="#fff" stopOpacity="0.06" />
        <stop offset="0.75" stopColor="#000" stopOpacity="0.05" />
        <stop offset="1" stopColor="#000" stopOpacity={sideOpacity} />
      </linearGradient>
    </defs>
    <g clipPath={`url(#${id}-torso)`}>
      <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={fill} />
      {children}
      <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={`url(#${id}-side)`} />
    </g>
  </g>
);

// ---------- Asador ----------
const Asador = ({ id }) => (
  <g>
    <defs>
      <pattern id={`${id}-denim`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill="#4a6fa5" />
        <rect width="2" height="6" fill="#3d5f91" />
      </pattern>
    </defs>
    <SimpleTorso id={id} fill={`url(#${id}-denim)`}>
      <path d="M 150 388 C 120 450 96 520 84 620 M 310 388 C 340 450 364 520 376 620" fill="none" stroke="#1e3a5f" strokeOpacity="0.5" strokeWidth="3" />
      {/* Delantal */}
      <path d="M 166 420 L 294 420 L 300 470 Q 340 480 352 640 L 108 640 Q 120 480 160 470 Z" fill="#f2ead8" />
      <path d="M 166 420 L 294 420" stroke="#c9b896" strokeWidth="4" />
      <rect x="186" y="530" width="88" height="54" rx="6" fill="none" stroke="#c9b896" strokeWidth="4" strokeDasharray="7 5" />
      <path d="M 160 470 Q 100 476 60 470 M 300 470 Q 360 476 400 470" stroke="#c9b896" strokeWidth="9" fill="none" />
      <text x="230" y="502" textAnchor="middle" fontFamily="'Trebuchet MS', sans-serif" fontWeight="900" fontSize="20" fill="#9a3412" letterSpacing="1.5">
        EL ASADOR
      </text>
    </SimpleTorso>
    {/* Tiras del delantal al cuello */}
    <path d="M 172 422 L 196 384 M 288 422 L 264 384" stroke="#c9b896" strokeWidth="8" strokeLinecap="round" />
    <path d={NECKLINE} fill="none" stroke="#3d5f91" strokeWidth="12" strokeLinecap="round" />
  </g>
);

const ChefHat = ({ face, id }) => {
  const b = headBox(face);
  if (!b) return null;
  const band = b.top + 46;
  const bl = b.l - 2;
  const br = b.r + 2;
  const w = br - bl;
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-puff`} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9dde3" />
        </radialGradient>
      </defs>
      <path
        d={`M ${bl + w * 0.08} ${band - 6}
          C ${bl - w * 0.25} ${band - w * 0.2} ${bl - w * 0.05} ${band - w * 0.75} ${bl + w * 0.28} ${band - w * 0.62}
          C ${bl + w * 0.3} ${band - w * 0.98} ${br - w * 0.3} ${band - w * 0.98} ${br - w * 0.28} ${band - w * 0.62}
          C ${br + w * 0.05} ${band - w * 0.75} ${br + w * 0.25} ${band - w * 0.2} ${br - w * 0.08} ${band - 6} Z`}
        fill={`url(#${id}-puff)`}
        stroke="#c3c8d0"
        strokeWidth="2"
      />
      <path d={`M ${bl + w * 0.3} ${band - w * 0.6} Q ${b.cx} ${band - w * 0.45} ${br - w * 0.3} ${band - w * 0.6}`} stroke="#c3c8d0" strokeWidth="2.5" fill="none" />
      <rect x={bl + w * 0.04} y={band - 10} width={w * 0.92} height="34" rx="6" fill="#f8fafc" stroke="#c3c8d0" strokeWidth="2" />
      <path d={`M ${bl + w * 0.04} ${band + 6} L ${br - w * 0.04} ${band + 6}`} stroke="#e2e8f0" strokeWidth="2" />
    </g>
  );
};

// ---------- Gala de Año Nuevo ----------
const Gala = ({ id }) => (
  <g>
    <SimpleTorso id={id} fill="#111114" sideOpacity={0.5}>
      {/* Camisa y pechera */}
      <path d="M 186 376 L 230 600 L 274 376 Z" fill="#f8f8f8" />
      {[440, 480, 520].map((y) => (
        <circle key={y} cx="230" cy={y} r="4" fill="#1f1f1f" />
      ))}
      {/* Solapas de raso */}
      <path d="M 186 376 L 150 400 L 214 560 L 226 560 Z" fill="#2a2a30" />
      <path d="M 274 376 L 310 400 L 246 560 L 234 560 Z" fill="#2a2a30" />
      <path d="M 186 376 L 150 400 L 214 560 M 274 376 L 310 400 L 246 560" stroke="#55555f" strokeWidth="2" fill="none" />
      {/* Pañuelo dorado en el bolsillo */}
      <path d="M 310 456 L 352 456 L 348 470 L 314 470 Z" fill="#0d0d10" />
      <path d="M 316 458 L 324 440 L 332 452 L 340 438 L 346 458 Z" fill="#d4af37" />
      <path d="M 150 388 C 120 450 96 520 84 620 M 310 388 C 340 450 364 520 376 620" fill="none" stroke="#000" strokeOpacity="0.4" strokeWidth="3" />
    </SimpleTorso>
    {/* Cuello de camisa + moño negro */}
    <path d="M 186 376 L 222 400 L 204 414 Z" fill="#ffffff" stroke="#d0d0d0" strokeWidth="1.5" />
    <path d="M 274 376 L 238 400 L 256 414 Z" fill="#ffffff" stroke="#d0d0d0" strokeWidth="1.5" />
    <g transform="translate(230 399) scale(1.3) translate(-230 -399)">
      <path d="M 230 398 L 200 386 L 202 412 Z M 230 398 L 260 386 L 258 412 Z" fill="#0b0b0d" />
      <rect x="223" y="391" width="14" height="15" rx="4" fill="#1d1d22" />
    </g>
  </g>
);

const PartyHat = ({ face, id }) => {
  const b = headBox(face);
  if (!b) return null;
  const baseY = b.top + 34;
  const half = b.w * 0.26;
  const cx = b.cx + b.w * 0.12;
  const tipX = cx + b.w * 0.18;
  const tipY = baseY - b.w * 0.95;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-cone`}>
          <path d={`M ${cx - half} ${baseY} L ${tipX} ${tipY} L ${cx + half} ${baseY} Z`} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-cone)`}>
        <rect x={cx - half - 60} y={tipY - 10} width={half * 2 + 120} height={baseY - tipY + 20} fill="#111114" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            x={cx - half - 80}
            y={tipY + i * 26}
            width={half * 2 + 160}
            height="10"
            fill="#d4af37"
            transform={`rotate(-20 ${cx} ${baseY})`}
          />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={`d${i}`} cx={cx - half / 2 + (i % 3) * (half / 2)} cy={baseY - 20 - i * 22} r="3" fill="#f5f5f5" />
        ))}
      </g>
      <path d={`M ${cx - half} ${baseY} L ${tipX} ${tipY} L ${cx + half} ${baseY}`} fill="none" stroke="#8a6516" strokeWidth="2" />
      <ellipse cx={cx} cy={baseY} rx={half + 4} ry="7" fill="#d4af37" />
      {/* Pompón de flecos */}
      {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => (
        <path
          key={a}
          d={`M ${tipX} ${tipY} l ${Math.cos((a * Math.PI) / 180) * 16} ${Math.sin((a * Math.PI) / 180) * 16}`}
          stroke={a % 80 === 0 ? '#e5e7eb' : '#f5d76e'}
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
};

// ---------- Gaucho ----------
const Gaucho = ({ id }) => (
  <g>
    <defs>
      <clipPath id={`${id}-poncho`}>
        <rect x="-10" y="300" width="480" height="360" />
      </clipPath>
    </defs>
    {/* Camisa blanca */}
    <SimpleTorso id={id} fill="#f1ede4">
      <path d="M 230 400 L 230 640" stroke="#d4cfc2" strokeWidth="3" />
    </SimpleTorso>
    {/* Poncho rojo con guardas negras */}
    <g clipPath={`url(#${id}-torso)`}>
      <g clipPath={`url(#${id}-poncho)`}>
        <rect x="0" y="360" width={VIEW_W} height="300" fill="#b3122b" />
        <path d="M 230 400 L 470 560 M 230 400 L -10 560" stroke="#111" strokeWidth="34" />
        <path d="M 230 400 L 470 560 M 230 400 L -10 560" stroke="#b3122b" strokeWidth="14" />
        <path d="M 230 400 L 470 560 M 230 400 L -10 560" stroke="#111" strokeWidth="4" />
        <rect x="0" y="590" width={VIEW_W} height="14" fill="#111" />
        <rect x="0" y="608" width={VIEW_W} height="5" fill="#111" />
        <path d="M 120 450 L 108 640 M 340 450 L 352 640" stroke="#000" strokeOpacity="0.2" strokeWidth="10" />
        <rect x="0" y="0" width={VIEW_W} height={VIEW_H} fill={`url(#${id}-side)`} />
      </g>
    </g>
    {/* Pañuelo celeste al cuello */}
    <path d="M 186 378 Q 230 420 274 378 L 268 396 Q 230 436 192 396 Z" fill="#75aadb" />
    <path d="M 216 408 L 230 462 L 244 408 Z" fill="#5b93c7" />
    <circle cx="230" cy="410" r="9" fill="#5b93c7" />
    <path d="M 196 392 Q 230 426 264 392" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" fill="none" />
  </g>
);

const Boina = ({ face, id }) => {
  const b = headBox(face);
  if (!b) return null;
  const band = b.top + 50;
  const l = b.l - b.w * 0.08;
  const r = b.r + b.w * 0.12;
  const w = r - l;
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-boina`} cx="45%" cy="30%" r="80%">
          <stop offset="0" stopColor="#3a3a3f" />
          <stop offset="1" stopColor="#0d0d10" />
        </radialGradient>
      </defs>
      <path
        d={`M ${l} ${band} C ${l - w * 0.06} ${band - w * 0.3} ${l + w * 0.25} ${band - w * 0.52} ${b.cx + w * 0.05} ${band - w * 0.5}
          C ${r - w * 0.15} ${band - w * 0.48} ${r + w * 0.12} ${band - w * 0.25} ${r} ${band - 2}
          Q ${b.cx} ${band + 16} ${l} ${band} Z`}
        fill={`url(#${id}-boina)`}
      />
      <path d={`M ${l + 6} ${band - 2} Q ${b.cx} ${band + 12} ${r - 6} ${band - 4}`} stroke="#000" strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d={`M ${b.cx + w * 0.05} ${band - w * 0.5} l 2 -12`} stroke="#0d0d10" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
};

// ---------- Realeza ----------
const RoyalBack = () => (
  <path d="M 70 404 C 20 470 -10 560 -30 640 L 490 640 C 470 560 440 470 390 404 Z" fill="#5c0a12" />
);

const Royal = ({ id }) => (
  <g>
    <defs>
      <pattern id={`${id}-ermine`} width="34" height="30" patternUnits="userSpaceOnUse">
        <rect width="34" height="30" fill="#f8f5ee" />
        <path d="M 10 8 l 3 8 l -3 -2 l -3 2 Z M 27 22 l 3 8 l -3 -2 l -3 2 Z" fill="#111" />
      </pattern>
      <linearGradient id={`${id}-gold`} x1="0" x2="1">
        <stop offset="0" stopColor="#8a6516" />
        <stop offset="0.5" stopColor="#f5d76e" />
        <stop offset="1" stopColor="#8a6516" />
      </linearGradient>
    </defs>
    {/* Túnica dorada */}
    <SimpleTorso id={id} fill="#b8860b">
      <path d="M 190 380 L 230 640 L 270 380" fill="#d4a72c" />
      {[460, 520, 580].map((y) => (
        <path key={y} d={`M 0 ${y} L ${VIEW_W} ${y}`} stroke="#8a6516" strokeWidth="2" opacity="0.5" />
      ))}
    </SimpleTorso>
    {/* Capa de terciopelo con armiño */}
    <path d="M 18 640 L 26 508 C 30 446 56 414 104 400 L 160 384 C 170 460 160 560 150 640 Z" fill="#8b0f1f" />
    <path d="M 442 640 L 434 508 C 430 446 404 414 356 400 L 300 384 C 290 460 300 560 310 640 Z" fill="#8b0f1f" />
    <path d="M 150 640 C 160 560 170 460 160 384" stroke={`url(#${id}-ermine)`} strokeWidth="26" fill="none" />
    <path d="M 310 640 C 300 560 290 460 300 384" stroke={`url(#${id}-ermine)`} strokeWidth="26" fill="none" />
    <path d="M 70 410 Q 230 470 390 410 L 380 440 Q 230 500 80 440 Z" fill={`url(#${id}-ermine)`} />
    {/* Cadena y medallón */}
    <path d="M 170 440 Q 230 520 290 440" stroke={`url(#${id}-gold)`} strokeWidth="7" fill="none" strokeDasharray="10 4" />
    <circle cx="230" cy="500" r="20" fill={`url(#${id}-gold)`} stroke="#6b4e0c" strokeWidth="2" />
    <circle cx="230" cy="500" r="8" fill="#dc2626" />
  </g>
);

const Crown = ({ face, id }) => {
  const b = headBox(face);
  if (!b) return null;
  const base = b.top + 40;
  const l = b.l + b.w * 0.04;
  const r = b.r - b.w * 0.04;
  const w = r - l;
  const h = w * 0.5;
  const peaks = [0, 0.25, 0.5, 0.75, 1].map((t) => l + w * t);
  const pts = [
    `${l},${base}`,
    `${peaks[0]},${base - h * 0.85}`,
    `${l + w * 0.14},${base - h * 0.4}`,
    `${peaks[1]},${base - h}`,
    `${l + w * 0.37},${base - h * 0.45}`,
    `${peaks[2]},${base - h * 1.15}`,
    `${l + w * 0.63},${base - h * 0.45}`,
    `${peaks[3]},${base - h}`,
    `${l + w * 0.86},${base - h * 0.4}`,
    `${peaks[4]},${base - h * 0.85}`,
    `${r},${base}`,
  ].join(' ');
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-crown`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff1b8" />
          <stop offset="0.5" stopColor="#d4af37" />
          <stop offset="1" stopColor="#8a6516" />
        </linearGradient>
      </defs>
      <polygon points={pts} fill={`url(#${id}-crown)`} stroke="#6b4e0c" strokeWidth="2.5" strokeLinejoin="round" />
      <rect x={l - 4} y={base - 14} width={w + 8} height="22" rx="5" fill={`url(#${id}-crown)`} stroke="#6b4e0c" strokeWidth="2.5" />
      {[
        [0.5, '#dc2626'],
        [0.25, '#2563eb'],
        [0.75, '#16a34a'],
      ].map(([t, c]) => (
        <circle key={t} cx={l + w * t} cy={base - 3} r="6" fill={c} stroke="#6b4e0c" strokeWidth="1.5" />
      ))}
      {[
        [0, 0.85],
        [0.25, 1],
        [0.5, 1.15],
        [0.75, 1],
        [1, 0.85],
      ].map(([t, k]) => (
        <circle key={`p${t}`} cx={l + w * t} cy={base - h * k} r="5" fill="#f8f5ee" />
      ))}
    </g>
  );
};

// Camiseta a partir de una foto de 1500x1500 con fondo transparente. Se escala para que
// el cuello coincida con el del avatar y se recorta el interior del escote, así se ve el cuello.
const SHIRT_SCALE = 0.36;
const SHIRT = { x: CX - 750 * SHIRT_SCALE, y: 404 - 215 * SHIRT_SCALE, size: 1500 * SHIRT_SCALE };
const NECK_HOLE = 'M 608 0 L 608 90 C 620 190 678 236 750 238 C 822 236 880 190 892 90 L 892 0 Z';

const PhotoShirt = ({ costume, id }) => (
  <g>
    <defs>
      <mask id={`${id}-neckhole`} maskUnits="userSpaceOnUse" x="0" y="0" width={VIEW_W} height={VIEW_H}>
        <rect width={VIEW_W} height={VIEW_H} fill="#fff" />
        <path d={NECK_HOLE} fill="#000" transform={`translate(${SHIRT.x} ${SHIRT.y}) scale(${SHIRT_SCALE})`} />
      </mask>
    </defs>
    <image href={costume.image} x={SHIRT.x} y={SHIRT.y} width={SHIRT.size} height={SHIRT.size} mask={`url(#${id}-neckhole)`} />
  </g>
);

// Escudo sobre el pecho (lado izquierdo de quien lo viste = derecha en pantalla)
const CREST = {
  jersey: { x: 258, y: 404, size: 66 },
  band: { x: 266, y: 396, size: 56 }, // arriba de la franja de Boca
  robe: { x: 316, y: 438, size: 62 },
  hoodie: { x: 262, y: 420, size: 56 },
};

const Crest = ({ logo, costume, id }) => {
  const pos =
    CREST[costume.type] ?? (costume.pattern === 'band' ? CREST.band : CREST.jersey);

  return (
    <g>
      <defs>
        <filter id={`${id}-crest`} x="-20%" y="-20%" width="140%" height="140%">
          {costume.crestTint && (
            <>
              <feFlood floodColor={costume.crestTint} result="tint" />
              <feComposite in="tint" in2="SourceAlpha" operator="in" />
            </>
          )}
          <feDropShadow dx="0" dy="1.5" stdDeviation="1.5" floodColor="#000" floodOpacity="0.45" />
        </filter>
      </defs>
      <image
        href={logo}
        x={pos.x}
        y={pos.y}
        width={pos.size}
        height={pos.size}
        preserveAspectRatio="xMidYMid meet"
        filter={`url(#${id}-crest)`}
      />
    </g>
  );
};

// ---------- Fórmula 1, Halloween, Playa y Retro: cada persona con su variante ----------
const PEOPLE = ['Chamo', 'Exequi', 'Fran', 'Gio', 'Ivan', 'Jose', 'Juanma', 'Marian', 'Pelu'];
const variantOf = (list, face) => list[Math.max(0, PEOPLE.indexOf(face.replace('Old', ''))) % list.length];

const TEAM_COLORS = [
  ['#dc2626', '#fde047'], ['#2563eb', '#f8fafc'], ['#f97316', '#111827'], ['#059669', '#f8fafc'], ['#111827', '#dc2626'],
  ['#facc15', '#111827'], ['#7c3aed', '#f8fafc'], ['#db2777', '#f8fafc'], ['#0891b2', '#fde047'],
];

const RacerSuit = ({ id, face }) => {
  const [main, trim] = variantOf(TEAM_COLORS, face);
  return (
    <SimpleTorso id={id} fill={main} sideOpacity={0.4}>
      <path d="M 120 390 L 190 620 L 150 620 L 92 405 Z M 340 390 L 270 620 L 310 620 L 368 405 Z" fill={trim} />
      <path d="M 230 410 V 620" stroke="#000" strokeOpacity="0.35" strokeWidth="5" />
      <path d={NECKLINE} fill="none" stroke={trim} strokeWidth="24" strokeLinecap="round" />
      <rect x="252" y="452" width="66" height="34" rx="5" fill="#fff" />
      <text x="285" y="476" textAnchor="middle" fontSize="22" fontWeight="900" fill="#111">
        {PEOPLE.indexOf(face.replace('Old', '')) + 1}
      </text>
      <rect x="140" y="458" width="58" height="12" rx="3" fill="#fff" fillOpacity="0.85" />
    </SimpleTorso>
  );
};

const RacerCap = ({ face }) => {
  const b = headBox(face);
  if (!b) return null;
  const [main, trim] = variantOf(TEAM_COLORS, face);
  const y = b.top + b.w * 0.2;
  return (
    <g>
      <path d={`M ${b.l - 4} ${y} C ${b.l} ${b.top - b.w * 0.34} ${b.r} ${b.top - b.w * 0.34} ${b.r + 4} ${y} Z`} fill={main} stroke="#000" strokeOpacity="0.4" strokeWidth="2" />
      <path d={`M ${b.l - 6} ${y - 2} Q ${b.cx} ${y + b.w * 0.2} ${b.r + 6} ${y - 2} Q ${b.cx} ${y - b.w * 0.08} ${b.l - 6} ${y - 2} Z`} fill={trim} />
      <circle cx={b.cx} cy={b.top - b.w * 0.02} r={b.w * 0.08} fill={trim} />
    </g>
  );
};

const SPOOKS = ['vampire', 'witch', 'skeleton', 'devil', 'mummy'];

const SpookyBack = ({ face }) =>
  variantOf(SPOOKS, face) === 'vampire' ? (
    <path d="M 60 620 L 70 420 L 130 280 L 190 390 H 270 L 330 280 L 390 420 L 400 620 Z" fill="#7f1d1d" stroke="#000" strokeWidth="4" strokeLinejoin="round" />
  ) : null;

const SpookySuit = ({ id, face }) => {
  const kind = variantOf(SPOOKS, face);
  const fill = { vampire: '#111114', witch: '#4c1d95', skeleton: '#0a0a0a', devil: '#b91c1c', mummy: '#d6d3c4' }[kind];
  return (
    <SimpleTorso id={id} fill={fill} sideOpacity={0.45}>
      {kind === 'vampire' && (
        <>
          <path d="M 186 376 L 230 560 L 274 376 Z" fill="#f8fafc" />
          <path d="M 230 410 L 208 398 V 426 Z M 230 410 L 252 398 V 426 Z" fill="#b91c1c" />
        </>
      )}
      {kind === 'witch' && (
        <>
          <rect x="0" y="512" width="460" height="26" fill="#111" />
          <rect x="208" y="508" width="44" height="34" fill="none" stroke="#facc15" strokeWidth="6" />
        </>
      )}
      {kind === 'skeleton' && (
        <g stroke="#f5f5f4" strokeWidth="13" strokeLinecap="round" fill="none">
          <path d="M 230 420 V 600 M 230 440 Q 170 436 150 470 M 230 440 Q 290 436 310 470 M 230 482 Q 180 478 164 512 M 230 482 Q 280 478 296 512 M 230 524 Q 192 520 180 550 M 230 524 Q 268 520 280 550" />
        </g>
      )}
      {kind === 'devil' && <path d="M 150 400 L 230 520 L 310 400 L 274 376 Q 230 424 186 376 Z" fill="#450a0a" />}
      {kind === 'mummy' && (
        <g stroke="#8a8677" strokeWidth="5" fill="none">
          {[420, 450, 482, 512, 546, 580].map((y, i) => (
            <path key={y} d={`M 0 ${y + (i % 2 ? 24 : -6)} L 460 ${y + (i % 2 ? -10 : 20)}`} />
          ))}
        </g>
      )}
    </SimpleTorso>
  );
};

const SpookyHat = ({ face }) => {
  const b = headBox(face);
  if (!b) return null;
  const { l, r, top, w, cx } = b;
  const kind = variantOf(SPOOKS, face);
  if (kind === 'witch') {
    const y = top + w * 0.24;
    return (
      <g>
        <path d={`M ${l + w * 0.1} ${y} L ${cx + w * 0.04} ${top - w * 0.8} L ${cx + w * 0.34} ${top - w * 0.6} L ${cx + w * 0.16} ${top - w * 0.58} L ${r - w * 0.1} ${y} Z`} fill="#2e1065" />
        <ellipse cx={cx} cy={y} rx={w * 0.78} ry={w * 0.1} fill="#4c1d95" stroke="#a855f7" strokeWidth="3" />
        <path d={`M ${l + w * 0.14} ${y - w * 0.12} H ${r - w * 0.14}`} stroke="#f97316" strokeWidth="12" />
      </g>
    );
  }
  if (kind === 'devil') {
    return (
      <g fill="#dc2626" stroke="#450a0a" strokeWidth="3">
        <path d={`M ${l + w * 0.12} ${top + w * 0.14} Q ${l - w * 0.16} ${top - w * 0.1} ${l + w * 0.04} ${top - w * 0.36} Q ${l + w * 0.08} ${top - w * 0.08} ${l + w * 0.32} ${top + w * 0.02} Z`} />
        <path d={`M ${r - w * 0.12} ${top + w * 0.14} Q ${r + w * 0.16} ${top - w * 0.1} ${r - w * 0.04} ${top - w * 0.36} Q ${r - w * 0.08} ${top - w * 0.08} ${r - w * 0.32} ${top + w * 0.02} Z`} />
      </g>
    );
  }
  if (kind === 'mummy') {
    return (
      <g stroke="#e7e5da" strokeWidth={w * 0.09} strokeLinecap="round" fill="none">
        <path d={`M ${l} ${top + w * 0.2} Q ${cx} ${top - w * 0.02} ${r} ${top + w * 0.12}`} />
        <path d={`M ${l + w * 0.02} ${top + w * 0.08} Q ${cx} ${top + w * 0.14} ${r - w * 0.02} ${top + w * 0.28}`} />
      </g>
    );
  }
  return null;
};

const SHIRTS = ['#0ea5e9', '#f43f5e', '#14b8a6', '#f97316', '#8b5cf6'];

const BeachShirt = ({ id, face }) => (
  <SimpleTorso id={id} fill={variantOf(SHIRTS, face)} sideOpacity={0.3}>
    {[[90, 450], [150, 520], [110, 590], [350, 455], [310, 535], [370, 595], [200, 580], [270, 490]].map(([x, y]) => (
      <g key={`${x}-${y}`} transform={`translate(${x} ${y})`} fill="#fef9c3">
        {[0, 72, 144, 216, 288].map((a) => (
          <ellipse key={a} cx="0" cy="-11" rx="7" ry="11" transform={`rotate(${a})`} />
        ))}
        <circle r="6" fill="#f59e0b" />
      </g>
    ))}
    <path d="M 186 376 L 230 468 L 274 376 Q 230 424 186 376 Z" fill="#000" fillOpacity="0.18" />
    <path d="M 186 376 L 162 430 L 216 438 Z M 274 376 L 298 430 L 244 438 Z" fill="#fff" fillOpacity="0.85" />
  </SimpleTorso>
);

const BeachHat = ({ face }) => {
  const b = headBox(face);
  if (!b) return null;
  const { l, r, top, w, cx } = b;
  const y = top + w * 0.22;
  return (
    <g>
      <ellipse cx={cx} cy={y} rx={w * 0.8} ry={w * 0.12} fill="#eab308" />
      <path d={`M ${l + w * 0.1} ${y} C ${l + w * 0.12} ${top - w * 0.36} ${r - w * 0.12} ${top - w * 0.36} ${r - w * 0.1} ${y} Z`} fill="#facc15" />
      <path d={`M ${l + w * 0.12} ${y - w * 0.07} H ${r - w * 0.12}`} stroke="#dc2626" strokeWidth="11" />
    </g>
  );
};

// Personajes originales de videojuego: armadura, mago, ninja, robot y explorador
const HEROES = [
  { kind: 'knight', body: '#9ca3af', detail: '#ef4444' },
  { kind: 'wizard', body: '#3730a3', detail: '#fde047' },
  { kind: 'ninja', body: '#1f2937', detail: '#dc2626' },
  { kind: 'robot', body: '#0e7490', detail: '#4ade80' },
  { kind: 'explorer', body: '#3f6212', detail: '#fbbf24' },
];
const PX = 24;
const block = (x, y, w, h, fill) => <rect key={`${x}-${y}-${w}-${h}`} x={x} y={y} width={w} height={h} fill={fill} />;

const PixelSuit = ({ id, face }) => {
  const { body, detail } = variantOf(HEROES, face);
  return (
    <SimpleTorso id={id} fill={body} sideOpacity={0.35}>
      <g shapeRendering="crispEdges">
        {Array.from({ length: 80 }, (_, i) =>
          block((i % 10) * PX * 2 + (Math.floor(i / 10) % 2) * PX, 376 + Math.floor(i / 10) * PX, PX, PX, 'rgba(0,0,0,0.16)'),
        )}
        {block(206, 424, 48, 144, detail)}
        {block(158, 472, 144, 48, detail)}
        {block(206, 472, 48, 48, '#fff')}
      </g>
    </SimpleTorso>
  );
};

const PixelHat = ({ face }) => {
  const b = headBox(face);
  if (!b) return null;
  const { l, top, w, cx } = b;
  const { kind, body, detail } = variantOf(HEROES, face);
  const u = w / 8;
  const at = (x, y, bw, bh, fill) => block(l + x * u, top + (y + 0.8) * u, bw * u, bh * u, fill);
  return (
    <g shapeRendering="crispEdges">
      {kind === 'knight' && [at(0, -1, 8, 2, body), at(1, -2, 6, 1, body), at(3, -4, 2, 2, detail), at(-0.5, 0, 1, 3, body), at(7.5, 0, 1, 3, body)]}
      {kind === 'wizard' && [at(-1, 0, 10, 1, body), at(1, -2, 6, 2, body), at(2, -4, 4, 2, body), at(3, -6, 2, 2, body), at(3.5, -1.8, 1, 1, detail)]}
      {kind === 'ninja' && [at(-0.3, 0.6, 8.6, 1.2, detail), at(8.3, 1.2, 1, 1, detail), at(9.3, 2, 1, 1, detail)]}
      {kind === 'robot' && [at(0, -0.6, 8, 1.2, '#94a3b8'), block(cx - u * 0.3, top - u * 3, u * 0.6, u * 2.4, '#94a3b8'), at(3.2, -4.2, 1.6, 1.4, detail)]}
      {kind === 'explorer' && [at(-1, 0.4, 10, 0.9, detail), at(1, -1.6, 6, 2, '#a16207'), at(1, -0.2, 6, 0.6, '#422006')]}
    </g>
  );
};

const BACKS = {
  spooky: SpookyBack,
  robe: RobeBack,
  hoodie: HoodieBack,
  jersey: JerseyBack,
  hero: HeroBack,
  astronaut: AstroBack,
  royal: RoyalBack,
};
const BODIES = {
  robe: Robe,
  hoodie: Hoodie,
  croupier: Croupier,
  jersey: Jersey,
  photoShirt: PhotoShirt,
  santa: SantaCoat,
  hero: HeroSuit,
  astronaut: AstroSuit,
  pirate: PirateCoat,
  asador: Asador,
  gala: Gala,
  gaucho: Gaucho,
  royal: Royal,
  racer: RacerSuit,
  spooky: SpookySuit,
  beach: BeachShirt,
  pixel: PixelSuit,
};
// Lo que va encima de la cara (gorros, antifaz, casco, parche)
const HATS = {
  santa: [SantaHat],
  hero: [HeroMask],
  astronaut: [AstroHelmet],
  pirate: [EyePatch, PirateHat],
  asador: [ChefHat],
  gala: [PartyHat],
  gaucho: [Boina],
  royal: [Crown],
  racer: [RacerCap],
  spooky: [SpookyHat],
  beach: [BeachHat],
  pixel: [PixelHat],
};

const CostumedAvatar = ({ face, costume, logo, name, className, alt, onlyOutfit = false }) => {
  const id = `avatar-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`;
  const tone = FACE_TONES[face] ?? '#c69c84';
  const Back = BACKS[costume.type];
  const Body = BODIES[costume.type] ?? Jersey;
  // la foto de la camiseta ya tiene su escudo
  const crest = costume.type === 'photoShirt' ? null : logo ?? costume.logo;
  const overlays = HATS[costume.type] ?? [];

  return (
    <svg
      className={className}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      role="img"
      aria-label={alt}
      xmlns="http://www.w3.org/2000/svg"
    >
      {!onlyOutfit && Back && <Back costume={costume} face={face} />}
      {!onlyOutfit && <Neck tone={tone} id={id} />}
      {!onlyOutfit && <image href={`/faces/${face}.png`} {...FACE} />}
      <Body costume={costume} id={id} name={name} face={face} />
      {crest && <Crest logo={crest} costume={costume} id={id} />}
      {!onlyOutfit && overlays.map((Overlay, i) => (
        <Overlay key={i} face={face} costume={costume} id={`${id}-o${i}`} />
      ))}
    </svg>
  );
};

export { CostumedAvatar, hasFace };
