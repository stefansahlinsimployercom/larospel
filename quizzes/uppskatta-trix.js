// Matematiska tricks och tumregler (area 'trix'): capture-recapture, 72-regeln, stridsvagnsproblemet, Fermi m.m.
// Samma format som quizzes/uppskatta.js. Svaret är det tal tricket ger; poängen kommer från hur nära man gissar.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'uppskatta'); if (!t) return;
  const Q = (id, q, unit, answer, steps) => ({ id: 'trix-' + id, area: 'trix', q, unit, answer, steps, refs: [] });
  const bd = n => { let p = 1; for (let i = 0; i < n; i++) p *= (365 - i) / 365; return Math.round((1 - p) * 1000) / 10; };
  t.questions.push(
    // Capture-recapture
    Q('cr-sjo', 'I en sjö fångas och märks 50 fiskar som släpps tillbaka. Veckan efter fångas 40 fiskar, och 8 av dem är märkta. Hur många fiskar finns det ungefär i sjön?', 'fiskar', 50 * 40 / 8,
      ['Fånga-märk-fånga: andelen märkta i andra fångsten är lika stor som andelen märkta i hela sjön', 'Märkta / totalt = 8 / 40 = 1/5, alltså är 50 märkta en femtedel av alla', 'Totalt ≈ 50 · 40 / 8 = 250 fiskar']),
    Q('cr-radjur', 'Skogsvaktare märker 120 rådjur. Senare ser de 90 rådjur och 6 av dem är märkta. Hur stor är stammen ungefär?', 'rådjur', 120 * 90 / 6,
      ['Lincoln–Petersen: N ≈ märkta · andra urvalet / märkta i andra urvalet', '6 av 90 märkta = 1 av 15', '120 · 15 = 1 800 rådjur']),
    Q('cr-insekter', 'Du märker 30 skalbaggar. I nästa omgång fångar du 60 skalbaggar och 12 är märkta. Hur många skalbaggar finns i området?', 'skalbaggar', 30 * 60 / 12,
      ['Andel märkta i urvalet är 12 / 60 = 20 %', '30 märkta motsvarar alltså 20 % av alla', '30 / 0,2 = 150 skalbaggar']),
    // 72-regeln
    Q('72-6', 'Du sparar pengar med 6 % ränta per år. Ungefär hur många år tar det innan beloppet har fördubblats?', 'år', 72 / 6,
      ['72-regeln: fördubblingstid i år ≈ 72 / räntan i procent', '72 / 6', '≈ 12 år']),
    Q('72-9', 'Ett aktieindex växer med i snitt 9 % per år. Hur många år tar det ungefär att fördubbla värdet?', 'år', 72 / 9,
      ['72-regeln: år ≈ 72 / procent', '72 / 9 = 8', 'Fördubbling på ≈ 8 år, fyrdubbling på ≈ 16 år']),
    Q('72-ranta', 'Ett sparande fördubblas på ungefär 18 år. Vilken årlig ränta i procent motsvarar det?', '%', 72 / 18,
      ['72-regeln kan vändas: procent ≈ 72 / år', '72 / 18', '≈ 4 % per år']),
    // Tyska stridsvagnsproblemet
    Q('tank-4', 'Fyra tillverkade stridsvagnar har serienumren 14, 27, 33 och 60. Använd stridsvagnsproblemets formel N ≈ max · (1 + 1/k) − 1 för att skatta hur många vagnar som tillverkats totalt.', 'vagnar', 60 * (1 + 1 / 4) - 1,
      ['Under andra världskriget skattade de allierade tyskarnas produktion från serienummer på erövrade vagnar', 'Största numret = 60, antal observerade k = 4, så N ≈ 60 · (1 + 1/4) − 1', '60 · 1,25 − 1 = 74 vagnar']),
    Q('tank-5', 'Du hittar fem lottnummer i en hög: 19, 42, 77, 100 och 56. Lotterna är numrerade 1 till N. Skatta N med N ≈ största · (1 + 1/k) − 1.', 'lotter', 100 * (1 + 1 / 5) - 1,
      ['Största värdet är 100 och du har k = 5 stickprov', 'Genomsnittligt glapp mellan observerade tal är ungefär max / k, så vi lägger till ett glapp ovanför maxvärdet', '100 · 1,2 − 1 = 119']),
    Q('tank-10', 'Tio slumpvis dragna biljettnummer har högsta numret 200. Hur många biljetter finns det ungefär enligt stridsvagnsformeln?', 'biljetter', 200 * (1 + 1 / 10) - 1,
      ['Formel: N ≈ max · (1 + 1/k) − 1', 'k = 10 ger faktorn 1,1', '200 · 1,1 − 1 = 219']),
    // Födelsedagsparadoxen
    Q('bd-23', 'Hur stor är sannolikheten i procent att minst två av 23 slumpvis valda personer fyller år samma dag?', '%', bd(23),
      ['Räkna motsatsen: att alla har olika födelsedag. 1 · 364/365 · 363/365 · ... för 23 personer', 'Det finns 253 par (23 · 22 / 2) som kan råka matcha', 'Sannolikheten blir ≈ 51 % – över hälften redan vid 23 personer']),
    Q('bd-40', 'En skolklass har 40 elever. Hur stor är sannolikheten i procent att minst två fyller år samma dag?', '%', bd(40),
      ['Med n personer finns n(n−1)/2 par – för 40 personer 780 par', 'Sannolikheten att ingen matchar blir liten', 'Sannolikheten att minst två matchar ≈ 89 %']),
    Q('bd-10', 'Du är på en middag med 10 personer. Hur stor är sannolikheten i procent att två av er fyller år samma dag?', '%', bd(10),
      ['Antal par = 10 · 9 / 2 = 45', 'Varje par matchar med chans 1/365, så ungefär 45/365 ≈ 12 %', 'Exakt beräkning ger ≈ 12 %']),
    // Fermi
    Q('fermi-pianon', 'Sverige har 10 miljoner invånare och ungefär 2,5 personer per hushåll. Vart 20:e hushåll har ett piano som stäms en gång per år. En pianostämmare hinner 4 stämningar per dag och arbetar 200 dagar per år. Hur många pianostämmare behövs?', 'st', 10e6 / 2.5 / 20 / (4 * 200),
      ['Fermi-uppskattning: dela upp problemet i steg som går att räkna', 'Hushåll: 10 miljoner / 2,5 = 4 miljoner. Pianon: 4 miljoner / 20 = 200 000', 'En stämmare hinner 4 · 200 = 800 per år, så 200 000 / 800 = 250 stämmare']),
    Q('fermi-liv', 'Hur många sekunder är 80 år? Tumregel: ett år är ungefär π · 10⁷ sekunder (≈ 31,5 miljoner).', 'sekunder', 80 * 365 * 86400,
      ['Ett år = 365 · 24 · 60 · 60 ≈ 31,5 miljoner sekunder ≈ π · 10⁷', '80 · 31,5 miljoner', '≈ 2,5 miljarder sekunder']),
    Q('fermi-hjarta', 'Ett hjärta slår i genomsnitt 70 gånger per minut. Hur många hjärtslag blir det på 80 år?', 'slag', 70 * 60 * 24 * 365 * 80,
      ['Hjärtslag per dag = 70 · 60 · 24 ≈ 100 000', 'Per år ≈ 100 000 · 365 ≈ 37 miljoner', '80 år ≈ 37 miljoner · 80 ≈ 2,9 miljarder slag']),
    Q('fermi-vatten', 'Sverige har 10 miljoner invånare. Om var och en dricker 1,5 liter vatten per dag, hur många liter dricker hela landet på ett år?', 'liter', 10e6 * 1.5 * 365,
      ['Fermi: gör avrundade steg', 'Per dag: 10 miljoner · 1,5 = 15 miljoner liter', 'Per år: 15 miljoner · 365 ≈ 5,5 miljarder liter']),
    // Handskakningar
    Q('hand-12', 'Tolv personer ska hälsa på varandra med handslag, alla med alla en gång. Hur många handslag blir det?', 'handslag', 12 * 11 / 2,
      ['Varje person skakar hand med n−1 andra, men varje handslag räknas då två gånger', 'Formel: n(n−1)/2', '12 · 11 / 2 = 66 handslag']),
    Q('hand-20', 'I en serie möter 20 lag varandra en gång var. Hur många matcher spelas?', 'matcher', 20 * 19 / 2,
      ['Antal par bland n lag = n(n−1)/2', '20 · 19 = 380', '380 / 2 = 190 matcher']),
    Q('hand-30', 'En klass på 30 elever ska skicka ett brev mellan varenda par av elever, ett brev per par. Hur många brev?', 'brev', 30 * 29 / 2,
      ['Antal par = n(n−1)/2', '30 · 29 = 870', '870 / 2 = 435 brev']),
    // Gauss
    Q('gauss-100', 'Vad är summan 1 + 2 + 3 + ... + 100?', '(tal)', 5050,
      ['Gauss trick: para ihop första och sista talet: 1 + 100 = 101, 2 + 99 = 101 osv.', 'Det blir 50 par med summan 101', '50 · 101 = 5 050 (formel: n(n+1)/2)']),
    Q('gauss-365', 'Om du sparar 1 kr första dagen, 2 kr andra dagen, 3 kr tredje dagen och så vidare i 365 dagar, hur många kronor har du sparat totalt?', 'kr', 365 * 366 / 2,
      ['Summa 1..n = n(n+1)/2', '365 · 366 / 2 = 365 · 183', '≈ 66 795 kr']),
    Q('gauss-200', 'Vad blir 1 + 2 + 3 + ... + 200?', '(tal)', 200 * 201 / 2,
      ['Gauss: antal termer gånger (första + sista) delat med två', '200 · 201 / 2', '100 · 201 = 20 100']),
    // Kvadrering av tal som slutar på 5
    Q('kvad-35', 'Räkna ut 35 · 35 med tricket för tal som slutar på 5.', '(tal)', 35 * 35,
      ['Trick: ta tiotalssiffran och multiplicera med nästa tal, sätt sedan 25 efter', 'Tiotal 3: 3 · 4 = 12', 'Sätt 25 efter: 1 225']),
    Q('kvad-75', 'Hur mycket är 75²? Använd tricket för tal som slutar på 5.', '(tal)', 75 * 75,
      ['Tiotalssiffran 7 gånger 7 + 1 = 8 ger 56', 'Sätt 25 efter', '5 625']),
    Q('kvad-115', 'Hur mycket är 115²? Tricket: (tiotal) · (tiotal + 1), sedan 25 efter.', '(tal)', 115 * 115,
      ['Talet utan slutsiffran 5 är 11', '11 · 12 = 132', 'Sätt 25 efter: 13 225']),
    // Multiplikation med 11
    Q('elva-43', 'Räkna ut 43 · 11 med 11-tricket.', '(tal)', 43 * 11,
      ['Trick: skriv talets siffror med deras summa emellan', '4 och 3 har summan 7', '4 7 3 = 473']),
    Q('elva-67', 'Hur mycket är 67 · 11? Tricket: siffrorna med summan emellan, och minnessiffra om summan blir 10 eller mer.', '(tal)', 67 * 11,
      ['6 + 7 = 13: skriv 3 emellan och lägg minnessiffran 1 på sexan', '6 + 1 = 7, sedan 3, sedan 7', '737']),
    Q('elva-85', 'Hur mycket är 85 · 11?', '(tal)', 85 * 11,
      ['Siffrorna 8 och 5 har summan 13', 'Mitten blir 3 och 1 går som minnessiffra till 8 → 9', '9 3 5 = 935']),
    // 9-tricket
    Q('nio-rest', 'Vilken rest får du om 7 482 delas med 9? Använd siffersumman.', '(tal)', 3,
      ['Ett tal har samma rest vid delning med 9 som dess siffersumma', 'Siffersumman: 7 + 4 + 8 + 2 = 21, och 2 + 1 = 3', 'Resten är 3']),
    Q('nio-rest2', 'Vilken rest får du om 98 765 delas med 9?', '(tal)', 8,
      ['Räkna siffersumman, upprepa tills ett ensiffrigt tal återstår', '9 + 8 + 7 + 6 + 5 = 35, och 3 + 5 = 8', 'Resten är 8']),
    Q('nio-saknad', 'Talet 47?3 ska vara delbart med 9. Vilken siffra ska stå istället för frågetecknet?', '(tal)', 4,
      ['Ett tal är delbart med 9 om siffersumman är delbar med 9', '4 + 7 + 3 = 14, och nästa 9-tal är 18', '18 − 14 = 4']),
    // Procent-växling
    Q('proc-vaxla', 'Räkna i huvudet: hur mycket är 8 % av 50? Tips: x % av y är lika med y % av x.', '(tal)', 4,
      ['Trick: x % av y = y % av x – byt plats så det blir lättare', '8 % av 50 = 50 % av 8', 'Hälften av 8 = 4']),
    Q('proc-vaxla2', 'Hur mycket är 35 % av 20?', '(tal)', 7,
      ['Byt plats: 35 % av 20 = 20 % av 35', '20 % är en femtedel', '35 / 5 = 7']),
    // Dricks och rabatt
    Q('dricks-15', 'Notan blir 360 kr. Hur mycket är 15 % dricks? Tips: räkna 10 % och lägg till hälften av det.', 'kr', 360 * 0.15,
      ['10 % av 360 = 36 (flytta decimalkomma)', '5 % är hälften: 18', '36 + 18 = 54 kr']),
    Q('rabatt-30', 'En jacka kostar 800 kr och är 30 % rabatterad. Vad kostar den efter rabatt?', 'kr', 800 * 0.7,
      ['Räkna 10 % först: 80 kr', '30 % = 3 · 80 = 240 kr rabatt', '800 − 240 = 560 kr']),
    Q('rabatt-20', 'Skor kostar 1 250 kr. Hur mycket sparar du på 20 % rabatt?', 'kr', 250,
      ['20 % är en femtedel', '1 250 / 5', '250 kr']),
    // Ränta på ränta
    Q('ranta-1000', 'Du sätter in 1 000 kr till 10 % ränta per år med ränta på ränta. Hur mycket har du efter 2 år?', 'kr', 1210,
      ['Varje år multipliceras beloppet med 1,10', '1 000 · 1,1 = 1 100, sedan 1 100 · 1,1 = 1 210', '1 210 kr (inte 1 200 – räntan får ränta)']),
    Q('ranta-20000', 'Du sätter in 20 000 kr till 10 % ränta per år. Hur mycket har du efter 3 år?', 'kr', 20000 * 1.1 ** 3,
      ['(1 + r)^n = 1,1³', '1,1 · 1,1 = 1,21 och 1,21 · 1,1 = 1,331', '20 000 · 1,331 = 26 620 kr']),
    Q('ranta-5000', 'Du sätter in 5 000 kr till 4 % ränta per år. Hur mycket har du efter 2 år?', 'kr', 5000 * 1.04 ** 2,
      ['Faktor per år: 1,04', '1,04² = 1,0816', '5 000 · 1,0816 = 5 408 kr']),
    // Regeln om 3
    Q('tre-300', 'Ett nytt läkemedel har testats på 300 personer utan en enda biverkning. Enligt regeln om 3 är den övre gränsen för risken ≈ 3 / n. Hur många procent är det?', '%', 3 / 300 * 100,
      ['Om en händelse inte inträffat i n försök är risken med 95 % säkerhet högst ≈ 3/n', '3 / 300 = 0,01', 'Övre gräns ≈ 1 %']),
    Q('tre-60', 'En flygplansdel har testats 60 gånger utan haveri. Vilken övre gräns (i procent) för haverisannolikhet ger regeln om 3?', '%', 3 / 60 * 100,
      ['Regeln om 3: övre gräns ≈ 3 / n', '3 / 60 = 0,05', '5 %']),
    Q('tre-1000', 'En vaccinstudie med 1 000 deltagare gav inga allvarliga biverkningar. Övre gräns enligt regeln om 3, i procent?', '%', 3 / 1000 * 100,
      ['Övre gräns ≈ 3 / n', '3 / 1 000 = 0,003', '0,3 %']),
    // Kvadratrot (Newton)
    Q('rot-50', 'Hitta √50 med Newtons metod: gissa 7, ta medelvärdet av gissningen och 50 / gissningen. Vad får du?', '(tal)', Math.round((7 + 50 / 7) / 2 * 100) / 100,
      ['Babyloniska metoden: ny gissning = (g + x/g) / 2', '50 / 7 ≈ 7,14, medelvärdet av 7 och 7,14', '≈ 7,07 (rätta svaret är 7,071)']),
    Q('rot-200', 'Uppskatta √200 med Newtons metod: starta med gissningen 14 och räkna (g + 200 / g) / 2.', '(tal)', Math.round((14 + 200 / 14) / 2 * 100) / 100,
      ['200 / 14 ≈ 14,29', 'Medelvärde av 14 och 14,29', '≈ 14,14']),
    Q('rot-90', 'Uppskatta √90: starta med 9,5 och använd (g + 90 / g) / 2.', '(tal)', Math.round((9.5 + 90 / 9.5) / 2 * 100) / 100,
      ['90 / 9,5 ≈ 9,47', 'Medelvärde av 9,5 och 9,47', '≈ 9,49 (rätta svaret är 9,487)']),
    // Antal siffror / log10
    Q('log-2-100', 'Hur många siffror har talet 2^100? Tips: 2^10 = 1 024 ≈ 1 000.', 'siffror', 31,
      ['2^10 ≈ 10³, så 2^100 = (2^10)^10 ≈ 10^30', 'Exakt: 2^100 ≈ 1,27 · 10^30', 'Ett tal på formen a · 10^k har k + 1 siffror, alltså 31']),
    Q('log-2-64', 'Hur många siffror har 2^64? Tips: 2^10 ≈ 10³.', 'siffror', 20,
      ['2^64 = 2^4 · 2^60 ≈ 16 · 10^18', '= 1,6 · 10^19', 'Det blir 20 siffror']),
    Q('log-3-20', 'Hur många siffror har 3^20? Använd log10(3) ≈ 0,477.', 'siffror', 10,
      ['Antal siffror = avrundat uppåt (n · log10 av talet), här heltalsdel + 1', '20 · 0,477 = 9,54', 'Heltalsdel 9, plus 1 = 10 siffror (3^20 ≈ 3,5 miljarder)']),
    // km <-> miles
    Q('miles-fib', 'En skylt säger 50 miles per timme. Omvandla till km/h med faktor 1,6.', 'km/h', 50 * 1.6,
      ['1 mile ≈ 1,6 km (Fibonaccitumregel: 5 miles ≈ 8 km, 8 miles ≈ 13 km)', '50 · 1,6', '≈ 80 km/h']),
    Q('miles-100', 'Ett maraton är 42 km. Ungefär hur många miles är det? Dela med 1,6.', 'miles', 42 / 1.6,
      ['För km till miles: dela med 1,6, eller multiplicera med 0,6', '42 / 1,6 ≈ 26', '≈ 26 miles']),
    Q('miles-130', 'En bil kör 130 km/h. Ungefär hur många miles per timme är det?', 'mph', 130 / 1.6,
      ['Dela med 1,6, eller ta 60 % av talet', '130 / 1,6', '≈ 81 mph']),
    // Vikt/volym
    Q('vikt-pool', 'En pool är 5 m lång, 4 m bred och 1,5 m djup och fylls helt med vatten. Hur många kilo väger vattnet? (1 m³ vatten = 1 000 kg)', 'kg', 5 * 4 * 1.5 * 1000,
      ['1 liter vatten = 1 kg, så 1 m³ (1 000 liter) = 1 000 kg', 'Volym 5 · 4 · 1,5 = 30 m³', '30 · 1 000 = 30 000 kg']),
    Q('vikt-akvarium', 'Ett akvarium är 60 cm långt, 30 cm brett och 40 cm högt och fylls helt med vatten. Hur många kilo väger vattnet? (1 liter = 1 000 cm³)', 'kg', 60 * 30 * 40 / 1000,
      ['Volym: 60 · 30 · 40 = 72 000 cm³', '1 000 cm³ = 1 liter, alltså 72 liter', '1 liter väger 1 kg, så 72 kg']),
    Q('vikt-kub', 'En kub med 20 cm sida fylls med vatten. Hur många kilo väger vattnet?', 'kg', 8,
      ['Volym: 20 · 20 · 20 = 8 000 cm³', '8 000 cm³ = 8 liter', '1 liter = 1 kg, så 8 kg']),
    // Halveringstid
    Q('halv-koffein', 'Koffein har halveringstid ungefär 5 timmar. Du dricker kaffe med 200 mg koffein. Hur mycket finns kvar i kroppen efter 15 timmar?', 'mg', 200 / 8,
      ['15 timmar = 3 halveringstider', 'Varje halveringstid delar mängden med 2: 200 → 100 → 50 → 25', '25 mg']),
    Q('halv-bq', 'Ett prov har aktiviteten 640 Bq och halveringstiden 3 dagar. Vilken aktivitet har det efter 15 dagar?', 'Bq', 640 / 32,
      ['15 / 3 = 5 halveringstider', '640 / 2^5 = 640 / 32', '20 Bq']),
    Q('halv-c14', 'Kol-14 har halveringstiden 5 730 år. Efter hur många år är bara 1/8 kvar?', 'år', 3 * 5730,
      ['1/8 = (1/2)³, alltså tre halveringstider', '3 · 5 730', '17 190 år']),
    // Väntevärde
    Q('ev-tarning', 'Du kastar en vanlig tärning och får lika många kronor som antalet ögon. Hur många kronor får du i genomsnitt per kast?', 'kr', 3.5,
      ['Väntevärde = summan av (utfall · sannolikhet)', '(1 + 2 + 3 + 4 + 5 + 6) / 6 = 21 / 6', '3,5 kr']),
    Q('ev-mynt', 'Du slår slant: krona ger 30 kr, klave kostar dig 10 kr. Hur många kronor förväntar du dig i vinst per spel?', 'kr', 0.5 * 30 - 0.5 * 10,
      ['Väntevärde = 0,5 · 30 + 0,5 · (−10)', '15 − 5', '10 kr per spel']),
    Q('ev-lotteri', 'En lott ger 1 chans på 2 000 att vinna 50 000 kr, annars ingenting. Vad är lottens förväntade utbetalning i kr?', 'kr', 50000 / 2000,
      ['Väntevärde = sannolikhet · vinst', '50 000 / 2 000', '25 kr (om lotten kostar mer än så förlorar du i snitt)']),
    // Bayes
    Q('bayes-sjuk', 'En sjukdom drabbar 2 % av befolkningen. Testet hittar 90 % av de sjuka men ger även positivt för 5 % av de friska. Hur många procent av dem med positivt test är verkligen sjuka? Tänk 1 000 personer.', '%', 18 / (18 + 49) * 100,
      ['Naturliga frekvenser: tänk 1 000 personer. 20 är sjuka, 980 är friska', '90 % av 20 = 18 sanna positiva. 5 % av 980 = 49 falska positiva', '18 / (18 + 49) = 18 / 67 ≈ 27 %']),
    Q('bayes-drog', 'En av 200 använder narkotika. Ett test hittar alla användare men ger också positivt för 2 % av dem som inte använder. Hur många procent av de positiva är verkligen användare? Tänk 10 000 personer.', '%', 50 / (50 + 199) * 100,
      ['10 000 personer: 50 användare (0,5 %) och 9 950 icke-användare', 'Positiva: 50 sanna + 2 % av 9 950 = 199 falska', '50 / 249 ≈ 20 %']),
    Q('bayes-taxi', 'I en stad är 85 % av taxibilarna gröna och 15 % blå. Ett vittne tror att bilen var blå och har rätt i 80 % av fallen (både för blå och gröna). Hur många procent är sannolikheten att bilen verkligen var blå? Tänk 100 bilar.', '%', 12 / (12 + 17) * 100,
      ['100 bilar: 15 blå och 85 gröna', 'Vittnet säger blå för 80 % av de blå = 12 och 20 % av de gröna = 17', '12 / (12 + 17) = 12 / 29 ≈ 41 % – grundfrekvensen spelar stor roll']),
    // Benford
    Q('benford-1', 'Enligt Benfords lag börjar många tal i naturliga datamängder (t.ex. befolkning, räkenskaper) med siffran 1. Hur stor andel i procent?', '%', 30.1,
      ['Benfords lag: andelen som börjar på siffran d är log10(1 + 1/d)', 'För d = 1: log10(2) ≈ 0,301', '≈ 30 %']),
    Q('benford-9', 'Hur stor andel av tal i naturliga datamängder börjar enligt Benfords lag på siffran 9?', '%', 4.6,
      ['Andel = log10(1 + 1/d)', 'd = 9: log10(10/9) = 1 − 2 · log10(3) ≈ 1 − 0,954 = 0,046', '≈ 4,6 %']),
    Q('benford-12', 'Hur många procent av talen börjar enligt Benfords lag på siffran 1 eller 2? (siffran 1 ≈ 30 %, siffran 2 ≈ 17,6 %)', '%', 47.7,
      ['Andelen för 1 eller 2 är log10(3) eftersom log10(2/1) + log10(3/2) = log10(3)', 'log10(3) ≈ 0,477', '≈ 48 %'])
  );
})();
