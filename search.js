// 🔎 Sök i innehållet: sökrutan på startsidan letar inte bara bland ämnenas kort utan också i kategorier, quiz, sorteringsspel,
// händelser, ord och bilder – så att man hittar ett quiz eller en del av det även om man inte vet var det ligger.
// Träffarna visas under sökrutan; ett klick öppnar rätt övning (via openRoute) eller ämnet. Laddas efter hometools.js.
(() => {
  let idx = null;
  const add = (list, o) => list.push({ ...o, k: norm(o.text) });
  function build() {
    const list = [];
    (window.TRACKS || []).forEach(t => {
      if (t.secret && t.id !== 'juju') return;   // Juju går att söka fram (bara själva ämnet, inte innehållet)
      const path = `${t.icon || ''} ${t.name}`.trim();
      add(list, { text: `${t.name} ${window.trackTags ? window.trackTags(t).map(g => g.n).join(' ') : ''}`, type: 0, label: `${t.icon || ''} ${t.name}`, sub: 'Ämne', t });
      if (t.secret) return;
      (t.categories || []).forEach(c => {
        const route = `${t.id}/${c.id}`;
        add(list, { text: c.name, type: 1, label: `${c.icon || ''} ${c.name}`, sub: path, t, route });
        (c.events || []).forEach(e => add(list, { text: e.e, type: 2, label: e.e, sub: `${path} › ${c.name}${e.y != null ? ` · ${e.y < 0 ? -e.y + ' f.Kr.' : e.y}` : ''}`, t, route }));
        (c.words || []).forEach(w => {
          const main = w.sv || w.en || w.grund || Object.values(w).find(v => typeof v === 'string');
          const rest = Object.keys(w).filter(k => typeof w[k] === 'string' && w[k] !== main).map(k => w[k]).join(' · ');
          add(list, { text: `${main} ${rest}`, type: 2, label: `${main}${rest ? ' – ' + rest.split(' · ')[0] : ''}`, sub: `${path} › ${c.name}`, t, route });
        });
        (c.places || c.items || []).forEach(p => { const n = typeof p === 'string' ? p : p.n || p.name; if (n) add(list, { text: n, type: 2, label: n, sub: `${path} › ${c.name}`, t, route }); });
      });
      (t.sets || []).forEach(s => {
        const route = `${t.id}/${s.id}`;
        add(list, { text: s.name, type: 1, label: `${s.icon || ''} ${s.name}`, sub: path, t, route });
        (s.items || []).forEach(i => { const n = i.n || i.name; if (n) add(list, { text: `${n} ${i.e || ''}`, type: 2, label: n, sub: `${path} › ${s.name}`, t, route }); });
      });
      (t.quizzes || []).forEach(z => {
        add(list, { text: z.title || z.id, type: 1, label: `🧩 ${z.title || z.id}`, sub: path, t });
        (z.items || []).forEach(i => { const a = Array.isArray(i.a) ? i.a[0] : i.a; if (i.q) add(list, { text: `${i.q} ${a || ''}`, type: 2, label: `${i.q}${a ? ' → ' + a : ''}`, sub: `${path} › ${z.title || z.id}`, t }); });
      });
      (t.recipes || []).forEach(r => add(list, { text: r.name, type: 1, label: `🍳 ${r.name}`, sub: path, t, route: `${t.id}/${r.id}` }));
    });
    return list;
  }
  function search(term) {
    idx ||= build();
    const k = norm(term), words = k.split(/\s+/).filter(Boolean);
    const hit = idx.filter(o => words.every(w => o.k.includes(w)));
    // Ämnen först, sedan kategorier/quiz, sedan innehåll; träffar som börjar med sökordet före övriga
    hit.sort((a, b) => a.type - b.type || (b.k.startsWith(k) - a.k.startsWith(k)) || a.k.length - b.k.length);
    const seen = new Set();
    return hit.filter(o => { const key = o.label + '|' + o.sub; return seen.has(key) ? false : seen.add(key); });
  }
  function attach() {
    const q = app.querySelector('#htq'); if (!q || app.querySelector('#htresults')) return;
    const box = document.createElement('div'); box.id = 'htresults'; box.className = 'htresults'; box.hidden = true;
    app.querySelector('#hometools').after(box);
    const run = () => {
      const term = q.value.trim();
      if (term.length < 2 || term[0] === '#') { box.hidden = true; box.innerHTML = ''; return; }
      const res = search(term), shown = res.slice(0, 30);
      box.hidden = false;
      box.innerHTML = `<div class="small">🔎 ${res.length ? `${res.length} träffar i innehållet${res.length > shown.length ? ` – visar de ${shown.length} första, skriv mer för att snäva in` : ''}` : 'Inga träffar i innehållet'}</div>` +
        shown.map((o, i) => `<button class="htres" data-i="${i}"><strong>${esc(o.label)}</strong><span class="small">${esc(o.sub)}</span></button>`).join('');
      box.querySelectorAll('.htres').forEach(b => b.onclick = () => { const o = shown[+b.dataset.i]; o.route ? openRoute(o.route) : showTrack(o.t); window.scrollTo(0, 0); });
    };
    q.addEventListener('input', run);
    run();
  }
  const orig = window.showHome;
  window.showHome = function () { const r = orig.apply(this, arguments); try { attach(); } catch (e) { console.warn('search', e); } return r; };
})();
