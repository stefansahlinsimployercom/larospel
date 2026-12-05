// Smalltalker, påfyllning 2:
//  • fler minglingssituationer och ämnen
//  • 🗞️ Stockholm, Sverige, världen – återkommande "aktuella" ämnen med en fråga att ställa och ett tips
//  • 🏅 Utmärkelser – på skämt, men med ett allvarligt tips bakom varje (räknas fram ur dina rundor)
(() => {
  const st = (window.TRACKS || []).find(t => t.id === 'smalltalk'); if (!st) return;
  const O = (t, q, why) => ({ t, q, why });
  st.scenes.push(
    { id: 'm2-hiss', sit: 'Du hamnar i hissen med en kollega från en annan avdelning. Sju våningar.', opts: [
      O('Hej! Jobbar du med något roligt just nu?', 'bra', 'Kort, öppet och lagom personligt – passar en hissfärd.'),
      O('Långsam hiss, va?', 'meh', 'Ofarligt, men leder ingenstans om du inte följer upp.'),
      O('(Stirra på våningssiffrorna.)', 'daligt', 'Helt normalt – men en chans att lära känna någon går förlorad.') ] },
    { id: 'm2-namn', sit: 'Någon hälsar glatt på dig med ditt namn. Du har helt glömt vad hen heter.', opts: [
      O('Hej! Förlåt, ditt namn har helt försvunnit för mig – vad var det nu igen?', 'bra', 'Ärlighet med ett leende. Nästan alla har varit med om det och tar det lätt.'),
      O('Hej du! (och undvik namnet resten av kvällen)', 'meh', 'Funkar en stund, men blir krångligt om du ska presentera hen för någon.'),
      O('Hej … Kalle?', 'daligt', 'Att gissa fel känns värre för den andra än att du frågar.') ] },
    { id: 'm2-monolog', sit: 'Personen du pratar med har berättat om sin renovering i tio minuter. Du vill vidare.', opts: [
      O('Vad roligt att höra – lycka till med köket! Jag ska hämta lite mer att dricka, vi ses.', 'bra', 'Ett vänligt avslut med ett konkret skäl. Ingen blir sårad.'),
      O('Jaha … (titta runt i rummet)', 'daligt', 'Kroppsspråket säger "jag vill inte vara här" – mer sårande än att gå.'),
      O('Har du provat att anlita någon i stället?', 'meh', 'Ett försök att byta spår, men det kan låta som kritik.') ] },
    { id: 'm2-ny', sit: 'Någon står ensam vid kanten av rummet på en fest där du känner flera.', opts: [
      O('Hej, jag heter Sam! Hur känner du värden?', 'bra', 'Den klassiska frågan – alla på festen har ett svar, och ni har värden gemensamt.'),
      O('Står du här alldeles ensam?', 'meh', 'Välmenat, men kan få personen att känna sig utpekad.'),
      O('(Fortsätt prata med dina vänner – hen kommer nog in i det.)', 'daligt', 'Den som bjuder in någon i gruppen gör ofta kvällens största insats.') ] },
    { id: 'm2-hund', sit: 'En granne går förbi med en valp. Ni har aldrig pratat förut.', opts: [
      O('Vilken söt valp! Hur gammal är hen?', 'bra', 'Husdjur är den lättaste ingången som finns – och frågan är lätt att svara på.'),
      O('Är den rumsren än?', 'meh', 'Okej, men börjar i det jobbiga.'),
      O('Hundar borde vara kopplade här.', 'daligt', 'Kan vara sant, men inte den bästa första meningen till en granne.') ] },
    { id: 'm2-video', sit: 'Ett videomöte börjar. Två av er har loggat in tidigt och det är tyst.', opts: [
      O('Hej! Hur har din vecka varit hittills?', 'bra', 'En lätt fråga som gör de första minuterna mindre stela.'),
      O('Hör du mig?', 'meh', 'Praktiskt – men följ upp med något mer.'),
      O('(Stäng av kameran och vänta.)', 'daligt', 'Ett tillfälle till kontakt som är ovanligt i distansarbete går förlorat.') ] },
    { id: 'm2-komplimang', sit: 'Någon säger: "Snygg tröja!"', opts: [
      O('Tack! Den är faktiskt ärvd från min morbror. Var hittar du dina kläder?', 'bra', 'Tacka, ge en liten detalj och ge tillbaka ordet.'),
      O('Äh, den är jättegammal.', 'meh', 'Att vifta bort komplimanger är vanligt, men gör det svårare för den andra.'),
      O('Jag vet.', 'daligt', 'Kort och lite kaxigt – samtalet stannar där.') ] },
    { id: 'm2-pinsamt', said: 'Jag har precis blivit uppsagd, faktiskt.', sit: 'Du frågade vad personen jobbar med.', opts: [
      O('Oj, vad tråkigt. Hur känns det?', 'bra', 'Ta det på allvar, men låt personen välja hur mycket hen vill berätta.'),
      O('Det ordnar sig säkert, det finns massor av jobb!', 'meh', 'Välmenat men lite för snabbt – det kan kännas som att du hoppar över känslan.'),
      O('Aj då. Nå, vad tycker du om maten?', 'daligt', 'Ett för tvärt byte – som om det personen sa inte spelade någon roll.') ] },
  );
  st.topics.push(
    ['Vad någon tjänar', 'rod', 'Pengar är laddat – vänta tills ni känner varandra väl.'],
    ['Vilket kafé eller lunchställe man gillar', 'gron', 'Konkret och vardagligt – och du får tips.'],
    ['Om någon ska ha barn', 'rod', 'Mycket privat, och kan vara smärtsamt.'],
    ['Lokala nyheter, till exempel en ny park eller tunnelbanestation', 'gron', 'Gemensamt för alla som bor i staden.'],
    ['Någons vikt eller kropp', 'rod', 'Även "komplimanger" om viktnedgång kan vara sårande.'],
    ['Sport och stora mästerskap', 'gul', 'Bra med de flesta, men vissa är helt ointresserade – fråga först.'],
    ['Teknik och AI', 'gul', 'Spännande – men kan glida över i oro eller i en föreläsning.'],
    ['Bostadspriser', 'gul', 'Alla i storstan har en åsikt, men det kan bli pengar och status.'],
    ['Någons tro eller religion', 'rod', 'Djupt personligt – låt personen ta upp det själv.'],
    ['Vad man längtar efter just nu', 'gron', 'Positivt och framåtblickande.'],
  );

  // Aktuellt: återkommande ämnen som brukar vara på tapeten – med en öppen fråga och ett tips.
  st.aktuellt = {
    stockholm: ['🏙️ Stockholm', [
      ['Tunnelbanan och pendeln', 'Hur tar du dig till jobbet – och vad är det bästa och sämsta med det?', 'Gnälla lite tillsammans förenar – men sluta med något positivt.'],
      ['Nya restauranger och kaféer', 'Har du hittat något nytt ställe som du gillar?', 'Alla gillar att ge tips.'],
      ['Byggen och nya stadsdelar', 'Har du varit i någon av de nya stadsdelarna, till exempel Norra Djurgårdsstaden?', 'Nyfikenhet fungerar bättre än åsikter om stadsplanering.'],
      ['Skärgården', 'Har du någon favoritö i skärgården?', 'Stockholmare älskar att dela sina skärgårdstips.'],
      ['Elsparkcyklar och cykelbanor', 'Cyklar du i stan, eller tar du dig fram på annat sätt?', 'Kan bli ett irritationsämne – håll det lätt.'],
      ['Vädret vid vattnet', 'Badar du ute – och i så fall från vilken månad?', 'Kallbad är ett ämne där folk gärna skryter lite.'],
      ['Evenemang i stan', 'Har du varit på någon konsert, utställning eller match nyligen?', 'Ger tips och historier.'],
    ]],
    sverige: ['🇸🇪 Sverige', [
      ['Elpriset och vintern', 'Har du märkt av elpriset – har du något knep för att spara?', 'Praktiskt, inte politiskt: håll dig till vardagen.'],
      ['Mellon och tv-program alla ser', 'Har du någon favorit i år?', 'Ett av få ämnen där hela landet tittar på samma sak.'],
      ['Matpriser', 'Har du ändrat vad du handlar när allt blivit dyrare?', 'Alla känner igen sig – men undvik att fråga om någons ekonomi.'],
      ['Fjällen och semester i Sverige', 'Har du semestrat i Sverige – har du något tips?', 'Lätt och positivt.'],
      ['Skola och barn', 'Hur är det med skolan för era barn – trivs de?', 'Bara om du vet att personen har barn. Fråga öppet, utan att ha en åsikt redo.'],
      ['Sport', 'Har du följt någon svensk idrottare i år?', 'Fråga först om personen är intresserad av sport.'],
      ['Arbetsliv och distansjobb', 'Jobbar du mest hemma eller på kontoret nu?', 'Säger en del om vardagen utan att vara privat.'],
    ]],
    varlden: ['🌍 Världen', [
      ['AI och teknik', 'Använder du någon AI-tjänst – till vad?', 'Nyfiket och konkret i stället för stora framtidsspaningar.'],
      ['Resmål', 'Om du fick resa vart som helst i världen nu – vart?', 'Drömmar är bättre samtalsämnen än nyheter.'],
      ['Klimat och väder', 'Har du märkt några förändringar i naturen där du växte upp?', 'Personliga iakttagelser i stället för debatt.'],
      ['Rymden', 'Har du följt några rymdresor eller bilder från rymdteleskop?', 'Ofarligt och fascinerande för de flesta.'],
      ['Stora idrottsevenemang', 'Följer du OS eller VM när det pågår?', 'Samlar många – men inte alla.'],
      ['Böcker och serier från andra länder', 'Har du sett någon serie från ett land du inte kände till?', 'Öppnar för tips och för att prata om världen utan politik.'],
      ['Nyheter i allmänhet', 'Läser du nyheter varje dag, eller tar du pauser?', 'Säger något om personen utan att ni behöver ta ställning i en fråga.'],
    ]],
  };

  // Utmärkelser – räknas fram ur dina smalltalkrundor.
  const BADGES = [
    ['🧊', 'Isbrytaren', r => r.length >= 1, 'Gör en första runda.', 'Det svåraste i ett samtal är första meningen. Resten blir lättare.'],
    ['🎤', 'Mingelmaskinen', r => r.length >= 10, 'Gör tio rundor.', 'Smalltalk är en färdighet, inte en talang – den blir bättre med träning.'],
    ['❓', 'Frågeprofessorn', r => r.some(a => a.quiz === 'smalltalk/repliker' && a.score === a.total), 'Alla rätt i Välj bästa repliken.', 'Den som ställer bra frågor upplevs ofta som den bästa samtalspartnern – även om den pratat minst.'],
    ['🧵', 'Trådhållaren', r => r.some(a => a.quiz === 'smalltalk/tradar' && a.score === a.total), 'Alla rätt i ett Bygg vidare-samtal.', 'Att bygga vidare på det den andra säger är det som gör ett utbyte till ett samtal.'],
    ['⚡', 'Snabbkäftan', r => r.some(a => a.quiz === 'smalltalk/snabb' && a.score >= a.total - 1), 'Högst ett fel i Snabbtänkt.', 'Man behöver inte vara snabb – en paus är okej. Men det hjälper att ha några repliker på lager.'],
    ['🚦', 'Minröjaren', r => r.some(a => a.quiz === 'smalltalk/amnen' && a.score === a.total), 'Alla rätt i Säkert eller riskabelt?', 'Att veta vad man inte ska ta upp är halva konsten. Den andra halvan är att lyssna efter vad personen själv tar upp.'],
    ['🔁', 'Comebacken', r => { const best = {}; return r.some(a => { const b = best[a.quiz]; best[a.quiz] = Math.max(b ?? -1, a.score); return b !== undefined && a.score > b; }); }, 'Slå ditt eget rekord i en spelform.', 'Alla har stela samtal ibland. Det viktiga är att försöka igen.'],
    ['🦉', 'Allätaren', r => ['repliker', 'tradar', 'snabb', 'amnen'].every(k => r.some(a => a.quiz === 'smalltalk/' + k)), 'Prova alla fyra spelformerna.', 'Olika situationer kräver olika sorters samtal – mingel, middag, hiss, möte.'],
    ['🗞️', 'Nyhetsörat', () => localStorage.getItem('st-aktuellt') === '1', 'Läs Stockholm, Sverige, världen.', 'Att ha koll på det som händer omkring en ger samtalsämnen – men fråga hellre vad den andra tycker än berätta vad du tycker.'],
  ];
  const myRounds = () => ((Store.load().attempts) || []).filter(a => (a.quiz || '').startsWith('smalltalk/'));

  function showAktuellt(track) {
    stopTimer();
    try { localStorage.setItem('st-aktuellt', '1'); } catch (e) { /* privat läge */ }
    const A = track.aktuellt;
    app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🗞️ Stockholm, Sverige, världen</h2>
      <p class="legend">Ämnen som brukar vara på tapeten – nära, i landet och i världen. Det är inga nyheter (kolla dem för det senaste), utan återkommande ämnen som nästan alla har något att säga om. Tips: ställ frågan och lyssna – du behöver inte ha en åsikt.</p>
      ${Object.values(A).map(([title, list]) => `<h3>${title}</h3>${shuffle([...list]).slice(0, 3).map(([n, q, tip]) => `<div class="stammo"><div>🗓️ ${esc(n)}</div><div class="stq">❓ ${esc(q)}</div><div class="small">💡 ${esc(tip)}</div></div>`).join('')}`).join('')}
      <p class="center"><button class="btn" id="akmore">🔄 Andra ämnen</button></p>`;
    app.querySelector('.back').onclick = () => showSmalltalk(track);
    app.querySelector('#akmore').onclick = () => showAktuellt(track);
  }

  const orig = window.showSmalltalk;
  if (typeof orig !== 'function') return;
  window.showSmalltalk = function (track) {
    orig.apply(this, arguments);
    const q = app.querySelector('.quizzes');
    if (q && track.aktuellt) q.appendChild(card(`<strong>🗞️ Stockholm, Sverige, världen</strong><small>Återkommande ämnen nära, i landet och i världen</small>`, () => showAktuellt(track)));
    const r = myRounds(), got = BADGES.filter(b => b[2](r));
    q?.insertAdjacentHTML('afterend', `<details class="stbadges"><summary>🏅 Utmärkelser: ${got.length} av ${BADGES.length} <span class="small">(på skämt – men med allvar bakom)</span></summary>
      <div class="stbgrid">${BADGES.map(b => { const ok = got.includes(b); return `<div class="stbadge ${ok ? 'got' : ''}"><div class="stbicon">${ok ? b[0] : '🔒'}</div><div><strong>${b[1]}</strong><div class="small">${ok ? esc(b[4]) : 'Så får du den: ' + esc(b[3])}</div></div></div>`; }).join('')}</div></details>`);
  };
})();
