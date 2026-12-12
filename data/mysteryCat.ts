// Elegant, warm minimalist mystery teaser portraits for kittens coming soon to the sanctuary

export const createMysteryCatImage = (name: string, note = 'Próximamente en adopción'): string => {
  const isNikki = name.toLowerCase().includes('nikki');
  const isMariah = name.toLowerCase().includes('mariah');
  const isTom = name.toLowerCase().includes('tom') || name.toLowerCase().includes('holland');
  const isCheddar = name.toLowerCase().includes('cheddar');
  const isBrava = name.toLowerCase().includes('brava');
  const isAlioli = name.toLowerCase().includes('alioli');
  const isWhite = name.toLowerCase().includes('daiquiri') || name.toLowerCase().includes('daikiri') || name.toLowerCase().includes('malib') || name.toLowerCase() === 'ron' || name.toLowerCase().includes('blanca') || name.toLowerCase().includes('blanco') || name.toLowerCase().includes('aurora') || name.toLowerCase().includes('bambi');
  const isBlack = name.toLowerCase().includes('negra') || name.toLowerCase().includes('negro') || name.toLowerCase().includes('ariel') || name.toLowerCase().includes('sin nombre') || name.toLowerCase().includes('rúcula') || name.toLowerCase().includes('rucula');
  const isBebita1 = name.toLowerCase().includes('bebita 1') || name.toLowerCase().includes('bebé 1') || name.toLowerCase().includes('bellota');
  const isBebita2 = name.toLowerCase().includes('bebita 2') || name.toLowerCase().includes('bebé 2') || name.toLowerCase().includes('trufa');
  const isRatona = name.toLowerCase().includes('ratona');
  const isBellota = name.toLowerCase().includes('bellota');
  const isTrufa = name.toLowerCase().includes('trufa');

  const accentColor = isBellota ? '#d97706' : isTrufa ? '#a855f7' : isRatona ? '#ec4899' : isNikki ? '#e0a96d' : isMariah ? '#c27845' : isTom ? '#d97706' : isCheddar ? '#f59e0b' : isBrava ? '#e11d48' : isAlioli ? '#ca8a04' : isBlack ? '#475569' : isWhite ? '#0284c7' : isBebita1 ? '#ec4899' : isBebita2 ? '#a855f7' : '#d49b6a';
  const highlightColor = isBellota ? '#fde047' : isTrufa ? '#e9d5ff' : isRatona ? '#fbcfe8' : isNikki ? '#fef08a' : isMariah ? '#fcd34d' : isTom ? '#fde047' : isCheddar ? '#fef08a' : isBrava ? '#fecdd3' : isAlioli ? '#fef9c3' : isBlack ? '#94a3b8' : isWhite ? '#bae6fd' : isBebita1 ? '#fbcfe8' : isBebita2 ? '#e9d5ff' : '#fed7aa';
  const softBg = isBellota ? '#fffbeb' : isTrufa ? '#faf5ff' : isRatona ? '#fff1f2' : isNikki ? '#fcf9f5' : isMariah ? '#faf5f0' : isBrava ? '#fff1f2' : (isWhite || isBlack) ? '#f8fafc' : isBebita1 ? '#fff1f2' : isBebita2 ? '#faf5ff' : '#faf6f0';
  const midBg = isBellota ? '#fef3c7' : isTrufa ? '#f3e8ff' : isRatona ? '#fce7f3' : isNikki ? '#f4ece2' : isMariah ? '#f3e8dc' : isBrava ? '#ffe4e6' : (isWhite || isBlack) ? '#f1f5f9' : isBebita1 ? '#fce7f3' : isBebita2 ? '#f3e8ff' : '#f2e8dc';
  const darkBg = isBellota ? '#fde68a' : isTrufa ? '#e9d5ff' : isRatona ? '#fbcfe8' : isNikki ? '#ece0d1' : isMariah ? '#e9ded1' : isBrava ? '#fecdd3' : (isWhite || isBlack) ? '#e2e8f0' : isBebita1 ? '#fbcfe8' : isBebita2 ? '#e9d5ff' : '#eae0d2';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="100%" height="100%">
  <defs>
    <!-- Warm luxury ambient background -->
    <radialGradient id="bgGlow" cx="50%" cy="45%" r="65%">
      <stop offset="0%" stop-color="${softBg}"/>
      <stop offset="60%" stop-color="${midBg}"/>
      <stop offset="100%" stop-color="${darkBg}"/>
    </radialGradient>

    <!-- Warm golden inner halo -->
    <radialGradient id="sunHalo" cx="50%" cy="42%" r="42%">
      <stop offset="0%" stop-color="#fbbf24" stop-opacity="0.30"/>
      <stop offset="50%" stop-color="#f59e0b" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="#f59e0b" stop-opacity="0"/>
    </radialGradient>

    <!-- Metallic warm gold gradient -->
    <linearGradient id="goldRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="35%" stop-color="#d97706"/>
      <stop offset="70%" stop-color="#b45309"/>
      <stop offset="100%" stop-color="#78350f"/>
    </linearGradient>

    <!-- Soft charcoal bronze for kitten silhouette -->
    <linearGradient id="charcoalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#44403c"/>
      <stop offset="100%" stop-color="#292524"/>
    </linearGradient>

    <!-- Drop shadow filter -->
    <filter id="gentleShadow" x="-10%" y="-10%" width="120%" height="125%">
      <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#78350f" flood-opacity="0.12"/>
    </filter>
    <filter id="softBadgeShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#000000" flood-opacity="0.08"/>
    </filter>
  </defs>

  <!-- Background -->
  <rect width="800" height="800" fill="url(#bgGlow)"/>

  <!-- Subtle ornamental corner frames -->
  <path d="M 60 90 L 60 60 L 90 60" fill="none" stroke="#d6c7b2" stroke-width="2" stroke-linecap="round"/>
  <path d="M 740 90 L 740 60 L 710 60" fill="none" stroke="#d6c7b2" stroke-width="2" stroke-linecap="round"/>
  <path d="M 60 710 L 60 740 L 90 740" fill="none" stroke="#d6c7b2" stroke-width="2" stroke-linecap="round"/>
  <path d="M 740 710 L 740 740 L 710 740" fill="none" stroke="#d6c7b2" stroke-width="2" stroke-linecap="round"/>

  <!-- Golden warm light halo -->
  <circle cx="400" cy="380" r="280" fill="url(#sunHalo)"/>

  <!-- Outer medallion circle with dashed orbit -->
  <circle cx="400" cy="380" r="230" fill="none" stroke="#e7dac7" stroke-width="1.5"/>
  <circle cx="400" cy="380" r="215" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="6 8" opacity="0.45"/>
  
  <!-- Central circular card -->
  <circle cx="400" cy="380" r="195" fill="#ffffff" filter="url(#gentleShadow)"/>
  <circle cx="400" cy="380" r="195" fill="none" stroke="url(#goldRibbon)" stroke-width="2" opacity="0.6"/>

  <!-- Floating delicate gold sparkles around medallion -->
  <path d="M400 130 Q400 144 414 144 Q400 144 400 158 Q400 144 386 144 Q400 144 400 130Z" fill="#d97706"/>
  <path d="M230 220 Q230 230 240 230 Q230 230 230 240 Q230 230 220 230 Q230 230 230 220Z" fill="#f59e0b" opacity="0.8"/>
  <path d="M570 220 Q570 230 580 230 Q570 230 570 240 Q570 230 560 230 Q570 230 570 220Z" fill="#f59e0b" opacity="0.8"/>
  <circle cx="210" cy="340" r="3" fill="#d97706" opacity="0.4"/>
  <circle cx="590" cy="340" r="3" fill="#d97706" opacity="0.4"/>
  <circle cx="225" cy="460" r="2.5" fill="#b45309" opacity="0.35"/>
  <circle cx="575" cy="460" r="2.5" fill="#b45309" opacity="0.35"/>

  <!-- ADORABLE & ELEGANT KITTEN SILHOUETTE -->
  <g transform="translate(400, 385)">
    <!-- Cat body and tail -->
    <!-- Tail curving upwards gracefully -->
    <path d="M 45 60 C 85 55, 105 10, 85 -30 C 78 -45, 62 -40, 68 -22 C 75 0, 60 40, 20 60 Z" fill="url(#charcoalGrad)"/>
    
    <!-- Body back and chest -->
    <path d="M -55 80 C -60 40, -45 5, -20 -15 C -10 -25, 10 -25, 20 -15 C 45 5, 60 40, 55 80 C 45 88, -45 88, -55 80 Z" fill="url(#charcoalGrad)"/>

    <!-- Paws sitting neatly -->
    <ellipse cx="-22" cy="78" rx="14" ry="9" fill="#292524"/>
    <ellipse cx="22" cy="78" rx="14" ry="9" fill="#292524"/>

    <!-- Kitten Head -->
    <circle cx="0" cy="-45" r="48" fill="url(#charcoalGrad)"/>

    <!-- Left and Right Ears (curved, cute kitten proportions) -->
    <path d="M -40 -60 L -54 -115 C -45 -118, -25 -105, -12 -78 Z" fill="url(#charcoalGrad)"/>
    <path d="M 40 -60 L 54 -115 C 45 -118, 25 -105, 12 -78 Z" fill="url(#charcoalGrad)"/>

    <!-- Inner ear soft warm pink/gold accents -->
    <path d="M -36 -66 L -46 -104 C -40 -105, -28 -95, -18 -78 Z" fill="#fed7aa" opacity="0.75"/>
    <path d="M 36 -66 L 46 -104 C 40 -105, 28 -95, 18 -78 Z" fill="#fed7aa" opacity="0.75"/>

    <!-- Cute delicate kitten eyes (warm, kind & curious) -->
    <ellipse cx="-18" cy="-44" rx="7" ry="9" fill="#fbbf24"/>
    <ellipse cx="-18" cy="-44" rx="3.5" ry="8" fill="#1c1917"/>
    <circle cx="-16" cy="-47" r="2.5" fill="#ffffff"/>
    
    <ellipse cx="18" cy="-44" rx="7" ry="9" fill="#fbbf24"/>
    <ellipse cx="18" cy="-44" rx="3.5" ry="8" fill="#1c1917"/>
    <circle cx="20" cy="-47" r="2.5" fill="#ffffff"/>

    <!-- Tiny sweet nose -->
    <polygon points="0,-28 -4,-33 4,-33" fill="#fca5a5"/>

    <!-- Delicate mouth -->
    <path d="M -5 -24 Q 0 -21 5 -24" fill="none" stroke="#78716c" stroke-width="1.5" stroke-linecap="round"/>

    <!-- Whiskers (fine, elegant) -->
    <path d="M -12 -28 Q -45 -34 -70 -30 M -12 -25 Q -45 -25 -68 -18 M -12 -22 Q -45 -16 -62 -6" fill="none" stroke="#a8a29e" stroke-width="1.2" opacity="0.75" stroke-linecap="round"/>
    <path d="M 12 -28 Q 45 -34 70 -30 M 12 -25 Q 45 -25 68 -18 M 12 -22 Q 45 -16 62 -6" fill="none" stroke="#a8a29e" stroke-width="1.2" opacity="0.75" stroke-linecap="round"/>

    <!-- Delicate golden collar ribbon with little heart charm -->
    <path d="M -22 -12 Q 0 -6 22 -12 Q 20 -3 0 1 Q -20 -3 -22 -12 Z" fill="url(#goldRibbon)"/>
    <circle cx="0" cy="2" r="5" fill="#d97706"/>
    <!-- Small heart in charm -->
    <path d="M 0 0 C -2 -3, -4 -1, 0 4 C 4 -1, 2 -3, 0 0 Z" fill="#fef08a"/>
  </g>

  <!-- Top Ribbon Badge -->
  <g transform="translate(400, 155)" filter="url(#softBadgeShadow)">
    <rect x="-105" y="-16" width="210" height="32" rx="16" fill="#fdfbf7" stroke="#e7dac7" stroke-width="1.2"/>
    <text x="0" y="5" font-family="ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="11" font-weight="700" letter-spacing="2.5" fill="#92400e" text-anchor="middle">
      ${note.toLowerCase().includes('recuperación') ? '❤️‍🩹 EN RECUPERACIÓN' : note.toLowerCase().includes('en adopción') && !note.toLowerCase().includes('próximamente') ? '🐾 EN ADOPCIÓN' : '✨ NUEVA LLEGADA'}
    </text>
  </g>

  <!-- Bottom Mystery Badge with Name -->
  <g transform="translate(400, 625)" filter="url(#softBadgeShadow)">
    <!-- Pill button container -->
    <rect x="-160" y="-24" width="320" height="48" rx="24" fill="#ffffff" stroke="url(#goldRibbon)" stroke-width="1.6"/>
    <text x="0" y="6" font-family="ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="15" font-weight="800" letter-spacing="3" fill="#78350f" text-anchor="middle">
      ✦ ${name.toUpperCase()} ✦
    </text>
  </g>

  <!-- Subtitle note -->
  <text x="400" y="695" font-family="ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="12.5" font-weight="600" letter-spacing="1.5" fill="#8c7e6d" text-anchor="middle">
    ${note.toUpperCase()}
  </text>
</svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

export const NIKKI_MYSTERY_IMAGE = createMysteryCatImage('Nikki');
export const TOFU_MYSTERY_IMAGE = createMysteryCatImage('Tofu');
export const EVOLE_MYSTERY_IMAGE = createMysteryCatImage('Évole');
export const TOM_HOLLAND_MYSTERY_IMAGE = createMysteryCatImage('Tom Holland', 'En adopción');
export const RON_MYSTERY_IMAGE = TOM_HOLLAND_MYSTERY_IMAGE;
export const MARIAH_CAREY_MYSTERY_IMAGE = createMysteryCatImage('Mariah Carey');
export const CHEDDAR_MYSTERY_IMAGE = createMysteryCatImage('Cheddar');
export const BRAVA_MYSTERY_IMAGE = createMysteryCatImage('Brava');
export const ALIOLI_MYSTERY_IMAGE = createMysteryCatImage('Alioli');
export const DAIQUIRI_MYSTERY_IMAGE = createMysteryCatImage('Daiquiri');
export const DAIKIRI_MYSTERY_IMAGE = DAIQUIRI_MYSTERY_IMAGE;
export const RON_KITTEN_MYSTERY_IMAGE = createMysteryCatImage('Ron');
export const MALIBU_MYSTERY_IMAGE = createMysteryCatImage('Malibú');
export const BEBITA1_MYSTERY_IMAGE = createMysteryCatImage('Bebita 1', 'Próximamente');
export const BEBITA2_MYSTERY_IMAGE = createMysteryCatImage('Bebita 2', 'Próximamente');
export const AURORA_MYSTERY_IMAGE = createMysteryCatImage('Aurora', 'Próximamente');
export const ARIEL_MYSTERY_IMAGE = createMysteryCatImage('Ariel', 'Próximamente');
export const BAMBI_MYSTERY_IMAGE = createMysteryCatImage('Bambi', 'Próximamente');
export const BEBITA_BLANCA_MYSTERY_IMAGE = AURORA_MYSTERY_IMAGE;
export const BEBITA_NEGRA_MYSTERY_IMAGE = ARIEL_MYSTERY_IMAGE;
export const BEBE_BLANCO_MYSTERY_IMAGE = BAMBI_MYSTERY_IMAGE;
export const RATONA_MYSTERY_IMAGE = createMysteryCatImage('Ratona', 'Próximamente');
export const BEBE1_MYSTERY_IMAGE = createMysteryCatImage('Bebé 1', 'Próximamente');
export const BEBE2_MYSTERY_IMAGE = createMysteryCatImage('Bebé 2', 'Próximamente');
export const BELLOTA_MYSTERY_IMAGE = createMysteryCatImage('Bellota', 'Próximamente');
export const TRUFA_MYSTERY_IMAGE = createMysteryCatImage('Trufa', 'Próximamente');
export const CARBONARA_MYSTERY_IMAGE = createMysteryCatImage('Carbonara', 'Próximamente');
export const MICHIGAN_MYSTERY_IMAGE = createMysteryCatImage('Michigan', 'Próximamente');
export const SIN_NOMBRE_GRIS_MYSTERY_IMAGE = createMysteryCatImage('Sin nombre aún', 'En recuperación');
export const RUCULA_MYSTERY_IMAGE = createMysteryCatImage('Rúcula', 'En recuperación');
export const MULAN_MYSTERY_IMAGE = createMysteryCatImage('Mulán', 'Próximamente');
export const MUSHU_MYSTERY_IMAGE = createMysteryCatImage('Mushu', 'Próximamente');
export const MYSTERY_CAT_IMAGE = NIKKI_MYSTERY_IMAGE;
