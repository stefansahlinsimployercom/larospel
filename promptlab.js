// 🧪 Promptlabbet (prototyp, typ 'promptlab'): kunskap gör prompten bättre.
// Varje utmaning har ett mål. Spelaren skriver en prompt; spelet letar efter "krokar" – särskilda begrepp, avgränsningar och format
// som bara den som kan ämnet tänker på. Poängen visar vilka krokar prompten träffade och vilken kunskap (i Lärospel) som låser upp resten.
// OBS: bedömningen är nyckelordsbaserad (ingen AI körs i spelet). Prompten kan kopieras och köras i valfri AI för att se skillnaden.
(() => {
  const K = (kind, name, terms, why, track) => ({ kind, name, terms, why, track });
  const CH = [
    { id: 'ww1', icon: '💣', title: 'Förklara första världskrigets utbrott', goal: 'Få en AI att förklara varför ett skott i Sarajevo ledde till världskrig – så att svaret visar orsakskedjan och inte bara en slagordslista.',
      naive: 'Förklara varför första världskriget började.',
      expert: 'Förklara som en kedja av orsak och verkan hur mordet på Franz Ferdinand i Sarajevo 1914 ledde till krig, med de två allianssystemen (trippelalliansen och trippelententen), mobiliseringsplanerna och Tysklands blankocheck. Avsluta med vilken orsak du anser viktigast och varför.',
      hooks: [
        K('kunskap', 'Utlösande händelse', ['sarajevo', 'franz ferdinand', 'ferdinand'], 'Att veta VAR och VEM gör att AI:n kan hålla sig till en konkret händelse.', 'historia'),
        K('kunskap', 'Allianssystemen', ['trippelallians', 'trippelentent', 'allians'], 'Alliansernas dominoeffekt är själva mekanismen. Den ser man bara om man vet att den finns.', 'historia'),
        K('kunskap', 'Årtal / kontext', ['1914', 'blankocheck', 'mobiliser', 'schlieffen'], 'Detaljer som blankocheck och mobilisering ger precision.', 'historia'),
        K('struktur', 'Orsak och verkan', ['orsak', 'kedja', 'verkan', 'ledde till'], 'Be om en KEDJA, inte en lista.', 'kedjor'),
        K('struktur', 'Eget ställningstagande', ['viktigast', 'avgörande', 'ställning', 'argumentera'], 'Be modellen värdera orsakerna – då får du analys och inte bara referat.', null),
      ] },
    { id: 'aktie', icon: '📉', title: 'Granska en aktie utan att gå i fällor', goal: 'Skriv en prompt som får en AI att granska ett bolag kritiskt – och undvika klassiska tankefällor – i stället för att bara hålla med dig.',
      naive: 'Är Bolaget X en bra aktie?',
      expert: 'Granska Bolaget X kritiskt. Räkna om vinsten utan engångsposter, jämför fritt kassaflöde med vinsten (kassakonvertering), titta på soliditet och räntetäckning, och lista tre argument MOT att köpa så att jag inte faller för bekräftelsebias. Säg uttryckligen vad du inte vet.',
      hooks: [
        K('kunskap', 'Engångsposter', ['engångspost', 'engångs', 'justerad vinst', 'rensa'], 'Engångsposter kan göra en vinst missvisande.', 'ekonomi'),
        K('kunskap', 'Kassaflöde', ['kassaflöde', 'kassakonvertering', 'fritt kassa'], 'Kassaflödet visar om vinsten blivit riktiga pengar.', 'ekonomi'),
        K('kunskap', 'Skuldnyckeltal', ['soliditet', 'skuldsättning', 'räntetäckning', 'nettoskuld'], 'Balansräkningens nyckeltal visar risken.', 'ekonomi'),
        K('kunskap', 'Bekräftelsebias', ['bekräftelsebias', 'bekräftelse', 'motargument', 'argument mot'], 'Be om motargument – annars får du medhåll.', 'ekonomi'),
        K('struktur', 'Osäkerhet', ['vet inte', 'osäker', 'antaganden'], 'Be modellen säga vad den inte vet.', null),
      ] },
    { id: 'debatt', icon: '🎭', title: 'Granska en debattartikel', goal: 'Få en AI att leta efter argumentationsfel i en text och förklara dem så en tolvåring förstår.',
      naive: 'Vad tycker du om den här texten?',
      expert: 'Läs debattartikeln och leta efter halmgubbar, falska dilemman, sluttande plan, körsbärsplockning och personangrepp. Citera exakt vilken mening som innehåller felet, namnge knepet och förklara i en mening hur en tolvåring kan upptäcka det. Ta bara med fel du är säker på.',
      hooks: [
        K('kunskap', 'Namngivna knep', ['halmgubbe', 'falskt dilemma', 'falska dilemman', 'sluttande plan', 'körsbär', 'personangrepp', 'whatabout', 'motte'], 'Knepens namn ger modellen en exakt checklista.', 'fulknep'),
        K('struktur', 'Citera', ['citera', 'exakt mening', 'ange vilken'], 'Be om belägg – då kan du kontrollera.', null),
        K('struktur', 'Målgrupp', ['tolvår', 'barn', 'åk 6', 'enkelt', 'målgrupp'], 'Målgrupp styr nivån på språket.', null),
        K('struktur', 'Undvik gissningar', ['säker på', 'bara om', 'hitta inte på'], 'Begränsa modellen till det den kan belägga.', null),
      ] },
    { id: 'stil', icon: '🖼️', title: 'Bild i en viss konststil', goal: 'Få en bildgenerator att göra en svensk skärgårdsbild i en tydlig konststil – utan att få "bara en målning".',
      naive: 'Gör en målning av skärgården.',
      expert: 'En impressionistisk målning av en svensk skärgårdsklippa i morgonljus, plein air, korta synliga penselstreck, ljusa kompletterande färger (orange mot blått), utan skarpa konturer.',
      hooks: [
        K('kunskap', 'Stilens namn', ['impression', 'expression', 'kubism', 'romantik', 'realism', 'symbolism', 'surrealism'], 'Rätt stilnamn är den starkaste knappen en bildmodell har.', 'bilder'),
        K('kunskap', 'Stilens kännetecken', ['penselstreck', 'plein air', 'komplementär', 'kompletterande', 'ljus', 'konturer', 'perspektiv'], 'Kännetecknen visar att du vet vad stilen ÄR.', 'bilder'),
        K('struktur', 'Motiv och plats', ['skärgård', 'klippa', 'morgon', 'solnedgång'], 'Konkret motiv ger bättre bild.', null),
        K('struktur', 'Vad som ska undvikas', ['utan', 'inte', 'undvik'], 'Det du utesluter formar bilden lika mycket.', null),
      ] },
    { id: 'domestic', icon: '🐄', title: 'Lärostig om tämjda djur', goal: 'Be en AI skapa en kort lektion om hur människan tämjde djur – med rätt plats, tid och sätt.',
      naive: 'Berätta om tämjda djur.',
      expert: 'Skriv en lektion för åk 6 om domesticering: ta hunden (jägare, ca 15 000 år sedan), geten och fåret i Bördiga halvmånen (ca 10 000 år sedan) och hästen på stäppen. Förklara hur och varför det gick till, vad som skiljer tämjt från vilt (genetiska förändringar), och avsluta med tre kontrollfrågor.',
      hooks: [
        K('kunskap', 'Regioner', ['bördiga halvmånen', 'mellanöstern', 'stäpp', 'anderna', 'kina'], 'Var det hände är kärnan i kunskapen.', 'histsort'),
        K('kunskap', 'Konkreta djur och tider', ['hund', 'get', 'får', 'häst', 'nötkreatur', 'år sedan', 'neolit'], 'Konkreta exempel gör svaret kontrollerbart.', 'histsort'),
        K('kunskap', 'Begreppet', ['domesticering', 'tämj', 'genetisk'], 'Begreppet skiljer domesticering från tillvänjning.', 'histsort'),
        K('struktur', 'Format och nivå', ['åk', 'lektion', 'kontrollfrågor', 'frågor'], 'Format och målgrupp avgör användbarheten.', null),
      ] },
    { id: 'dansk', icon: '🇩🇰', title: 'Övning i svenska–danska fallgropar', goal: 'Få en AI att göra en övning som tränar just de danska ord som ser lika ut men betyder något annat.',
      naive: 'Gör en övning i danska.',
      expert: 'Gör en övning med tio meningar på danska där ett falskt vänner-ord ingår (rolig, frokost, gift, pære …). Eleven ska avgöra om ordet betyder samma sak som på svenska. Ge facit med förklaring och en mnemonik för varje.',
      hooks: [
        K('kunskap', 'Falska vänner', ['falska vänner', 'falsk vän', 'false friends'], 'Begreppet beskriver exakt problemet.', 'grannsprak'),
        K('kunskap', 'Konkreta exempel', ['rolig', 'frokost', 'gift', 'pære', 'frukost', 'lunch', 'kul'], 'Konkreta ord ger modellen något att utgå från.', 'grannsprak'),
        K('struktur', 'Facit och förklaring', ['facit', 'förklaring', 'mnemonik', 'eselsbro'], 'Be om facit och minnesknep.', null),
        K('struktur', 'Mängd och form', ['tio', '10', 'meningar', 'uppgift'], 'Tydlig mängd och form.', null),
      ] },
  ];
  const hit = (txt, h) => h.terms.some(t => txt.includes(t));
  const level = p => p >= 75 ? ['🏆', 'Allmänbildad prompt'] : p >= 45 ? ['🌿', 'Insatt'] : ['🌱', 'Vanlig prompt'];
  const best = id => (Store.load().attempts || []).filter(a => a.quiz === 'promptlab/' + id).reduce((m, a) => Math.max(m, a.score || 0), 0);

  function show(track) {
    stopTimer();
    app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
      <p class="legend">Att kunna saker gör att man kan <em>be om</em> saker man annars inte hade kommit på. Välj en utmaning, skriv en prompt – och se vilka kunskapskrokar du träffade. Spelet kör ingen AI: poängen letar efter begrepp i din text (prototyp). Kopiera prompten och prova den i din egen AI för att se skillnaden.</p>
      <div class="quizzes"></div>`;
    app.querySelector('.back').onclick = showHome;
    CH.forEach(c => app.querySelector('.quizzes').appendChild(card(`<strong>${c.icon} ${c.title}</strong><small>${c.goal}</small><small>🏆 Bäst: ${best(c.id)} %</small>`, () => play(track, c))));
  }

  function play(track, c) {
    app.innerHTML = `<button class="back">← ${track.name}</button><h2>${c.icon} ${c.title}</h2>
      <p><strong>Utmaning:</strong> ${esc(c.goal)}</p>
      <textarea id="pl" rows="6" style="width:100%" placeholder="Skriv din prompt här …"></textarea>
      <p><button class="btn" id="plgo">Poängsätt</button> <button class="btn" id="plcopy">📋 Kopiera prompten</button></p><div id="plres"></div>`;
    app.querySelector('.back').onclick = () => show(track);
    app.querySelector('#plcopy').onclick = () => { try { navigator.clipboard.writeText(app.querySelector('#pl').value); } catch {} };
    app.querySelector('#plgo').onclick = () => {
      const txt = app.querySelector('#pl').value.toLowerCase(); const got = c.hooks.map(h => hit(txt, h)), n = got.filter(Boolean).length, pct = Math.round(100 * n / c.hooks.length);
      Store.addAttempt({ quiz: 'promptlab/' + c.id, title: `🧪 ${c.title}`, at: new Date().toISOString(), score: pct, total: 100, secs: 0, missed: [] });
      const [ic, lv] = level(pct);
      app.querySelector('#plres').innerHTML = `<h3>${ic} ${lv} – ${pct} %</h3><ul>${c.hooks.map((h, i) => `<li>${got[i] ? '✅' : '⬜'} <strong>${esc(h.name)}</strong> <small>(${h.kind === 'kunskap' ? '🧠 kunskap' : '🧱 prompthantverk'})</small><br><small>${esc(h.why)}</small>${!got[i] && h.track ? ` <button class="btn small" data-t="${h.track}">📚 Öva ämnet</button>` : ''}</li>`).join('')}</ul>
        <details open><summary>Jämför</summary><p><strong>Vanlig prompt:</strong> <em>${esc(c.naive)}</em></p><p><strong>Allmänbildad prompt:</strong> <em>${esc(c.expert)}</em></p></details>
        <p class="small">Poängen är en grov nyckelordskontroll – en bra prompt kan använda andra ord. Den visar framför allt <em>vilken kunskap</em> som öppnar nya sätt att fråga.</p>`;
      app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const t = TRACKS.find(x => x.id === b.dataset.t); if (t) showTrack(t); });
    };
  }

  const orig = window.showTrackPage; if (typeof orig !== 'function') return;
  window.showTrackPage = function (track) { if (track && track.type === 'promptlab') { stopTimer(); return show(track); } return orig.apply(this, arguments); };
})();
(window.TRACKS ||= []).push({ id: 'promptlab', name: 'Promptlabbet', icon: '🧪', type: 'promptlab', home: 'Kunskap som gör prompten bättre' });
