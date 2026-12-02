// 🥚 Påskägg: dolda bedrifter man inte vet om förrän man hittar dem. Aldrig nödvändiga för att komma vidare.
// Hittade ägg sparas per spelare (settings.eggs) och visas på "🏆 Min utveckling" – de andra syns bara som ❔.
// Använder Store, KNOWN_AT, streakOf/knownPerTrack/learnedSince (gamify.js), gameToast.

const EGGS = [
  { id: 'renassans', icon: '🎨', name: 'Renässansmänniska', fact: 'Du har lärt dig något i fem olika ämnen samma vecka. Leonardo da Vinci hade varit stolt.',
    test: d => new Set(learnedSince(d, Store.now() - 7 * 864e5).map(x => x.track.id)).size >= 5 },
  { id: 'polyglott', icon: '🗣️', name: 'Polyglott', fact: 'Du kan ord mellan fyra olika språkpar.',
    test: d => Object.entries(d.known || {}).filter(([pk, m]) => pk.startsWith('sprak/') && Object.values(m).some(v => v >= KNOWN_AT)).length >= 4 },
  { id: 'vecka', icon: '🔥', name: 'En hel vecka', fact: 'Sju dagar i rad! Det är så vanor byggs.', test: d => streakOf(d).n >= 7 },
  { id: 'hundra', icon: '💯', name: 'Hundra saker', fact: 'Du kan hundra saker i spelet. Varje ny sak blir en krok för nästa.',
    test: d => [...knownPerTrack(d).values()].reduce((s, n) => s + n, 0) >= 100 },
  { id: 'perfekt', icon: '🎯', name: 'Perfektionist', fact: 'Tio rätt av tio i Högre eller lägre?',
    test: d => (d.attempts || []).some(a => String(a.quiz).startsWith('hogrelagre/') && a.score === a.total) },
  { id: 'tidsresa', icon: '⏳', name: 'Tidsresenär', fact: 'Du kan alla årtal i en hel historiekategori.',
    test: d => { const h = TRACKS.find(t => t.id === 'historia'), m = (d.known || {})['historia/fritext'] || {};
      return !!h && (h._base || h.categories).some(c => c.events.every(e => (m[`${c.id}/${e.e}`] || 0) >= KNOWN_AT)); } },
  { id: 'nattuggla', icon: '🦉', name: 'Nattuggla', fact: 'Du lärde dig något mitt i natten. Glöm inte att sömnen också hjälper minnet!',
    test: (d, live) => live && new Date(Store.now()).getHours() < 4 },
  { id: 'fusk', icon: '🙈', name: 'Ärlig fuskare', fact: 'Du provade fuskläget. Det är okej – ibland vill man bara se allt.', test: d => d.settings?.admin === true },
  { id: 'kod', icon: '🕹️', name: 'Hemliga koden', fact: '↑ ↑ ↓ ↓ ← → ← → B A – en klassiker från 80-talets tv-spel.', test: () => false },
];

function eggsFound(d = Store.load()) { return (d.settings && d.settings.eggs) || {}; }
function findEgg(id) {
  const f = eggsFound(), e = EGGS.find(x => x.id === id);
  if (!e || f[id] || !Profiles.active()) return;
  f[id] = new Date().toISOString(); Store.setSetting('eggs', f);
  if (typeof gameToast === 'function') gameToast(`🥚 <strong>Påskägg hittat!</strong><br>${e.icon} ${e.name}`, true);
}
function checkEggs(live) {
  if (!Profiles.active()) return;
  const d = Store.load(), f = eggsFound(d);
  EGGS.forEach(e => { if (!f[e.id]) { try { if (e.test(d, live)) findEgg(e.id); } catch {} } });
}

// Kolla efter varje runda och när man kommer till startsidan
(() => {
  const g = window.gameAfterSave;
  window.gameAfterSave = function (...a) { if (g) g.apply(this, a); setTimeout(() => checkEggs(true), 600); };
  const h = window.showHome;
  window.showHome = function (...a) { const r = h.apply(this, a); checkEggs(false); return r; };
  // Samlingen på "Min utveckling"
  const p = window.showProgress;
  window.showProgress = function (...a) {
    const r = p.apply(this, a);
    const f = eggsFound(), n = Object.keys(f).length;
    const sec = Object.assign(document.createElement('div'), { className: 'eggs' });
    sec.innerHTML = `<h3>🥚 Påskägg (${n} av ${EGGS.length})</h3><p class="small">Dolda bedrifter – du vet inte vilka förrän du hittar dem.</p>
      <div class="egggrid">${EGGS.map(e => f[e.id]
        ? `<div class="egg found" title="${esc(e.fact)}"><span>${e.icon}</span><strong>${esc(e.name)}</strong><small>${esc(e.fact)}</small></div>`
        : '<div class="egg"><span>❔</span><strong>???</strong><small>Inte hittat än</small></div>').join('')}</div>`;
    const board = app.querySelector('.boardwrap');
    board ? board.before(sec) : app.appendChild(sec);
    return r;
  };
  document.getElementById('admin')?.addEventListener('click', () => setTimeout(() => checkEggs(false), 50));
  // Den hemliga koden
  const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let pos = 0;
  document.addEventListener('keydown', e => {
    if (e.target.closest?.('input, textarea')) return;
    pos = e.key === code[pos] || e.key.toLowerCase() === code[pos] ? pos + 1 : (e.key === code[0] ? 1 : 0);
    if (pos === code.length) { pos = 0; findEgg('kod'); }
  });
})();
