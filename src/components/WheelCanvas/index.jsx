import { useRef, useEffect, useCallback, useState } from 'react';

import { ShovelIcon } from '../ShovelIcon';
import { secureRandomInt } from '../../utils/secureRandom';

const CLAUDE_PHRASE = 'Claude gira la rueda';

const DEFAULT_COLORS = [
  '#e74c3c',
  '#3498db',
  '#f1c40f',
  '#2ecc71',
  '#e67e22',
  '#9b59b6',
  '#1abc9c',
  '#e91e63',
  '#00bcd4',
];

const SPIN_DURATION = 4000;
const BASE_SIZE = 500;
const MAX_SIZE = 600; // en pantallas grandes la rueda no crece más que esto

const easeOutCubic = (t) => 1 - (1 - t) ** 3;

const getLuminance = (hex) => {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = num >> 16;
  const g = (num >> 8) & 0xff;
  const b = num & 0xff;
  return (r * 299 + g * 587 + b * 114) / 1000;
};

const lighten = (hex, amount) => {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.floor(num / 0x10000) + amount);
  const g = Math.min(255, Math.floor((num % 0x10000) / 0x100) + amount);
  const b = Math.min(255, (num % 0x100) + amount);

  return `rgb(${r},${g},${b})`;
};


// Aros decorativos de las ruedas clásicas
const RIMS = {
  albiceleste: { kind: 'stripes', colors: ['#75aadb', '#ffffff'], count: 40, width: 10, border: 'rgba(255,255,255,0.9)' },
  banda: { kind: 'solid', color: '#f7f7f7', inner: '#d00027', outer: '#111', width: 10, border: '#111' },
  meli: { kind: 'dots', color: '#ffe600', dot: '#2d3277', count: 24, width: 10, border: 'rgba(45,50,119,0.55)' },
  magia: { kind: 'sparkles', color: '#1a1530', dot: '#e9a11a', count: 16, width: 10, border: 'rgba(233,161,26,0.7)' },
  hierro: { kind: 'rivets', color: '#6b7280', dot: '#d1d5db', count: 20, width: 11, border: '#111' },
  claude: { kind: 'dashes', color: '#e8dbc5', dot: '#d97757', count: 32, width: 8, border: 'rgba(232,219,197,0.9)' },
  cancha: { kind: 'solid', color: '#1e7a3e', inner: '#ffffff', outer: '#0f4d26', width: 10, border: 'rgba(255,255,255,0.9)' },
};

const drawRim = (ctx, rim, cx, cy, radius, scale) => {
  const r = radius + 8 * scale;
  if (rim.kind === 'stripes') {
    for (let i = 0; i < rim.count; i += 1) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, (i / rim.count) * 2 * Math.PI, ((i + 1) / rim.count) * 2 * Math.PI);
      ctx.strokeStyle = rim.colors[i % rim.colors.length];
      ctx.lineWidth = rim.width * scale;
      ctx.stroke();
    }
    return;
  }
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, 2 * Math.PI);
  ctx.strokeStyle = rim.color;
  ctx.lineWidth = rim.width * scale;
  ctx.stroke();
  if (rim.inner) {
    ctx.beginPath();
    ctx.arc(cx, cy, r - (rim.width / 2 - 1.5) * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = rim.inner;
    ctx.lineWidth = 3 * scale;
    ctx.stroke();
  }
  if (rim.outer) {
    ctx.beginPath();
    ctx.arc(cx, cy, r + (rim.width / 2) * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = rim.outer;
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
  }
  if (!rim.count) return;
  for (let i = 0; i < rim.count; i += 1) {
    const a = (i / rim.count) * 2 * Math.PI;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    ctx.fillStyle = rim.dot;
    if (rim.kind === 'sparkles') {
      const k = (i % 2 === 0 ? 5 : 3.2) * scale;
      ctx.beginPath();
      ctx.moveTo(x, y - k);
      ctx.lineTo(x + k * 0.3, y - k * 0.3);
      ctx.lineTo(x + k, y);
      ctx.lineTo(x + k * 0.3, y + k * 0.3);
      ctx.lineTo(x, y + k);
      ctx.lineTo(x - k * 0.3, y + k * 0.3);
      ctx.lineTo(x - k, y);
      ctx.lineTo(x - k * 0.3, y - k * 0.3);
      ctx.closePath();
      ctx.fill();
    } else if (rim.kind === 'dashes') {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a + Math.PI / 2);
      ctx.fillRect(-3 * scale, -1.5 * scale, 6 * scale, 3 * scale);
      ctx.restore();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, (rim.kind === 'rivets' ? 2.4 : 2.8) * scale, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
};

const drawWheel = (
  ctx,
  names,
  currentAngle,
  size,
  colors,
  skipHub = false,
  wheelStyle = null,
  segmentLogos = null,
  logoImages = null,
  logoRotationStep = 0,
) => {
  const palette = colors && colors.length > 0 ? colors : DEFAULT_COLORS;
  const scale = size / BASE_SIZE;
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 14 * scale;
  const segmentAngle = (2 * Math.PI) / names.length;

  ctx.clearRect(0, 0, size, size);

  if (wheelStyle === 'vegas') {
    const outerGrad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.1);
    outerGrad.addColorStop(0, '#1c2c24');
    outerGrad.addColorStop(1, '#09110d');
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 8 * scale, 0, 2 * Math.PI);
    ctx.fillStyle = outerGrad;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, radius + 8 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = '#c8a74a';
    ctx.lineWidth = 5 * scale;
    ctx.stroke();
  }

  if (wheelStyle === 'navidad') {
    // Anillo de bastón de caramelo alrededor de la rueda
    const ringR = radius + 8 * scale;
    const stripes = 56;
    for (let i = 0; i < stripes; i += 1) {
      const a0 = (i / stripes) * 2 * Math.PI;
      const a1 = ((i + 1) / stripes) * 2 * Math.PI;
      ctx.beginPath();
      ctx.arc(cx, cy, ringR, a0, a1);
      ctx.strokeStyle = i % 2 === 0 ? '#d1172e' : '#fbfbfb';
      ctx.lineWidth = 10 * scale;
      ctx.stroke();
    }
  }

  if (RIMS[wheelStyle]) {
    drawRim(ctx, RIMS[wheelStyle], cx, cy, radius, scale);
  }

  if (wheelStyle === 'pirate') {
    // Aro de madera del timón con sus manijas
    const handles = 8;
    for (let i = 0; i < handles; i += 1) {
      const a = (i / handles) * 2 * Math.PI + Math.PI / handles;
      ctx.save();
      ctx.translate(cx + Math.cos(a) * (radius + 9 * scale), cy + Math.sin(a) * (radius + 9 * scale));
      ctx.rotate(a);
      ctx.fillStyle = '#6b4423';
      ctx.strokeStyle = '#2b1a0c';
      ctx.lineWidth = 1.5 * scale;
      ctx.beginPath();
      ctx.ellipse(0, 0, 6 * scale, 4.5 * scale, 0, 0, 2 * Math.PI);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 6 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = '#7a4d26';
    ctx.lineWidth = 9 * scale;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 6 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(255, 220, 160, 0.25)';
    ctx.lineWidth = 2 * scale;
    ctx.stroke();
  }

  if (wheelStyle === 'asado') {
    // Aro de tabla de madera con veta, sobre el resplandor de las brasas
    ctx.save();
    ctx.shadowColor = '#f97316';
    ctx.shadowBlur = 26 * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 7 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = '#b7793f';
    ctx.lineWidth = 14 * scale;
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = 'rgba(92, 46, 14, 0.7)';
    ctx.lineWidth = 1.4 * scale;
    for (let i = 0; i < 40; i += 1) {
      const a = (i / 40) * 2 * Math.PI;
      ctx.beginPath();
      ctx.arc(cx, cy, radius + (3 + ((i * 7) % 9)) * scale, a, a + 0.1);
      ctx.stroke();
    }
  }

  if (['racing', 'spooky', 'beach', 'pixel'].includes(wheelStyle)) {
    // [color base, color alterno, tramos, brillo]
    const [base, alt, parts, glow] = {
      racing: ['#f4f4f5', '#dc2626', 36, '#dc2626'],
      spooky: ['#3b0764', '#f97316', 24, '#f97316'],
      beach: ['#fef3c7', '#14b8a6', 20, '#38bdf8'],
      pixel: ['#111827', '#4ade80', 48, '#4ade80'],
    }[wheelStyle];
    ctx.save();
    ctx.shadowColor = glow;
    ctx.shadowBlur = 24 * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 7 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = base;
    ctx.lineWidth = 13 * scale;
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = alt;
    ctx.lineWidth = 13 * scale;
    const step = (2 * Math.PI) / parts;
    for (let i = 0; i < parts; i += 2) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 7 * scale, i * step, (i + 1) * step);
      ctx.stroke();
    }
  }

  if (wheelStyle === 'royal') {
    const goldGrad = ctx.createLinearGradient(cx - radius, cy - radius, cx + radius, cy + radius);
    goldGrad.addColorStop(0, '#fff1b8');
    goldGrad.addColorStop(0.5, '#b8860b');
    goldGrad.addColorStop(1, '#fff1b8');
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 8 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = goldGrad;
    ctx.lineWidth = 10 * scale;
    ctx.stroke();
  }

  if (wheelStyle === 'gala') {
    // Aro azul noche con doble filete dorado; las lamparitas van encima
    ctx.save();
    ctx.shadowColor = '#f5d76e';
    ctx.shadowBlur = 24 * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 7 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 14 * scale;
    ctx.stroke();
    ctx.restore();
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 7 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = '#17123a';
    ctx.lineWidth = 10 * scale;
    ctx.stroke();
  }

  if (wheelStyle === 'cuero') {
    // Borde de cuero con costura
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 8 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = '#6b4226';
    ctx.lineWidth = 11 * scale;
    ctx.stroke();
    ctx.save();
    ctx.setLineDash([6 * scale, 5 * scale]);
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 8 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = '#f1dfb8';
    ctx.lineWidth = 1.8 * scale;
    ctx.stroke();
    ctx.restore();
  }

  if (wheelStyle === 'comic') {
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 7 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = '#ffd60a';
    ctx.lineWidth = 8 * scale;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 11 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 3 * scale;
    ctx.stroke();
  }

  if (wheelStyle === 'space') {
    ctx.save();
    ctx.shadowColor = '#4cc9f0';
    ctx.shadowBlur = 18 * scale;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 7 * scale, 0, 2 * Math.PI);
    ctx.strokeStyle = 'rgba(76, 201, 240, 0.9)';
    ctx.lineWidth = 3 * scale;
    ctx.stroke();
    ctx.restore();
  }

  ctx.beginPath();
  ctx.arc(cx, cy, radius + 4 * scale, 0, 2 * Math.PI);
  ctx.strokeStyle =
    wheelStyle === 'vegas' ? 'rgba(200, 167, 74, 0.85)' : 'rgba(255, 255, 255, 0.12)';
  ctx.lineWidth = wheelStyle === 'vegas' ? 3 * scale : 2 * scale;
  ctx.stroke();

  names.forEach((name, i) => {
    const startAngle = currentAngle + i * segmentAngle;
    const endAngle = startAngle + segmentAngle;

    const baseColor = palette[i % palette.length];
    const isVegas = wheelStyle === 'vegas';
    const grad = ctx.createRadialGradient(cx, cy, radius * 0.15, cx, cy, radius);

    if (isVegas) {
      grad.addColorStop(0, lighten(baseColor, 18));
      grad.addColorStop(1, baseColor);
    } else {
      grad.addColorStop(0, lighten(baseColor, 30));
      grad.addColorStop(1, baseColor);
    }

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    if (isVegas) {
      ctx.strokeStyle = '#d4b15a';
      ctx.lineWidth = 2.2 * scale;
      ctx.stroke();
    } else if (wheelStyle === 'navidad') {
      ctx.strokeStyle = 'rgba(255, 250, 240, 0.85)';
      ctx.lineWidth = 2 * scale;
      ctx.stroke();
    } else if (wheelStyle === 'comic') {
      ctx.strokeStyle = '#111';
      ctx.lineWidth = 4 * scale;
      ctx.stroke();
    } else if (wheelStyle === 'pirate') {
      ctx.strokeStyle = '#2b1a0c';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
    } else if (RIMS[wheelStyle]) {
      ctx.strokeStyle = RIMS[wheelStyle].border;
      ctx.lineWidth = 2.2 * scale;
      ctx.stroke();
    } else if (wheelStyle === 'asado') {
      ctx.strokeStyle = '#18181b';
      ctx.lineWidth = 3 * scale;
      ctx.stroke();
    } else if (wheelStyle === 'gala' || wheelStyle === 'royal') {
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 2.2 * scale;
      ctx.stroke();
    } else if (wheelStyle === 'cuero') {
      ctx.strokeStyle = '#3f2a14';
      ctx.lineWidth = 2.5 * scale;
      ctx.stroke();
    } else if (wheelStyle === 'space') {
      ctx.strokeStyle = 'rgba(190, 230, 255, 0.35)';
      ctx.lineWidth = 1.5 * scale;
      ctx.stroke();
    }

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(startAngle + segmentAngle / 2);
    ctx.textAlign = 'right';

    const isLight = getLuminance(baseColor) > 180;
    ctx.fillStyle =
      wheelStyle === 'vegas'
        ? baseColor.toLowerCase() === '#101010'
          ? '#f6e5b3'
          : '#ffffff'
        : isLight
          ? '#1a1a1a'
          : '#fff';

    const fontSize = Math.min(
      36 * scale,
      Math.max(16, (radius / names.length) * 3.2),
    );

    ctx.font =
      wheelStyle === 'vegas'
        ? `bold ${fontSize}px 'Trebuchet MS', 'Arial Narrow', Arial, sans-serif`
        : `bold italic ${fontSize}px 'Trebuchet MS', 'Arial Narrow', Arial, sans-serif`;
    ctx.shadowColor =
      wheelStyle === 'vegas'
        ? 'rgba(0,0,0,0.7)'
        : isLight
          ? 'rgba(0,0,0,0.2)'
          : 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = wheelStyle === 'vegas' ? 2.5 : isLight ? 3 : 4;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;

    const maxTextWidth = radius - 24 * scale;

    let displayName = name;

    if (ctx.measureText(name).width > maxTextWidth) {
      while (
        ctx.measureText(`${displayName}…`).width > maxTextWidth &&
        displayName.length > 1
      ) {
        displayName = displayName.slice(0, -1);
      }

      displayName = `${displayName}…`;
    }

    const showSegmentLogo = segmentLogos?.length && logoImages;
    const logoSize = showSegmentLogo
      ? Math.min(fontSize * 1.45, 42 * scale)
      : 0;
    const logoGap = 6 * scale;
    const outerMargin = 6 * scale;
    const logoX = showSegmentLogo
      ? radius - outerMargin - logoSize
      : 0;
    const textX = showSegmentLogo
      ? logoX - logoGap
      : radius - 12 * scale;

    if (showSegmentLogo) {
      const labelY = 0;

      ctx.textBaseline = 'middle';

      const logoSrc =
        segmentLogos[(i + logoRotationStep) % segmentLogos.length];
      const logo = logoImages.get(logoSrc);

      if (logo?.complete && logo.naturalWidth > 0) {
        ctx.drawImage(
          logo,
          logoX,
          labelY - logoSize / 2,
          logoSize,
          logoSize,
        );
      }

      ctx.fillText(displayName, textX, labelY);
    } else {
      ctx.fillText(displayName, textX, fontSize * 0.38);
    }
    ctx.restore();
  });

  if (wheelStyle === 'navidad') {
    // Lucecitas de colores sobre el anillo
    const bulbs = 18;
    const colors = ['#ffd84d', '#4fd1ff', '#ff5a5a', '#7dff8a'];
    for (let i = 0; i < bulbs; i += 1) {
      const a = (i / bulbs) * 2 * Math.PI;
      const bx = cx + Math.cos(a) * (radius + 8 * scale);
      const by = cy + Math.sin(a) * (radius + 8 * scale);
      ctx.save();
      ctx.shadowColor = colors[i % colors.length];
      ctx.shadowBlur = 12 * scale;
      ctx.beginPath();
      ctx.arc(bx, by, 5.5 * scale, 0, 2 * Math.PI);
      ctx.fillStyle = colors[i % colors.length];
      ctx.fill();
      ctx.restore();
    }
  }

  if (wheelStyle === 'vegas') {
    // Lamparitas de marquesina de casino
    for (let i = 0; i < 28; i += 1) {
      const a = (i / 28) * 2 * Math.PI;
      const bx = cx + Math.cos(a) * (radius + 8 * scale);
      const by = cy + Math.sin(a) * (radius + 8 * scale);
      ctx.save();
      ctx.shadowColor = '#ffd77a';
      ctx.shadowBlur = 10 * scale;
      ctx.beginPath();
      ctx.arc(bx, by, 3.6 * scale, 0, 2 * Math.PI);
      ctx.fillStyle = i % 2 === 0 ? '#fff4cf' : '#f5c451';
      ctx.fill();
      ctx.restore();
    }
  }

  if (wheelStyle === 'royal' || wheelStyle === 'cuero') {
    // Gemas (realeza) o monedas de plata de la rastra (gaucho) sobre el borde
    const n = wheelStyle === 'royal' ? 12 : 16;
    const gems = ['#dc2626', '#2563eb', '#16a34a', '#f8f5ee'];
    for (let i = 0; i < n; i += 1) {
      const a = (i / n) * 2 * Math.PI;
      const gx = cx + Math.cos(a) * (radius + 8 * scale);
      const gy = cy + Math.sin(a) * (radius + 8 * scale);
      const g = ctx.createRadialGradient(gx - 1.5 * scale, gy - 1.5 * scale, 0, gx, gy, 6 * scale);
      if (wheelStyle === 'royal') {
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.35, gems[i % gems.length]);
        g.addColorStop(1, '#111');
      } else {
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.5, '#cbd5e1');
        g.addColorStop(1, '#475569');
      }
      ctx.beginPath();
      ctx.arc(gx, gy, (wheelStyle === 'royal' ? 5.5 : 4.5) * scale, 0, 2 * Math.PI);
      ctx.fillStyle = g;
      ctx.fill();
    }
  }

  if (wheelStyle === 'gala') {
    // Lamparitas blancas y doradas
    for (let i = 0; i < 32; i += 1) {
      const a = (i / 32) * 2 * Math.PI;
      const color = i % 2 === 0 ? '#ffffff' : '#f5d76e';
      ctx.save();
      ctx.shadowColor = color;
      ctx.shadowBlur = 10 * scale;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * (radius + 7 * scale), cy + Math.sin(a) * (radius + 7 * scale), 3.2 * scale, 0, 2 * Math.PI);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }
  }

  if (wheelStyle === 'space') {
    // Estrellitas sobre el borde
    for (let i = 0; i < 26; i += 1) {
      const a = (i / 26) * 2 * Math.PI + ((i * 37) % 11) / 30;
      const rr = radius + (4 + ((i * 53) % 9)) * scale;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, (0.8 + ((i * 17) % 3) * 0.6) * scale, 0, 2 * Math.PI);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.fill();
    }
  }

  if (!skipHub) {
    const hubRadius = wheelStyle === 'vegas' ? 28 * scale : 22 * scale;
    const hubGrad = ctx.createRadialGradient(cx - 4, cy - 4, 0, cx, cy, hubRadius);

    if (wheelStyle === 'vegas') {
      hubGrad.addColorStop(0, '#f7e6ba');
      hubGrad.addColorStop(0.7, '#d8b25c');
      hubGrad.addColorStop(1, '#7a5d25');
    } else {
      hubGrad.addColorStop(0, '#ffffff');
      hubGrad.addColorStop(0.7, '#f0f0f0');
      hubGrad.addColorStop(1, '#e0e0e0');
    }
    ctx.beginPath();
    ctx.arc(cx, cy, hubRadius, 0, 2 * Math.PI);
    ctx.fillStyle = hubGrad;
    ctx.fill();
    ctx.strokeStyle =
      wheelStyle === 'vegas' ? 'rgba(255, 232, 173, 0.9)' : 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = wheelStyle === 'vegas' ? 2.2 * scale : 1.5 * scale;
    ctx.stroke();
  }
};

const WheelCanvas = ({
  names,
  spinning,
  onSpinEnd,
  onClick,
  colors,
  pointer,
  pointerClass,
  pointerType,
  center,
  wheelStyle,
  segmentLogos = null,
  logoRotationStep = 0,
}) => {
  const [claudeInput, setClaudeInput] = useState(CLAUDE_PHRASE); // ya viene escrita
  const claudeMatch = claudeInput.trim().toLowerCase() === CLAUDE_PHRASE.toLowerCase();
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const angleRef = useRef(0);
  const animRef = useRef(null);
  const startTimeRef = useRef(null);
  const targetAngleRef = useRef(null);
  const startAngleRef = useRef(null);
  const idleAnimRef = useRef(null);
  const lastIdleTimeRef = useRef(null);

  const [size, setSize] = useState(BASE_SIZE);
  const [logoLoadVersion, setLogoLoadVersion] = useState(0);
  const logoImagesRef = useRef(new Map());

  useEffect(() => {
    if (!segmentLogos?.length) {
      logoImagesRef.current = new Map();
      return () => {};
    }

    let cancelled = false;
    const pending = new Set(segmentLogos);
    const loaded = new Map();

    const markLoaded = (src, img) => {
      if (cancelled) return;

      loaded.set(src, img);
      pending.delete(src);

      if (pending.size === 0) {
        logoImagesRef.current = loaded;
        setLogoLoadVersion((v) => v + 1);
      }
    };

    segmentLogos.forEach((src) => {
      const existing = logoImagesRef.current.get(src);

      if (existing?.complete) {
        markLoaded(src, existing);
        return;
      }

      const img = new Image();

      img.onload = () => markLoaded(src, img);
      img.onerror = () => {
        pending.delete(src);

        if (pending.size === 0) {
          logoImagesRef.current = loaded;
          setLogoLoadVersion((v) => v + 1);
        }
      };
      img.src = src;

      if (img.complete) {
        markLoaded(src, img);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [segmentLogos]);

  const drawCb = useCallback(() => {
    const canvas = canvasRef.current;

    if (!canvas || !names.length) {
      return;
    }

    const ctx = canvas.getContext('2d');

    drawWheel(
      ctx,
      names,
      angleRef.current,
      size,
      colors,
      !!center,
      wheelStyle,
      segmentLogos,
      segmentLogos?.length ? logoImagesRef.current : null,
      logoRotationStep,
    );
  }, [
    names,
    size,
    colors,
    center,
    wheelStyle,
    segmentLogos,
    logoRotationStep,
    logoLoadVersion,
  ]);

  const drawRef = useRef(drawCb);
  drawRef.current = drawCb;

  useEffect(() => {
    drawRef.current();
  }, []);

  useEffect(() => {
    const roRef = { current: null };

    let t3;

    const getSizeFromViewport = () => {
      const padding = 32;
      const reservedHeight = 80;
      const maxW = window.innerWidth - padding;
      const maxH = window.innerHeight - reservedHeight;
      const maxSize = Math.min(maxW, maxH) - 16;

      return Math.max(200, Math.min(maxSize, MAX_SIZE));
    };

    const updateSize = () => {
      const container = containerRef.current;
      const viewportSize = getSizeFromViewport();

      if (
        container &&
        container.clientWidth > 0 &&
        container.clientHeight > 0
      ) {
        const containerSize =
          Math.min(container.clientWidth, container.clientHeight) - 20;

        setSize(Math.max(200, Math.min(viewportSize, containerSize)));
      } else {
        setSize(viewportSize);
      }
    };

    updateSize();
    requestAnimationFrame(updateSize);

    const t1 = setTimeout(updateSize, 100);
    const t2 = setTimeout(updateSize, 400);

    const container = containerRef.current;

    if (container) {
      roRef.current = new ResizeObserver(() =>
        requestAnimationFrame(updateSize),
      );
      roRef.current.observe(container);
    } else {
      t3 = setTimeout(() => {
        if (containerRef.current) {
          roRef.current = new ResizeObserver(() =>
            requestAnimationFrame(updateSize),
          );
          roRef.current.observe(containerRef.current);
          updateSize();
        }
      }, 50);
    }

    window.addEventListener('resize', updateSize);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);

      if (t3) {
        clearTimeout(t3);
      }

      if (roRef.current && container) {
        roRef.current.disconnect();
      }

      window.removeEventListener('resize', updateSize);
    };
  }, []);

  useEffect(() => {
    if (spinning) {
      if (idleAnimRef.current) {
        cancelAnimationFrame(idleAnimRef.current);
        idleAnimRef.current = null;
        lastIdleTimeRef.current = null;
      }

      return () => {};
    }

    const IDLE_SPEED = 0.00025;

    const tick = (timestamp) => {
      if (lastIdleTimeRef.current !== null) {
        angleRef.current += IDLE_SPEED * (timestamp - lastIdleTimeRef.current);
      }

      lastIdleTimeRef.current = timestamp;
      drawRef.current();
      idleAnimRef.current = requestAnimationFrame(tick);
    };

    idleAnimRef.current = requestAnimationFrame(tick);

    return () => {
      if (idleAnimRef.current) {
        cancelAnimationFrame(idleAnimRef.current);
        idleAnimRef.current = null;
      }
    };
  }, [spinning]);

  const namesRef = useRef(names);
  namesRef.current = names;
  const segmentLogosRef = useRef(segmentLogos);
  segmentLogosRef.current = segmentLogos;
  const logoRotationStepRef = useRef(logoRotationStep);
  logoRotationStepRef.current = logoRotationStep;
  const onSpinEndRef = useRef(onSpinEnd);
  onSpinEndRef.current = onSpinEnd;

  useEffect(() => {
    if (!spinning || !namesRef.current.length) {
      return () => {};
    }

    const currentNames = namesRef.current;
    const currentSegmentLogos = segmentLogosRef.current;
    const currentLogoRotationStep = logoRotationStepRef.current;
    const currentOnSpinEnd = onSpinEndRef.current;

    const segmentAngle = (2 * Math.PI) / currentNames.length;
    const winnerIndex = secureRandomInt(currentNames.length);
    const extraSpins = (5 + secureRandomInt(5)) * 2 * Math.PI;
    const targetSegmentCenter = winnerIndex * segmentAngle + segmentAngle / 2;
    const stopAngle = -targetSegmentCenter;
    const totalRotation =
      extraSpins +
      ((stopAngle - (angleRef.current % (2 * Math.PI)) + 2 * Math.PI) %
        (2 * Math.PI));

    startAngleRef.current = angleRef.current;
    targetAngleRef.current = angleRef.current + totalRotation;
    startTimeRef.current = null;

    const animate = (timestamp) => {
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / SPIN_DURATION, 1);
      const eased = easeOutCubic(progress);

      angleRef.current =
        startAngleRef.current +
        (targetAngleRef.current - startAngleRef.current) * eased;
      drawRef.current();

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        angleRef.current = targetAngleRef.current;
        drawRef.current();
        const badgeIndex = currentSegmentLogos?.length
          ? (winnerIndex + currentLogoRotationStep) % currentSegmentLogos.length
          : -1;
        currentOnSpinEnd(currentNames[winnerIndex], badgeIndex);
      }
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      if (animRef.current) {
        cancelAnimationFrame(animRef.current);
        animRef.current = null;
      }
    };
  }, [spinning]);

  const handleClaudeSpin = () => {
    if (claudeMatch && !spinning) {
      onClick();
    }
  };

  const handleClaudeKey = (e) => {
    if (e.key === 'Enter' && claudeMatch && !spinning) {
      onClick();
    }
  };

  const pointerScale = size / BASE_SIZE;

  return (
    <div
      ref={containerRef}
      className={`wheel-canvas-wrapper${spinning ? ' wheel-canvas-wrapper--spinning' : ''}`}
    >
      <div
        className="wheel-canvas-inner"
        style={{
          width: size,
          height: size,
          '--pointer-scale': pointerScale,
        }}
      >
        <canvas
          ref={canvasRef}
          width={size}
          height={size}
          className={`wheel-canvas${spinning ? ' wheel-canvas--spinning' : ''}${pointerType === 'claude' ? ' wheel-canvas--claude' : ''}`}
          onClick={spinning || pointerType === 'claude' ? undefined : onClick}
        />
        {pointerType === 'claude' ? (
          <div className="wheel-pointer wheel-pointer--claude">
            <div className="claude-pointer">
              <div className="claude-pointer__btn-wrap">
                <button
                  type="button"
                  className="claude-pointer__btn"
                  disabled={!claudeMatch || spinning}
                  onClick={handleClaudeSpin}
                  aria-label="Girar la rueda"
                >
                  <img src="/ClaudeBtn.png" alt="" className="claude-pointer__logo" />
                </button>
                {!claudeMatch && !spinning && (
                  <span className="claude-pointer__tooltip">
                    Escribe &quot;Claude gira la rueda&quot; para habilitar
                  </span>
                )}
              </div>
              <input
                type="text"
                className="claude-pointer__input"
                placeholder={CLAUDE_PHRASE}
                value={claudeInput}
                onChange={(e) => setClaudeInput(e.target.value)}
                onKeyDown={handleClaudeKey}
                disabled={spinning}
              />
            </div>
          </div>
        ) : (
          <div className={`wheel-pointer${pointer ? ' wheel-pointer--custom' : ''}${pointerClass ? ` wheel-pointer--${pointerClass}` : ''}`} aria-hidden>
            {pointer ? <img src={pointer} alt="" /> : <ShovelIcon />}
          </div>
        )}
        {center && (
          <img
            src={center}
            alt=""
            className="wheel-center"
            aria-hidden
            style={{ '--wheel-size': `${size}px` }}
          />
        )}
      </div>
    </div>
  );
};

export { WheelCanvas };
