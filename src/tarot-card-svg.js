/**
 * Procedurally generated SVG art for each tarot card.
 * Uses TUI design-system–friendly colors and Rider-Waite–inspired symbolism.
 */

const COLORS = {
  bg: '#0a0a0a',
  fg: '#f2f2f2',
  accent: '#00d4ff',
  accent2: '#ff00ff',
  muted: '#9aa0a6',
  border: 'rgba(255,255,255,0.28)',
};

const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];

/** Major Arcana: simple geometric motifs per card (Rider-Waite themes) */
function majorArcanaMotif(id, cx, cy, size) {
  const n = parseInt(id.replace('major-', ''), 10);
  const s = size * 0.9;
  const parts = [];
  switch (n) {
    case 0:  // Fool — step / cliff
      parts.push(`<path d="M${cx} ${cy + s} L${cx} ${cy - s * 0.3} L${cx + s * 0.4} ${cy}" stroke="${COLORS.accent}" fill="none" stroke-width="1.5"/>`);
      break;
    case 1:  // Magician — four elements (triangle, cup, blade, coin)
      parts.push(`<circle cx="${cx - s * 0.35}" cy="${cy - s * 0.35}" r="${s * 0.12}" fill="none" stroke="${COLORS.fg}"/>`);
      parts.push(`<path d="M${cx + s * 0.2} ${cy + s * 0.35} L${cx + s * 0.35} ${cy - s * 0.1} L${cx + s * 0.05} ${cy - s * 0.1} Z" fill="none" stroke="${COLORS.fg}"/>`);
      parts.push(`<path d="M${cx - s * 0.2} ${cy + s * 0.2} v${s * 0.3} M${cx - s * 0.35} ${cy + s * 0.35} h${s * 0.3}" fill="none" stroke="${COLORS.muted}"/>`);
      parts.push(`<polygon points="${cx - s * 0.08},${cy + s * 0.38} ${cx + s * 0.08},${cy + s * 0.38} ${cx},${cy + s * 0.22}" fill="none" stroke="${COLORS.accent2}"/>`);
      break;
    case 2:  // High Priestess — crescent moon
      parts.push(`<path d="M${cx - s * 0.5} ${cy} A${s * 0.5} ${s * 0.5} 0 0 1 ${cx} ${cy - s * 0.5} A${s * 0.4} ${s * 0.4} 0 0 0 ${cx - s * 0.4} ${cy} Z" fill="${COLORS.accent}" opacity="0.3"/>`);
      parts.push(`<path d="M${cx - s * 0.5} ${cy} A${s * 0.5} ${s * 0.5} 0 0 1 ${cx} ${cy - s * 0.5}" fill="none" stroke="${COLORS.accent}" stroke-width="1.5"/>`);
      break;
    case 3:  // Empress — crown / abundance (curves)
      parts.push(`<path d="M${cx - s * 0.5} ${cy + s * 0.2} Q${cx} ${cy - s * 0.4} ${cx + s * 0.5} ${cy + s * 0.2}" fill="none" stroke="${COLORS.fg}" stroke-width="1.2"/>`);
      parts.push(`<path d="M${cx - s * 0.35} ${cy} Q${cx} ${cy - s * 0.25} ${cx + s * 0.35} ${cy}" fill="none" stroke="${COLORS.accent2}" stroke-width="1"/>`);
      break;
    case 4:  // Emperor — throne (angular)
      parts.push(`<path d="M${cx - s * 0.45} ${cy + s * 0.4} L${cx - s * 0.35} ${cy - s * 0.2} L${cx} ${cy + s * 0.1} L${cx + s * 0.35} ${cy - s * 0.2} L${cx + s * 0.45} ${cy + s * 0.4} Z" fill="none" stroke="${COLORS.fg}"/>`);
      break;
    case 5:  // Hierophant — keys / cross
      parts.push(`<path d="M${cx} ${cy - s * 0.4} v${s * 0.8} M${cx - s * 0.35} ${cy} h${s * 0.7}" stroke="${COLORS.fg}" stroke-width="1.2"/>`);
      parts.push(`<circle cx="${cx - s * 0.2}" cy="${cy - s * 0.15}" r="${s * 0.08}" fill="none" stroke="${COLORS.accent}"/>`);
      parts.push(`<circle cx="${cx + s * 0.2}" cy="${cy - s * 0.15}" r="${s * 0.08}" fill="none" stroke="${COLORS.accent}"/>`);
      break;
    case 6:  // Lovers — two pillars / duality
      parts.push(`<path d="M${cx - s * 0.35} ${cy + s * 0.4} v${-s * 0.8}" fill="none" stroke="${COLORS.fg}"/>`);
      parts.push(`<path d="M${cx + s * 0.35} ${cy + s * 0.4} v${-s * 0.8}" fill="none" stroke="${COLORS.fg}"/>`);
      parts.push(`<path d="M${cx - s * 0.1} ${cy - s * 0.2} L${cx + s * 0.1} ${cy - s * 0.2}" stroke="${COLORS.accent2}"/>`);
      break;
    case 7:  // Chariot — wheels
      parts.push(`<circle cx="${cx - s * 0.25}" cy="${cy + s * 0.1}" r="${s * 0.2}" fill="none" stroke="${COLORS.fg}"/>`);
      parts.push(`<circle cx="${cx + s * 0.25}" cy="${cy + s * 0.1}" r="${s * 0.2}" fill="none" stroke="${COLORS.fg}"/>`);
      parts.push(`<path d="M${cx - s * 0.25} ${cy + s * 0.1} L${cx + s * 0.25} ${cy + s * 0.1}" stroke="${COLORS.muted}"/>`);
      break;
    case 8:  // Strength — infinity / lemniscate
      parts.push(`<path d="M${cx - s * 0.4} ${cy} Q${cx} ${cy - s * 0.35} ${cx + s * 0.4} ${cy} Q${cx} ${cy + s * 0.35} ${cx - s * 0.4} ${cy}" fill="none" stroke="${COLORS.accent}" stroke-width="1.2"/>`);
      break;
    case 9:  // Hermit — lantern
      parts.push(`<path d="M${cx} ${cy - s * 0.35} v${s * 0.5}" stroke="${COLORS.fg}"/>`);
      parts.push(`<ellipse cx="${cx}" cy="${cy}" rx="${s * 0.2}" ry="${s * 0.15}" fill="none" stroke="${COLORS.accent}"/>`);
      parts.push(`<path d="M${cx - s * 0.2} ${cy} L${cx + s * 0.2} ${cy}" stroke="${COLORS.accent}"/>`);
      break;
    case 10: // Wheel of Fortune
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${s * 0.4}" fill="none" stroke="${COLORS.fg}"/>`);
      parts.push(`<path d="M${cx} ${cy - s * 0.4} L${cx} ${cy + s * 0.4} M${cx - s * 0.4} ${cy} L${cx + s * 0.4} ${cy}" stroke="${COLORS.muted}"/>`);
      parts.push(`<path d="M${cx - s * 0.28} ${cy - s * 0.28} L${cx + s * 0.28} ${cy + s * 0.28} M${cx + s * 0.28} ${cy - s * 0.28} L${cx - s * 0.28} ${cy + s * 0.28}" stroke="${COLORS.muted}"/>`);
      break;
    case 11: // Justice — scales
      parts.push(`<path d="M${cx} ${cy + s * 0.4} v${-s * 0.5} M${cx - s * 0.4} ${cy} h${s * 0.8}" stroke="${COLORS.fg}"/>`);
      parts.push(`<path d="M${cx - s * 0.4} ${cy} v${s * 0.25} M${cx + s * 0.4} ${cy} v${s * 0.25}" stroke="${COLORS.fg}"/>`);
      parts.push(`<circle cx="${cx - s * 0.4}" cy="${cy + s * 0.25}" r="${s * 0.08}" fill="none" stroke="${COLORS.accent}"/>`);
      parts.push(`<circle cx="${cx + s * 0.4}" cy="${cy + s * 0.25}" r="${s * 0.08}" fill="none" stroke="${COLORS.accent}"/>`);
      break;
    case 12: // Hanged Man — inverted figure (triangle)
      parts.push(`<path d="M${cx} ${cy - s * 0.3} L${cx + s * 0.25} ${cy + s * 0.35} L${cx - s * 0.25} ${cy + s * 0.35} Z" fill="none" stroke="${COLORS.fg}"/>`);
      parts.push(`<path d="M${cx} ${cy + s * 0.35} v${s * 0.2}" stroke="${COLORS.muted}"/>`);
      break;
    case 13: // Death — sickle / arc
      parts.push(`<path d="M${cx - s * 0.4} ${cy + s * 0.3} A${s * 0.5} ${s * 0.5} 0 0 1 ${cx + s * 0.4} ${cy - s * 0.2}" fill="none" stroke="${COLORS.fg}" stroke-width="1.2"/>`);
      break;
    case 14: // Temperance — pouring (two vessels)
      parts.push(`<path d="M${cx - s * 0.3} ${cy - s * 0.1} v${s * 0.35} M${cx + s * 0.3} ${cy + s * 0.1} v${s * 0.25}" stroke="${COLORS.fg}"/>`);
      parts.push(`<path d="M${cx - s * 0.25} ${cy - s * 0.1} L${cx + s * 0.25} ${cy - s * 0.1}" stroke="${COLORS.accent}"/>`);
      parts.push(`<path d="M${cx - s * 0.2} ${cy + s * 0.45} L${cx + s * 0.2} ${cy + s * 0.35}" stroke="${COLORS.accent}"/>`);
      break;
    case 15: // Devil — horns
      parts.push(`<path d="M${cx - s * 0.45} ${cy + s * 0.2} Q${cx - s * 0.3} ${cy - s * 0.3} ${cx} ${cy - s * 0.1}" fill="none" stroke="${COLORS.fg}"/>`);
      parts.push(`<path d="M${cx + s * 0.45} ${cy + s * 0.2} Q${cx + s * 0.3} ${cy - s * 0.3} ${cx} ${cy - s * 0.1}" fill="none" stroke="${COLORS.fg}"/>`);
      parts.push(`<circle cx="${cx}" cy="${cy + s * 0.2}" r="${s * 0.1}" fill="none" stroke="${COLORS.accent2}"/>`);
      break;
    case 16: // Tower — lightning / spire
      parts.push(`<path d="M${cx} ${cy - s * 0.4} L${cx} ${cy + s * 0.4}" stroke="${COLORS.fg}" stroke-width="1.5"/>`);
      parts.push(`<path d="M${cx - s * 0.15} ${cy + s * 0.4} L${cx + s * 0.15} ${cy + s * 0.4}" stroke="${COLORS.fg}"/>`);
      parts.push(`<path d="M${cx} ${cy} L${cx + s * 0.2} ${cy - s * 0.15} L${cx} ${cy - s * 0.1} L${cx - s * 0.15} ${cy + s * 0.1}" fill="none" stroke="${COLORS.accent}"/>`);
      break;
    case 17: // Star — many-point star
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 === 0 ? s * 0.4 : s * 0.2;
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        if (i === 0) parts.push(`<path d="M${x} ${y}`);
        else parts.push(`L${x} ${y}`);
      }
      parts.push(`Z" fill="${COLORS.accent}" opacity="0.25" stroke="${COLORS.accent}"/>`);
      break;
    case 18: // Moon — full moon + path
      parts.push(`<circle cx="${cx}" cy="${cy - s * 0.1}" r="${s * 0.35}" fill="none" stroke="${COLORS.fg}"/>`);
      parts.push(`<path d="M${cx - s * 0.5} ${cy + s * 0.35} Q${cx} ${cy + s * 0.2} ${cx + s * 0.5} ${cy + s * 0.35}" fill="none" stroke="${COLORS.muted}"/>`);
      break;
    case 19: // Sun — sun burst
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${s * 0.2}" fill="none" stroke="${COLORS.accent2}"/>`);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        parts.push(`<path d="M${cx + Math.cos(a) * s * 0.2} ${cy + Math.sin(a) * s * 0.2} L${cx + Math.cos(a) * s * 0.4} ${cy + Math.sin(a) * s * 0.4}" stroke="${COLORS.accent2}"/>`);
      }
      break;
    case 20: // Judgement — trumpet / horn
      parts.push(`<path d="M${cx} ${cy - s * 0.35} L${cx} ${cy + s * 0.35}" stroke="${COLORS.fg}"/>`);
      parts.push(`<path d="M${cx - s * 0.08} ${cy - s * 0.35} L${cx - s * 0.2} ${cy + s * 0.35} M${cx + s * 0.08} ${cy - s * 0.35} L${cx + s * 0.2} ${cy + s * 0.35}" stroke="${COLORS.fg}"/>`);
      break;
    case 21: // World — globe / wreath
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${s * 0.38}" fill="none" stroke="${COLORS.accent}"/>`);
      parts.push(`<path d="M${cx - s * 0.38} ${cy} L${cx + s * 0.38} ${cy}" stroke="${COLORS.muted}"/>`);
      parts.push(`<ellipse cx="${cx}" cy="${cy}" rx="${s * 0.38}" ry="${s * 0.15}" fill="none" stroke="${COLORS.muted}"/>`);
      break;
    default:
      parts.push(`<circle cx="${cx}" cy="${cy}" r="${s * 0.2}" fill="none" stroke="${COLORS.fg}"/>`);
  }
  return parts.join('');
}

/** Suit symbol as single path/shape centered at (cx, cy) with size s */
function suitSymbol(suit, cx, cy, s) {
  switch (suit) {
    case 'wands':
      return `<path d="M${cx} ${cy + s * 0.4} L${cx} ${cy - s * 0.35} M${cx} ${cy - s * 0.35} L${cx - s * 0.05} ${cy - s * 0.45} M${cx} ${cy - s * 0.35} L${cx + s * 0.05} ${cy - s * 0.45}" stroke="${COLORS.fg}" fill="none" stroke-width="1.2"/>`;
    case 'cups':
      return `<path d="M${cx - s * 0.2} ${cy + s * 0.35} h${s * 0.4} v${-s * 0.25} q0 ${-s * 0.2} ${-s * 0.2} ${-s * 0.2} h${-s * 0.2} q${-s * 0.2} 0 ${-s * 0.2} ${s * 0.2} v${s * 0.25} Z" fill="none" stroke="${COLORS.fg}"/>`;
    case 'swords':
      return `<path d="M${cx} ${cy + s * 0.4} L${cx} ${cy - s * 0.4} M${cx - s * 0.15} ${cy + s * 0.05} L${cx + s * 0.15} ${cy + s * 0.05}" stroke="${COLORS.fg}" fill="none" stroke-width="1.2"/>`;
    case 'pentacles':
      return `<polygon points="${cx},${cy - s * 0.35} ${cx + s * 0.33},${cy + s * 0.1} ${cx + s * 0.1},${cy + s * 0.35} ${cx - s * 0.1},${cy + s * 0.35} ${cx - s * 0.33},${cy + s * 0.1}" fill="none" stroke="${COLORS.accent2}"/>`;
    default:
      return `<circle cx="${cx}" cy="${cy}" r="${s * 0.2}" fill="none" stroke="${COLORS.fg}"/>`;
  }
}

/** Pip count for minor (1–10 or court P/Kn/Q/K) */
function pipCount(id) {
  const m = id.match(/(\d+)|(ace|page|knight|queen|king)/i);
  if (m) {
    if (m[1]) return parseInt(m[1], 10);
    if (m[2]) return m[2].toLowerCase();
  }
  return 1;
}

/** Layout pips in a pattern; returns array of [x,y] in 0..1 */
function pipPositions(count) {
  const pos = [];
  if (count === 1 || count === 'ace') {
    pos.push([0.5, 0.5]);
    return pos;
  }
  if (count === 'page' || count === 'knight' || count === 'queen' || count === 'king') {
    pos.push([0.5, 0.5]);
    return pos;
  }
  const n = typeof count === 'string' ? 1 : count;
  if (n === 2) {
    pos.push([0.5, 0.3]); pos.push([0.5, 0.7]);
  } else if (n === 3) {
    pos.push([0.5, 0.25]); pos.push([0.5, 0.5]); pos.push([0.5, 0.75]);
  } else if (n === 4) {
    pos.push([0.35, 0.35]); pos.push([0.65, 0.35]); pos.push([0.35, 0.65]); pos.push([0.65, 0.65]);
  } else if (n === 5) {
    pos.push([0.35, 0.3]); pos.push([0.65, 0.3]); pos.push([0.5, 0.5]); pos.push([0.35, 0.7]); pos.push([0.65, 0.7]);
  } else if (n === 6) {
    pos.push([0.35, 0.28]); pos.push([0.65, 0.28]); pos.push([0.35, 0.5]); pos.push([0.65, 0.5]); pos.push([0.35, 0.72]); pos.push([0.65, 0.72]);
  } else if (n === 7) {
    pos.push([0.35, 0.25]); pos.push([0.65, 0.25]); pos.push([0.5, 0.42]); pos.push([0.35, 0.58]); pos.push([0.65, 0.58]); pos.push([0.35, 0.75]); pos.push([0.65, 0.75]);
  } else if (n === 8) {
    for (let row = 0; row < 3; row++)
      for (let col = 0; col < 3; col++)
        if (row !== 1 || col !== 1) pos.push([0.3 + col * 0.4, 0.25 + row * 0.35]);
  } else if (n === 9) {
    for (let row = 0; row < 3; row++)
      for (let col = 0; col < 3; col++)
        pos.push([0.3 + col * 0.4, 0.22 + row * 0.35]);
  } else if (n === 10) {
    [[0.35, 0.18], [0.65, 0.18], [0.25, 0.42], [0.5, 0.42], [0.75, 0.42], [0.25, 0.58], [0.5, 0.58], [0.75, 0.58], [0.35, 0.82], [0.65, 0.82]].forEach(([x, y]) => pos.push([x, y]));
  }
  return pos;
}

/** Build full SVG for one card */
export function generateCardSVG(card, options = {}) {
  const { width = 70, height = 120 } = options;
  const isReversed = card.isReversed === true;
  const id = card.id || '';
  const viewBox = `0 0 ${width} ${height}`;
  const border = 3;
  const innerW = width - border * 2;
  const innerH = height - border * 2;
  const cx = width / 2;
  const cy = height / 2;

  let content = '';
  const transform = isReversed ? `transform="rotate(180 ${cx} ${cy})"` : '';

  if (id.startsWith('major-')) {
    const num = id.replace('major-', '');
    const roman = ROMAN[parseInt(num, 10)] ?? num;
    content += `<text x="${cx}" y="${height * 0.12}" text-anchor="middle" fill="${COLORS.muted}" font-size="8" font-family="monospace">${roman}</text>`;
    content += `<g ${transform}>${majorArcanaMotif(id, cx, cy, Math.min(innerW, innerH) * 0.35)}</g>`;
  } else {
    const suit = id.split('-')[0];
    const count = pipCount(id);
    const positions = pipPositions(count);
    const pipSize = Math.min(innerW, innerH) * (positions.length === 1 ? 0.2 : 0.12);
    positions.forEach(([px, py]) => {
      const x = border + px * innerW;
      const y = border + py * innerH;
      content += `<g ${transform}>${suitSymbol(suit, x, y, pipSize)}</g>`;
    });
    if (typeof count === 'string' && count !== 'ace') {
      const label = count === 'knight' ? 'Kn' : count.slice(0, 1).toUpperCase();
      content += `<text x="${cx}" y="${height * 0.92}" text-anchor="middle" fill="${COLORS.muted}" font-size="7" font-family="monospace">${label}</text>`;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="100%" height="100%" style="display:block">
  <rect x="0" y="0" width="${width}" height="${height}" fill="${COLORS.bg}" stroke="${COLORS.border}" stroke-width="2"/>
  <rect x="${border}" y="${border}" width="${innerW}" height="${innerH}" fill="${COLORS.bg}" stroke="none"/>
  ${content}
</svg>`;
}
