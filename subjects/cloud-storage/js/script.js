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
  plug:'M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n] || P.book}"/></svg>`;

// رسومات المشاهد 64×64
const q = (d, f) => `<path d="${d}" fill="${f}"/>`, c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, b = (x, y, w, h, f, r = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const ln = (d, s, w = 4) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const Pl = '#4a2360', Vi = '#7a4fa3', Or = '#ef7d3b', Pe = '#ffd9bd', Pk = '#d6527f', Wh = '#fff', Li = '#e6d8f2';
const rack = y => b(12, y, 40, 14, Pl, 4) + c(20, y + 7, 2.5, Or) + c(27, y + 7, 2.5, Pe) + b(34, y + 5, 12, 4, Vi);
const puff = f => q('M18 50a12 12 0 0 1 0-24 16 16 0 0 1 30-3 13.500 13.500 0 0 1 0 27z', f);
const A = {
  cloud: puff(Wh) + ln('M18 50a12 12 0 0 1 0-24 16 16 0 0 1 30-3 13.500 13.500 0 0 1 0 27z', Vi, 3),
  laptop: b(12, 14, 40, 28, Pl, 4) + b(16, 18, 32, 20, Pe) + q('M5 44h54l-4 7H9z', Vi),
  phone: b(19, 6, 26, 52, Pl, 6) + b(23, 12, 18, 36, Pe) + c(32, 53, 2, Wh),
  tablet: b(12, 8, 40, 48, Pl, 5) + b(16, 13, 32, 36, Pe) + c(32, 52.5, 1.8, Wh),
  globe: c(32, 32, 25, Vi) + ln('M7 32h50M32 7c14 14 14 36 0 50M32 7c-14 14-14 36 0 50', Pe, 3),
  server: rack(9) + rack(25) + rack(41),
  dc: q('M6 26 32 8l26 18z', Or) + b(9, 26, 46, 30, Pl) + [14, 28, 42].map(x => b(x, 32, 8, 20, Vi, 1) + c(x + 4, 37, 1.5, Pe) + c(x + 4, 43, 1.5, Pe)).join(''),
  hdd: b(10, 6, 44, 52, Pl, 5) + c(32, 26, 16, Li) + c(32, 26, 4, Pl) + ln('M46 50 34 30', Or, 4),
  disk: b(10, 6, 44, 52, Pl, 5) + c(32, 26, 16, Li) + c(32, 26, 4, Pl) + ln('M46 50 34 30', Or, 4),
  floppy: q('M8 8h42l6 6v42H8z', Vi) + b(18, 8, 24, 16, Li, 1) + b(33, 11, 5, 10, Pl, 1) + b(15, 32, 34, 24, Wh, 1) + ln('M20 40h24M20 47h24', Pk, 3),
  disc: c(32, 32, 26, Li) + q('M32 32 14 13a26 26 0 0 1 18-7z', Pk) + q('M32 32 50 51a26 26 0 0 1-18 7z', Or) + c(32, 32, 9, Pl) + c(32, 32, 4, Wh),
  usb: b(21, 24, 22, 34, Or, 5) + b(24, 8, 16, 16, Li, 1) + b(28, 13, 3, 5, Pl, 0) + b(34, 13, 3, 5, Pl, 0) + c(32, 48, 3, Wh),
  user: c(32, 21, 12, '#c98459') + q('M10 58c0-28 44-28 44 0z', Vi),
  team: c(18, 24, 8, '#c98459') + q('M4 54c0-24 28-24 28 0z', Pk) + c(46, 24, 8, '#c98459') + q('M32 54c0-24 28-24 28 0z', Or) + c(32, 19, 9, '#c98459') + q('M16 58c0-28 32-28 32 0z', Vi),
  lock: ln('M20 30V20a12 12 0 0 1 24 0v10', Pl, 6) + b(12, 28, 40, 30, Or, 6) + c(32, 41, 4, Pl) + b(30, 42, 4, 9, Pl, 1),
  key: c(20, 24, 14, Or) + c(20, 24, 5, Wh) + ln('M30 34 54 56M46 49l6-6', Or, 6),
  shield: q('M32 5l23 8c0 24-7 38-23 46C16 51 9 37 9 13z', Vi) + ln('M21 32l8 8 15-17', Wh, 5),
  bolt: q('M37 4 12 37h17l-5 23 28-35H35z', Or),
  ice: ln('M32 6v52M9 19l46 26M55 19 9 45M25 10l7 7 7-7M25 54l7-7 7 7', '#4b7fb5', 4),
  tap: b(14, 18, 34, 10, Vi) + b(26, 8, 8, 12, Pl) + b(18, 5, 24, 6, Pl, 3) + q('M40 18h10v20H40z', Vi) + q('M45 42c8 11 5 17 0 17s-8-6 0-17z', '#4b7fb5'),
  plug: b(21, 4, 6, 16, Pl) + b(37, 4, 6, 16, Pl) + q('M14 18h36v10a18 18 0 0 1-36 0z', Or) + ln('M32 46v13', Pl, 5),
  bank: q('M5 24 32 6l27 18z', Vi) + [12, 24, 36, 47].map(x => b(x, 27, 6, 22, Pl, 1)).join('') + b(6, 51, 52, 7, Vi),
  building: b(14, 6, 36, 52, Vi) + [0, 1, 2].map(i => b(20, 13 + i * 12, 8, 7, Pe, 1) + b(36, 13 + i * 12, 8, 7, Pe, 1)).join('') + b(27, 48, 10, 10, Pl, 1),
  house: b(13, 28, 38, 30, Pe) + q('M4 32 32 6l28 26z', Pk) + b(27, 40, 11, 18, Pl, 1),
  hotel: b(10, 14, 44, 44, Or) + b(17, 5, 30, 12, Pl, 3) + ln('M27 8v6M27 11h9M36 8v6', Wh, 2) + [0, 1].map(i => [16, 28, 40].map(x => b(x, 22 + i * 11, 8, 7, Pe, 1)).join('')).join('') + b(27, 46, 10, 12, Pl, 1),
  doc: q('M12 5h28l12 12v42H12z', Wh) + ln('M12 5h28l12 12v42H12zM40 5v12h12', Vi, 3) + ln('M20 28h24M20 37h24M20 46h15', Pk, 3),
  folder: q('M5 14h20l6 7h28v33H5z', Or) + q('M5 27h54v27H5z', '#ffb27d'),
  tag: q('M6 8h26l27 27-24 24L6 32z', Pk) + c(18, 20, 5, Wh),
  search: c(27, 27, 21, Vi) + c(27, 27, 14, Wh) + ln('M43 43l14 14', Pl, 8),
  trash: q('M14 20h36l-4 38H18z', Vi) + b(9, 12, 46, 7, Pl, 3) + b(25, 5, 14, 8, Pl) + ln('M26 28v22M38 28v22', Pe, 3),
  code: b(5, 10, 54, 44, Pl, 5) + ln('M23 24 13 33l10 9M41 24l10 9-10 9M36 20l-8 26', Or, 4),
  gear: [0, 45, 90, 135].map(a => `<rect x="27" y="4" width="10" height="56" rx="3" fill="${Vi}" transform="rotate(${a} 32 32)"/>`).join('') + c(32, 32, 20, Vi) + c(32, 32, 9, Wh),
  photo: b(6, 11, 52, 42, Wh, 4) + b(10, 15, 44, 34, Pe) + c(43, 24, 5, Or) + q('M10 49l15-21 11 13 6-7 12 15z', Vi),
  link: ln('M28 40l-6 6a11 11 0 0 1-15-15l9-9a11 11 0 0 1 15 0M36 24l6-6a11 11 0 0 1 15 15l-9 9a11 11 0 0 1-15 0', Or, 7) + ln('M25 38l14-13', Pl, 6),
  ai: b(12, 16, 40, 36, Vi, 10) + c(24, 32, 5, Wh) + c(40, 32, 5, Wh) + c(24, 32, 2, Pl) + c(40, 32, 2, Pl) + ln('M25 43h14', Pe, 4) + ln('M32 16V8', Pl, 4) + c(32, 7, 4, Or),
  virus: [0, 45, 90, 135].map(a => `<path d="M32 4v56" stroke="${Pk}" stroke-width="5" stroke-linecap="round" transform="rotate(${a} 32 32)"/>`).join('') + c(32, 32, 18, Pk) + c(26, 28, 4, Pl) + c(38, 28, 4, Pl) + ln('M25 41q7-7 14 0', Pl, 3),
  shop: b(9, 26, 46, 32, Pe) + q('M6 10h52l4 18H2z', Pk) + q('M20 10h12v18H17zM44 10h9l3 18H46z', Wh) + b(15, 36, 14, 22, Pl, 1) + b(35, 36, 14, 12, Vi, 1),
  hospital: b(9, 10, 46, 48, Wh, 3) + ln('M10.500 11.500h43v45h-43z', Vi, 3) + ln('M32 18v18M23 27h18', Pk, 7) + b(26, 44, 12, 14, Pl, 1),
  school: q('M32 9 3 23l29 14 29-14z', Pl) + q('M14 32v15c10 9 26 9 36 0V32L32 41z', Vi) + ln('M55 26v18', Or, 4) + c(55, 47, 4, Or),
  book: q('M32 14C24 7 12 7 5 10v42c9-3 19-2 27 4 8-6 18-7 27-4V10c-7-3-19-3-27 4z', Vi) + q('M32 18c-6-5-15-6-22-4v32c8-2 16-1 22 4 6-5 14-6 22-4V14c-7-2-16-1-22 4z', Wh) + ln('M32 18v32', Vi, 3),
  box: q('M6 20 32 8l26 12v28L32 60 6 48z', Or) + q('M32 32 6 20v28l26 12z', '#c75c1c') + ln('M19 14l26 12v9', Pe, 5),
  car: q('M4 38l7-3 8-13h23l10 13 8 4v10H4z', Pk) + q('M22 26h8v9H17zM34 26h6l7 9H34z', Pe) + c(17, 48, 7, Pl) + c(47, 48, 7, Pl) + c(17, 48, 3, Wh) + c(47, 48, 3, Wh),
  tower: ln('M32 20 18 58M32 20l14 38M24 42h16M21 51h22', Vi, 4) + c(32, 16, 5, Or) + ln('M20 6a16 16 0 0 0 0 20M44 6a16 16 0 0 1 0 20', Or, 4),
  smoke: c(20, 38, 14, '#8d7a98') + c(40, 28, 17, '#a898b2') + c(46, 45, 11, '#8d7a98') + `<text x="37" y="35" font-size="13" font-weight="700" text-anchor="middle" fill="${Pl}">CO₂</text>`,
  sun: ln('M32 4v8M32 52v8M4 32h8M52 32h8M12 12l6 6M46 46l6 6M52 12l-6 6M18 46l-6 6', Or, 5) + c(32, 32, 14, Or),
  sea: b(20, 8, 24, 26, Pl, 4) + c(27, 16, 2.500, Or) + c(27, 25, 2.500, Or) + q('M2 34q7.500-9 15 0t15 0 15 0 15 0v26H2z', '#4b7fb5cc'),
  puzzle: b(5, 8, 22, 20, Vi) + b(35, 5, 24, 20, Or) + b(7, 38, 24, 20, Pk) + b(38, 34, 20, 24, Pl),
  coin: c(32, 32, 26, Or) + c(32, 32, 20, '#ffc18f') + ln('M39 24c-4-5-15-3-14 3s15 4 14 11-12 7-16 2M32 17v30', Pl, 4)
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
  else if (tag === '=') { const [l, x] = rest.split(':'); st.from = L[l - 1]; st.ans = x.split(',').map(i => L[l - 1].s[i - 1]); }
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
  if (l.s.some(s => s.k === 'essay')) {
    l.ne = l.s.filter(s => s.k === 'essay').length;
    l.s.push({ k: 'sum' });
    continue;
  }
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
try { S = Object.assign(S, JSON.parse(localStorage.getItem('sahab') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('sahab', JSON.stringify(S)); } catch (e) {} };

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
  $('trail').innerHTML = groups.map(g => `<h2>${g.t}</h2><ol class="stops">${g.l.map(i => `<li><button data-l="${i}" class="${S.done[i] ? 'done' : ''}"><b>${ar(i + 1)}</b><span>${ar(L[i].t)}<small>${ar(`ص ${L[i].p}`)}${S.done[i] ? '، خلصت' : S.at[i] ? ar(`، وقفت عند ${S.at[i] + 1} من ${L[i].s.length}`) : ar(L[i].ne ? `، ${L[i].ne} سؤال مقالي` : `، ${L[i].nc} شاشات و${L[i].nq} سؤال`)}</small></span></button></li>`).join('')}</ol>`).join('');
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

const body = s => `${s.k === 'map' ? '' : `<h2>${ar(s.t)}</h2>`}<p class="pg">${ar(`صفحة ${s.p}`)}</p>${s.n ? `<p class="intro">${hl(s.n)}</p>` : ''}${s.a ? scene(s.a) : ''}${draw[s.k](s)}${s.w ? `<div class="warn">${icon('flag')}<p>${hl(s.w)}</p></div>` : ''}`;

// المقالي: السؤال الأول، وبعد ما الطالب يجاوب تظهر الإجابة من شاشات الشرح
function essay(s) {
  const know = (S.known[cur] || {})[n];
  $('stage').innerHTML = `<p class="pg">${ar(`${s.from.t}، صفحة ${s.p}`)}</p><h2>${ar(s.t)}</h2>
    ${n in answered ? `<div class="answer">${s.ans.map(body).join('')}</div>
    <div class="acts"><button data-e="yes" class="main">عرفتها</button><button data-e="no">لسه</button></div>`
    : `<p class="intro">${know ? 'عرفتها قبل كده. ' : ''}جاوب بنفسك الأول، وبعدها قارن.</p><div class="acts"><button data-e="see" class="main">اظهر الإجابة</button></div>`}`;
}
function sum() {
  const k = S.known[cur] || {}, es = steps.map((s, i) => [s, i]).filter(x => x[0].k === 'essay');
  $('stage').innerHTML = `<h2>${ar(`عرفت ${es.filter(x => k[x[1]]).length} من ${es.length}`)}</h2><p class="intro">اختار أي سؤال عشان ترجع له.</p>
    <div class="opts">${es.map(([s, i]) => `<button data-j="${i}" class="${k[i] ? 'yes' : ''}">${k[i] ? 'عرفتها: ' : 'لسه: '}${ar(s.t)}</button>`).join('')}</div>`;
}

function show() {
  const s = steps[n];
  if (cur !== 'review') { S.at[cur] = n; save(); }
  [...$('dots').children].forEach((d, i) => d.className = i <= n ? 'on' : '');
  $('pos').textContent = ar(`${n + 1} من ${steps.length}`);
  $('prev').disabled = !n;
  $('next').textContent = n < steps.length - 1 ? 'التالي' : 'خلصت';
  $('hide').hidden = ['q', 'deck', 'act', 'essay', 'sum'].includes(s.k);
  if (s.k === 'deck') recall(s);
  else if (s.k === 'essay') essay(s);
  else if (s.k === 'sum') sum();
  else if (s.k === 'q') {
    s.mix = s.mix || shuffle([...s.o]);
    $('stage').innerHTML = `<h2>${ar(s.t)}</h2><div class="opts">${s.mix.map((o, i) => `<button data-o="${i}">${ar(o)}</button>`).join('')}</div><div id="why"></div>`;
    if (n in answered) mark(s, answered[n]);
  } else {
    $('stage').innerHTML = body(s);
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
  const j = e.target.closest('[data-j]'); if (j) { n = +j.dataset.j; delete answered[n]; show(); return; }
  const v = e.target.closest('[data-e]');
  if (v) {
    if (v.dataset.e === 'see') { answered[n] = 1; essay(steps[n]); return; }
    const k = S.known[cur] = S.known[cur] || {};
    if (v.dataset.e === 'yes') k[n] = 1; else delete k[n];
    save(); next(); return;
  }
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

$('clouds').innerHTML = [0, 1, 2, 3, 4].map(i => `<i style="top:${8 + i * 19}%;width:${120 + i % 3 * 60}px;animation-duration:${70 + i * 17}s;animation-delay:-${i * 23}s"></i>`).join('');
route();
}
