{
const $ = id => document.getElementById(id);
const D = d => '٠١٢٣٤٥٦٧٨٩'[d];
// الأرقام عربي، إلا جوه الأسماء الإنجليزي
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
  plug:'M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0zM12 18v4',
  batt:'M2 7h17v10H2zM22 10v4M6 10v4',
  screen:'M3 4h18v12H3zM8 21h8M12 16v5',
  chip:'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  tool:'M21 6a5 5 0 0 1-7 6l-7 8a2 2 0 0 1-3-3l8-7a5 5 0 0 1 6-7l-3 3 1 2 2 1z',
  sun:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M20 4l-2 2M6 18l-2 2',
  eye:'M1 12c5-9 17-9 22 0-5 9-17 9-22 0M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n] || P.book}"/></svg>`;

// رسومات المشاهد 64×64
const q = (d, f) => `<path d="${d}" fill="${f}"/>`, c = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`, b = (x, y, w, h, f, r = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
const ln = (d, s, w = 4) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const Pl = '#0c3b2e', Vi = '#2f8a63', Or = '#e08a1e', Pe = '#d3f0dc', Pk = '#c2452d', Wh = '#fff', Li = '#dfe8e2';
const A = {
  laptop: b(12, 14, 40, 28, Pl, 4) + b(16, 18, 32, 20, Pe) + q('M5 44h54l-4 7H9z', Vi),
  bolt: q('M37 4 12 37h17l-5 23 28-35H35z', Or),
  plug: b(21, 4, 6, 16, Pl) + b(37, 4, 6, 16, Pl) + q('M14 18h36v10a18 18 0 0 1-36 0z', Or) + ln('M32 46v13', Pl, 5),
  doc: q('M12 5h28l12 12v42H12z', Wh) + ln('M12 5h28l12 12v42H12zM40 5v12h12', Vi, 3) + ln('M20 28h24M20 37h24M20 46h15', Pk, 3),
  search: c(27, 27, 21, Vi) + c(27, 27, 14, Wh) + ln('M43 43l14 14', Pl, 8),
  link: ln('M28 40l-6 6a11 11 0 0 1-15-15l9-9a11 11 0 0 1 15 0M36 24l6-6a11 11 0 0 1 15 15l-9 9a11 11 0 0 1-15 0', Or, 7) + ln('M25 38l14-13', Pl, 6),
  batt: b(4, 18, 50, 30, Pl, 6) + b(54, 27, 6, 12, Pl, 2) + b(9, 23, 40, 20, Pe, 2) + b(9, 23, 9, 20, Pk, 2),
  chart: b(6, 6, 52, 52, Wh, 5) + b(14, 34, 9, 16, Vi) + b(27, 22, 9, 28, Or) + b(40, 14, 9, 36, Pl),
  chip: [18, 29, 40].map(x => b(x, 4, 6, 56, Or, 1) + b(4, x, 56, 6, Or, 1)).join('') + b(12, 12, 40, 40, Pl, 5) + b(21, 21, 22, 22, Vi, 3) + c(26, 26, 2, Pe),
  wrench: ln('M26 38 10 54', Pl, 11) + q('M56 18a16 16 0 1 1-13-12l-7 9 2 9 9 2z', Vi),
  cam: b(5, 16, 54, 36, Pl, 6) + b(20, 9, 18, 9, Pl, 3) + c(32, 34, 14, Pe) + c(32, 34, 9, Pk) + c(32, 34, 4, Or),
  cap: b(4, 20, 14, 24, Li, 2) + b(46, 20, 14, 24, Li, 2) + b(16, 20, 32, 24, '#c98f4a', 0) + ln('M4 53h56', Vi, 5),
  power: c(32, 32, 27, Pl) + ln('M22 21a15 15 0 1 0 20 0M32 13v17', Pe, 5),
  stop: q('M21 5h22l16 16v22L43 59H21L5 43V21z', Pk) + ln('M22 22l20 20M42 22 22 42', Wh, 6),
  fan: b(4, 4, 56, 56, Pl, 8) + [0, 90, 180, 270].map(r => `<path d="M32 32C22 26 22 10 34 9c8 4 5 14-2 23z" fill="${Pe}" transform="rotate(${r} 32 32)"/>`).join('') + c(32, 32, 6, Or),
  screen: b(4, 8, 56, 38, Pl, 5) + b(9, 13, 46, 28, '#1c2622') + b(27, 46, 10, 8, Pl, 0) + b(18, 53, 28, 5, Vi),
  ram: b(3, 18, 58, 24, Vi, 3) + [8, 21, 34, 47].map(x => b(x, 23, 9, 12, Pl, 1)).join('') + b(6, 42, 23, 7, Or, 0) + b(33, 42, 25, 7, Or, 0),
  card: b(8, 14, 52, 32, Pl, 4) + c(24, 30, 11, Pe) + c(47, 30, 9, Pe) + c(24, 30, 4, Vi) + c(47, 30, 3, Vi) + b(16, 46, 30, 6, Or, 0) + b(3, 9, 5, 48, Li, 1),
  cmos: c(32, 32, 26, Li) + c(32, 32, 20, Wh) + ln('M25 32h14M32 25v14', Pl, 4)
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
  else if (tag === '?') { const [p, t, ...o] = rest.split('|'); les.s.push({ k: 'q', t, o, why: `راجع سؤال ${p} في الجدول.` }); }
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
    if (s.k === 'q') return;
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
try { S = Object.assign(S, JSON.parse(localStorage.getItem('siyana') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('siyana', JSON.stringify(S)); } catch (e) {} };

const pg = p => `<small class="p">${ar(`سؤال ${p}`)}</small>`;
const card = (x, tag = 'div') => `<${tag} class="card">${icon(x[0])}<div><h3>${ar(x[1])}</h3>${x[2] ? `<p>${hl(x[2])}</p>` : ''}${pg(x.p)}</div></${tag}>`;
const cards = a => a.map(x => card(x)).join('');
const draw = {
  cards: s => `<div class="grid">${cards(s.i)}</div>`,
  map: s => `<div class="hub">${ar(s.t)}</div><div class="grid map">${cards(s.i)}</div>`,
  time: s => `<ol class="time">${s.i.map(x => `<li>${card(x)}</li>`).join('')}</ol>`,
  flow: s => `<ol class="grid flow">${s.i.map(x => card(x, 'li')).join('')}</ol>`,
  vs: s => `<div class="vs">${s.c.map(c => `<section><h3>${ar(c.h)}</h3><div class="grid">${cards(c.i)}</div></section>`).join('')}</div>`,
  table: s => {
    const [head, ...rows] = s.i;
    return `<table class="cmp n${head.length}"><thead><tr>${head.map(h => `<th scope="col">${ar(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r =>
      `<tr><th scope="row">${ar(r[0])}${pg(r.p)}</th>${r.slice(1).map((v, j) => `<td data-h="${ar(head[j + 1])}"><span>${hl(v)}</span></td>`).join('')}</tr>`).join('')}</tbody></table>`;
  },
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
  $('trail').innerHTML = groups.map(g => `<h2>${g.t}</h2><ol class="stops">${g.l.map(i => `<li><button data-l="${i}" class="${S.done[i] ? 'done' : ''}"><b>${ar(i + 1)}</b><span>${ar(L[i].t)}<small>${ar(`سؤال ${L[i].p}`)}${S.done[i] ? '، خلصت' : S.at[i] ? ar(`، وقفت عند ${S.at[i] + 1} من ${L[i].s.length}`) : ar(`، ${L[i].nc === 1 ? 'شاشة' : L[i].nc === 2 ? 'شاشتين' : L[i].nc + ' شاشات'} و${L[i].nq} سؤال`)}</small></span></button></li>`).join('')}</ol>`).join('');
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
  $('hide').hidden = s.k === 'q' || s.k === 'deck';
  if (s.k === 'deck') recall(s);
  else if (s.k === 'q') {
    s.mix = s.mix || shuffle([...s.o]);
    $('stage').innerHTML = `<h2>${ar(s.t)}</h2><div class="opts">${s.mix.map((o, i) => `<button data-o="${i}">${ar(o)}</button>`).join('')}</div><div id="why"></div>`;
    if (n in answered) mark(s, answered[n]);
  } else {
    $('stage').innerHTML = `${s.k === 'map' ? '' : `<h2>${ar(s.t)}</h2>`}<p class="pg">${ar(`سؤال ${s.p} في الجدول`)}</p>${s.n ? `<p class="intro">${hl(s.n)}</p>` : ''}${s.a ? scene(s.a) : ''}${draw[s.k](s)}${s.w ? `<div class="warn">${icon('flag')}<p>${hl(s.w)}</p></div>` : ''}`;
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

$('pulses').innerHTML = [0, 1, 2, 3, 4].map(i => `<i style="top:${10 + i * 19}%;animation-duration:${14 + i * 5}s;animation-delay:-${i * 7}s"></i>`).join('');
route();
}
