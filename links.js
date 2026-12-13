// Direktlänkar och gästläge.
//   …/larospel/#/sprak/farger/sv-es  → öppnar övningen direkt (även #/historia, #/zoologi/grupper, #/matlagning/sockerkaka …)
//   Den som öppnar en länk utan att ha en spelare blir "Gäst" automatiskt – namnet kan ändras senare.
//   "🔗 Dela länk" bredvid tillbaka-knappen kopierar en länk till sidan man står på.
// Laddas efter profiles.js. Lindar in spelens startfunktioner för att veta var man är (curRoute).
let curRoute = '';
(() => {
  const wrap = (name, route) => {
    const f = window[name]; if (typeof f !== 'function') return;
    window[name] = function (...a) { try { curRoute = route(...a) || ''; } catch { curRoute = ''; } const r = f.apply(this, a); syncUrl(); return r; };
  };
  // Adressfältet visar alltid sidan man står på (#/ämne/kategori …), så att den går att kopiera eller bokmärka.
  // replaceState skapar ingen ny historik och utlöser inte hashchange.
  function syncUrl() {
    try {
      const want = curRoute ? '#/' + curRoute : '';
      if (location.hash !== want && !(want === '' && /^#\/juju/.test(location.hash))) history.replaceState(history.state, '', location.pathname + location.search + want);
    } catch {}
  }
  wrap('showHome', () => '');
  wrap('showTrack', t => t.id);
  wrap('startVocab', q => q.id);
  wrap('playYears', (t, c) => `${t.id}/${c.id}`);
  wrap('playTimeline', (t, c) => `${t.id}/${c.id}/tidslinje`);
  wrap('playYearPile', (t, c) => `${t.id}/${c.id}/hog`);
  wrap('playSort', (t, s) => `${t.id}/${s.id}`);
  wrap('playRecipe', (t, r) => `${t.id}/${r.id}`);
  wrap('playMap', (t, c) => `${t.id}/${c.id}`);
  wrap('playHL', (t, c) => `${t.id}/${c.id}`);
  wrap('playPic', (t, s) => `${t.id}/${s.id}`);
  wrap('playContemp', t => `${t.id}/samtida`);
  wrap('showMathTree', t => t.id);
  wrap('playSteps', (t, n) => `${t.id}/${n.id}`);
  wrap('playQuick', (t, n) => `${t.id}/${n.id}/snabb`);
  wrap('playStory', (t, n) => `${t.id}/${n.id}/ord`);
  wrap('playBluff', t => t.id);
  wrap('playEstimate', t => t.id);
})();

function openRoute(r) {
  const [tid, item, extra] = String(r || '').split('/');
  const t = TRACKS.find(x => x.id === tid);
  if (!t) return showHome();
  if (t.secret) try { localStorage.setItem('larospel-secret-' + t.id, '1'); } catch {}   // hemlig länk öppnad → visa ämnet på startsidan
  const back = () => showTrack(t), only = Store.getSetting('onlyUnknown') !== false;
  const pick = arr => (arr || []).find(x => x.id === item);
  if (!item) return showTrack(t);
  if (t.branches && typeof allNodes === 'function') {   // matte/fysik: ett steg i trädet
    const n = allNodes(t).find(x => x.id === item), tree = () => showMathTree(t);
    if (!n || !isUnlocked(n)) return showTrack(t);
    if (extra === 'ord' && n.stories) return playStory(t, n, tree);
    return (extra !== 'snabb' && nodeHasSteps(n) ? playSteps : playQuick)(t, n, tree);
  }
  if (t.languages) {
    const c = pick(t.categories); if (!c) return showTrack(t);
    let { from, to } = getPair(t);
    if (extra && /^\w+-\w+$/.test(extra)) { const [f, s] = extra.split('-'); if (t.languages[f] && t.languages[s] && f !== s) { from = f; to = s; Store.setSetting(t.id, { from, to }); } }
    return startVocab(buildVocabQuiz(t, c, from, to, only), back);
  }
  if (t.type === 'events' && item === 'samtida') return playContemp(t, back);
  if (t.type === 'events') { const c = pick(t.categories); return c ? (extra === 'tidslinje' ? playTimeline : extra === 'hog' && typeof playYearPile === 'function' ? playYearPile : playYears)(t, c, only, back) : showTrack(t); }
  if (t.type === 'sort') { const s = pick(t.sets); return s ? playSort(t, s, only, back) : showTrack(t); }
  if (t.type === 'recipe') { const x = pick(t.recipes); return x ? playRecipe(t, x, back) : showTrack(t); }
  if (t.type === 'map') { const c = pick(t.categories); return c ? playMap(t, c, Store.getSetting(t.id + '-level') || 'allm', only, back) : showTrack(t); }
  if (t.type === 'higherlower') { const c = pick(t.categories); return c ? playHL(t, c, back) : showTrack(t); }
  if (t.type === 'pictures') { const s = pick(t.sets); return s ? playPic(t, s, back) : showTrack(t); }
  showTrack(t);
}

function playAsGuest() {
  const g = Profiles.list().find(p => p.name === 'Gäst');
  if (g) Profiles.setActive(g.id); else Profiles.create('Gäst', '👋');
  renderProfileButton(); renderAdminState();
}

// Följ en länk: vid start och när någon klistrar in en ny länk i samma flik
function followLink() {
  const m = location.hash.match(/^#\/([^?]+)(?:\?(.*))?$/);
  if (!m) return;
  if (!Profiles.active()) playAsGuest();
  openRoute(decodeURIComponent(m[1]));   // adressen skrivs om till sidan som öppnades (syncUrl)
  // Utmaning: #/…?mot=8-10-Namn-🦉 → "Namn fick 8 av 10 – kan du slå det?"
  const mot = new URLSearchParams(m[2] || '').get('mot');
  if (mot) {
    const [sc, tot, name, emo] = mot.split('-'), clean = x => String(x || '').replace(/[<>"&]/g, '').slice(0, 20);
    if (+tot > 0) {
      const b = Object.assign(document.createElement('div'), { className: 'reviewbox challenge' });
      b.innerHTML = `<strong>🏆 ${clean(emo)} ${clean(name) || 'En vän'} fick ${+sc} av ${+tot} här – kan du slå det?</strong>`;
      app.prepend(b);
    }
  }
}
window.addEventListener('hashchange', followLink);
setTimeout(followLink, 0);   // efter att alla skript laddats, så att t.ex. hometools (underämnesraden) hinner linda in showTrack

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

// Efter en runda: "🏆 Utmana en vän" (länk med ditt resultat) och "🖼️ Resultatbild" att dela
new MutationObserver(() => {
  const r = app.querySelector('.result:not([data-chal])');
  if (!r || !curRoute) return;
  r.dataset.chal = '1';
  const at = Store.attempts().slice(-1)[0];
  if (!at || Date.now() - new Date(at.at).getTime() > 15000 || !at.total) return;
  const p = Profiles.active() || { name: 'Gäst', emoji: '👋' };
  const url = `${location.origin}${location.pathname}#/${curRoute}?mot=${encodeURIComponent(`${at.score}-${at.total}-${p.name.replace(/-/g, ' ')}-${p.emoji}`)}`;
  const wrap = Object.assign(document.createElement('div'), { className: 'chalbtns' });
  wrap.innerHTML = '<button class="btn secondary" data-c="link">🏆 Utmana en vän</button> <button class="btn secondary" data-c="img" title="Laddar ner en bild med ditt resultat – spara den som minne eller skicka den till någon">💾 Spara ner resultatet</button>';
  wrap.querySelector('[data-c=link]').onclick = () => {
    const done = () => (typeof gameToast === 'function' ? gameToast('🏆 Utmaningen är kopierad – skicka den till någon!') : null);
    navigator.clipboard ? navigator.clipboard.writeText(url).then(done, () => prompt('Kopiera länken:', url)) : prompt('Kopiera länken:', url);
  };
  wrap.querySelector('[data-c=img]').onclick = () => resultImage(at, p);
  r.appendChild(wrap);
}).observe(app, { childList: true, subtree: true });

// Resultatbild (1080 × 1080) att spara och dela – ritas i webbläsaren, ingen server
function resultImage(at, p) {
  const c = Object.assign(document.createElement('canvas'), { width: 1080, height: 1080 }), g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 1080, 1080); grad.addColorStop(0, '#2b3a55'); grad.addColorStop(1, '#5b4b8a');
  g.fillStyle = grad; g.fillRect(0, 0, 1080, 1080);
  for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .25})`; g.beginPath(); g.arc(Math.random() * 1080, Math.random() * 1080, Math.random() * 3, 0, 7); g.fill(); }
  g.textAlign = 'center'; g.fillStyle = '#fff';
  g.font = '64px system-ui, sans-serif'; g.fillText('🎓 Lärospel', 540, 140);
  g.font = 'bold 54px system-ui, sans-serif'; g.fillText(String(at.title || '').replace(/\s*\(.*\)$/, '').slice(0, 34), 540, 330);
  g.fillStyle = '#ffcf4a'; g.font = 'bold 230px system-ui, sans-serif'; g.fillText(`${at.score}/${at.total}`, 540, 600);
  g.fillStyle = '#fff'; g.font = '56px system-ui, sans-serif'; g.fillText(`${p.emoji} ${p.name}`, 540, 740);
  g.font = 'bold 60px system-ui, sans-serif'; g.fillText('Kan du slå mig?', 540, 860);
  g.font = '34px system-ui, sans-serif'; g.fillStyle = '#dfe6f3'; g.fillText(location.host + location.pathname, 540, 980);
  const a = Object.assign(document.createElement('a'), { href: c.toDataURL('image/png'), download: `larospel-resultat-${new Date().toISOString().slice(0, 10)}.png` });
  a.click();
}
