{
const ar = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const done = s => {
  try { return Object.keys(JSON.parse(localStorage.getItem(s.save) || '{}').done || {}).length; } catch (e) { return 0; }
};
const fx = {
  snow: () => Array.from({ length: 16 }, () => {
    const z = 3 + Math.random() * 5;
    return `<i style="left:${Math.random() * 100}%;width:${z}px;height:${z}px;animation-duration:${7 + Math.random() * 8}s;animation-delay:-${Math.random() * 15}s"></i>`;
  }).join(''),
  clouds: () => [12, 46, 74].map((y, i) => `<i style="top:${y}%;width:${90 + i * 30}px;animation-duration:${34 + i * 11}s;animation-delay:-${i * 14 + 6}s"></i>`).join(''),
  pulses: () => [8, 34, 52].map((y, i) => `<i style="top:${y}%;animation-duration:${9 + i * 4}s;animation-delay:-${i * 5}s"></i>`).join(''),
  lights: () => '<i></i><i></i>'
};
const draw = () => {
  document.getElementById('subjects').innerHTML = window.SUBJECTS.map(s => {
    const t = s.theme, d = done(s);
    return `<a class="subject" href="subjects/${s.folder}/index.html" style="--bg:${t.bg};--ink:${t.ink};--accent:${t.accent};--on:${t.on}">
      <img src="subjects/${s.folder}/cover.svg" alt="">
      ${fx[t.fx] ? `<span class="fx ${t.fx}" aria-hidden="true">${fx[t.fx]()}</span>` : ''}
      <div><h2>${s.title}</h2><p>${ar(d ? `خلصت ${d} من ${s.total} محطة` : s.note)}</p>${d ? `<span class="bar"><i style="width:${d / s.total * 100}%"></i></span>` : ''}</div>
      <span class="go">${d ? 'كمّل' : 'ابدأ'}</span></a>`;
  }).join('');
};
draw();
addEventListener('pageshow', e => e.persisted && draw());
}
