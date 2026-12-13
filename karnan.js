// 💎 Kärnan (speltyp: core) – vad är något egentligen, när man skalar bort kultur, namn och utseende?
// Du får den mest nakna beskrivningen (funktion och struktur) och gissar bland 4 alternativ. Varje felgissning avslöjar en mer konkret ledtråd.
// Efteråt: kärnmönstret och andra saker som delar det, i helt andra områden. Innehåll i quizzes/karnan-*.js (window.KARNAN).
// Egna objekt: en statisk prompt kopieras, körs i valfri AI på en lista objekt, och JSON-svaret klistras in (sparas lokalt, per webbläsare).
// Laddas efter innehållsfilerna och före privat.js. Använder Store, KNOWN_AT, shuffle, esc, card, stopTimer, showHome, app.
(() => {
  const BUILTIN = window.KARNAN || [];
  const OWN_KEY = 'larospel-karnan-egna';
  const ownItems = () => { try { const a = JSON.parse(localStorage.getItem(OWN_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch { return []; } };
  const AREAS = ['Djur', 'Myter', 'Redskap', 'Ord och begrepp', 'Idéer och system'];
  const ICON = { 'Djur': '🦁', 'Myter': '⚡', 'Redskap': '🔧', 'Ord och begrepp': '💬', 'Idéer och system': '🧩', 'Egna': '✍️' };
  const track = { id: 'karnan', name: 'Kärnan – vad är det egentligen?', icon: '💎', type: 'core', langsets: [] };
  (window.TRACKS ||= []).push(track);
  const allItems = () => BUILTIN.concat(ownItems());
  const sets = () => {
    const all = allItems(), out = [];
    AREAS.forEach(a => { const it = all.filter(x => x.area === a); if (it.length) out.push({ id: a, name: a, icon: ICON[a], items: it, desc: 'Gissa kärnan bakom ' + a.toLowerCase() + '.' }); });
    const mine = ownItems(); if (mine.length) out.push({ id: 'egna', name: 'Mina egna', icon: ICON.Egna, items: mine, desc: 'Objekt du skapat med prompten.' });
    out.push({ id: 'blandat', name: 'Blandat', icon: '🎲', items: all, desc: 'Alla områden på en gång – här syns mönstren som går igen.' });
    return out;
  };
  track.langsets = sets();
  const ROUND = 8, PTS = [3, 2, 1, 0];
  const pk = p => 'karnan/' + p.id;
  const prog = p => { const m = Store.known(pk(p)); return { known: p.items.filter(it => (m[it.name] || 0) >= KNOWN_AT).length, total: p.items.length }; };
  const valid = it => it && typeof it.name === 'string' && it.name && typeof it.pattern === 'string' && typeof it.why === 'string' && Array.isArray(it.levels) && it.levels.length === 3 && it.levels.every(s => typeof s === 'string' && s) && Array.isArray(it.decoys) && it.decoys.length === 3 && it.decoys.every(s => typeof s === 'string' && s);

  const PROMPT = `Du hjälper till att skapa objekt till ett spel där man gissar vad något ÄR i sin kärna (funktion och struktur), när man skalar bort kultur, namn och utseende.
Ge ett JSON-objekt per sak i listan nedan. Svara med BARA en JSON-lista (ingen text runtom, ingen kodruta). Varje objekt ska ha exakt dessa fält:
{ "name": "det rätta svaret, kort", "area": "Djur" | "Myter" | "Redskap" | "Ord och begrepp" | "Idéer och system", "pattern": "kärnmönstret i en kort fras, t.ex. Filtrera det värdefulla ur flödet", "levels": [ nivå 1, nivå 2, nivå 3 ], "decoys": [ 3 trovärdiga fel svar av samma slag ], "why": "1–2 meningar: vad kärnan är och en liknelse med något helt annat område" }
Regler: nivå 1 = ren funktion/struktur, utan kategori, namn eller kulturella detaljer (får passa flera saker); nivå 2 = lite mer (kategori, miljö); nivå 3 = nästan konkret men utan att nämna namnet. Felsvaren ska dela ytan men inte kärnan, eller kärnan men inte ytan. Allt på svenska. Använd gärna samma pattern-fras för saker med samma kärna.
Sakerna: [SKRIV DINA OBJEKT HÄR, t.ex. Biet, Hermes, Spargris, Tullen, Ordet "ja"]`;

  function showSets(tr) {
    stopTimer();
    const ps = sets();
    app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${tr.icon} ${tr.name}</h2>
      <p class="legend">Vad är något egentligen, om man skalar bort namn, kultur och utseende? Du får först den <b>nakna</b> beskrivningen och gissar. Fel gissning ger en mer konkret ledtråd – färre ledtrådar ger fler poäng. Efteråt ser du <b>kärnmönstret</b> och vad mer som delar det, i helt andra områden. Beskrivningarna är tolkningar skrivna från minnet – håller du inte med kan det vara ett bra tecken. Rapportera gärna ⚑ eller anteckna 📝.</p>
      <p><button class="btn" id="kmake">➕ Skapa fler med AI-prompt</button></p><div class="quizzes"></div><div id="kpanel"></div>`;
    app.querySelector('.back').onclick = showHome;
    app.querySelector('#kmake').onclick = () => makePanel(tr);
    const box = app.querySelector('.quizzes');
    ps.forEach(p => { const g = prog(p);
      box.appendChild(card(`<strong>${p.icon} ${esc(p.name)}</strong><small>${p.items.length} objekt · ${g.known === g.total ? '✅ Du kan alla' : g.known + '/' + g.total + ' kan du'}</small><small class="muted">${esc(p.desc)}</small>
        <div class="progress"><div style="width:${Math.round(100 * g.known / Math.max(1, g.total))}%"></div></div>`, () => play(tr, p))); });
  }

  function makePanel(tr) {
    const n = ownItems().length;
    app.querySelector('#kpanel').innerHTML = `<div class="kpanel"><h3>➕ Skapa fler objekt</h3>
      <p class="small">1) Kopiera prompten, byt ut sist i den mot dina objekt och kör den i valfri AI. 2) Klistra in JSON-svaret här. Objekten sparas bara i den här webbläsaren (du har ${n} egna).</p>
      <textarea id="kprompt" rows="7" readonly>${esc(PROMPT)}</textarea>
      <p><button class="btn" id="kcopy">📋 Kopiera prompten</button></p>
      <textarea id="kpaste" rows="6" placeholder="Klistra in AI:ns JSON-lista här"></textarea>
      <p><button class="btn" id="kadd">Lägg till</button> ${n ? '<button class="link" id="kclear">Rensa mina egna</button>' : ''} <span id="kmsg" class="small"></span></p></div>`;
    const msg = (t, ok) => { const m = app.querySelector('#kmsg'); m.textContent = t; m.style.color = ok ? '#1d7a42' : '#a8322a'; };
    app.querySelector('#kcopy').onclick = () => { navigator.clipboard?.writeText(PROMPT).then(() => msg('Prompten är kopierad.', true), () => { app.querySelector('#kprompt').select(); msg('Markerad – tryck Ctrl+C.', true); }); };
    app.querySelector('#kadd').onclick = () => {
      let a; try { a = JSON.parse(app.querySelector('#kpaste').value.trim().replace(/^```(?:json)?|```$/g, '')); } catch { return msg('Det där är inte giltig JSON.', false); }
      if (!Array.isArray(a)) return msg('Svaret ska vara en lista [ … ].', false);
      const have = new Set(allItems().map(x => x.name.toLowerCase()));
      const good = a.filter(valid).map(x => ({ id: 'egen-' + x.name.toLowerCase().replace(/\W+/g, '-'), name: x.name.trim(), area: AREAS.includes(x.area) ? x.area : 'Idéer och system', pattern: x.pattern.trim(), levels: x.levels, decoys: x.decoys, why: x.why })).filter(x => !have.has(x.name.toLowerCase()));
      if (!good.length) return msg(`Inga nya giltiga objekt (${a.length} lästa; kräver name, pattern, why, 3 levels, 3 decoys).`, false);
      localStorage.setItem(OWN_KEY, JSON.stringify(ownItems().concat(good)));
      msg(`${good.length} nya objekt tillagda${a.length > good.length ? ` (${a.length - good.length} hoppades över)` : ''}.`, true); setTimeout(() => showSets(tr), 900);
    };
    app.querySelector('#kclear')?.addEventListener('click', () => { if (confirm('Ta bort alla dina egna objekt?')) { localStorage.removeItem(OWN_KEY); showSets(tr); } });
  }

  function play(tr, pack) {
    stopTimer();
    const m = Store.known(pk(pack));
    const unk = shuffle(pack.items.filter(it => (m[it.name] || 0) < KNOWN_AT)), kn = shuffle(pack.items.filter(it => (m[it.name] || 0) >= KNOWN_AT));
    const items = shuffle(unk.concat(kn).slice(0, ROUND));
    const res = []; let i = 0;
    app.innerHTML = `<button class="back">← ${tr.name}</button><h2>${pack.icon} ${esc(pack.name)}</h2><div class="dots" id="dots"></div><div id="stage"></div>`;
    app.querySelector('.back').onclick = () => { document.removeEventListener('keydown', onKey); showSets(tr); };
    const dots = () => app.querySelector('#dots').innerHTML = items.map((_, k) => `<span class="dot ${k < res.length ? (res[k].pts >= 2 ? 'ok' : res[k].pts === 1 ? 'half' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
    const onKey = e => { if (!document.body.contains(app.querySelector('#stage'))) { document.removeEventListener('keydown', onKey); return; }
      const b = app.querySelectorAll('.kopt:not([disabled])')[+e.key - 1]; if (b) b.click(); else if (e.key === 'Enter') app.querySelector('#knext')?.click(); };
    document.addEventListener('keydown', onKey);
    function show() {
      if (i >= items.length) return finish();
      const it = items[i], opts = shuffle([it.name, ...it.decoys]); let shown = 1, done = false; dots();
      const lv = () => it.levels.slice(0, shown).map((t, k) => `<div class="klv klv${k}"><small>${k === 0 ? 'Kärnan' : 'Ledtråd ' + k}</small> ${esc(t)}</div>`).join('');
      app.querySelector('#stage').innerHTML = `<div class="toq"><small>Objekt ${i + 1} av ${items.length} · ${esc(it.area)}</small><p>Vad är det här?</p></div><div id="klv">${lv()}</div>
        <div class="vopts col">${opts.map((o, k) => `<button class="vopt kopt" data-o="${esc(o)}"><span class="tokey">${k + 1}</span> ${esc(o)}</button>`).join('')}</div><div id="kfb"></div>`;
      app.querySelectorAll('.kopt').forEach(b => b.onclick = () => {
        if (done) return;
        if (b.dataset.o === it.name) { done = true; reveal(it, true, PTS[shown - 1], b, opts); return; }
        b.disabled = true; b.classList.add('bad'); shown++;
        if (shown > 3) { done = true; reveal(it, false, 0, b, opts); } else app.querySelector('#klv').innerHTML = lv();
      });
    }
    function reveal(it, ok, pts, b, opts) {
      res.push({ it, ok, pts });
      app.querySelectorAll('.kopt').forEach(x => { x.disabled = true; if (x.dataset.o === it.name) x.classList.add('ok'); });
      const kin = allItems().filter(x => x.pattern === it.pattern && x.name !== it.name);
      app.querySelector('#klv').innerHTML = it.levels.map((t, k) => `<div class="klv klv${k}"><small>${k === 0 ? 'Kärnan' : 'Ledtråd ' + k}</small> ${esc(t)}</div>`).join('');
      app.querySelector('#kfb').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? `✅ Rätt! ${pts} poäng` : '❌ Det var'} ${ok ? '' : esc(it.name)}</strong><br>
        <div class="kpat">💎 <b>Kärnmönster:</b> ${esc(it.pattern)}</div><span>${esc(it.why)}</span>
        ${kin.length ? `<div class="small">🔗 <b>Samma kärna:</b> ${kin.map(x => `${esc(x.name)} <span class="muted">(${esc(x.area)})</span>`).join(' · ')}</div>` : ''}</div>
        <p><button class="btn" id="knext">${i + 1 >= items.length ? 'Visa resultat' : 'Nästa →'}</button></p>`;
      try { sfx(ok); } catch {}
      dots(); app.querySelector('#knext').onclick = () => { i++; show(); };
      app.querySelector('#knext').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function finish() {
      document.removeEventListener('keydown', onKey);
      const pts = res.reduce((s, r) => s + r.pts, 0), good = res.filter(r => r.pts >= 2).length;
      const fresh = Store.updateWords(pk(pack), res.map(r => ({ key: r.it.name, ok: r.pts >= 2 })));
      Store.addAttempt({ quiz: pk(pack), title: `${pack.icon} Kärnan: ${pack.name}`, at: new Date().toISOString(), score: good, total: res.length, secs: 0,
        missed: res.filter(r => r.pts < 2).map(r => ({ q: r.it.levels[0].slice(0, 120), a: r.it.name })) });
      const miss = res.filter(r => r.pts < 2);
      app.querySelector('#dots').innerHTML = '';
      app.querySelector('#stage').innerHTML = `<div class="result"><strong>${good === res.length ? '🎉 Du såg kärnan direkt!' : 'Klart!'}</strong> ${pts} av ${res.length * 3} poäng · ${good} av ${res.length} gissade på nivå 1–2.${fresh ? `<br>📚 ${fresh} nya som du nu kan!` : ''}
        ${miss.length ? `<h4>Värt att repetera</h4><ul class="misslist">${miss.map(r => `<li><b>${esc(r.it.name)}</b> – 💎 ${esc(r.it.pattern)}<br><span class="small">${esc(r.it.levels[0])}</span></li>`).join('')}</ul>` : ''}
        <p><button class="btn" id="kagain">Spela igen</button> <button class="link" id="kback">Alla set</button></p></div>`;
      app.querySelector('#kagain').onclick = () => play(tr, pack); app.querySelector('#kback').onclick = () => showSets(tr);
    }
    show();
  }

  const base = window.showTrackPage;
  window.showTrackPage = function (t) {
    if (t && t.type === 'core') { stopTimer(); if (typeof setScene === 'function') setScene(t.id); return showSets(t); }
    return base.apply(this, arguments);
  };
})();
