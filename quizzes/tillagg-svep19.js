// Påfyllning (svep 19, 2026-12-08): kedjan "Från bränsle till lampa", fler grundämnen i Kemi, Asiens och Afrikas befolkning,
// och ett tredje spel i Meteorologi (nederbörd och väderfenomen).
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const o = ([n, e, b, why]) => ({ n, e, b, why });

  // ---------- 🔗 Kedja: från bränsle till lampa ----------
  const k = TR('kedjor');
  if (k && k.chains) k.chains.push({ id: 'elgenerering', name: 'Från värme till lampa – så görs elen', icon: '💡',
    intro: 'Det mesta av världens el görs på samma grundprincip: något får en magnet att snurra förbi en kopparspole. Bygg kedjan i rätt ordning – från energikällan till lampan.',
    actorLabel: 'tekniker och företag', actorDef: 'teknikerna och företagen', actorOne: 'en teknik eller ett företag',
    steps: [
      { id: 'kalla', n: 'Energikällan', e: '⚛️', o: 1, desc: 'Något ger energi: kärnklyvning, förbränning, rinnande vatten eller vind.', more: 'Alla kraftslag börjar med att energi ska bli rörelse.' },
      { id: 'varme', n: 'Värme blir ånga (eller vattnet faller)', e: '♨️', o: 2, desc: 'I värmekraft kokar värmen vatten till högtrycksånga. I vattenkraft faller vattnet i stället genom en tub.', more: 'Vind och vatten hoppar över det här steget och driver turbinen direkt.' },
      { id: 'turbin', n: 'Turbinen snurrar', e: '🌀', o: 3, desc: 'Ångan, vattnet eller vinden får turbinens blad att snurra med stor kraft.', more: 'Ett kraftverks turbin kan snurra 3 000 varv i minuten.' },
      { id: 'gen', n: 'Generatorn gör rörelse till el', e: '🧲', o: 4, desc: 'Turbinen driver en generator där magneter snurrar förbi spolar av koppar och skapar elektrisk ström (induktion).', more: 'Det är Faradays upptäckt från 1831 som fortfarande gäller.' },
      { id: 'trafo', n: 'Transformatorn höjer spänningen', e: '⚡', o: 5, desc: 'Spänningen höjs till hundratusentals volt så att elen kan skickas långa sträckor utan att förlora för mycket värme i ledningarna.', more: 'Högre spänning ger lägre ström, och förlusten växer med strömmen i kvadrat.' },
      { id: 'nat', n: 'Elen färdas i näten', e: '🗼', o: 6, desc: 'Stamnätet för elen över landet, och regionnät och lokalnät fördelar den ut mot byar och städer, med lägre spänning för varje steg.', more: 'Elen måste produceras samma sekund som den används.' },
      { id: 'lampa', n: 'Uttaget och lampan', e: '💡', o: 7, desc: 'Sist sänks spänningen till 230 volt i hemmet, och strömmen får lampan att lysa.', more: 'Från kraftverk till lampa tar det en bråkdel av en sekund.' },
    ],
    decoys: [
      { n: 'Elen lagras i ledningen tills någon behöver den', e: '🪫', why: 'Elnätet lagrar ingen el – produktionen måste hela tiden matcha förbrukningen.', more: 'Lagring sker i batterier, pumpkraft och liknande – inte i ledningarna.' },
      { n: 'Kolet skickas som el genom tråden', e: '🪨', why: 'Bränslet stannar vid kraftverket – bara energin skickas vidare som el.', more: 'Elen är rörliga elektroner, inte bränslet.' },
    ],
    actors: [
      { n: 'Forsmark', b: 'kalla', note: 'Kärnkraftverk i Uppland som levererar en stor del av Sveriges el.' },
      { n: 'Vattenfall', b: 'kalla', note: 'Statligt ägt energibolag med vattenkraft, vindkraft och kärnkraft.' },
      { n: 'Siemens Energy', b: 'turbin', note: 'Tillverkar turbiner och generatorer.' },
      { n: 'GE Vernova', b: 'turbin', note: 'USA – turbiner för gas, vind och vatten.' },
      { n: 'Hitachi Energy (tidigare ABB)', b: 'trafo', note: 'Tillverkar transformatorer och högspänningsutrustning.' },
      { n: 'Svenska kraftnät', b: 'nat', note: 'Äger och sköter stamnätet och balanserar elen i hela Sverige.' },
      { n: 'Ellevio', b: 'nat', note: 'Nätbolag som äger regional- och lokalnät.' },
    ] });

  // ---------- ⚗️ Kemi: fler grundämnen ----------
  const kemi = TR('kemi'), anv = kemi && kemi.sets.find(s => s.id === 'anvandning');
  if (anv) {
    const have = new Set(anv.items.map(i => i.n));
    anv.items.push(...[
      ['Uran (U) – bränsle i kärnkraftverk', '☢️', 'el', 'Uran-235 klyvs och ger värme som blir el.'],
      ['Kobolt (Co) – batterier i elbilar', '🚗', 'el', 'Ingår i många litiumjonbatteriers elektroder.'],
      ['Zink (Zn) – skyddande skikt på stål (galvanisering)', '🛡️', 'bygg', 'Zinken rostar i stället för stålet under.'],
      ['Nickel (Ni) – rostfritt stål', '🍴', 'bygg', 'Nickel gör stålet rostfritt och segt.'],
      ['Barium (Ba) – kontrastmedel vid röntgen av magen', '🩻', 'med', 'Bariumsulfat syns tydligt på röntgen och är ofarligt eftersom det inte löser sig.'],
      ['Technetium (Tc) – spårämne för att se hjärta och skelett', '🏥', 'med', 'Den radioaktiva varianten Tc-99m är det vanligaste spårämnet inom nuklearmedicin.'],
      ['Klor (Cl) – desinficerar badvatten', '🏊', 'med', 'Dödar bakterier och virus i dricks- och badvatten.'],
      ['Väte (H) – bränsle till bränsleceller', '🔋', 'ljus', 'Det vanligaste ämnet i universum, och en gas som kan driva bilar utan utsläpp av koldioxid.'],
      ['Wolfram (W) – glödtråden i gamla glödlampor', '💡', 'ljus', 'Metallen med högst smältpunkt (3 422 °C), så den tål att glöda.'],
      ['Natrium (Na) – i koksalt och nervsignaler', '🧂', 'liv', 'Kroppens celler använder natriumjoner för att skicka nervsignaler.'],
      ['Kol (C) – grunden för allt levande', '🌳', 'liv', 'Kol kan bilda långa kedjor och ringar – det är därför livet är kolbaserat.'],
      ['Svavel (S) – ingår i aminosyror och gödsel', '🌋', 'liv', 'Behövs för vissa proteiner, och används i gödsel och till svavelsyra.'],
    ].filter(a => !have.has(a[0])).map(o));
  }

  // ---------- ⬆️ Högre eller lägre: Asien och Afrika ----------
  const hl = TR('hogrelagre');
  if (hl) {
    const hist = hl.categories.findIndex(c => c.fromHistory);
    const add = [
      { id: 'asienbefolkning', name: 'Asiens länder (befolkning)', icon: '🌏', unit: 'invånare', more: 'Fler', less: 'Färre', items: [
        { n: 'Indien', v: 1430000000, e: '🇮🇳' }, { n: 'Kina', v: 1410000000, e: '🇨🇳' }, { n: 'Indonesien', v: 280000000, e: '🇮🇩' },
        { n: 'Pakistan', v: 240000000, e: '🇵🇰' }, { n: 'Bangladesh', v: 173000000, e: '🇧🇩' }, { n: 'Japan', v: 124000000, e: '🇯🇵' },
        { n: 'Filippinerna', v: 118000000, e: '🇵🇭' }, { n: 'Vietnam', v: 100000000, e: '🇻🇳' }, { n: 'Iran', v: 90000000, e: '🇮🇷' },
        { n: 'Turkiet', v: 85000000, e: '🇹🇷' }, { n: 'Thailand', v: 72000000, e: '🇹🇭' }, { n: 'Sydkorea', v: 52000000, e: '🇰🇷' },
        { n: 'Nepal', v: 30000000, e: '🇳🇵' }, { n: 'Singapore', v: 5900000, e: '🇸🇬' }, { n: 'Bhutan', v: 780000, e: '🇧🇹' },
      ] },
      { id: 'afrikabefolkning', name: 'Afrikas länder (befolkning)', icon: '🌍', unit: 'invånare', more: 'Fler', less: 'Färre', items: [
        { n: 'Nigeria', v: 225000000, e: '🇳🇬' }, { n: 'Etiopien', v: 126000000, e: '🇪🇹' }, { n: 'Egypten', v: 112000000, e: '🇪🇬' },
        { n: 'Kongo-Kinshasa', v: 102000000, e: '🇨🇩' }, { n: 'Tanzania', v: 67000000, e: '🇹🇿' }, { n: 'Sydafrika', v: 60000000, e: '🇿🇦' },
        { n: 'Kenya', v: 55000000, e: '🇰🇪' }, { n: 'Algeriet', v: 45000000, e: '🇩🇿' }, { n: 'Marocko', v: 37000000, e: '🇲🇦' },
        { n: 'Ghana', v: 34000000, e: '🇬🇭' }, { n: 'Namibia', v: 2600000, e: '🇳🇦' }, { n: 'Botswana', v: 2600000, e: '🇧🇼', note: 'Nästan lika många som Namibia – och mycket glesare än till exempel Nigeria.' },
        { n: 'Kap Verde', v: 600000, e: '🇨🇻' }, { n: 'Seychellerna', v: 100000, e: '🇸🇨' },
      ] },
    ];
    if (hist >= 0) hl.categories.splice(hist, 0, ...add); else hl.categories.push(...add);
  }

  // ---------- 🌦️ Meteorologi: nederbörd och fenomen ----------
  const met = TR('meteorologi');
  if (met) met.sets.push({ id: 'fenomen', name: 'Vilket väderfenomen?', icon: '🌧️', speed: 0.45,
    desc: 'Nederbörd och väderfenomen skapas på olika sätt i atmosfären. Vilket fenomen handlar det om?',
    baskets: [
      { id: 'regn', name: 'Regn', icon: '🌧️' }, { id: 'sno', name: 'Snö', icon: '❄️' },
      { id: 'hagel', name: 'Hagel', icon: '🧊' }, { id: 'dimma', name: 'Dimma', icon: '🌫️' }, { id: 'aska', name: 'Åska', icon: '⚡' },
    ],
    items: [
      { n: 'Droppar som blir för tunga för att sväva i molnet', e: '💧', b: 'regn', why: 'Molndroppar växer när de slår ihop sig tills de faller.' },
      { n: 'Faller även på sommaren fast molnet är kallt högt upp', e: '☔', b: 'regn', why: 'Iskristaller smälter på vägen ner genom den varma luften.' },
      { n: 'Sexkantiga iskristaller som växer i moln under noll grader', e: '✳️', b: 'sno', why: 'Vattenånga fryser direkt till is kring ett litet dammkorn.' },
      { n: 'Ger fluffig vit mark när temperaturen är nära noll hela vägen ner', e: '⛄', b: 'sno', why: 'Om det inte blir varmare än noll smälter flingorna inte på vägen.' },
      { n: 'Isbollar som växer genom att åka upp och ner i ett åskmoln', e: '🥶', b: 'hagel', why: 'Varje varv lägger på ett nytt islager – därför har stora hagel ringar som en lök.' },
      { n: 'Kommer från kraftiga åskmoln, ofta på sommaren', e: '⛈️', b: 'hagel', why: 'Kräver starka uppvindar, som bara finns i cumulonimbusmoln.' },
      { n: 'Ett moln som ligger vid marken', e: '🌁', b: 'dimma', why: 'Luften svalnar tills vattenångan kondenserar till små droppar.' },
      { n: 'Bildas ofta en klar, kall natt över fuktiga ängar', e: '🌙', b: 'dimma', why: 'Marken strålar ut värme och kyler luften under daggpunkten.' },
      { n: 'Blixten hettar upp luften till runt 30 000 °C', e: '🌩️', b: 'aska', why: 'Luften expanderar explosivt och ger en ljudvåg.' },
      { n: 'Du ser ljuset före du hör ljudet – räkna sekunderna för avståndet', e: '⏱️', b: 'aska', why: 'Ljudet tar ungefär tre sekunder per kilometer.' },
    ] });
})();
