// مين فاتح الموقع دلوقتي: دواير بأول حرف، زي Google Sheets. الاسم بس اللي بيتبعت، والتقدم مش بيخرج من الجهاز
import config from './firebase-config.js?v=4';

const box = document.getElementById('friends');
const KEY = 'study-group', ALIVE = 3 * 60e3, MAX = 5;
const COLORS = ['#a8325e', '#5a4690', '#1f6f8b', '#a5480f', '#2f6b3c', '#3b56b0', '#8a3aa0', '#7a5a00'];
const ar = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const read = k => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };
const keep = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} };
let me = { name: read(KEY).name || '' }, api, people = {}, open = false, last = '';

const push = () => { if (api && me.name) api.save(me.name).catch(() => {}); };
const color = id => COLORS[[...id].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7) % COLORS.length];
const dot = ([id, p]) => `<i style="background:${color(id)}">${esc([...p.name][0].toUpperCase())}</i>`;

function draw() {
  const all = Object.entries(people)
    .filter(([id, p]) => p && p.name && (id === api?.uid || api.now() - p.at < ALIVE))
    .sort(([a], [b]) => (b === api.uid) - (a === api.uid) || (a < b ? -1 : 1));
  const more = all.length - MAX;
  const html = !all.length ? '' : `<button id="fstack" aria-expanded="${open}" aria-controls="flist" title="${esc(all.map(([, p]) => p.name).join('، '))}">
      <span class="dots" aria-hidden="true">${all.slice(0, MAX).map(dot).join('')}${more > 0 ? `<i class="more">+${ar(more)}</i>` : ''}</span>
      <span>${ar(`${all.length} بيذاكر دلوقتي`)}</span></button>
    <div id="flist" ${open ? '' : 'hidden'}><ul>${all.map(x => `<li>${dot(x)}<bdi>${esc(x[1].name)}</bdi>${x[0] === api.uid ? ' (أنا)' : ''}</li>`).join('')}</ul>
      <button id="fname-edit">تغيير الاسم</button></div>`;
  if (html === last) return;
  const focus = box.contains(document.activeElement) && document.activeElement.id;
  box.innerHTML = html;
  last = html;
  if (focus) document.getElementById(focus)?.focus();
}

// شاشة الاسم. first = أول زيارة، ومش بتتقفل غير بعد كتابة الاسم
function askName(first) {
  const d = document.createElement('dialog');
  d.id = 'who'; d.setAttribute('aria-labelledby', 'whot');
  d.innerHTML = `<form><h2 id="whot">${first ? 'أهلا! اسمك إيه؟' : 'تغيير الاسم'}</h2>
    ${first ? '<p>مش هنسأل تاني. جهّز حاجة تشربها وتعالى نبدأ.</p>' : ''}
    <label for="fname">الاسم أو اللقب</label><input id="fname" maxlength="20" required autocomplete="off" value="${esc(me.name)}">
    <p id="fnote" role="status"></p>
    <div class="facts"><button class="ok">${first ? 'يلا نذاكر' : 'حفظ'}</button>${first ? '' : '<button type="button" id="fno">إلغاء</button>'}</div></form>`;
  document.body.append(d);
  const close = () => { d.close(); d.remove(); };
  d.addEventListener('cancel', e => { e.preventDefault(); if (!first) close(); });
  d.addEventListener('keydown', e => { e.stopPropagation(); if (first && e.key === 'Escape') e.preventDefault(); });
  d.addEventListener('close', () => { if (first && !me.name) d.showModal(); });
  d.querySelector('#fno')?.addEventListener('click', close);
  d.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    const name = d.querySelector('#fname').value.trim();
    if (!name) { d.querySelector('#fnote').textContent = 'لازم اسم أو لقب عشان ندخل.'; return; }
    me = { name }; keep(me); close(); draw(); push();
  });
  d.showModal();
}

async function start() {
  box.hidden = false;
  if (!me.name) askName(true);
  try {
    const { connect } = await import('./backend.js?v=4');
    api = await connect(config);
  } catch (e) { return; }                            // من غير نت: المذاكرة شغالة عادي من غير الدواير
  api.watch(p => {
    people = p;
    if (!p[api.uid]) push();                         // لو اتقفل تاب تاني لنفس الشخص
    draw();
  }, push, () => { people = {}; draw(); });
  setInterval(() => { push(); draw(); }, 60e3);
}
box?.addEventListener('click', e => {
  if (e.target.closest('#fname-edit')) { open = false; draw(); askName(false); }
  else if (e.target.closest('#fstack')) { open = !open; draw(); }
});
addEventListener('click', e => { if (open && !box.contains(e.target) && e.target.isConnected) { open = false; draw(); } });
addEventListener('keydown', e => { if (open && e.key === 'Escape') { open = false; draw(); } });
if (box && config.databaseURL) start();
