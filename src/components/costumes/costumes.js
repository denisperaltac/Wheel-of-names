// Trajes que se montan debajo de la cara del ganador.
// La clave es el id del escudo (casa de Hogwarts o equipo) que sale en la rueda.
//
// Camisetas (type: 'jersey'):
//   pattern: 'solid' | 'band' | 'sash' | 'stripes' | 'halves'
//   base:    color principal
//   accent:  color de la franja / banda / segunda raya / mitad derecha
//   sleeves: color de mangas y hombros (opcional, por defecto el del cuerpo)
//   collar:  color del cuello
//   trim:    vivo fino del cuello (opcional)
//
// Túnicas (type: 'robe'):
//   primary / secondary: colores de la casa (forro, corbata, escote del suéter)
//
// Otros: 'croupier' (chaleco + moño + credencial con el nombre), 'hoodie' (buzo con capucha)
//        'santa' (Papá Noel con gorro), 'hero' (capa, antifaz e inicial), 'astronaut' (traje y casco)
//        'pirate' (casaca, sombrero y parche), 'asador' (delantal y gorro de chef), 'gala' (esmoquin
//        y gorrito), 'gaucho' (poncho, pañuelo y boina) y 'royal' (capa de armiño y corona).
//
// logo: escudo propio del traje, para las ruedas que no tienen escudo por ganador
//       (Argentina, River, Claude). Si el ganador trae escudo, se usa ese.

const COSTUMES = {
  // ---- Hogwarts ----
  gryffindor: { type: 'robe', primary: '#7f0909', secondary: '#e3a000' },
  hufflepuff: { type: 'robe', primary: '#e8b02a', secondary: '#1f1f1f' },
  ravenclaw: { type: 'robe', primary: '#16275e', secondary: '#a87a3a' },
  slytherin: { type: 'robe', primary: '#1a472a', secondary: '#b5b5b5' },

  // ---- Fútbol ----
  boca: { type: 'jersey', pattern: 'band', base: '#0b2e86', accent: '#f6c400', collar: '#0b2e86', trim: '#f6c400' },
  river: { type: 'photoShirt', image: '/River.png' }, // foto de la camiseta, ya trae el escudo
  barcelona: { type: 'jersey', pattern: 'stripes', base: '#a50044', accent: '#004d98', collar: '#0b1f4d', trim: '#edbb00' },
  realMadrid: { type: 'jersey', pattern: 'solid', base: '#f8f8f8', collar: '#f8f8f8', trim: '#c9a227' },
  manchesterCity: { type: 'jersey', pattern: 'solid', base: '#6cabdd', collar: '#1c2c5b' },
  manchesterUnited: { type: 'jersey', pattern: 'solid', base: '#da291c', collar: '#111111', trim: '#ffffff' },
  colon: { type: 'jersey', pattern: 'halves', base: '#c8102e', accent: '#141414', collar: '#141414', trim: '#ffffff' },
  union: { type: 'jersey', pattern: 'stripes', base: '#d71920', accent: '#f7f7f7', collar: '#d71920' },
  barracas: { type: 'jersey', pattern: 'stripes', base: '#d4141c', accent: '#f7f7f7', sleeves: '#151515', collar: '#151515', trim: '#ffffff' },

  // ---- Ruedas temáticas (por paleta) ----
  argentina: {
    type: 'jersey',
    pattern: 'stripes',
    stripeWidth: 58,
    base: '#75aadb',
    accent: '#ffffff',
    collar: '#1b2a4a',
    trim: '#ffffff',
    logo: '/centers/LogoAFA.png',
  },
  vegas: { type: 'croupier', vest: '#151515', tie: '#b10f2e', tag: '#d4af37' },
  navidad: { type: 'santa', coat: '#c8102e', belt: '#1a1a1a', buckle: '#e3b341' },
  superheroe: { type: 'hero' }, // colores por persona, ver HERO_VARIANTS
  espacial: { type: 'astronaut' },
  piratas: { type: 'pirate', coat: '#7f1d1d', trim: '#d4a72c' },
  asado: { type: 'asador' },
  anioNuevo: { type: 'gala' },
  gaucho: { type: 'gaucho' },
  realeza: { type: 'royal' },
  formula1: { type: 'racer' }, // los colores y disfraces por persona están en CostumedAvatar
  halloween: { type: 'spooky' },
  playa: { type: 'beach' },
  retro: { type: 'pixel' },
  claude: { type: 'hoodie', base: '#d97757', strings: '#f4ece1', logo: '/centers/Claude.png', crestTint: '#f4ece1' },
};

const getCostume = (badgeId) => (badgeId ? COSTUMES[badgeId] ?? null : null);

export { COSTUMES, getCostume };
