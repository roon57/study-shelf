// لوحة الجروب: كل واحد وصل لفين. بتشتغل في القائمة الرئيسية وفي صفحة أي مادة
import config from './firebase-config.js';

const box = document.getElementById('friends');
const here = box?.dataset.subject || '';            // فاضي = القائمة الرئيسية
const KEY = 'study-group', DAY = 864e5, LIVE = 3 * 60e3;
const ar = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const read = k => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch (e) { return {}; } };
const keep = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} };
const newCode = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), n => 'abcdefghjkmnpqrstuvwxyz23456789'[n % 31]).join('');
const invited = (new URLSearchParams(location.search).get('g') || '').toLowerCase();

let me = read(KEY), api, stop, people = {}, cheers = {}, sent = '', sentAt = 0, note = '';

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
  if (!api || !me.code) return;
  const subjects = progress(), text = JSON.stringify(subjects);
  // مش بنبعت غير لو فيه تغيير، أو كل دقيقة والصفحة مفتوحة قدامه
  if (!force && text === sent && (document.hidden || Date.now() - sentAt < 60e3)) return;
  sent = text; sentAt = Date.now();
  try { await api.save(me.code, { name: me.name, subjects }); } catch (e) { sent = ''; fail(); }
}
const fail = () => { note = 'مش عارفين نوصل للجروب دلوقتي. مذاكرتك محفوظة على جهازك عادي.'; draw(); };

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
  if (!me.code) {
    if (box.querySelector('form')) return;          // مانمسحش اللي بيتكتب
    box.innerHTML = `<h2>ذاكروا مع بعض</h2><p>${invited ? 'جالك لينك جروب. اكتبي اسمك وادخلي.' : 'اعملي جروب وابعتي اللينك لأصحابك، وكل واحد يشوف التاني وصل لفين.'}</p>
      <form><label for="fname">اسمك أو لقبك</label><input id="fname" maxlength="20" required autocomplete="off">
      <label for="fcode">كود الجروب، ولو هتعملي جروب جديد سيبيه فاضي</label><input id="fcode" maxlength="8" dir="ltr" autocomplete="off" autocapitalize="off" value="${esc(invited)}">
      <button>ادخلي</button><p id="fnote" role="status"></p></form>
      <p class="fine">كل اللي معاه الكود هيشوف اسمك ووصلتي لفين. متكتبيش الاسم بالكامل.</p>`;
    return;
  }
  const all = Object.entries(people).filter(([, p]) => p && p.name)
    .sort(([, a], [, b]) => (b.at - a.at));
  box.innerHTML = `<h2>الجروب</h2>${note ? `<p role="status">${note}</p>` : ''}
    <ul>${all.map(row).join('')}</ul>${all.length < 2 && !note ? '<p>لسه مفيش غيرك. انسخي اللينك وابعتيه لأصحابك.</p>' : ''}
    <div class="facts"><button data-do="copy">انسخي لينك الجروب</button><span>الكود: <bdi>${esc(me.code)}</bdi></span><button data-do="leave">خروج من الجروب</button></div>`;
}
function enter() {
  note = ''; stop?.(); people = {}; cheers = {};
  stop = api.watch(me.code, p => { people = p; note = ''; draw(); }, c => { cheers = c; draw(); }, fail);
  push(true); draw();
}

async function start() {
  box.hidden = false;
  if (me.code) { note = 'بنحمل الجروب...'; box.innerHTML = `<h2>الجروب</h2><p role="status">${note}</p>`; } else draw();
  try {
    const { connect } = await import('./backend.js');
    api = await connect(config);
  } catch (e) {
    if (me.code) box.innerHTML = '<h2>الجروب</h2><p role="status">مش عارفين نوصل للجروب دلوقتي. مذاكرتك محفوظة على جهازك عادي.</p>';
    return;
  }
  if (me.code) enter();
  addEventListener('hashchange', () => push());
  document.addEventListener('visibilitychange', () => push());
  setInterval(() => { push(); if (me.code && !document.hidden && !box.contains(document.activeElement)) draw(); }, 20e3);
}
box?.addEventListener('submit', e => {
  e.preventDefault();
  const name = box.querySelector('#fname').value.trim(), code = box.querySelector('#fcode').value.trim().toLowerCase();
  const say = t => { box.querySelector('#fnote').textContent = t; };
  if (!name) return say('اكتبي اسم أو لقب الأول.');
  if (code && !/^[a-z0-9]{8}$/.test(code)) return say('الكود 8 حروف وأرقام إنجليزي.');
  if (!api) return say('لسه بنوصل، جربي تاني كمان ثواني.');
  me = { name, code: code || newCode() }; keep(me); enter();
});
box?.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b || !api) return;
  if (b.dataset.cheer) { b.disabled = true; try { await api.cheer(me.code, b.dataset.cheer); } catch (x) { b.disabled = false; } }
  if (b.dataset.do === 'copy') {
    const u = new URL(here ? '../../index.html' : 'index.html', location.href); u.search = '?g=' + me.code; u.hash = '';
    try { await navigator.clipboard.writeText(u.href); b.textContent = 'اتنسخ'; } catch (x) { b.textContent = 'ابعتي الكود بدل اللينك'; }
  }
  if (b.dataset.do === 'leave') {
    try { await api.leave(me.code); } catch (x) { return fail(); }
    stop?.(); me = {}; keep(me); people = {}; sent = ''; draw();
  }
});
if (box && config.databaseURL) start();
