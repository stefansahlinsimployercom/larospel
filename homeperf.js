// ⚡ Snabbare startsida + ⌨️ tangentbordsnavigering.
// 1) Bakgrundsscenen har ~70 oändliga animationer över hela skärmen – de ritar om sidan hela tiden och gör scroll och hover seg.
//    Medan man scrollar, rör musen eller trycker på tangenter pausas de (och går igång igen när det är lugnt en stund).
// 2) Pilknappar flyttar fokus mellan ämneskorten (Tab och Enter fungerade redan – korten är knappar). "/" hoppar till sökrutan, Esc lämnar den.
(() => {
  let t = 0, on = false;
  const pause = () => {
    if (!on) { document.body.classList.add('scene-pause'); on = true; }
    clearTimeout(t); t = setTimeout(() => { document.body.classList.remove('scene-pause'); on = false; }, 1500);
  };
  ['scroll', 'wheel', 'touchmove', 'pointermove', 'keydown'].forEach(ev => addEventListener(ev, pause, { passive: true, capture: true }));

  const cards = () => [...document.querySelectorAll('.kmmeta .kmentry'), ...document.querySelectorAll('.tracks .card[data-tid]:not([hidden])')];
  document.addEventListener('keydown', e => {
    const tag = (e.target.tagName || '').toLowerCase();
    if (e.key === '/' && !['input', 'textarea', 'select'].includes(tag) && !e.ctrlKey && !e.metaKey) {
      const q = document.getElementById('htq'); if (q) { e.preventDefault(); q.focus(); q.select(); } return;
    }
    if (e.key === 'Escape' && tag === 'input' && e.target.id === 'htq') { e.target.blur(); return; }
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
    const cur = e.target.closest?.('.tracks .card[data-tid], .kmmeta .kmentry'); if (!cur) return;
    const list = cards(), i = list.indexOf(cur); if (i < 0) return;
    let next = null;
    if (e.key === 'Home') next = list[0]; else if (e.key === 'End') next = list[list.length - 1];
    else if (e.key === 'ArrowRight') next = list[i + 1]; else if (e.key === 'ArrowLeft') next = list[i - 1];
    else {   // upp/ned: närmaste kort i raden ovanför/under, räknat på horisontellt avstånd
      const r = cur.getBoundingClientRect(), dir = e.key === 'ArrowDown' ? 1 : -1;
      const cand = list.filter(x => { const b = x.getBoundingClientRect(); return dir > 0 ? b.top > r.bottom - 4 : b.bottom < r.top + 4; });
      if (cand.length) {
        const rowY = dir > 0 ? Math.min(...cand.map(x => x.getBoundingClientRect().top)) : Math.max(...cand.map(x => x.getBoundingClientRect().top));
        next = cand.filter(x => Math.abs(x.getBoundingClientRect().top - rowY) < 8).sort((a, b) => Math.abs(a.getBoundingClientRect().left - r.left) - Math.abs(b.getBoundingClientRect().left - r.left))[0];
      }
    }
    if (next) { e.preventDefault(); next.focus({ preventScroll: false }); next.scrollIntoView({ block: 'nearest' }); }
  });
  // Meta-korten är div-knappar: Mellanslag ska också öppna dem
  document.addEventListener('keydown', e => { if (e.key === ' ' && e.target.classList?.contains('kmentry')) { e.preventDefault(); e.target.click(); } });
})();
