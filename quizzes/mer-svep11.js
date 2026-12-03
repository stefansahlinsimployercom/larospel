// Påfyllning: fler konstverk (Känn igen bilden), tio djur att rita och tre nya kedjor (mjölk, el, paket).
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);

  // Klassiska konstverk (fria från upphovsrätt)
  const p = TR('bilder');
  if (p) p.sets.push({ id: 'konst2', name: 'Fler konstverk', icon: '🖼️', items: [
    ['Kyssen (Klimt)', 'en:The_Kiss_(Klimt)'], ['Adams skapelse (Michelangelo)', 'en:The_Creation_of_Adam'],
    ['Friheten leder folket (Delacroix)', 'en:Liberty_Leading_the_People'], ['Las Meninas (Velázquez)', 'en:Las_Meninas'],
    ['Lustarnas trädgård (Bosch)', 'en:The_Garden_of_Earthly_Delights'], ['Solrosor (van Gogh)', 'en:Sunflowers_(Van_Gogh_series)'],
    ['Vandraren över dimhavet (Friedrich)', 'en:Wanderer_above_the_Sea_of_Fog'], ['Höskrindan (Constable)', 'en:The_Hay_Wain'],
    ['Intryck, soluppgång (Monet)', 'en:Impression,_Sunrise'], ['En söndagseftermiddag på ön La Grande Jatte (Seurat)', 'en:A_Sunday_Afternoon_on_the_Island_of_La_Grande_Jatte'],
    ['Näcken (Ernst Josephson)', 'sv:Näcken (Ernst Josephson)'], ['Midsommardans (Zorn)', 'sv:Midsommardans_(målning)'],
    ['Jägarna i snön (Bruegel)', 'en:The_Hunters_in_the_Snow'], ['Den unga mjölkpigan (Vermeer)', 'en:The_Milkmaid_(Vermeer)'],
  ].map(([n, w]) => ({ n, w })) });

  // Djur att rita – koordinater 0–100, se quizzes/rita.js
  const r = TR('rita');
  if (r) r.templates.push(
    { id: 'dj-gris', name: 'Gris', icon: '🐖', tip: 'Kroppen är en stor liggande ellips. Huvudet är en cirkel ungefär hälften så hög, och trynet en liten ellips längst fram.', shapes: [
      { t: 'ellipse', c: [46, 56], rx: 30, ry: 20 }, { t: 'circle', c: [76, 48], r: 13 }, { t: 'ellipse', c: [89, 51], rx: 4, ry: 6 }, { t: 'poly', p: [[70, 37], [72, 27], [79, 35]], closed: true },
      { t: 'circle', c: [79, 44], r: 1.5 }, { t: 'line', p: [[30, 72], [30, 88]] }, { t: 'line', p: [[40, 75], [40, 88]] }, { t: 'line', p: [[55, 75], [55, 88]] }, { t: 'line', p: [[64, 72], [64, 88]] },
      { t: 'arc', c: [13, 52], r: 4, a0: 0, a1: 270 } ] },
    { id: 'dj-uggla', name: 'Uggla', icon: '🦉', tip: 'Ögonen är stora – tillsammans nästan lika breda som huvudet. Kroppen är ett stående ägg.', shapes: [
      { t: 'ellipse', c: [50, 58], rx: 26, ry: 32 }, { t: 'circle', c: [40, 42], r: 9 }, { t: 'circle', c: [60, 42], r: 9 }, { t: 'circle', c: [40, 42], r: 3 }, { t: 'circle', c: [60, 42], r: 3 },
      { t: 'poly', p: [[47, 52], [53, 52], [50, 59]], closed: true }, { t: 'poly', p: [[29, 34], [32, 20], [40, 30]] }, { t: 'poly', p: [[60, 30], [68, 20], [71, 34]] },
      { t: 'poly', p: [[44, 68], [50, 72], [56, 68]] }, { t: 'poly', p: [[44, 76], [50, 80], [56, 76]] }, { t: 'line', p: [[44, 89], [44, 95]] }, { t: 'line', p: [[56, 89], [56, 95]] } ] },
    { id: 'dj-snigel', name: 'Snigel', icon: '🐌', tip: 'Ett snäckhus som en spiral av cirklar, och en lång, platt kropp under som sticker ut framåt.', shapes: [
      { t: 'circle', c: [45, 50], r: 20 }, { t: 'arc', c: [45, 50], r: 13, a0: 0, a1: 300 }, { t: 'arc', c: [45, 50], r: 6, a0: 0, a1: 300 },
      { t: 'ellipse', c: [52, 73], rx: 38, ry: 5 }, { t: 'ellipse', c: [81, 63], rx: 6, ry: 10 }, { t: 'line', p: [[78, 54], [74, 42]] }, { t: 'line', p: [[83, 54], [88, 42]] },
      { t: 'circle', c: [74, 41], r: 2 }, { t: 'circle', c: [88, 41], r: 2 } ] },
    { id: 'dj-mus', name: 'Mus', icon: '🐁', tip: 'Huvudet är en spetsig triangel och örat en stor cirkel. Svansen är nästan lika lång som kroppen.', shapes: [
      { t: 'ellipse', c: [45, 60], rx: 24, ry: 16 }, { t: 'poly', p: [[64, 50], [90, 62], [64, 72]], closed: true }, { t: 'circle', c: [64, 45], r: 8 },
      { t: 'circle', c: [76, 59], r: 1.5 }, { t: 'poly', p: [[21, 62], [12, 68], [5, 62], [4, 50]] }, { t: 'line', p: [[38, 75], [38, 82]] }, { t: 'line', p: [[54, 75], [54, 82]] } ] },
    { id: 'dj-kanin', name: 'Kanin', icon: '🐇', tip: 'Öronen är lika långa som huvudet är högt. Kroppen är en stor rund boll under huvudet.', shapes: [
      { t: 'ellipse', c: [50, 70], rx: 22, ry: 20 }, { t: 'circle', c: [50, 40], r: 13 }, { t: 'ellipse', c: [44, 17], rx: 4, ry: 12 }, { t: 'ellipse', c: [56, 17], rx: 4, ry: 12 },
      { t: 'circle', c: [45, 38], r: 1.5 }, { t: 'circle', c: [55, 38], r: 1.5 }, { t: 'circle', c: [73, 76], r: 5 }, { t: 'arc', c: [50, 44], r: 4, a0: 20, a1: 160 } ] },
    { id: 'dj-fagel', name: 'Fågel', icon: '🐦', tip: 'Kroppen är en droppe, huvudet en liten cirkel snett ovanför. Näbben pekar framåt och stjärten bakåt.', shapes: [
      { t: 'ellipse', c: [48, 55], rx: 22, ry: 15 }, { t: 'circle', c: [70, 40], r: 9 }, { t: 'poly', p: [[78, 38], [88, 41], [78, 44]], closed: true }, { t: 'circle', c: [72, 38], r: 1.5 },
      { t: 'arc', c: [46, 52], r: 10, a0: 20, a1: 160 }, { t: 'poly', p: [[27, 52], [10, 44], [12, 60]], closed: true }, { t: 'line', p: [[45, 69], [43, 82]] }, { t: 'line', p: [[52, 69], [54, 82]] } ] },
    { id: 'dj-skoldpadda', name: 'Sköldpadda', icon: '🐢', tip: 'Skalet är en halvcirkel. Huvudet sticker ut ungefär en fjärdedel av skalets bredd, benen är korta stumpar.', shapes: [
      { t: 'arc', c: [50, 62], r: 28, a0: 180, a1: 360 }, { t: 'line', p: [[22, 62], [78, 62]] }, { t: 'poly', p: [[42, 46], [58, 46], [64, 56], [36, 56]], closed: true },
      { t: 'circle', c: [85, 56], r: 7 }, { t: 'circle', c: [87, 54], r: 1.2 }, { t: 'poly', p: [[30, 62], [28, 72], [36, 72], [36, 62]] }, { t: 'poly', p: [[64, 62], [64, 72], [72, 72], [70, 62]] },
      { t: 'poly', p: [[22, 60], [14, 64], [22, 64]] } ] },
    { id: 'dj-nyckelpiga', name: 'Nyckelpiga', icon: '🐞', tip: 'En cirkel delad på mitten, ett halvrunt huvud upptill och fyra–sex prickar – lika många på varje sida.', shapes: [
      { t: 'circle', c: [50, 57], r: 28 }, { t: 'arc', c: [50, 30], r: 12, a0: 180, a1: 360 }, { t: 'line', p: [[50, 30], [50, 85]] },
      { t: 'circle', c: [38, 47], r: 5 }, { t: 'circle', c: [62, 47], r: 5 }, { t: 'circle', c: [36, 66], r: 5 }, { t: 'circle', c: [64, 66], r: 5 },
      { t: 'line', p: [[45, 19], [40, 8]] }, { t: 'line', p: [[55, 19], [60, 8]] } ] },
    { id: 'dj-hund', name: 'Hund', icon: '🐕', tip: 'Kroppen är en liggande ellips, huvudet en cirkel uppe till höger. Nosen sticker fram och örat hänger ner.', shapes: [
      { t: 'ellipse', c: [45, 60], rx: 26, ry: 15 }, { t: 'circle', c: [74, 38], r: 12 }, { t: 'ellipse', c: [87, 42], rx: 6, ry: 4 }, { t: 'ellipse', c: [67, 42], rx: 4, ry: 10 },
      { t: 'circle', c: [77, 35], r: 1.5 }, { t: 'line', p: [[28, 72], [28, 88]] }, { t: 'line', p: [[38, 74], [38, 88]] }, { t: 'line', p: [[54, 74], [54, 88]] }, { t: 'line', p: [[63, 72], [63, 88]] },
      { t: 'line', p: [[20, 56], [10, 42]] } ] },
    { id: 'dj-elefant', name: 'Elefant', icon: '🐘', tip: 'En stor rund kropp med tjocka pelarben. Snabeln är lika lång som benen och örat är stort som halva huvudet.', shapes: [
      { t: 'ellipse', c: [48, 52], rx: 30, ry: 22 }, { t: 'circle', c: [79, 42], r: 14 }, { t: 'poly', p: [[90, 48], [94, 68], [89, 84]] }, { t: 'ellipse', c: [72, 44], rx: 8, ry: 12 },
      { t: 'circle', c: [84, 38], r: 1.5 }, { t: 'poly', p: [[28, 68], [36, 68], [36, 88], [28, 88]], closed: true }, { t: 'poly', p: [[58, 68], [66, 68], [66, 88], [58, 88]], closed: true },
      { t: 'line', p: [[18, 50], [12, 62]] } ] },
  );

  // Fler kedjor & flöden
  const k = TR('kedjor');
  if (k) k.chains.push(
    { id: 'mjolk', name: 'Från ko till kylskåp', icon: '🥛',
      intro: 'Mjölken i ditt kylskåp har varit med om mycket. Bygg kedjan från foder till frukostbord – och lär dig vem som gör vad.',
      actorLabel: 'aktörer', actorDef: 'aktörerna', actorOne: 'en aktör',
      steps: [
        { id: 'foder', n: 'Foder och utrustning', e: '🌾', o: 1, desc: 'Foder, mjölkningsmaskiner och robotar till gårdarna.', more: 'En mjölkko äter ungefär 50 kg foder om dagen. Många svenska gårdar har i dag mjölkningsrobotar där korna själva går in när de vill bli mjölkade.' },
        { id: 'gard', n: 'Mjölkgården', e: '🐄', o: 2, desc: 'Korna mjölkas och mjölken kyls i en tank på gården.', more: 'En svensk mjölkko ger i snitt över 30 liter mjölk om dagen. Mjölken kyls direkt till cirka 4 grader så att bakterier inte hinner växa.' },
        { id: 'mejeri', n: 'Mejeriet', e: '🏭', o: 3, desc: 'Tankbilar hämtar mjölken. Mejeriet pastöriserar, standardiserar fetthalten och gör ost, yoghurt och smör.', more: 'Pastörisering betyder att mjölken värms till ungefär 72 grader i 15 sekunder – det dödar skadliga bakterier men smaken blir nästan densamma.' },
        { id: 'forp', n: 'Förpackningar', e: '📦', o: 3, desc: 'Tillverkar kartongerna som mjölken fylls i.', more: 'Den svenska uppfinningen Tetra Pak (1950-talet) gjorde det möjligt att hålla mjölk färsk längre och frakta den billigt. I dag används förpackningarna i hela världen.' },
        { id: 'handel', n: 'Butiken', e: '🛒', o: 4, desc: 'Grossister och butikskedjor säljer mjölken vidare till dig.', more: 'Mjölk är en av de varor som säljs allra mest i svenska matbutiker – ofta står den längst in i butiken så att kunderna går förbi många andra varor.' },
        { id: 'hem', n: 'Ditt kylskåp', e: '🧊', o: 5, desc: 'Du köper, dricker – och sorterar kartongen till pappersåtervinning.', more: 'Mjölkkartonger sorteras som pappersförpackning. Pappersfibrerna blir nya förpackningar.' },
      ],
      decoys: [
        { n: 'Jäsning till vin', e: '🍷', why: 'Vin görs av druvor – det hör inte till mjölkens väg.', more: 'Vid vinjäsning omvandlar jästsvampar druvsocker till alkohol.' },
        { n: 'Gruvbrytning', e: '⛏️', why: 'Mjölk bryts inte ur berget.', more: 'Gruvor bryter malm som järn och koppar.' },
      ],
      actors: [
        { n: 'Lantmännen', b: 'foder', note: 'Sverige – lantbrukarägt företag som bland annat gör djurfoder.' },
        { n: 'DeLaval', b: 'foder', note: 'Sverige – mjölkningsmaskiner och mjölkningsrobotar, säljs över hela världen.' },
        { n: 'Arla', b: 'mejeri', note: 'Svensk-danskt mejeri som ägs av mjölkbönderna själva.' },
        { n: 'Skånemejerier', b: 'mejeri', note: 'Sverige – mejeri i södra Sverige.' },
        { n: 'Norrmejerier', b: 'mejeri', note: 'Sverige – mejeri i norra Sverige, ägs av bönderna.' },
        { n: 'Tetra Pak', b: 'forp', note: 'Sverige (Lund) – grundat 1951, förpackar mat och dryck i över 160 länder.' },
        { n: 'Elopak', b: 'forp', note: 'Norge – kartonger med det klassiska spetsiga taket.' },
        { n: 'ICA', b: 'handel', note: 'Sverige – största matkedjan, där varje butik ägs av en egen handlare.' },
        { n: 'Coop', b: 'handel', note: 'Sverige – kooperativ matkedja som ägs av medlemmarna.' },
        { n: 'Axfood', b: 'handel', note: 'Sverige – äger bland annat Willys och Hemköp.' },
        { n: 'Lidl', b: 'handel', note: 'Tyskland – lågpriskedja med butiker i hela Europa.' },
      ] },
    { id: 'el', name: 'Elen till ditt uttag', icon: '🔌',
      intro: 'När du sätter i laddaren har elen färdats genom flera nät – och köpts och sålts på vägen. Bygg kedjan och lär dig vilka som gör vad.',
      actorLabel: 'aktörer', actorDef: 'aktörerna', actorOne: 'en aktör',
      steps: [
        { id: 'prod', n: 'Kraftverk', e: '🏭', o: 1, desc: 'Vattenkraft, kärnkraft, vindkraft och solkraft gör elen.', more: 'I Sverige kommer det mesta av elen från vattenkraft och kärnkraft, och vindkraften har vuxit snabbt. Elen måste produceras i samma ögonblick som den används.' },
        { id: 'stam', n: 'Stamnätet', e: '🗼', o: 2, desc: 'Höga ledningar som för el långa sträckor med mycket hög spänning.', more: 'Stamnätet har spänningar på 220 000–400 000 volt. Hög spänning gör att mindre energi går förlorad som värme på vägen.' },
        { id: 'bors', n: 'Elbörsen', e: '📈', o: 2, desc: 'Här köps och säljs el timme för timme – priset bestäms av utbud och efterfrågan.', more: 'Elpriset sätts för varje timme (numera var kvart) dagen innan. När det blåser mycket och förbrukningen är låg kan priset bli nästan noll.' },
        { id: 'natt', n: 'Region- och lokalnät', e: '🔌', o: 3, desc: 'Spänningen transformeras ner steg för steg, ända ner till 230 volt i ditt hus.', more: 'Du kan inte välja nätbolag – det är ett naturligt monopol för just där du bor. Därför granskas avgifterna av en myndighet.' },
        { id: 'handlare', n: 'Elhandlaren', e: '🧾', o: 3, desc: 'Köper el på börsen och säljer till dig. Den kan du välja fritt.', more: 'Du kan välja mellan fast pris, rörligt pris eller timpris. Elnätet och elhandeln är olika räkningar – ibland från olika företag.' },
        { id: 'hem', n: 'Ditt hem', e: '🏠', o: 4, desc: 'Elmätaren räknar hur mycket du använder och säkringarna skyddar ledningarna.', more: 'En vanlig villa använder 5 000–20 000 kWh om året beroende på uppvärmning. En lägenhet ofta 2 000–3 000 kWh.' },
      ],
      decoys: [
        { n: 'Oljeraffinaderi', e: '🛢️', why: 'Raffinaderier gör bensin och diesel – inte el till nätet.', more: 'Råolja destilleras till olika bränslen och råvaror till plast.' },
        { n: 'Vattenverk', e: '🚰', why: 'Vattenverket renar dricksvatten – det är vattnets kedja, inte elens.', more: 'Vattenverk tar vatten från sjöar eller grundvatten och renar det till dricksvatten.' },
      ],
      actors: [
        { n: 'Vattenfall', b: 'prod', note: 'Sverige – statligt ägt, största elproducenten i Sverige (vatten-, kärn- och vindkraft).' },
        { n: 'Fortum', b: 'prod', note: 'Finland – vattenkraft och kärnkraft i Sverige och Finland.' },
        { n: 'Statkraft', b: 'prod', note: 'Norge – statligt ägt, Europas största producent av förnybar el.' },
        { n: 'Uniper', b: 'prod', note: 'Tyskland – äger bland annat större delen av Oskarshamns kärnkraftverk.' },
        { n: 'Svenska kraftnät', b: 'stam', note: 'Sverige – myndigheten som äger och sköter stamnätet.' },
        { n: 'Nord Pool', b: 'bors', note: 'Norge – elbörsen för Norden och flera andra länder.' },
        { n: 'Ellevio', b: 'natt', note: 'Sverige – nätbolag med många kunder i bland annat Stockholm.' },
        { n: 'E.ON', b: 'natt', note: 'Tyskland – driver elnät i bland annat Skåne.' },
        { n: 'Vattenfall Eldistribution', b: 'natt', note: 'Sverige – Vattenfalls nätbolag, separat från elproduktionen.' },
        { n: 'Tibber', b: 'handlare', note: 'Norge/Sverige – digital elhandlare med timpris via app.' },
        { n: 'Bixia', b: 'handlare', note: 'Sverige – elhandlare som ägs av lokala energibolag.' },
      ] },
    { id: 'paket', name: 'Ett paket från nätbutiken', icon: '📦',
      intro: 'Du klickar "Köp" – och två dagar senare står paketet i skåpet. Bygg kedjan och se vilka företag som är inblandade.',
      actorLabel: 'företag', actorDef: 'företagen', actorOne: 'ett företag',
      steps: [
        { id: 'butik', n: 'Nätbutiken', e: '🛍️', o: 1, desc: 'Webbplatsen där du väljer varan och lägger beställningen.', more: 'En nätbutik kan ha hundratusentals varor. Rekommendationer som "andra köpte också" bygger på vad liknande kunder köpt.' },
        { id: 'betal', n: 'Betalningen', e: '💳', o: 1, desc: 'Kort, faktura eller Swish – en betaltjänst flyttar pengarna åt butiken.', more: 'Betaltjänsten kontrollerar att betalningen är äkta, skyddar mot bedrägerier och kan erbjuda faktura eller delbetalning.' },
        { id: 'lager', n: 'Lager och plock', e: '🏬', o: 2, desc: 'Varan plockas från en hylla, packas och får en fraktsedel.', more: 'I moderna lager hämtar robotar ofta hyllorna till människan i stället för tvärtom. En order kan vara packad inom några minuter.' },
        { id: 'frakt', n: 'Transporten', e: '🚚', o: 3, desc: 'Lastbilar och terminaler sorterar och kör paketet närmare dig.', more: 'Paket sorteras i stora terminaler med band och skannrar – streckkoden avgör vart det åker.' },
        { id: 'sista', n: 'Sista biten', e: '🔐', o: 4, desc: 'Paketskåp, ombud eller hemleverans – den dyraste delen av hela resan.', more: 'Sista kilometern står ofta för en stor del av hela fraktkostnaden. Paketskåp gör att budet kan lämna många paket på ett ställe.' },
        { id: 'retur', n: 'Returen', e: '↩️', o: 5, desc: 'Passade det inte? Varan skickas tillbaka samma väg – och kontrolleras igen.', more: 'Kläder har särskilt många returer. Returer kostar mycket och ger utsläpp – därför tar fler butiker nu betalt för dem.' },
      ],
      decoys: [
        { n: 'Gruvbrytning', e: '⛏️', why: 'Gruvor bryter malm – det är inget steg i hur ett paket når dig.', more: 'Malm som järn och koppar bryts i gruvor och blir till metaller.' },
        { n: 'Akutsjukvård', e: '🚑', why: 'Viktigt – men ingen del av näthandelns kedja.', more: 'Akutsjukvård tar hand om plötsliga sjukdomar och skador.' },
      ],
      actors: [
        { n: 'Zalando', b: 'butik', note: 'Tyskland – en av Europas största nätbutiker för kläder och skor.' },
        { n: 'Apotea', b: 'butik', note: 'Sverige – Sveriges största nätapotek.' },
        { n: 'Amazon', b: 'butik', note: 'USA – världens största nätbutik.' },
        { n: 'Klarna', b: 'betal', note: 'Sverige – faktura och delbetalning vid köp på nätet.' },
        { n: 'Swish', b: 'betal', note: 'Sverige – mobilbetalning som ägs av svenska banker.' },
        { n: 'Adyen', b: 'betal', note: 'Nederländerna – tar emot kortbetalningar åt stora nätbutiker.' },
        { n: 'DSV', b: 'lager', note: 'Danmark – en av världens största logistikföretag, med lager och transporter.' },
        { n: 'PostNord', b: 'frakt', note: 'Sverige/Danmark – posten, delas ut i hela Norden.' },
        { n: 'DHL', b: 'frakt', note: 'Tyskland – ett av världens största fraktbolag.' },
        { n: 'DB Schenker', b: 'frakt', note: 'Tyskland – landtransporter och logistik i hela Europa.' },
        { n: 'Bring', b: 'frakt', note: 'Norge – norska postens fraktbolag.' },
        { n: 'Budbee', b: 'sista', note: 'Sverige – hemleverans och paketskåp.' },
        { n: 'Instabox', b: 'sista', note: 'Sverige – paketskåp i butiker och på gator.' },
      ] },
  );
})();
