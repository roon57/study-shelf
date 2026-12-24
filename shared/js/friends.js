// الاسم إجباري أول مرة وبيتحفظ على الجهاز، وبعدها لوحة: كل واحد وصل لفين. بتشتغل في القائمة الرئيسية وفي صفحة أي مادة
import config from './firebase-config.js?v=2';

const box = document.getElementById('friends');
const here = box?.dataset.subject || '';            // فاضي = القائمة الرئيسية
const KEY = 'study-group', DAY = 864e5, LIVE = 3 * 60e3;
const ar = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const read = k => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };
const keep = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} };
let me = { name: read(KEY).name || '' }, api, people = {}, cheers = {}, sent = '', sentAt = 0, note = '';

// تقدم كل المواد من اللي محفوظ على الجهاز
function progress() {
  const out = {}, m = /^#s(\d+)$/.exec(location.hash);
  for (const s of window.SUBJECTS) {
    const p = read(s.save), done = Math.min(Object.keys(p.done || {}).length, s.total);
    const open = here === s.folder && m ? +m[1] : 0;
    const last = Math.max(-1, ...Object.keys(p.at || {}).map(Number)) + 1;
    if (done || open || last) out[s.folder] = { done, now: Math.min(open || last || 0, s.total) };
  }
  return out;
}
async function push(force) {
  if (!api || !me.name) return;
  const subjects = progress(), text = JSON.stringify(subjects);
  // مش بنبعت غير لو فيه تغيير، أو كل دقيقة والصفحة مفتوحة قدامه
  if (!force && text === sent && (document.hidden || Date.now() - sentAt < 60e3)) return;
  sent = text; sentAt = Date.now();
  try { await api.save(config.group, { name: me.name, subjects }); } catch (e) { sent = ''; fail(); }
}
const fail = () => { note = 'مش عارفين نوصل للوحة دلوقتي. مذاكرتك محفوظة على جهازك عادي.'; draw(); };

function ago(t) {
  const m = Math.round((api.now() - t) / 60e3);
  if (m * 60e3 <= LIVE) return 'بيذاكر دلوقتي';
  return ar(m < 60 ? `من ${m} دقيقة` : m < 1440 ? `من ${Math.round(m / 60)} ساعة` : `من ${Math.round(m / 1440)} يوم`);
}
function row([id, p]) {
  const subs = p.subjects || {}, mine = id === api.uid;
  const list = window.SUBJECTS.filter(s => here ? s.folder === here : subs[s.folder]);
  const lines = list.map(s => {
    const x = subs[s.folder] || { done: 0, now: 0 };
    const at = x.done >= s.total ? 'خلص المادة كلها' : x.now ? `في محطة ${x.now}` : 'لسه هيبدأ';
    return `<p>${here ? '' : esc(s.title) + ': '}${ar(`${at}، خلص ${x.done} من ${s.total}`)}</p><span class="fbar"><i style="width:${x.done / s.total * 100}%"></i></span>`;
  }).join('') || '<p>لسه هيبدأ</p>';
  const got = Object.values(cheers[id] || {}).filter(t => api.now() - t < DAY).length;
  const did = api.now() - ((cheers[id] || {})[api.uid] || 0) < DAY;
  const live = api.now() - p.at <= LIVE;
  return `<li class="${live ? 'live' : ''}"><b aria-hidden="true">${esc([...p.name][0] || '')}</b>
    <div><h3>${esc(p.name)}${mine ? ' (أنا)' : ''} <small>${ago(p.at)}</small></h3>${lines}</div>
    ${mine ? `<span class="got">${got ? ar(`وصلك تشجيع من ${got} النهارده`) : ''}</span>`
      : `<button data-cheer="${esc(id)}" ${did ? 'disabled' : ''}>${did ? 'وصل التشجيع' : 'تشجيع'}${got ? ` ${ar(got)}` : ''}</button>`}</li>`;
}
function draw() {
  const all = Object.entries(people).filter(([, p]) => p && p.name)
    .sort(([, a], [, b]) => (b.at - a.at));
  box.innerHTML = `<h2>مين وصل لفين</h2>${note ? `<p role="status">${note}</p>` : ''}
    ${api ? `<ul>${all.map(row).join('')}</ul>` : ''}
    <div class="facts"><span>داخل باسم: <bdi>${esc(me.name)}</bdi></span><button data-do="name">تغيير الاسم</button></div>`;
}

// شاشة الاسم. first = أول زيارة، ومش بتتقفل غير بعد كتابة الاسم
function askName(first) {
  const d = document.createElement('dialog');
  d.id = 'who'; d.setAttribute('aria-labelledby', 'whot');
  d.innerHTML = `<form><h2 id="whot">${first ? 'أهلا! اسمك إيه؟' : 'تغيير الاسم'}</h2>
    <p>عشان نشوف كل واحد وصل لفين ونشجع بعض.</p>
    <label for="fname">الاسم أو اللقب</label><input id="fname" maxlength="20" required autocomplete="off" value="${esc(me.name)}">
    <p class="fine">أي حد بيفتح الموقع هيشوف الاسم ده والتقدم في المذاكرة. الاسم الأول أو لقب كفاية.</p>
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
    me = { name }; keep(me); close(); draw(); push(true);
  });
  d.showModal();
}
function enter() {
  note = '';
  api.watch(config.group, p => { people = p; note = ''; draw(); }, c => { cheers = c; draw(); }, fail);
  push(true); draw();
}

async function start() {
  box.hidden = false;
  note = 'بنحمل اللوحة...'; draw();
  if (!me.name) askName(true);
  try {
    const { connect } = await import('./backend.js?v=2');
    api = await connect(config);
  } catch (e) { return fail(); }
  enter();
  addEventListener('hashchange', () => push());
  document.addEventListener('visibilitychange', () => push());
  setInterval(() => { push(); if (!document.hidden && !box.contains(document.activeElement)) draw(); }, 20e3);
}
box?.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.do === 'name') askName(false);
  if (b.dataset.cheer && api) { b.disabled = true; try { await api.cheer(config.group, b.dataset.cheer); } catch (x) { b.disabled = false; } }
});
if (box && config.databaseURL) start();
