// Fulknep: "Debattaktik" – Gishgalopp (fler exempel) och Flera frågor i en (komplex fråga / ihopklumpning),
// plus tre lätt förväxlade knep (laddad fråga, rödsill, falskt dilemma) så att man övar på att skilja dem åt.
// Påhittade världar (Zorbia). Texterna är skrivna från minnet – inte källkontrollerade.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'fulknep'); if (!t) return;
  const mk = (id, name, icon, desc, rows) => ({
    id, speed: 0.35, name, icon, desc, defTitle: 'Vad betyder knepen? (definition och var de är vanliga)',
    baskets: rows.map(r => ({ id: r[0], name: r[1], icon: r[2], def: r[3], where: r[4] })),
    items: rows.flatMap(r => r[5].map(x => ({ n: x[0], e: r[2], b: r[0], why: x[1] }))),
  });
  const add = (...s) => s.forEach(x => { if (!t.sets.some(y => y.id === x.id)) t.sets.push(x); });

  add(mk('debattaktik', 'Debattaktik: överrumpling och ihopklumpning', '🏇', 'Knep som gör det svårt att svara: för många påståenden på en gång, eller många frågor som slagits ihop till en. Läs vad som sägs och avgör vilket knep det är.', [
    ['gish', 'Gishgalopp', '🏇', 'Många snabba påståenden på kort tid, så att motparten inte hinner bemöta dem. Det som lämnas obesvarat tolkas som att det stämmer. Det går mycket fortare att påstå något än att visa att det är fel.', 'debatter, poddar och kommentarsfält', [
      ['Brum radar upp tolv "fakta" om sniglar på tre minuter. Zinnia hinner svara på två, och Brum säger: "Hon svarade inte på resten – alltså har jag rätt!"', 'Gishgalopp: mängden påståenden är taktiken. Be att få ta ett i taget.'],
      ['I kommentarsfältet klistrar någon in en lång lista med länkar och siffror: "Bemöt allt här punkt för punkt, annars har jag vunnit."', 'Gishgalopp: det tar längre tid att granska listan än att skriva den.'],
      ['"Bananer är farliga, och skatten är för hög, och fruktrådet ljuger, och förra året, och i Mudd, och dessutom …" – femton påståenden på en minut.', 'Gishgalopp: så många påståenden att ingen hinner kontrollera något av dem.'],
      ['"Du hann inte svara på alla mina punkter, så de stämmer alla."', 'Gishgalopp: att man inte hinner bemöta allt bevisar inte att allt stämmer.']]],
    ['flera', 'Flera frågor i en', '🧳', 'Flera olika frågor (eller många olika saker) slås ihop till en enda fråga, så att ett ja eller nej ska gälla allt på en gång. Man tvingas godta delar man inte håller med om. Svaret är att dela upp frågan.', 'debatter, enkäter, utspel och folkomröstningar', [
      ['Folkomröstning i Zorbia: "Vill du ha en ny snigelbana, slopad bananskatt och nya gungor? Ja eller nej."', 'Flera frågor i en: tre olika frågor, ett enda ja eller nej.'],
      ['"Är fruktrådet inkompetent, korrupt och för dyrt? Svara ja eller nej!"', 'Flera frågor i en: rådet kan vara dyrt utan att vara korrupt. Dela upp frågorna.'],
      ['Enkät: "Tycker du att appen är snabb och billig?" Det finns bara ett svarsalternativ.', 'Flera frågor i en: snabb och billig är två olika saker.'],
      ['Debatten "Är teknik bra eller dåligt?" där allt från kärnvapen till tandborstar behandlas som en enda sak.', 'Flera frågor i en: ämnet är en mängd olika frågor som inte går att svara på med ett ord.'],
      ['"Är du för frihet, trygghet och lägre skatt – eller är du emot Zorbia?"', 'Flera frågor i en: olika saker (frihet, trygghet, skatt) buntas ihop, och att tacka nej gör dig "emot".'],
      ['"Ska vi bygga både skolan, vägen och badhuset i år? Det är ju samma fråga: vår framtid."', 'Flera frågor i en: tre beslut med olika kostnad och nytta presenteras som en fråga.']]],
    ['laddad', 'Laddad fråga', '❓', 'Frågan bygger på ett antagande som man inte kan svara på utan att samtidigt erkänna det. Skillnaden mot "Flera frågor i en": här gömmer sig ett påstående i frågan, inte flera frågor.', 'intervjuer, förhör och debatter', [
      ['"När ska Brum sluta ljuga för väljarna?"', 'Laddad fråga: att Brum ljuger tas för givet.'],
      ['"Varför är bananer så mycket nyttigare än äpplen?"', 'Laddad fråga: frågan förutsätter något som inte är visat.'],
      ['"Har du slutat fuska i snigelloppet?"', 'Laddad fråga: både ja och nej erkänner att du har fuskat.']]],
    ['rodsill', 'Rödsill', '🐟', 'En avledande detalj dras in för att ta bort uppmärksamheten från den egentliga frågan.', 'debatter och utfrågningar', [
      ['Fråga: "Varför ökade köerna?" Svar: "Vet du hur många nya cyklar vi köpt in?"', 'Rödsill: svaret byter ämne utan att bemöta frågan.'],
      ['När ordföranden pressas om pengarna börjar hon prata om hur trevligt festen var.', 'Rödsill: ett annat ämne dras in för att styra bort från det obekväma.'],
      ['"Visst, tåget var sent – men har du sett hur fina de nya stolarna är?"', 'Rödsill: stolarna har inget med förseningen att göra.']]],
    ['dilemma', 'Falskt dilemma', '⚖️', 'Man låtsas att det bara finns två alternativ när det finns fler.', 'politik och debatter', [
      ['"Antingen sänker vi skatten, eller så går Zorbia under."', 'Falskt dilemma: det finns fler vägar än två.'],
      ['"Du är antingen med oss eller mot oss."', 'Falskt dilemma: man kan vara neutral eller tycka något tredje.'],
      ['"Vi bygger snigelbanan nu, eller så får sniglarna aldrig någon bana alls."', 'Falskt dilemma: banan kan byggas senare eller i en annan form.']]],
  ]));
})();
