// 🏆 Mina rekord: bästa resultat per spel (ur Store.attempts) överst på 📊 Resultat. Sparar inget eget – räknas ur försöken.
// Bästa försök = högst poäng; vid lika poäng kortast tid (om spelet är tidtaget, secs > 0). Laddas efter game.js. Wrappar showResults.
(() => {
  if (typeof showResults !== 'function') return;
  const base = showResults;
  const t = s => { s = Math.round(s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const recordsHtml = () => {
    const per = new Map();
    Store.attempts().forEach(a => {
      if (!a || !a.quiz || typeof a.score !== 'number') return;
      const p = per.get(a.quiz) || { title: a.title || a.quiz, n: 0, best: null };
      p.n++; p.title = a.title || p.title;
      const b = p.best, better = !b || a.score > b.score || (a.score === b.score && a.secs > 0 && (!(b.secs > 0) || a.secs < b.secs));
      if (better) p.best = a;
      per.set(a.quiz, p);
    });
    const rows = [...per.values()].filter(p => p.best && p.best.score > 0).sort((x, y) => y.n - x.n);
    if (!rows.length) return '';
    const week = Date.now() - 7 * 864e5;
    const row = p => {
      const b = p.best, tot = b.total ? ` av ${b.total}` : '', tm = b.secs > 0 ? ` · ⏱️ ${t(b.secs)}` : '';
      const fresh = b.at && Date.parse(b.at) > week ? ' <span title="Nytt rekord senaste veckan">🆕</span>' : '';
      return `<li><span>${esc(p.title)}</span><span><strong>${b.score}${tot}</strong>${tm} <small>(${p.n} försök)</small>${fresh}</span></li>`;
    };
    return `<section class="rekord"><h3>🏆 Mina rekord <small class="lvl">${rows.length} spel</small></h3>
      <ul class="rekordlist">${rows.slice(0, 10).map(row).join('')}</ul>
      ${rows.length > 10 ? `<details><summary>Visa alla ${rows.length} spel</summary><ul class="rekordlist">${rows.slice(10).map(row).join('')}</ul></details>` : ''}</section>`;
  };
  showResults = function () {
    base();
    try { const h = app.querySelector('h2'), html = recordsHtml(); if (h && html && !app.querySelector('.rekord')) h.insertAdjacentHTML('afterend', html); } catch (e) { console.error(e); }
  };
  const css = document.createElement('style');
  css.textContent = '.rekord{margin:.6rem 0 1rem;padding:.6rem .9rem;border:1px solid #e7d9a8;background:#fffaf0;border-radius:10px}.rekord h3{margin:.1rem 0 .4rem}.rekordlist{list-style:none;margin:0;padding:0}.rekordlist li{display:flex;justify-content:space-between;gap:1rem;padding:.2rem 0;border-bottom:1px dashed #eadfb8}.rekordlist li:last-child{border-bottom:0}.rekord details{margin-top:.4rem}.rekord summary{cursor:pointer;color:#555}';
  document.head.appendChild(css);
})();
