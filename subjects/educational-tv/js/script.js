{
const $ = id => document.getElementById(id);
const D = d => '٠١٢٣٤٥٦٧٨٩'[d];
// الأرقام عربي، إلا جوه الأسماء الإنجليزي زي EC2 و Office 365
const ar = s => String(s).replace(/\d+[A-Za-z]\w*|[A-Za-z][\w+\-/]*(?: 365)?|\d+\.\d+|\d+|%/g, m => /[A-Za-z]/.test(m) ? m + (m.endsWith('+') ? '\u200e' : '') : m === '%' ? '٪' : m.replace('.', '٫').replace(/\d/g, D));
const hl = s => ar(s).replace(/\*(.+?)\*/g, '<mark>$1</mark>');

const P = {
  search:'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12M15 15l6 6',
  scale:'M12 3v18M7 21h10M4 7h16M4 7l-3 7h6zM20 7l-3 7h6z',
  bulb:'M9 18h6M10 21h4M8 15a7 7 0 1 1 8 0v1H8z',
  globe:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M2 12h20M12 2c5 5 5 15 0 20M12 2c-5 5-5 15 0 20',
  book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
  flag:'M5 22V3M5 4h13l-3 4 3 4H5',
  chart:'M3 3v18h18M8 17v-5M13 17V7M18 17v-8',
  link:'M10 14a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2M14 10a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2',
  gear:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3',
  target:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 11v2',
  person:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21c0-9 16-9 16 0',
  clock:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M12 7v5l4 2',
  school:'M12 3L1 9l11 6 11-6zM5 12v6c4 3 10 3 14 0v-6M23 9v7',
  puzzle:'M4 8h5a2.500 2.500 0 1 1 5 0h6v5a2.500 2.500 0 1 0 0 4v4H4z',
  heart:'M12 21C2 14 1 8 4 5s7-1 8 2c1-3 5-5 8-2s2 9-8 16',
  shield:'M12 2l9 3c0 9-3 14-9 17C6 19 3 14 3 5zM8 12l3 3 5-6',
  coin:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M15 8c-2-2-6-1-6 1 0 3 6 2 6 5 0 3-4 3-6 1M12 5v14',
  lang:'M3 4h18v13H11l-5 4v-4H3zM8 9h8M8 13h5',
  home:'M2 12L12 3l10 9M5 10v11h14V10M10 21v-6h4v6',
  cloud:'M7 19a5 5 0 0 1 0-10 6 6 0 0 1 11-1 5.500 5.500 0 0 1 0 11z',
  server:'M3 4h18v7H3zM3 13h18v7H3zM7 7.500h.1M7 16.500h.1M12 7.500h5M12 16.500h5',
  lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2',
  disk:'M3 6c0-4 18-4 18 0s-18 4-18 0v12c0 4 18 4 18 0V6M3 12c0 4 18 4 18 0',
  phone:'M7 2h10v20H7zM11 18.500h2',
  code:'M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16',
  trash:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',
  file:'M6 2h8l5 5v15H6zM14 2v5h5M9 13h7M9 17h7',
  key:'M8 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 13L21 4M17 8l3 3',
  bolt:'M13 2L4 14h7l-1 8 10-13h-7z',
  photo:'M3 5h18v15H3zM3 17l6-6 4 4 3-3 5 5M16 9h.1',
  tv:'M3 7h18v13H3zM8 2l4 5 4-5M7 11h7v5H7zM18 12h.1M18 15h.1',
  video:'M2 6h13v12H2zM15 10l7-4v12l-7-4',
  mic:'M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8',
  ear:'M7 9a5 5 0 0 1 10 0c0 4-4 4-4 8a3 3 0 0 1-6 1M10 9a2 2 0 0 1 4 0c0 2-2 2-2 4',
  eye:'M1 12c6-9 16-9 22 0-6 9-16 9-22 0M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
  film:'M3 4h18v16H3zM7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4',
  teacher:'M9 4h13v11h-9M6 5a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5M2 21v-5c0-4 8-4 8 0v5M9 14l6-4',
  hand:'M8 12V5a1.500 1.500 0 0 1 3 0v6M11 10V3.500a1.500 1.500 0 0 1 3 0V11M14 11V5a1.500 1.500 0 0 1 3 0v9c0 5-3 8-6 8-4 0-5-3-8-8 1-2 3-1 5 1',
  laptop:'M4 5h16v11H4zM1 20h22',
  braille:'M7.500 5h1M7.500 12h1M7.500 19h1M15.500 5h1M15.500 12h1M15.500 19h1M3 1h18v22H3z',
  plug:'M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n] || P.book}"/></svg>`;

// رسومات المشاهد 64×64
const q = (d, f) => `<path d="${d}" fill="${f}"/>`, c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, b = (x, y, w, h, f, r = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const ln = (d, s, w = 4) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const Pl = '#451320', Vi = '#8a2b42', Or = '#f0a92b', Pe = '#ffe3b5', Pk = '#2f7f83', Wh = '#fff', Li = '#ead3cd', Sk = '#c98459';
const A = {
  tv: ln('M22 5l10 11L42 5', Pl) + b(6, 15, 52, 38, Vi, 7) + b(11, 20, 34, 28, Pe, 5) + c(52, 27, 3, Or) + c(52, 37, 3, Or) + b(14, 53, 6, 6, Pl) + b(44, 53, 6, 6, Pl) + q('M24 27v14l12-7z', Vi),
  tape: b(4, 14, 56, 36, Pl, 4) + b(10, 19, 44, 8, Pe, 1) + b(13, 31, 38, 14, Li, 7) + c(21, 38, 5, Vi) + c(43, 38, 5, Vi),
  video: b(5, 10, 54, 44, Pl, 6) + q('M25 21v22l19-11z', Or),
  camera: c(19, 15, 9, Pl) + c(37, 13, 11, Pl) + c(19, 15, 3, Or) + c(37, 13, 4, Or) + b(9, 24, 36, 20, Vi, 4) + q('M45 30l13-7v22l-13-7z', Or) + ln('M27 44 16 60M27 44l11 16', Pl),
  mic: b(23, 4, 18, 32, Or, 9) + ln('M23 14h18M23 21h18', Pl, 2) + ln('M14 27a18 18 0 0 0 36 0M32 45v13M21 59h22', Pl, 5),
  clapper: b(7, 26, 50, 32, Pl, 4) + q('M7 25 4 14 52 5l3 10z', Wh) + q('M14 12l8 9 9-2-8-9zM32 9l8 8 9-1-8-9z', Pl) + ln('M15 38h34M15 48h20', Or, 4),
  film: b(5, 12, 54, 40, Pl, 3) + b(16, 18, 32, 28, Pe, 1) + [17, 28, 39].map(y => b(8, y, 5, 6, Wh, 1) + b(51, y, 5, 6, Wh, 1)).join('') + q('M27 25v14l12-7z', Vi),
  script: b(11, 5, 42, 54, Wh, 3) + ln('M12.500 6.500h39v51h-39z', Vi, 3) + b(17, 13, 13, 12, Or, 1) + b(17, 31, 13, 12, Pk, 1) + ln('M35 16h12M35 22h8M35 34h12M35 40h8M18 51h28', Pl, 3),
  sat: `<g transform="rotate(-35 32 32)">` + b(2, 25, 18, 14, Pk, 1) + b(44, 25, 18, 14, Pk, 1) + b(24, 20, 16, 24, Vi, 3) + ln('M20 32h4M40 32h4M32 44v7', Pl) + '</g>' + ln('M13 45a10 10 0 0 0 8 8M7 48a17 17 0 0 0 11 11', Or, 3),
  dish: q('M9 11c-5 21 12 39 36 34z', Vi) + ln('M27 28 43 13', Pl) + c(45, 11, 5, Or) + ln('M26 42 18 58h22L32 44', Pl, 4),
  teacher: b(22, 6, 38, 28, Pk, 3) + ln('M30 15h22M30 23h14', Wh, 3) + c(17, 24, 9, Sk) + q('M3 59c0-31 28-31 28 0z', Vi) + ln('M26 42l12-12', Sk, 5),
  learner: c(32, 17, 11, Sk) + q('M12 50c0-26 40-26 40 0z', Pk) + q('M32 42c-7-5-16-6-24-4v19c8-2 17-1 24 3 7-4 16-5 24-3V38c-8-2-17-1-24 4z', Wh) + ln('M32 42v18M8 38c8-2 17-1 24 4 7-5 16-6 24-4v19c-8-2-17-1-24 3-7-4-16-5-24-3z', Vi, 3),
  brain: q('M30 8c-8-5-16 1-16 8-9 3-10 14-4 19-3 9 4 16 11 15 3 7 9 6 9 1z', Or) + q('M34 8c8-5 16 1 16 8 9 3 10 14 4 19 3 9-4 16-11 15-3 7-9 6-9 1z', Vi) + ln('M22 22c5 0 6 5 4 8M17 38c4-4 8-2 9 2M42 22c-5 0-6 5-4 8M47 38c-4-4-8-2-9 2', Wh, 3),
  bulb: c(32, 25, 19, Or) + q('M22 38h20l-3 10H25z', Or) + b(24, 48, 16, 5, Pl) + b(27, 54, 10, 5, Pl) + ln('M26 26l6 6 6-6M32 32v14', Wh, 3),
  eye: q('M3 32c15-24 43-24 58 0-15 24-43 24-58 0z', Wh) + ln('M3 32c15-24 43-24 58 0-15 24-43 24-58 0z', Pl) + c(32, 32, 12, Pk) + c(32, 32, 6, Pl) + c(36, 28, 2.500, Wh),
  ear: q('M16 25a17 17 0 0 1 34 0c0 14-13 14-13 25 0 12-18 13-19 1z', Sk) + ln('M24 26a9 9 0 0 1 18 0c0 7-8 7-9 14', Pl, 4),
  heart: q('M32 57C2 37 2 9 19 8c7 0 11 4 13 9 2-5 6-9 13-9 17 1 17 29-13 49z', Pk) + ln('M15 21c1-4 4-6 7-6', Wh),
  chair: c(26, 9, 6, Sk) + ln('M26 17v19h15l7 16h7M26 25h13', Vi, 6) + `<circle cx="27" cy="44" r="15" fill="none" stroke="${Pl}" stroke-width="4"/>`,
  bus: b(4, 13, 56, 36, Or, 6) + [9, 24, 39].map(x => b(x, 19, 12, 12, Wh, 2)).join('') + b(4, 36, 56, 4, Vi, 0) + c(17, 49, 7, Pl) + c(47, 49, 7, Pl) + c(17, 49, 2.500, Wh) + c(47, 49, 2.500, Wh),
  lift: b(10, 5, 44, 54, Pl, 3) + b(15, 16, 16, 40, Li, 1) + b(33, 16, 16, 40, Li, 1) + q('M20 13l4-5 4 5zM36 8h8l-4 5z', Or),
  ramp: q('M4 54h56V26z', Vi) + ln('M8 40 54 16', Or, 5) + ln('M14 37v14M34 27v14M54 16v12', Or, 3),
  pen: `<g transform="rotate(40 32 32)">` + b(24, 4, 16, 38, Pl, 3) + q('M24 42h16l-8 17z', Pe) + q('M29 53h6l-3 6z', Pl) + b(24, 10, 16, 5, Or, 0) + '</g>',
  paper: b(12, 5, 40, 54, '#fff2b8', 2) + ln('M19 17h26M19 27h26M19 37h26M19 47h16', '#c9a955', 3),
  lamp: b(12, 54, 30, 6, Pl, 3) + ln('M27 54 14 32 34 14', Vi, 5) + q('M27 9 44 4l12 22-24 5z', Or) + q('M35 32l19-5 8 23H34z', '#ffe08a99'),
  braille: b(9, 5, 46, 54, Wh, 5) + ln('M10.500 6.500h43v51h-43z', Vi, 3) + c(24, 18, 5, Pl) + c(40, 18, 5, Li) + c(24, 32, 5, Pl) + c(40, 32, 5, Pl) + c(24, 46, 5, Li) + c(40, 46, 5, Pl),
  lantern: b(6, 24, 32, 28, Pl, 4) + b(14, 12, 10, 14, Vi) + b(38, 31, 9, 14, Vi) + q('M47 34l14-13v34L47 42z', '#ffe08a') + c(21, 38, 7, Or),
  projector: b(6, 42, 38, 14, Pl, 3) + ln('M38 42V14H26', Vi, 5) + b(17, 9, 14, 11, Vi, 2) + q('M17 12 3 4v24z', '#ffe08a') + b(12, 37, 24, 5, Or, 1),
  slide: b(8, 8, 48, 48, Wh, 4) + ln('M9.500 9.500h45v45h-45z', Vi, 3) + b(17, 18, 30, 28, Pe, 1) + q('M17 46l11-16 8 9 5-5 6 12z', Pk) + c(39, 25, 4, Or),
  volcano: q('M5 58 24 28h16l19 30z', Pl) + q('M24 28h16l5 9-5-2-3 9-5-9-5 7-2-6-6 3z', Or) + ln('M32 22V10M23 20 17 9M41 20l6-11', Or, 5),
  plant: q('M18 42h28l-4 18H22z', Vi) + ln('M32 42V18', Pk, 4) + q('M32 30C16 32 12 20 13 13c12-1 19 6 19 17z', Pk) + q('M32 22c0-12 8-17 19-16 0 11-7 17-19 16z', '#5aa06a'),
  hand: b(14, 20, 8, 24, Sk, 4) + b(23, 9, 8, 32, Sk, 4) + b(32, 6, 8, 34, Sk, 4) + b(41, 11, 8, 30, Sk, 4) + q('M14 34h35v9c0 11-7 16-16 16-11 0-19-9-19-25z', Sk) + ln('M46 45l11-13', Sk, 8),
  cart: ln('M4 10h9l8 32h28', Pl) + q('M16 17h44l-7 20H21z', Or) + c(25, 53, 5, Pl) + c(46, 53, 5, Pl) + ln('M30 18l2 18M44 18l-2 18', Wh, 3),
  clock: c(32, 32, 27, Pl) + c(32, 32, 21, Wh) + ln('M32 18v15l10 6', Vi, 5),
  chart: b(6, 6, 52, 52, Wh, 4) + b(14, 34, 9, 17, Pk, 1) + b(28, 24, 9, 27, Or, 1) + b(42, 14, 9, 37, Vi, 1),
  target: c(32, 32, 27, Vi) + c(32, 32, 19, Wh) + c(32, 32, 11, Vi) + c(32, 32, 4, Or) + ln('M33 31 54 10M48 9l1 7 7 1', Pl, 4),
  micro: ln('M30 10 40 34', Vi, 13) + ln('M27 5l4 8', Pl, 7) + ln('M44 20a20 20 0 0 1-4 34', Pl, 5) + b(12, 52, 42, 7, Pl, 3) + b(16, 41, 24, 5, Or, 1),
  speech: q('M5 8h54v36H32L18 57V44H5z', Vi) + ln('M15 20h34M15 31h22', Wh, 4),
  map: q('M4 14 22 7l20 7 18-7v43l-18 7-20-7-18 7z', Pe) + ln('M22 8v42M42 14v43', Li, 3) + q('M33 41C19 26 24 13 33 13s14 13 0 28z', Vi) + c(33, 23, 4, Wh),
  belt: ln('M4 32h56', Pl, 12) + b(22, 20, 20, 24, Or, 4) + b(28, 26, 8, 12, Pl, 1),
  abc: b(4, 20, 26, 26, Vi, 4) + b(34, 20, 26, 26, Pk, 4) + `<text x="17" y="40" font-size="20" font-weight="800" text-anchor="middle" fill="#fff">A</text><text x="47" y="40" font-size="20" font-weight="800" text-anchor="middle" fill="#fff">B</text>`,
  laptop: b(12, 14, 40, 28, Pl, 4) + b(16, 18, 32, 20, Pe) + q('M5 44h54l-4 7H9z', Vi),
  phone: b(19, 6, 26, 52, Pl, 6) + b(23, 12, 18, 36, Pe) + c(32, 53, 2, Wh),
  tablet: b(12, 8, 40, 48, Pl, 5) + b(16, 13, 32, 36, Pe) + c(32, 52.5, 1.8, Wh),
  globe: c(32, 32, 25, Vi) + ln('M7 32h50M32 7c14 14 14 36 0 50M32 7c-14 14-14 36 0 50', Pe, 3),
  disc: c(32, 32, 26, Li) + q('M32 32 14 13a26 26 0 0 1 18-7z', Pk) + q('M32 32 50 51a26 26 0 0 1-18 7z', Or) + c(32, 32, 9, Pl) + c(32, 32, 4, Wh),
  user: c(32, 21, 12, '#c98459') + q('M10 58c0-28 44-28 44 0z', Vi),
  team: c(18, 24, 8, '#c98459') + q('M4 54c0-24 28-24 28 0z', Pk) + c(46, 24, 8, '#c98459') + q('M32 54c0-24 28-24 28 0z', Or) + c(32, 19, 9, '#c98459') + q('M16 58c0-28 32-28 32 0z', Vi),
  shield: q('M32 5l23 8c0 24-7 38-23 46C16 51 9 37 9 13z', Vi) + ln('M21 32l8 8 15-17', Wh, 5),
  bolt: q('M37 4 12 37h17l-5 23 28-35H35z', Or),
  plug: b(21, 4, 6, 16, Pl) + b(37, 4, 6, 16, Pl) + q('M14 18h36v10a18 18 0 0 1-36 0z', Or) + ln('M32 46v13', Pl, 5),
  house: b(13, 28, 38, 30, Pe) + q('M4 32 32 6l28 26z', Pk) + b(27, 40, 11, 18, Pl, 1),
  doc: q('M12 5h28l12 12v42H12z', Wh) + ln('M12 5h28l12 12v42H12zM40 5v12h12', Vi, 3) + ln('M20 28h24M20 37h24M20 46h15', Pk, 3),
  search: c(27, 27, 21, Vi) + c(27, 27, 14, Wh) + ln('M43 43l14 14', Pl, 8),
  code: b(5, 10, 54, 44, Pl, 5) + ln('M23 24 13 33l10 9M41 24l10 9-10 9M36 20l-8 26', Or, 4),
  gear: [0, 45, 90, 135].map(a => `<rect x="27" y="4" width="10" height="56" rx="3" fill="${Vi}" transform="rotate(${a} 32 32)"/>`).join('') + c(32, 32, 20, Vi) + c(32, 32, 9, Wh),
  photo: b(6, 11, 52, 42, Wh, 4) + b(10, 15, 44, 34, Pe) + c(43, 24, 5, Or) + q('M10 49l15-21 11 13 6-7 12 15z', Vi),
  ai: b(12, 16, 40, 36, Vi, 10) + c(24, 32, 5, Wh) + c(40, 32, 5, Wh) + c(24, 32, 2, Pl) + c(40, 32, 2, Pl) + ln('M25 43h14', Pe, 4) + ln('M32 16V8', Pl, 4) + c(32, 7, 4, Or),
  hospital: b(9, 10, 46, 48, Wh, 3) + ln('M10.500 11.500h43v45h-43z', Vi, 3) + ln('M32 18v18M23 27h18', Pk, 7) + b(26, 44, 12, 14, Pl, 1),
  school: q('M32 9 3 23l29 14 29-14z', Pl) + q('M14 32v15c10 9 26 9 36 0V32L32 41z', Vi) + ln('M55 26v18', Or, 4) + c(55, 47, 4, Or),
  book: q('M32 14C24 7 12 7 5 10v42c9-3 19-2 27 4 8-6 18-7 27-4V10c-7-3-19-3-27 4z', Vi) + q('M32 18c-6-5-15-6-22-4v32c8-2 16-1 22 4 6-5 14-6 22-4V14c-7-2-16-1-22 4z', Wh) + ln('M32 18v32', Vi, 3),
  sea: b(20, 8, 24, 26, Pl, 4) + c(27, 16, 2.500, Or) + c(27, 25, 2.500, Or) + q('M2 34q7.500-9 15 0t15 0 15 0 15 0v26H2z', '#4b7fb5cc'),
  puzzle: b(5, 8, 22, 20, Vi) + b(35, 5, 24, 20, Or) + b(7, 38, 24, 20, Pk) + b(38, 34, 20, 24, Pl),
  coin: c(32, 32, 26, Or) + c(32, 32, 20, '#ffd98a') + ln('M39 24c-4-5-15-3-14 3s15 4 14 11-12 7-16 2M32 17v30', Pl, 4)
};
const scene = s => {
  const parts = s.split(/\s([>+=×])\s/);
  return `<div class="scene-row" role="img" aria-label="${parts.map(p => ({ '>': 'ثم', '+': 'و', '=': 'يساوي', '×': 'مقابل' }[p] || p.slice(p.indexOf(':') + 1))).join(' ')}">${parts.map((p, i) => {
    if (i % 2) return `<b class="op">${{ '>': '<svg viewBox="0 0 24 24"><path d="M21 12H4M10 5l-7 7 7 7"/></svg>', '+': '+', '=': '=', '×': '<small>مقابل</small>' }[p]}</b>`;
    const k = p.indexOf(':');
    return `<figure><svg viewBox="0 0 64 64" aria-hidden="true">${A[p.slice(0, k)]}</svg><figcaption>${ar(p.slice(k + 1))}</figcaption></figure>`;
  }).join('')}</div>`;
};

// قراءة المحتوى
const L = [], groups = [];
let les, st;
for (const line of window.COURSE.join('\n').split('\n')) {
  if (!line.trim()) continue;
  const rest = line.slice(line.indexOf(' ') + 1), tag = line.split(' ')[0];
  if (tag === '##') groups.push({ t: rest, l: [] });
  else if (tag === '==') { const [t, p] = rest.split(' ~ '); les = { t, p, s: [] }; groups[groups.length - 1].l.push(L.length); L.push(les); }
  else if (tag === '--') { const [k, p, t] = rest.split(' ~ '); st = { k, p, t, i: [] }; les.s.push(st); }
  else if (tag === '?') { const [p, t, ...o] = rest.split('|'); les.s.push({ k: 'q', t, o, why: `راجع صفحة ${p}.` }); }
  else if (tag === '~') st.a = rest;
  else if (tag === '>') st.n = rest;
  else if (tag === '!') st.w = rest;
  else if (tag === ':') (st.c = st.c || []).push({ h: rest, i: [] });
  else {
    const own = / ?@([\d\-، ]+)$/.exec(line), x = (own ? line.slice(0, own.index) : line).split('|');
    x.p = own ? own[1] : st.p;
    (st.c ? st.c[st.c.length - 1].i : st.i).push(x);
  }
}

// اختبار التفاصيل من كل كارت في المحطة
for (const l of L) {
  const deck = [];
  l.s.forEach((s, a) => {
    if (s.k === 'q' || s.k === 'act') return;
    if (s.k === 'table') {
      const [head, ...rows] = s.i;
      rows.forEach((r, i) => r.slice(1).forEach((v, j) => deck.push({ id: `${a}-t${i}-${j}`, from: s.t, p: r.p, ask: `${r[0]}: ${head[j + 1]}`, text: v })));
      return;
    }
    (s.c || [{ i: s.i }]).forEach((c, b) => {
      const from = s.t + (c.h ? ': ' + c.h : '');
      const bars = s.k === 'bars', names = c.i.map(x => bars ? x[0] : x[1]);
      if (!bars && c.i.length > 2) deck.push({ id: `${a}-${b}`, from, p: s.p, ask: `اذكر الـ${c.i.length}`, list: names });
      c.i.forEach((x, i) => x[2] && deck.push({ id: `${a}-${b}-${i}`, from, p: x.p, ask: names[i], text: x[2] }));
    });
  });
  l.nq = l.s.filter(s => s.k === 'q').length;
  l.nc = l.s.length - l.nq;
  l.s.push({ k: 'deck', deck });
}

// الحفظ على الجهاز
let S = { done: {}, at: {}, wrong: {}, known: {} };
try { S = Object.assign(S, JSON.parse(localStorage.getItem('telfaz') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('telfaz', JSON.stringify(S)); } catch (e) {} };

const pg = p => `<small class="p">${ar(`ص ${p}`)}</small>`;
const card = (x, tag = 'div') => `<${tag} class="card">${icon(x[0])}<div><h3>${ar(x[1])}</h3>${x[2] ? `<p>${hl(x[2])}</p>` : ''}${pg(x.p)}</div></${tag}>`;
const cards = a => a.map(x => card(x)).join('');
const draw = {
  cards: s => `<div class="grid">${cards(s.i)}</div>`,
  map: s => `<div class="hub">${ar(s.t)}</div><div class="grid map">${cards(s.i)}</div>`,
  time: s => `<ol class="time">${s.i.map(x => `<li>${card(x)}</li>`).join('')}</ol>`,
  flow: s => `<ol class="grid flow">${s.i.map(x => card(x, 'li')).join('')}</ol>`,
  vs: s => `<div class="vs">${s.c.map(c => `<section><h3>${ar(c.h)}</h3><div class="grid">${cards(c.i)}</div></section>`).join('')}</div>`,
  // الهرم: أول سطر هو القمة
  stack: s => `<ol class="stack">${s.i.map(x => card(x, 'li')).join('')}</ol>`,
  table: s => {
    const [head, ...rows] = s.i;
    return `<table class="cmp n${head.length}"><thead><tr>${head.map(h => `<th scope="col">${ar(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r =>
      `<tr><th scope="row">${ar(r[0])}${pg(r.p)}</th>${r.slice(1).map((v, j) => `<td data-h="${ar(head[j + 1])}"><span>${hl(v)}</span></td>`).join('')}</tr>`).join('')}</tbody></table>`;
  },
  act: s => `<p class="intro">الكتاب سايب النشاط ده من غير إجابة. المعلومات اللي بتساعد موجودة في الصفحات المكتوبة تحته.</p><div class="grid">${s.i.map(x => `<div class="card act">${icon('flag')}<div><h3>${ar(x[0])}</h3><p>${ar(`ارجع لصفحات ${x[1]}`)}</p>${pg(x.p)}</div></div>`).join('')}</div>`,
  bars: s => s.i.map(x => `<div class="row"><div><span>${ar(x[0])}</span><span class="val">${ar(x[2])}</span></div><span class="track"><i style="width:${+x[1]}%"></i></span></div>`).join('')
};

let steps = [], n = 0, cur = -1;   // cur: رقم المحطة أو 'review'
let answered = {};
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function home() {
  cur = -1; $('lesson').hidden = true; $('home').hidden = false;
  const d = L.filter((_, i) => S.done[i]).length;
  $('bar').style.width = d / L.length * 100 + '%';
  $('count').textContent = ar(`خلصت ${d} من ${L.length} محطة`);
  $('go').textContent = d === L.length ? 'من الأول' : d || Object.keys(S.at).length ? 'كمّل من مكانك' : 'ابدأ';
  $('trail').innerHTML = groups.map(g => `<h2>${g.t}</h2><ol class="stops">${g.l.map(i => `<li><button data-l="${i}" class="${S.done[i] ? 'done' : ''}"><b>${ar(i + 1)}</b><span>${ar(L[i].t)}<small>${ar(`ص ${L[i].p}`)}${S.done[i] ? '، خلصت' : S.at[i] ? ar(`، وقفت عند ${S.at[i] + 1} من ${L[i].s.length}`) : ar(`، ${L[i].nc} شاشات و${L[i].nq} سؤال`)}</small></span></button></li>`).join('')}</ol>`).join('');
}

function open(id) {
  cur = id; answered = {}; qFor = null;
  if (id === 'review') {
    const all = [];
    L.forEach(l => l.s.forEach(s => s.k === 'q' && all.push(s)));
    shuffle(all); all.sort((a, b) => (S.wrong[b.t] ? 1 : 0) - (S.wrong[a.t] ? 1 : 0));
    steps = all; n = 0; $('lname').textContent = 'مراجعة: اللي غلطت فيه الأول';
  } else {
    steps = L[id].s; n = S.done[id] ? 0 : Math.min(S.at[id] || 0, steps.length - 1);
    $('lname').textContent = ar(`${id + 1}. ${L[id].t}`);
  }
  $('home').hidden = true; $('lesson').hidden = false;
  $('dots').innerHTML = steps.length > 50 ? '' : steps.map(() => '<i></i>').join('');
  show();
}

function show() {
  const s = steps[n];
  if (cur !== 'review') { S.at[cur] = n; save(); }
  [...$('dots').children].forEach((d, i) => d.className = i <= n ? 'on' : '');
  $('pos').textContent = ar(`${n + 1} من ${steps.length}`);
  $('prev').disabled = !n;
  $('next').textContent = n < steps.length - 1 ? 'التالي' : 'خلصت';
  $('hide').hidden = s.k === 'q' || s.k === 'deck' || s.k === 'act';
  if (s.k === 'deck') recall(s);
  else if (s.k === 'q') {
    s.mix = s.mix || shuffle([...s.o]);
    $('stage').innerHTML = `<h2>${ar(s.t)}</h2><div class="opts">${s.mix.map((o, i) => `<button data-o="${i}">${ar(o)}</button>`).join('')}</div><div id="why"></div>`;
    if (n in answered) mark(s, answered[n]);
  } else {
    $('stage').innerHTML = `${s.k === 'map' ? '' : `<h2>${ar(s.t)}</h2>`}<p class="pg">${ar(`صفحة ${s.p}`)}</p>${s.n ? `<p class="intro">${hl(s.n)}</p>` : ''}${s.a ? scene(s.a) : ''}${draw[s.k](s)}${s.w ? `<div class="warn">${icon('flag')}<p>${hl(s.w)}</p></div>` : ''}`;
  }
  scrollTo(0, 0);
}

// كارت كارت: افتكر، اظهر، واحكم. «لسه» بيرجع في الآخر
let seen = false, queue = [], qFor = null;
function recall(s) {
  const k = S.known[cur] = S.known[cur] || {};
  if (qFor !== s) { queue = s.deck.filter(c => !k[c.id]); qFor = s; seen = false; }
  const qs = steps.map((x, i) => x.k === 'q' ? i : -1).filter(i => i >= 0 && i in answered);
  const good = qs.filter(i => steps[i].mix[answered[i]] === steps[i].o[0]).length;
  const c = queue[0], ok = s.deck.length - queue.length;
  $('stage').innerHTML = `<h2>اختبار التفاصيل</h2>
    <p class="intro">${ar(qs.length ? `الأسئلة: ${good} صح من ${qs.length}. ` : '')}كل كارت في المحطة، واحد واحد. قول الإجابة بنفسك وبعدها اظهرها.</p>
    <div class="track known"><i style="width:${ok / s.deck.length * 100}%"></i></div><p class="pg">${ar(`عرفت ${ok} من ${s.deck.length}`)}</p>
    ${c ? `<div class="flash"><p class="pg">${ar(c.from)}</p><h3>${ar(c.ask)}</h3>${seen ? (c.list ? `<ul>${c.list.map(x => `<li>${ar(x)}</li>`).join('')}</ul>` : `<p>${hl(c.text)}</p>`) + pg(c.p) : ''}</div>
    <div class="acts">${seen ? '<button data-r="yes" class="main">عرفتها</button><button data-r="no">لسه</button>' : '<button data-r="see" class="main">اظهر الإجابة</button>'}</div>`
    : '<div class="flash"><h3>حفظت كل تفاصيل المحطة.</h3></div><div class="acts"><button data-r="again">من الأول</button></div>'}`;
}
function judge(r) {
  const s = steps[n];
  if (r === 'see') seen = true;
  else if (r === 'again') { S.known[cur] = {}; qFor = null; }
  else { const c = queue.shift(); if (r === 'yes') S.known[cur][c.id] = 1; else queue.push(c); seen = false; }
  save(); recall(s);
  const b = document.querySelector('[data-r]'); if (b) b.focus({ preventScroll: true });
}

function mark(s, i) {
  const ok = s.mix[i] === s.o[0];
  document.querySelectorAll('.opts button').forEach((b, j) => {
    b.disabled = true;
    if (s.mix[j] === s.o[0]) b.className = 'yes'; else if (j === i) b.className = 'no';
  });
  $('why').innerHTML = `<p class="why"><strong>${ok ? 'صح.' : 'لأ، الصح: ' + ar(s.o[0]) + '.'}</strong> ${ar(s.why)}</p>`;
}

function next() {
  if (n < steps.length - 1) { n++; show(); return; }
  if (cur !== 'review') { S.done[cur] = 1; delete S.at[cur]; save(); }
  location.hash = 'map';
}
const prev = () => { if (n) { n--; show(); } };

function route() {
  const h = location.hash.slice(1), m = /^s(\d+)$/.exec(h);
  if (h === 'review') open('review');
  else if (m && L[m[1] - 1]) open(m[1] - 1);
  else home();
}

$('trail').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) location.hash = 's' + (+b.dataset.l + 1); });
$('go').onclick = () => { const i = L.findIndex((_, i) => !S.done[i]); location.hash = 's' + (Math.max(i, 0) + 1); };
$('rev').onclick = () => location.hash = 'review';
$('back').onclick = () => location.hash = 'map';
$('next').onclick = next;
$('prev').onclick = prev;
$('hide').onclick = () => {
  const on = $('stage').classList.toggle('quizme');
  $('hide').setAttribute('aria-pressed', on); $('hide').textContent = on ? 'اظهر الشرح' : 'اخفِ الشرح';
};
$('stage').addEventListener('click', e => {
  const d = e.target.closest('[data-r]'); if (d) { judge(d.dataset.r); return; }
  const b = e.target.closest('[data-o]');
  if (b && !b.disabled) {
    const s = steps[n], i = +b.dataset.o;
    answered[n] = i;
    if (s.mix[i] === s.o[0]) delete S.wrong[s.t]; else S.wrong[s.t] = 1;
    save(); mark(s, i); return;
  }
  const c = e.target.closest('.card,.row,.cmp tr'); if (c) c.classList.toggle('open');
});
addEventListener('keydown', e => {
  if (cur === -1) return;
  if (e.key === 'ArrowLeft') next(); else if (e.key === 'ArrowRight') prev();
});
addEventListener('hashchange', route);

$('lights').innerHTML = '<i></i><i></i>';
route();
}
