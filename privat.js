// Saker som bara visas för en viss spelare – INGEN säkerhetsspärr (allt finns i koden),
// bara så att de inte syns när man visar spelet för andra.
// Fyll i id:n nedan. Ämnenas id:n står i quizzes/*.js (t.ex. id: 'felsokning'),
// och delarna i ett ämne har egna id:n (kategorier, sorteringar, recept, fall, kedjor, grenar …).
const PRIVATE = {
  name: 'stefan',      // spelarens namn (stora/små bokstäver spelar ingen roll)
  tracks: [],          // hela ämnen, t.ex. ['felsokning', 'kedjor']
  items: {},           // delar av ämnen, t.ex. { sprak: ['tal'], matlagning: ['paodequeijo'] }
};

const PRIV_ARRS = ['categories', 'sets', 'recipes', 'cases', 'chains', 'builds', 'branches', 'claims', 'questions', 'quizzes'];
const ALL_TRACKS = TRACKS.slice();
const privIsMe = () => { const p = Profiles.active(); return !!p && p.name.trim().toLowerCase() === PRIVATE.name.toLowerCase(); };
// Filtrerar en lista i ett ämne (används också av contrib.js när bidragen läggs in)
function privFilter(t, list) {
  const hide = PRIVATE.items[t.id];
  return !hide || !hide.length || privIsMe() ? list : list.filter(x => !hide.includes(x.id));
}
function applyPrivate() {
  if (typeof applyContrib === 'function') applyContrib();     // bidragsämnena byggs om – och filtreras där
  const me = privIsMe();
  TRACKS.splice(0, TRACKS.length, ...ALL_TRACKS.filter(t => me || !PRIVATE.tracks.includes(t.id)));
  ALL_TRACKS.forEach(t => {
    const k = PRIV_ARRS.find(x => Array.isArray(t[x])); if (!k) return;
    if (typeof kindOf === 'function' && kindOf(t) && CONTRIB_KINDS[kindOf(t)].arr === k) return;   // redan filtrerad
    const all = (t._privAll ||= {})[k] ||= t[k];
    t[k] = privFilter(t, all);
  });
}

// ---------- Dolt innehåll via fil (dolt.json) ----------
// Adminsidan (bara för spelaren ovan) låter dig kryssa i vad som ska döljas och sparar en dolt.json.
// Lägg filen i larospel-mappen och pusha – då döljs det för alla andra på den publicerade sidan.
fetch('dolt.json', { cache: 'no-store' }).then(r => (r.ok ? r.json() : null)).then(j => {
  if (!j) return;
  PRIVATE.tracks = [...new Set([...PRIVATE.tracks, ...(j.tracks || [])])];
  Object.entries(j.items || {}).forEach(([k, v]) => { PRIVATE.items[k] = [...new Set([...(PRIVATE.items[k] || []), ...v])]; });
  if (Profiles.active() && !app.querySelector('.back')) showHome();   // står man på startsidan: rita om
}).catch(() => {});

function showHidePage() {
  stopTimer();
  const label = x => `${x.icon || ''} ${esc(x.name || x.title || x.id)}`;
  app.innerHTML = `
    <button class="back">← Resultat</button>
    <h2>🙈 Dölj innehåll för andra</h2>
    <p class="legend">Kryssa i det som bara du (${esc(PRIVATE.name)}) ska se. Spara filen <strong>dolt.json</strong>, lägg den i larospel-mappen och pusha – då döljs det för alla andra. Ingen säkerhetsspärr, bara för att inte visa halvfärdiga saker.</p>
    <div class="hidelist">${ALL_TRACKS.map(t => {
      const k = PRIV_ARRS.find(x => Array.isArray((t._privAll || {})[x] || t[x]));
      const items = k ? ((t._base && kindOf && kindOf(t) && CONTRIB_KINDS[kindOf(t)].arr === k ? t._base : (t._privAll || {})[k] || t[k]) || []) : [];
      return `<details><summary><label class="check"><input type="checkbox" data-t="${t.id}" ${PRIVATE.tracks.includes(t.id) ? 'checked' : ''}> <strong>${label(t)}</strong> <span class="small">(hela ämnet)</span></label></summary>
        <div class="hideitems">${items.filter(x => x.id).map(x => `<label class="check"><input type="checkbox" data-i="${t.id}|${esc(x.id)}" ${(PRIVATE.items[t.id] || []).includes(x.id) ? 'checked' : ''}> ${label(x)}</label>`).join('')}</div></details>`;
    }).join('')}</div>
    <p><button class="btn" id="hidesave">💾 Spara dolt.json</button></p>`;
  app.querySelector('.back').onclick = () => showResults();
  app.querySelector('#hidesave').onclick = () => {
    const tracks = [...app.querySelectorAll('[data-t]:checked')].map(x => x.dataset.t), items = {};
    app.querySelectorAll('[data-i]:checked').forEach(x => { const [t, id] = x.dataset.i.split('|'); (items[t] ||= []).push(id); });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ tracks, items }, null, 2)], { type: 'application/json' }));
    a.download = 'dolt.json'; a.click();
  };
}
