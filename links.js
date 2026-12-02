// Direktlänkar och gästläge.
//   …/larospel/#/sprak/farger/sv-es  → öppnar övningen direkt (även #/historia, #/zoologi/grupper, #/matlagning/sockerkaka …)
//   Den som öppnar en länk utan att ha en spelare blir "Gäst" automatiskt – namnet kan ändras senare.
//   "🔗 Dela länk" bredvid tillbaka-knappen kopierar en länk till sidan man står på.
// Laddas efter profiles.js. Lindar in spelens startfunktioner för att veta var man är (curRoute).
let curRoute = '';
(() => {
  const wrap = (name, route) => {
    const f = window[name]; if (typeof f !== 'function') return;
    window[name] = function (...a) { try { curRoute = route(...a) || ''; } catch { curRoute = ''; } return f.apply(this, a); };
  };
  wrap('showHome', () => '');
  wrap('showTrack', t => t.id);
  wrap('startVocab', q => q.id);
  wrap('playYears', (t, c) => `${t.id}/${c.id}`);
  wrap('playTimeline', (t, c) => `${t.id}/${c.id}/tidslinje`);
  wrap('playSort', (t, s) => `${t.id}/${s.id}`);
  wrap('playRecipe', (t, r) => `${t.id}/${r.id}`);
  wrap('playMap', (t, c) => `${t.id}/${c.id}`);
  wrap('playHL', (t, c) => `${t.id}/${c.id}`);
  wrap('showMathTree', t => t.id);
})();

function openRoute(r) {
  const [tid, item, extra] = String(r || '').split('/');
  const t = TRACKS.find(x => x.id === tid);
  if (!t) return showHome();
  const back = () => showTrack(t), only = Store.getSetting('onlyUnknown') !== false;
  const pick = arr => (arr || []).find(x => x.id === item);
  if (!item) return showTrack(t);
  if (t.languages) {
    const c = pick(t.categories); if (!c) return showTrack(t);
    let { from, to } = getPair(t);
    if (extra && /^\w+-\w+$/.test(extra)) { const [f, s] = extra.split('-'); if (t.languages[f] && t.languages[s] && f !== s) { from = f; to = s; Store.setSetting(t.id, { from, to }); } }
    return startVocab(buildVocabQuiz(t, c, from, to, only), back);
  }
  if (t.type === 'events') { const c = pick(t.categories); return c ? (extra === 'tidslinje' ? playTimeline : playYears)(t, c, only, back) : showTrack(t); }
  if (t.type === 'sort') { const s = pick(t.sets); return s ? playSort(t, s, only, back) : showTrack(t); }
  if (t.type === 'recipe') { const x = pick(t.recipes); return x ? playRecipe(t, x, back) : showTrack(t); }
  if (t.type === 'map') { const c = pick(t.categories); return c ? playMap(t, c, Store.getSetting(t.id + '-level') || 'allm', only, back) : showTrack(t); }
  if (t.type === 'higherlower') { const c = pick(t.categories); return c ? playHL(t, c, back) : showTrack(t); }
  showTrack(t);
}

function playAsGuest() {
  const g = Profiles.list().find(p => p.name === 'Gäst');
  if (g) Profiles.setActive(g.id); else Profiles.create('Gäst', '👋');
  renderProfileButton(); renderAdminState();
}

// Följ en länk: vid start och när någon klistrar in en ny länk i samma flik
function followLink() {
  const m = location.hash.match(/^#\/(.+)$/);
  if (!m) return;
  if (!Profiles.active()) playAsGuest();
  history.replaceState(history.state, '', location.pathname + location.search);   // städa adressen
  openRoute(decodeURIComponent(m[1]));
}
window.addEventListener('hashchange', followLink);
followLink();

// "Vem spelar?": knapp för att spela direkt som gäst
(() => {
  const f = window.showProfiles;
  window.showProfiles = function (...a) {
    f.apply(this, a);
    const p = app.querySelector('#pimport')?.parentElement;
    if (!p || Profiles.list().some(x => x.name === 'Gäst')) return;
    const b = Object.assign(document.createElement('button'), { className: 'btn', textContent: '▶ Spela direkt som gäst' });
    b.onclick = () => { playAsGuest(); showHome(); };
    p.prepend(b, ' ');
  };
})();

// "🔗 Dela länk" bredvid tillbaka-knappen
new MutationObserver(() => {
  const back = app.querySelector('.back');
  if (!back || !curRoute || app.querySelector('.sharebtn')) return;
  const b = Object.assign(document.createElement('button'), { className: 'sharebtn', textContent: '🔗 Dela länk', title: 'Kopiera en länk direkt hit' });
  b.onclick = () => {
    const url = `${location.origin}${location.pathname}#/${curRoute}`;
    const done = () => (typeof gameToast === 'function' ? gameToast('🔗 Länken är kopierad') : null);
    navigator.clipboard ? navigator.clipboard.writeText(url).then(done, () => prompt('Kopiera länken:', url)) : prompt('Kopiera länken:', url);
  };
  back.after(b);
}).observe(app, { childList: true });

// Startsidan har redan ritats av profiles.js – rita om "Vem spelar?" så att gästknappen kommer med
if (!Profiles.active()) showProfiles();
