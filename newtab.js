// ↗ Öppna i ny flik: högerklick på ett kort visar "Öppna i ny flik" / "Kopiera länk"; mittenklick och Ctrl/⌘-klick öppnar direkt.
// Så vet vi vart kortet leder utan att öppna det: kortets klick körs i ett "provläge". Spelens startfunktioner (samma som
// direktlänkarna i links.js kan öppna) svarar med sin adress och avbryter. Kort som leder någon annanstans stoppas vid
// första stopTimer() – då händer ingenting och webbläsarens vanliga meny visas. Laddas sist.
(() => {
  const PROBE = { on: false, route: null };
  class Stop extends Error {}
  const ROUTES = {
    showTrack: t => t && t.id,
    startVocab: q => q && q.id,
    playYears: (t, c) => `${t.id}/${c.id}`,
    playYearPile: (t, c) => `${t.id}/${c.id}/hog`,
    playTimeline: (t, c) => `${t.id}/${c.id}/tidslinje`,
    playSort: (t, s) => `${t.id}/${s.id}`,
    playRecipe: (t, r) => `${t.id}/${r.id}`,
    playMap: (t, c) => `${t.id}/${c.id}`,
    playHL: (t, c) => `${t.id}/${c.id}`,
    playPic: (t, s) => `${t.id}/${s.id}`,
    playContemp: t => `${t.id}/samtida`,
    showMathTree: t => t.id,
    playSteps: (t, n) => `${t.id}/${n.id}`,
    playQuick: (t, n) => `${t.id}/${n.id}/snabb`,
    playStory: (t, n) => `${t.id}/${n.id}/ord`,
  };
  Object.entries(ROUTES).forEach(([name, route]) => {
    const f = window[name]; if (typeof f !== 'function') return;
    window[name] = function (...a) {
      if (PROBE.on) { PROBE.route = route(...a) || null; throw new Stop(); }
      return f.apply(this, a);
    };
  });
  // Allt annat som ett kort kan öppna: avbryt utan att något händer
  ['stopTimer', 'showKnowledgeMap', 'showResults', 'showProgress', 'showCompetence', 'showCrossMap', 'showTextKnowledge', 'showTimelineMap', 'showHome'].forEach(name => {
    const f = window[name]; if (typeof f !== 'function') return;
    window[name] = function (...a) { if (PROBE.on) throw new Stop(); return f.apply(this, a); };
  });

  function routeOf(el) {
    if (!el || typeof el.onclick !== 'function') return null;
    PROBE.on = true; PROBE.route = null;
    try { el.onclick(new MouseEvent('click')); } catch (e) { if (!(e instanceof Stop)) console.warn('newtab', e); } finally { PROBE.on = false; }
    return PROBE.route;
  }
  const urlOf = r => `${location.pathname}${location.search}#/${r}`;
  const open = r => window.open(urlOf(r), '_blank', 'noopener');

  let menu = null;
  const closeMenu = () => { menu?.remove(); menu = null; };
  document.addEventListener('contextmenu', e => {
    closeMenu();
    const c = e.target.closest?.('#app .card'); if (!c) return;
    const r = routeOf(c); if (!r) return;    // okänd väg → webbläsarens vanliga meny
    e.preventDefault();
    menu = Object.assign(document.createElement('div'), { className: 'ntmenu' });
    menu.innerHTML = '<button data-a="open">↗ Öppna i ny flik</button><button data-a="copy">🔗 Kopiera länk</button>';
    menu.style.left = Math.min(e.clientX, innerWidth - 200) + 'px';
    menu.style.top = Math.min(e.clientY, innerHeight - 90) + 'px';
    menu.onclick = ev => {
      const a = ev.target.dataset.a;
      if (a === 'open') open(r);
      if (a === 'copy') { const u = location.origin + urlOf(r); navigator.clipboard?.writeText(u).then(() => typeof gameToast === 'function' && gameToast('🔗 Länken är kopierad'), () => prompt('Kopiera länken:', u)); }
      closeMenu();
    };
    document.body.appendChild(menu);
  });
  document.addEventListener('click', e => { if (menu && !menu.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('scroll', closeMenu, { passive: true });
  // Ctrl/⌘-klick och mittenklick: direkt till ny flik
  document.addEventListener('click', e => {
    if (!(e.ctrlKey || e.metaKey)) return;
    const c = e.target.closest?.('#app .card'), r = c && routeOf(c); if (!r) return;
    e.preventDefault(); e.stopPropagation(); open(r);
  }, true);
  document.addEventListener('mousedown', e => { if (e.button === 1 && e.target.closest?.('#app .card')) e.preventDefault(); });   // ingen autoscroll
  document.addEventListener('auxclick', e => {
    if (e.button !== 1) return;
    const c = e.target.closest?.('#app .card'), r = c && routeOf(c); if (!r) return;
    e.preventDefault(); open(r);
  });
})();
