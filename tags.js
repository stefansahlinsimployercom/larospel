// 🏷️ Taggar på ämnena. Många ämnen överlappar (Svenska städer är både geografi och Sverige; Svensk politisk historia är både historia och samhälle),
// så varje ämne kan ha flera taggar. Taggar kommer från tre håll:
//   1) AUTO: ämnets område (Språk, Natur …) och speltyp (Sorteringsspel, Tidslinje, Karta …)
//   2) MANUELLT: listan MANUAL nedan – lägg till fler rader själv, eller be Claude om det
//   3) EGNA: man lägger till och tar bort egna taggar på ämnessidan (sparas i webbläsaren, per spelare)
// Taggarna syns på ämnessidan, kan klickas för att filtrera startsidan (skriv #tagg i sökrutan) och hittas av sökningen. Laddas efter hometools.js och search.js.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const TYPE = { events: 'Tidslinje', sort: 'Sorteringsspel', multi: 'Multiklick', tradeoff: 'Avvägningar', langid: 'Känn igen språk', core: 'Kärnan', borders: 'Gränsar till', boxes: 'Fyll i rutorna', map: 'Karta', pictures: 'Bilder', higherlower: 'Högre eller lägre', story: 'Var och när', latlon: 'Koordinater',
    howknow: 'Detektivfall', estimate: 'Uppskatta', contour: 'Bilder', civics: 'Samhälle', recipe: 'Recept', draw: 'Rita', chain: 'Orsakskedjor', words: 'Ordträning', namnquiz: 'Namn', tree: 'Stegväg', sentence: 'Meningsbygge', evotree: 'Släktträd', tagger: 'Taggspel', smalltalk: 'Småprat', mtpl: 'Mattemallar', diag: 'Felsökning', build: 'Bygg', bluff: 'Bluffkollen', memory: 'Minne' };
  const MANUAL = {
    'Sverige': ['svenskkanon', 'svenskpolitik', 'storstader', 'vapen', 'landnamn'],
    'Geografi': ['grannar', 'nationalepos', 'historiska-namn', 'geografi', 'konturer', 'vapen', 'landnamn', 'storstader', 'koordinater', 'koordinater-platser', 'jordklotet', 'hogrelagre', 'berattelser', 'ogonblick'],
    'Historia': ['historia', 'svenskpolitik', 'ogonblick', 'vadvisste', 'kulturtid', 'berattelser', 'hurvetvi', 'mytologi'],
    'Kultur och konst': ['kultur', 'kulturtid', 'bilder', 'berattelser', 'mytologi', 'svenskkanon'],
    'Naturvetenskap': ['fysik', 'kemi', 'biologi', 'zoologi', 'astronomi', 'meteorologi', 'flygplan', 'hurvetvi', 'kroppen', 'celler', 'mekanik'],
    'Siffror och uppskattning': ['uppskatta', 'hogrelagre', 'matte', 'vardagsmatte', 'rymdskala', 'rymduppskatta', 'ekonomi'],
    'Samhälle och medborgarskap': ['samhalle', 'svenskkanon', 'svenskpolitik', 'ekonomi', 'storstader'],
    'Kartspel': ['grannar', 'geografi', 'konturer', 'vapen', 'koordinater', 'koordinater-platser', 'berattelser', 'ogonblick', 'jordklotet'],
    'Webb och teknik': ['webb', 'systemdesign', 'kodarkitektur', 'drift', 'algoritmer', 'felsokning', 'kedjor', 'bygg'],
    'Språk': ['kannigen', 'sprak', 'grammatik', 'grannsprak', 'meningar', 'landnamn', 'juju'],
  };
  const KEY = 'userTags';
  const mine = () => Store.getSetting(KEY) || {};
  const saveMine = o => Store.setSetting(KEY, o);
  const area = id => { try { const a = (window.TRACK_AREAS || []).find(x => x[2].includes(id)); return a ? a[1].replace(/^\S+\s/, '') : null; } catch { return null; } };

  // Alla taggar för ett ämne: { namn, källa }
  function tagsOf(t) {
    const out = [], seen = new Set(), add = (n, src) => { const k = n.toLowerCase(); if (n && !seen.has(k)) { seen.add(k); out.push({ n, src }); } };
    Object.entries(MANUAL).forEach(([n, ids]) => { if (ids.includes(t.id)) add(n, 'manual'); });
    const a = area(t.id); if (a) add(a, 'auto');
    const ty = TYPE[t.type] || (t.languages ? TYPE.words : t.quizzes ? 'Sporcle-quiz' : null); if (ty) add(ty, 'auto');
    (mine()[t.id] || []).forEach(n => add(n, 'mine'));
    return out;
  }
  window.trackTags = tagsOf;
  const allTags = () => { const m = new Map(); (window.TRACKS || []).filter(t => !t.secret).forEach(t => tagsOf(t).forEach(g => m.set(g.n, (m.get(g.n) || 0) + 1))); return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'sv')); };

  // Ämnessidan: rad med taggar, med × på egna taggar och en knapp för att lägga till
  const origTrack = window.showTrack;
  window.showTrack = function (track) {
    const r = origTrack.apply(this, arguments);
    try { renderRow(track); } catch (e) { console.warn('tags', e); }
    return r;
  };
  function renderRow(track) {
    const h2 = app.querySelector('h2'); if (!h2 || !track || app.querySelector('.tagrow')) return;
    const row = document.createElement('div'); row.className = 'tagrow';
    const draw = () => {
      row.innerHTML = '🏷️ ' + tagsOf(track).map(g => `<span class="tagchip ${g.src}"><button class="tagbtn" data-t="${esc(g.n)}" title="Visa alla ämnen med taggen">${esc(g.n)}</button>${g.src === 'mine' ? `<button class="tagx" data-x="${esc(g.n)}" title="Ta bort din tagg">×</button>` : ''}</span>`).join(' ')
        + ' <button class="tagadd" title="Lägg till en egen tagg på det här ämnet">＋ tagg</button>';
      row.querySelectorAll('.tagbtn').forEach(b => b.onclick = () => { try { localStorage.setItem('home-q', '#' + b.dataset.t); localStorage.setItem('home-area', ''); } catch {} showHome(); });
      row.querySelectorAll('.tagx').forEach(b => b.onclick = () => { const o = mine(); o[track.id] = (o[track.id] || []).filter(x => x !== b.dataset.x); saveMine(o); draw(); });
      row.querySelector('.tagadd').onclick = () => {
        const v = (prompt('Ny tagg för ' + track.name + ' (ett eller två ord):') || '').trim().replace(/^#/, '').slice(0, 30);
        if (!v) return; const o = mine(); o[track.id] = [...new Set([...(o[track.id] || []), v])]; saveMine(o); draw();
      };
    };
    draw(); (app.querySelector('.teaser') || h2).after(row);
  }


  // Översikt över alla speltyper (formaten). Varje rad = en tagg man kan söka på och peka på när man beställer ett nytt spel.
  const FORMAT_INFO = {
    'Tidslinje': 'Placera händelser på rätt årtal – flera lägen (fritext, högen, ungefär, tidslinje).',
    'Sorteringsspel': 'Kort faller ner – dra dem till rätt korg. Förklaring visas efter varje svar.',
    'Kärnan': 'Gissa vad något är i sin kärna – funktion och struktur utan namn och kultur. Ledtrådar avslöjas vid fel, och du ser vilka andra saker som delar mönstret.',
    'Gränsar till': 'Ange alla länder som ett land har landgräns mot – skriv eller klicka. Hela världen.',
    'Känn igen språk': 'Se ett textprov, gissa språk eller skrift och lär dig ledtrådarna som avslöjar det. Med fusklapp.',
    'Fyll i rutorna': 'Skriv svaret i varje ruta. Stavningen bedöms mot just det ordet, med valfri tolerans för felstavningar.',
    'Avvägningar': 'Vilket verktyg eller upplägg passar i det här scenariot? Alla alternativ förklaras med för- och nackdelar.',
    'Multiklick': 'Rutnät i Sporcle-stil: välj kategori och klicka på alla rutor som hör dit, rätta allt på en gång.',
    'Karta': 'Hitta platser på kartan.',
    'Bilder': 'Känn igen bilden (fåglar, konst, vapen, konturer …).',
    'Högre eller lägre': 'Är värdet högre eller lägre än det förra?',
    'Var och när': 'En kort berättelse – gissa plats på kartan och år.',
    'Koordinater': 'Gissa var på jorden en plats ligger.',
    'Detektivfall': 'Hur vet vi det? Ledtrådar leder fram till rätt slutsats.',
    'Uppskatta': 'Gissa ett tal – storleksordning och uppskattning.',
    'Samhälle': 'Frågor om samhälle och medborgarskap.',
    'Recept': 'Matlagning steg för steg.',
    'Rita': 'Rita med geometriska former.',
    'Orsakskedjor': 'Lägg orsak och verkan i rätt ordning.',
    'Ordträning': 'Ordlistor på flera språk med flera övningslägen.',
    'Namn': 'Skriv svaret själv (flera godkända svar), ofta på tid.',
    'Sporcle-quiz': 'Skriv så många svar som möjligt på tid.',
    'Stegväg': 'Matte och fysik i steg som låses upp.',
    'Meningsbygge': 'Bygg meningar av ord.', 'Släktträd': 'Evolutionens träd.', 'Taggspel': 'Tagga/markera delar av en bild eller modell.',
    'Småprat': 'Öva samtal.', 'Mattemallar': 'Genererade mattetal.', 'Felsökning': 'Hitta felet.', 'Bygg': 'Bygg något steg för steg.',
    'Bluffkollen': 'Sant eller bluff? Avgör om ett påstående stämmer.', 'Minne': 'Memory-spel.',
  };
  function showFormats(host) {
    const m = new Map();
    (window.TRACKS || []).filter(t => !t.secret).forEach(t => { const ty = TYPE[t.type] || (t.languages ? TYPE.words : t.quizzes ? 'Sporcle-quiz' : null); if (ty) { if (!m.has(ty)) m.set(ty, []); m.get(ty).push(t); } });
    // Sorteringsmotorn används även i spår som ligger under andra typer – räkna alla sorteringsspår
    const rows = [...m.entries()].sort((a, b) => b[1].length - a[1].length);
    let box = document.getElementById('htformats');
    if (box) { box.remove(); return; }
    box = document.createElement('div'); box.id = 'htformats'; box.className = 'htformats';
    box.innerHTML = '<p class="small">Speltyper (format). Klicka på en rad för att filtrera, eller skriv <b>#Namn</b> i sökrutan. Vill du ha ett nytt spel, säg bara t.ex. "ett <b>Sorteringsspel</b> om …".</p>'
      + rows.map(([n, ts]) => `<div class="htfrow"><button class="htchip" data-t="${esc(n)}">#${esc(n)} <small>(${ts.length})</small></button> <span>${esc(FORMAT_INFO[n] || '')}</span> <small class="muted">${ts.slice(0, 4).map(t => esc(t.name)).join(' · ')}${ts.length > 4 ? ' …' : ''}</small></div>`).join('');
    box.insertAdjacentHTML('beforeend', '<p class="small"><a href="#/motorer">⚙️ Detaljerad motorlista med id (alla lägen)</a></p>');
    host.after(box);
    box.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const q = app.querySelector('#htq'); q.value = '#' + b.dataset.t; q.dispatchEvent(new Event('input')); box.remove(); q.scrollIntoView({ block: 'center' }); });
  }

  // Startsidan: korten får dolda taggar (så att #tagg i sökrutan filtrerar) och en tagglista att välja från
  const origHome = window.showHome;
  window.showHome = function () {
    const r = origHome.apply(this, arguments);
    try {
      app.querySelectorAll('.tracks .card[data-tid]').forEach(c => { const t = TR(c.dataset.tid); if (!t || c.querySelector('.tagtxt')) return;
        c.insertAdjacentHTML('beforeend', `<span class="tagtxt" hidden>${tagsOf(t).map(g => '#' + g.n).join(' ')}</span>`); });
      const q = app.querySelector('#htq'), box = app.querySelector('#hometools');
      if (q && box && !app.querySelector('#httag')) {
        const sel = document.createElement('select'); sel.id = 'httag'; sel.title = 'Filtrera på tagg';
        sel.innerHTML = '<option value="">🏷️ Tagg: alla</option>' + allTags().map(([n, c]) => `<option value="${esc(n)}">#${esc(n)} (${c})</option>`).join('');
        if (q.value.startsWith('#')) sel.value = q.value.slice(1);
        sel.onchange = () => { q.value = sel.value ? '#' + sel.value : ''; q.dispatchEvent(new Event('input')); };
        q.after(sel);
        const fb = document.createElement('button'); fb.id = 'htfmt'; fb.className = 'htchip'; fb.textContent = '🎮 Speltyper'; fb.title = 'Översikt över alla speltyper'; fb.onclick = () => showFormats(box.querySelector('.htareas') || sel); sel.after(fb);
      }
      if (q && q.value.startsWith('#')) q.dispatchEvent(new Event('input'));   // taggtexten fanns inte när hometools gjorde sin första filtrering
    } catch (e) { console.warn('tags', e); }
    return r;
  };
})();
