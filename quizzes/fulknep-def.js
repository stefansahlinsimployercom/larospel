// Fulknep: exakt definition och var knepet ofta dyker upp – visas i rutan "ⓘ Vad betyder knepen?" i varje fulknepsspel (sort.js, basket.def/where).
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'fulknep'); if (!t) return;
  const D = {
    halm: ['Man förvränger motpartens åsikt till en svagare eller mer extrem version och angriper den i stället för det som faktiskt sades.', 'debatter, kommentarsfält och vinklade rubriker'],
    what: ['Man bemöter kritik genom att peka på något motparten (eller någon annan) har gjort, i stället för att svara på själva kritiken.', 'debatter mellan partier och länder, gräl hemma'],
    person: ['Personangrepp (ad hominem): man angriper personens egenskaper, bakgrund eller motiv i stället för argumentet.', 'sociala medier och valrörelser'],
    dilemma: ['Man låtsas att det bara finns två möjligheter, fast det finns fler (eller en mellanväg).', 'kampanjer och säljargument ("köp nu eller missa allt")'],
    slope: ['Man påstår, utan belägg, att ett litet första steg oundvikligen leder till en lång kedja av allt värre följder.', 'debatter om nya regler, förbud och reformer'],
    massa: ['Något sägs vara sant eller rätt bara för att många tycker eller gör så (ad populum).', 'reklam, trender och "alla andra får ju"'],
    ekvi: ['Ett ord används i två olika betydelser i samma resonemang, så att slutsatsen ser ut att följa fast den inte gör (ekvivokation).', 'debatter om laddade ord som "frihet", "kultur" och "naturligt"'],
    motte: ['Man för fram en djärv åsikt (bailey). När den ifrågasätts drar man sig tillbaka till en självklar version som är lätt att försvara (motte) – och sedan tillbaka igen.', 'ideologiska diskussioner på nätet'],
    skagg: ['Eftersom det inte finns någon skarp gräns mellan två saker påstår man att det inte finns någon skillnad alls.', 'diskussioner om gränsvärden, åldersgränser och definitioner'],
    mal: ['När kravet uppfylls ändrar man kravet, så att man aldrig behöver ge sig.', 'långa diskussioner, förhandlingar och bevisföring'],
    skotte: ['När ett motexempel dyker upp definierar man om gruppen så att exemplet "inte räknas".', 'försvar av en grupp, idé eller ett lag'],
    korsbar: ['Man väljer bara ut de fakta och siffror som stöder ens sak och tiger om resten.', 'reklam, statistik i debatter och produkttester'],
    auktoritet: ['Man lutar sig mot någon som saknar kunskap i just den frågan, eller mot en titel i stället för mot belägg.', 'reklam med kändisar och "experter" utanför sitt område'],
    kansla: ['Man försöker övertyga med känslor – rädsla, medlidande, ilska – i stället för med skäl.', 'kampanjer, insamlingar och nyhetsrubriker'],
    orsak: ['Man påstår att A orsakade B bara för att B kom efter A, eller för att de brukar förekomma samtidigt.', 'hälsoråd, vidskepelse och statistik i media'],
    cirkel: ['Slutsatsen finns redan gömd i skälen: "det är sant eftersom det är sant".', 'slogans och trosfrågor'],
    laddad: ['Frågan bygger på ett antagande som man inte kan svara på utan att samtidigt erkänna det ("Har du slutat fuska?").', 'intervjuer, förhör och debatter'],
    tradition: ['Något sägs vara rätt bara för att det är gammalt eller invant.', 'diskussioner om förändringar på jobbet och i samhället'],
  };
  t.sets.forEach(s => {
    s.defTitle = 'Vad betyder knepen? (definition och var de är vanliga)';
    s.baskets.forEach(b => { const d = D[b.id]; if (d) [b.def, b.where] = d; });
  });
})();
