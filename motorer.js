// ⚙️ Motorlistan: alla speltyper (spelmotorer) med id, så att man kan peka på dem när man beställer ett nytt spel
// ("ett spel av typen sort om …", "events.axel för …"). Hemlig sida: #/motorer (länk ⚙️ längst ner på startsidan och i 🎮 Speltyper).
// Antalen räknas live från TRACKS, och typer som inte finns i listan visas under "Okända typer" – listan blir alltså aldrig bakom.
// Lägg till en ny motor: en rad i ENGINES (id = track.type eller ett eget id med types: [...]).
(() => {
  const ENGINES = [
    // id, namn, ikon, track.type-värden (eller '(words)' / '(quizzes)' / '(vocab)'), beskrivning
    ['events', 'Tidslinje (händelser)', '🕰️', ['events'], 'Händelser med årtal. Ett spår kan spelas i flera lägen – se raderna events.* nedan. Har även tidslinjekarta, valfritt antal händelser och ⓘ-fakta.'],
    ['events.fritext', 'Årtal (fritext)', '✍️', 0, 'Skriv årtalet själv. Expertläge. Läge i events.'],
    ['events.hog', 'Årtal från högen', '🧩', 0, 'Dra rätt årtal från en hög till händelsen. Läge i events.'],
    ['events.ungefar', 'Årtal ungefär', '🎯', 0, 'Välj rätt tidsperiod/ungefärligt årtal. Läge i events.'],
    ['events.axel', 'Tidslinje med årtal', '📏', 0, 'Klicka på en tidsaxel där du tror att händelsen ligger; zoomsteg, poäng efter hur nära, bonus ⭐ för exakt år, rekord per upplägg. Läge i events.'],
    ['events.tidslinje', 'Tidslinje – ordna', '↕️', 0, 'Lägg händelserna i rätt ordning. Expertläge. Läge i events.'],
    ['events.koppling', 'Orsak & verkan', '🔗', 0, 'Para ihop orsak och verkan mellan händelser (kräver links i spåret). Läge i events.'],
    ['events.karta', 'Tidslinjekarta', '🗺️', 0, 'Alla händelser på en tidslinje med kopplingar som bågar. Vy i events.'],
    ['sort', 'Sorteringsspel', '🧺', ['sort'], 'Kort faller ner och dras till rätt korg (max 6). Lugnt läge, latinläge, förklaring (why) efter varje svar. Samma set kan även spelas som multi.'],
    ['tradeoff', 'Avvägningar', '🧭', ['tradeoff'], 'Scenario med 3–4 alternativ som bedöms bäst/funkar men/dåligt med förklaring av avvägningen och en tumregel (innehåll i window.DEVVAL, quizzes/devval-*.js). Valfritt antal set.'],
    ['core', 'Kärnan', '💎', ['core'], 'Naken beskrivning (funktion/struktur) → gissa bland 4; fel ger mer konkret ledtråd (3/2/1 poäng); efteråt kärnmönster och andra objekt med samma mönster. Innehåll i window.KARNAN (quizzes/karnan-*.js) + egna objekt via prompt och inklistrad JSON (localStorage larospel-karnan-egna).'],
    ['borders', 'Gränsar till', '🧭', ['borders'], 'Ett land visas – ange alla länder det gränsar till. Skriv (med stavningstolerans) eller klicka bland rätt och nästan-rätt. Grannlistorna testas för ömsesidighet.'],
    ['langid', 'Känn igen språket', '🔎', ['langid'], 'Textprov i stor stil, gissa språk eller skrift (4 alternativ, helst liknande). Efter svaret: översättning, romanisering och ledtrådar. Fusklapp och blandade set byggs automatiskt. Innehåll i window.LANGID (quizzes/kanna-*.js).'],
    ['boxes', 'Fyll i rutorna', '🔤', ['boxes'], 'Varje ord har sin egen ruta och bedöms mot just sitt svar, med stavningstolerans (fuzzy.js: strikt/snäll/mycket snäll; 🟡 nära). Källor: ordlistorna och frågesporter med listor. Stavningstoleransen finns också i skrivlistan (type quizzes, Enter provar närmaste svar).'],
    ['multi', 'Multiklick (rutnät)', '🔲', ['multi'], 'Sporcle-stil: välj kategori i en palett och klicka på alla rutor som hör dit, rätta allt på en gång. Byggs av sort-set (REFS i multiklick.js).'],
    ['words', 'Ordträning', '🌍', ['(words)', '(vocab)'], 'Ordlistor på flera språk: skriv/flerval/flashcards m.m., uttal, etymologi (ⓘ).'],
    ['quizzes', 'Skriv-quiz (Sporcle)', '⌨️', ['(quizzes)'], 'Skriv så många svar som möjligt på tid; flera godkända stavningar.'],
    ['namnquiz', 'Namnquiz', '🏷️', ['namnquiz'], 'Frågor där svaret skrivs fritt (flera godkända svar), med info.'],
    ['map', 'Karta', '🗺️', ['map'], 'Hitta platser på kartan.'],
    ['latlon', 'Koordinater', '🧭', ['latlon'], 'Gissa var på jorden en plats ligger (lat/lon).'],
    ['story', 'Var och när', '📖', ['story'], 'En kort berättelse – gissa plats på kartan och år.'],
    ['pictures', 'Bilder', '🖼️', ['pictures'], 'Känn igen bilden (bilder hämtas från Wikipedia i realtid).'],
    ['contour', 'Konturer', '🗾', ['contour'], 'Känn igen länder/regioner på konturen.'],
    ['higherlower', 'Högre eller lägre', '⚖️', ['higherlower'], 'Är värdet högre eller lägre än det förra?'],
    ['estimate', 'Uppskatta', '🔢', ['estimate'], 'Gissa ett tal – storleksordning och uppskattning.'],
    ['timecmp', 'Tidsjämförelse', '⏳', ['timecmp'], 'Jämför hur långa tider/skalor är.'],
    ['howknow', 'Hur vet vi det? (detektivfall)', '🔬', ['howknow'], 'Ledtrådar och bevis leder fram till rätt slutsats.'],
    ['bluff', 'Bluffkollen', '🕵️', ['bluff'], 'Sant eller bluff? Avgör om ett påstående stämmer.'],
    ['chain', 'Orsakskedjor', '⛓️', ['chain'], 'Lägg orsak och verkan i rätt ordning.'],
    ['diag', 'Felsökning', '🛠️', ['diag'], 'Hitta felet steg för steg.'],
    ['build', 'Bygg', '🧱', ['build'], 'Bygg något steg för steg.'],
    ['lab', 'Labb', '🧪', ['lab'], 'Interaktiva experiment med reglage/simuleringar och uppgifter.'],
    ['tree', 'Stegväg (matte/fysik)', '🪜', ['tree'], 'Matte och fysik i steg som låses upp.'],
    ['mtpl', 'Mattemallar', '➗', ['mtpl'], 'Genererade mattetal från mallar.'],
    ['draw', 'Rita med former', '✏️', ['draw'], 'Rita med geometriska former.'],
    ['sentence', 'Meningsbygge', '🧩', ['sentence'], 'Bygg meningar av ord.'],
    ['smalltalk', 'Småprat', '💬', ['smalltalk'], 'Öva samtal.'],
    ['civics', 'Samhälle', '🏛️', ['civics'], 'Frågor om samhälle och medborgarskap.'],
    ['evotree', 'Släktträd (evolution)', '🌳', ['evotree'], 'Livets träd och släktskapsfrågor.'],
    ['tagger', 'Taggspel', '📍', ['tagger'], 'Markera/tagga delar av en bild eller modell.'],
    ['recipe', 'Recept', '🍳', ['recipe'], 'Matlagning steg för steg.'],
    ['memory', 'Minne', '🧠', ['memory'], 'Memory-spel och minnesträning.'],
    ['promptlab', 'Promptlabbet', '🤖', ['promptlab'], 'Öva på att skriva bra instruktioner till AI.'],
    ['levelmeter', 'Nivåmätaren', '📊', ['levelmeter'], 'Mäter din nivå i ämnen.'],
    ['periodic', 'Periodiska systemet', '⚛️', ['periodic'], 'Interaktivt periodiskt system.'],
  ];
  const typeOf = t => t.type || (t.languages ? '(words)' : t.quizzes ? '(quizzes)' : t.categories ? '(vocab)' : '?');

  function showEngines() {
    try { localStorage.removeItem('larospel-secret-motorer'); } catch {}   // dyker inte upp som kort på startsidan
    stopTimer();
    const tr = (window.TRACKS || []).filter(t => t.id !== 'motorer');
    const known = new Set(ENGINES.flatMap(e => e[3] || []));
    const rowsOf = e => e[3] ? tr.filter(t => e[3].includes(typeOf(t))) : [];
    const unknown = tr.filter(t => !known.has(typeOf(t)));
    const evT = tr.filter(t => t.type === 'events');
    const sub = id => id.startsWith('events.');
    const row = e => {
      const ts = sub(e[0]) ? evT.filter(t => e[0] === 'events.koppling' ? t.links && t.links.length : e[0] === 'events.karta' ? true : true) : rowsOf(e);
      return `<tr class="${sub(e[0]) ? 'mosub' : ''}"><td><code class="moid" title="Klicka för att kopiera">${e[0]}</code></td><td>${e[2]} <b>${e[1]}</b></td><td>${esc(e[4])}</td>
        <td>${ts.length}</td><td class="mox">${ts.slice(0, 4).map(t => `<button class="link" data-t="${esc(t.id)}">${esc(t.name.slice(0, 28))}</button>`).join(' · ')}${ts.length > 4 ? ' …' : ''}</td></tr>`;
    };
    app.innerHTML = `<button class="back">← Alla ämnen</button><h2>⚙️ Speltyper och motorer</h2>
      <p class="legend">Alla spelmotorer med id. Referera till id:t när du beställer ett nytt spel, t.ex. <b>sort</b>, <b>multi</b> eller <b>events.axel</b> (läge i tidslinjerna). Klicka på ett id för att kopiera det. Antalen räknas live – ${tr.length} spår totalt.</p>
      <div class="mowrap"><table class="vocab motable"><thead><tr><th>Id</th><th>Namn</th><th>Vad den gör</th><th>Spår</th><th>Exempel</th></tr></thead><tbody>${ENGINES.map(row).join('')}</tbody></table></div>
      ${unknown.length ? `<h3>Okända typer (saknas i listan)</h3><p>${unknown.map(t => `${esc(t.name)} <code>${esc(typeOf(t))}</code>`).join(' · ')}</p>` : '<p class="small">✅ Alla spår hör till en känd motor.</p>'}`;
    app.querySelector('.back').onclick = showHome;
    app.querySelectorAll('.moid').forEach(c => c.onclick = () => { try { navigator.clipboard.writeText(c.textContent); c.classList.add('copied'); setTimeout(() => c.classList.remove('copied'), 900); } catch {} });
    app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => showTrack(tr.find(t => t.id === b.dataset.t)));
  }
  window.showEngines = showEngines;

  (window.TRACKS ||= []).push({ id: 'motorer', name: 'Speltyper och motorer', icon: '⚙️', type: 'engines', secret: true, engines: [] });
  const base = window.showTrackPage;
  window.showTrackPage = function (track) {
    if (track && track.type === 'engines') return showEngines();
    return base.apply(this, arguments);
  };
  // Diskret länk längst ner på startsidan, bredvid 🌟
  const home = window.showHome;
  window.showHome = function () {
    const r = home.apply(this, arguments);
    if (!app.querySelector('.motlink')) app.insertAdjacentHTML('beforeend', '<a class="motlink" href="#/motorer" title="Speltyper och motorer">⚙️</a>');
    return r;
  };
})();
