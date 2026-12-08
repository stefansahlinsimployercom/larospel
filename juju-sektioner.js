// Juju-sidan i två sektioner: 🗣️ Språk (allt som fanns) och 🏛️ Samhälle (svensk kanon och politisk historia).
// Lindar juju.onShow (quizzes/juju.js och juju-bojning.js). Valet kommer ihåg i fliken (sessionStorage).
// Använder TRACKS, app, card, showTrack. Laddas efter quizzes/juju*.js och svensk-kanon.js / svensk-politik.js.
(() => {
  const juju = (window.TRACKS || []).find(t => t.id === 'juju'); if (!juju || typeof juju.onShow !== 'function') return;
  const KEY = 'larospel-juju-tab';
  const get = () => { try { return sessionStorage.getItem(KEY) === 'samhalle' ? 'samhalle' : 'sprak'; } catch { return 'sprak'; } };
  const put = v => { try { sessionStorage.setItem(KEY, v); } catch {} };
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const base = juju.onShow;
  juju.onShow = function (track) {
    base.call(this, track);
    const h2 = app.querySelector('h2'); if (!h2 || app.querySelector('.jtabs')) return;
    // Allt som redan ligger efter rubriken hör till Språk
    const sprak = [...app.children].filter(c => c !== h2 && !c.matches('button.back') && c.compareDocumentPosition(h2) & Node.DOCUMENT_POSITION_PRECEDING);
    const tabs = document.createElement('div'); tabs.className = 'jtabs';
    tabs.innerHTML = '<button data-t="sprak">🗣️ Språk</button><button data-t="samhalle">🏛️ Samhälle</button>';
    h2.after(tabs);
    const sam = document.createElement('div'); sam.className = 'jsamhalle';
    sam.innerHTML = '<p class="legend">Det som är bra att kunna om Sverige – till exempel inför ett medborgarskapsprov. Vi vet inte exakt vad som frågas, men det här är sådant som ofta kommer upp.</p><div class="jqz"></div>';
    const q = sam.querySelector(".jqz");
    const pol = TR('svenskpolitik'), kan = TR('svenskkanon');
    if (pol) q.appendChild(card(`<strong>${pol.icon} ${pol.name}</strong><small>${pol.categories.reduce((n, c) => n + c.events.length, 0)} viktiga punkter – placera dem i tidsordning och läs varför de är viktiga</small>`, () => showTrack(pol)));
    if (kan) kan.quizzes.forEach(z => q.appendChild(card(`<strong>🇸🇪 ${z.title}</strong><small>${z.items.length} frågor</small>`, () => showTrack(kan))));
    tabs.after(sam);
    const apply = () => {
      const t = get();
      tabs.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.t === t));
      sprak.forEach(c => c.style.display = t === 'sprak' ? '' : 'none');
      sam.style.display = t === 'samhalle' ? '' : 'none';
    };
    tabs.querySelectorAll('button').forEach(b => b.onclick = () => { put(b.dataset.t); apply(); });
    apply();
  };
})();
