// Startsidan: sortera, filtrera och bläddra bland ämnena (kortens data-tid sätts i showHome).
// Val sparas i localStorage så att de finns kvar när man går tillbaka.
(() => {
  const AREAS = [
    ['sprak', '🗣️ Språk', ['sprak', 'grammatik', 'grannsprak', 'meningar']],
    ['natur', '🔬 Natur och vetenskap', ['zoologi', 'biologi', 'kroppen', 'kemi', 'celler', 'fysik', 'mekanik', 'hurvetvi']],
    ['matte', '🧮 Matte och logik', ['matte', 'vardagsmatte', 'spelteori', 'algoritmer', 'felsokning', 'uppskatta', 'hogrelagre']],
    ['samhalle', '🌍 Historia, samhälle och geografi', ['historia', 'vadvisste', 'samhalle', 'ekonomi', 'geografi', 'konturer', 'bluff']],
    ['vardag', '🛠️ Vardag, teknik och skapande', ['fulknep', 'matlagning', 'bygg', 'kedjor', 'webb', 'rita', 'bilder']],
    ['ovrigt', '🥂 Övrigt', ['skamt', 'smalltalk']],
  ];
  const areaOf = id => (AREAS.find(a => a[2].includes(id)) || AREAS[AREAS.length - 1])[0];
  const PER = 12;
  const get = (k, d) => { try { return localStorage.getItem('home-' + k) || d; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem('home-' + k, v); } catch {} };
  let page = 0;

  function stats() {
    const d = Store.load(), plays = {}, last = {}, known = {};
    (d.attempts || []).forEach(a => { const id = String(a.quiz || '').split('/')[0]; plays[id] = (plays[id] || 0) + 1; if (!last[id] || a.at > last[id]) last[id] = a.at; });
    Object.entries(d.known || {}).forEach(([pk, o]) => { const id = pk.split('/')[0]; known[id] = (known[id] || 0) + Object.values(o).filter(v => v >= KNOWN_AT).length; });
    return { plays, last, known };
  }

  function enhance() {
    const main = app.querySelector('.tracks'); if (!main || app.querySelector('#hometools')) return;
    const cards = [...app.querySelectorAll('.tracks .card[data-tid]')];
    if (cards.length < 8) return;
    const order = new Map(cards.map((c, i) => [c, i]));
    // Allt i ett rutnät – Övrigt finns kvar som område i filtret
    const ov = app.querySelector('#ovrigt');
    if (ov) { ov.previousElementSibling?.remove(); ov.remove(); }
    cards.forEach(c => main.appendChild(c));
    main.insertAdjacentHTML('beforebegin', `<div id="hometools" class="hometools">
      <input type="search" id="htq" placeholder="🔎 Sök ämne …" value="${esc(get('q', ''))}">
      <select id="htsort" title="Sortera ämnena">
        <option value="std">Sortera: standard</option><option value="az">A–Ö</option><option value="area">Efter område</option>
        <option value="recent">Senast spelade</option><option value="plays">Mest spelade</option><option value="known">Kan mest</option><option value="least">Kan minst – nytt för mig</option>
      </select>
      <div class="htareas"><button data-a="" class="htchip">Alla</button>${AREAS.map(([k, n]) => `<button data-a="${k}" class="htchip">${n}</button>`).join('')}</div></div>`);
    main.insertAdjacentHTML('afterend', '<div id="htpager" class="htpager"></div>');
    const q = app.querySelector('#htq'), so = app.querySelector('#htsort');
    so.value = get('sort', 'std');
    const name = c => (c.querySelector('strong')?.textContent || '').replace(/^\S+\s/, '');
    const t = c => c.dataset.tid;
    function render() {
      const area = get('area', ''), term = q.value.trim().toLowerCase(), sort = so.value, S = stats();
      app.querySelectorAll('.htchip[data-a]').forEach(b => b.classList.toggle('on', b.dataset.a === area));
      const list = cards.filter(c => (!area || areaOf(t(c)) === area) && (!term || c.textContent.toLowerCase().includes(term)));
      const ai = c => AREAS.findIndex(x => x[0] === areaOf(t(c)));
      const cmp = {
        az: (a, b) => name(a).localeCompare(name(b), 'sv'),
        area: (a, b) => ai(a) - ai(b),
        recent: (a, b) => (S.last[t(b)] || '').localeCompare(S.last[t(a)] || ''),
        plays: (a, b) => (S.plays[t(b)] || 0) - (S.plays[t(a)] || 0),
        known: (a, b) => (S.known[t(b)] || 0) - (S.known[t(a)] || 0),
        least: (a, b) => (S.known[t(a)] || 0) - (S.known[t(b)] || 0),
      }[sort] || (() => 0);
      list.sort((a, b) => cmp(a, b) || order.get(a) - order.get(b));
      const all = get('all', '') === '1', pages = Math.max(1, Math.ceil(list.length / PER));
      page = Math.min(page, pages - 1);
      const shown = all ? list : list.slice(page * PER, page * PER + PER);
      cards.forEach(c => { c.hidden = true; });
      shown.forEach(c => { c.hidden = false; main.appendChild(c); });
      const pg = app.querySelector('#htpager');
      pg.innerHTML = `<span class="small">${list.length} av ${cards.length} ämnen</span>
        ${!all && pages > 1 ? `<button class="htchip" id="htprev" ${page ? '' : 'disabled'}>‹ Föregående</button><span class="small">Sida ${page + 1} av ${pages}</span><button class="htchip" id="htnext" ${page < pages - 1 ? '' : 'disabled'}>Nästa ›</button>` : ''}
        ${list.length > PER ? `<button class="htchip" id="htall">${all ? 'Visa sidvis' : 'Visa alla'}</button>` : ''}
        ${!list.length ? '<span class="small">Inga ämnen matchar – prova ett annat filter.</span>' : ''}`;
      pg.querySelector('#htprev')?.addEventListener('click', () => { page--; render(); });
      pg.querySelector('#htnext')?.addEventListener('click', () => { page++; render(); });
      pg.querySelector('#htall')?.addEventListener('click', () => { set('all', all ? '' : '1'); render(); });
    }
    q.oninput = () => { set('q', q.value); page = 0; render(); };
    so.onchange = () => { set('sort', so.value); page = 0; render(); };
    app.querySelectorAll('.htchip[data-a]').forEach(b => { b.onclick = () => { set('area', b.dataset.a); page = 0; render(); }; });
    render();
  }

  const orig = window.showHome;
  if (typeof orig !== 'function') return;
  window.showHome = function () { const r = orig.apply(this, arguments); try { enhance(); } catch (e) { console.warn('hometools', e); } return r; };
})();
