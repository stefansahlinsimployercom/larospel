// Samhälle, påfyllning:
//  • Stålmannen: två "halvbra" alternativ per fråga (q: 'halv') – rimliga argument som saknar något: belägg, mekanism
//    eller svar på motsidans starkaste invändning. Då blir det svårare än att bara sålla bort de fåniga.
//  • Fakta/modell/värdering: definition i rutan "ⓘ Vad betyder korgarna?" (basket.def i sort.js).
//  • Labyrinten: personer med liknande värderingar per idétradition (historiska och påhittade – en lekfull förenkling).
(() => {
  const s = (window.TRACKS || []).find(t => t.id === 'samhalle'); if (!s) return;
  const H = (t, why) => ({ t, q: 'halv', why });
  const ADD = {
    bananskatt: [
      [H('Skatter på saker som orsakar skador används på många håll, till exempel på tobak.', 'Halvbra: en relevant jämförelse, men den visar inte att det fungerar för just bananskal.'),
       H('Halkolyckorna kostar vården pengar varje år.', 'Halvbra: pekar på problemet men förklarar inte hur skatten löser det.')],
      [H('Folk kommer att handla bananer på grannplaneten i stället.', 'Halvbra: en rimlig risk, men hur stor den är vet vi inte – och den säger inget om vem som drabbas.'),
       H('Det finns andra saker än bananskal som orsakar halkolyckor.', 'Halvbra: sant, men det betyder inte att bananolyckorna är oviktiga.')],
      [H('Hur många halkolyckor som beror på bananskal.', 'Halvbra: en viktig del, men frågan om vem som får betala saknas.'),
       H('Hur mycket pengar skatten skulle ge staten.', 'Halvbra: intressant, men avgör inte om skatten minskar olyckorna.')],
    ],
    hjalm: [
      [H('Läkarna i Zorbia rekommenderar hjälm.', 'Halvbra: expertstöd väger, men förklarar inte varför det behövs en lag i stället för ett råd.'),
       H('Andra länder har hjälmlag och färre skallskador.', 'Halvbra: ett tecken, men skillnaden kan ha andra orsaker.')],
      [H('Polisen har viktigare saker att göra än att kontrollera hjälmar.', 'Halvbra: ett praktiskt argument, men säger inget om skadorna.'),
       H('De flesta som rider har redan hjälm.', 'Halvbra: kan stämma, men då kostar lagen också lite – det talar åt båda hållen.')],
      [H('Hur många som redan använder hjälm.', 'Halvbra: en del av bilden, men inte hur lagen påverkar ridandet.'),
       H('Hur mycket en skallskada kostar vården.', 'Halvbra: viktigt, men utan att veta hur många skador lagen förhindrar avgör det inget.')],
    ],
    robot: [
      [H('Andra länder använder redan robotar och kan sälja billigare bananer.', 'Halvbra: konkurrens är ett skäl, men argumentet säger inget om vad som händer med plockarna.'),
       H('Robotarna gör färre misstag än människor.', 'Halvbra: kanske, men frågan gäller också jobb och omställning.')],
      [H('Många bananplockare är äldre och har svårt att byta yrke.', 'Halvbra: ett viktigt skäl, men utan förslag på vad som ska göras.'),
       H('Det är oklart hur bra robotarna egentligen är.', 'Halvbra: en rimlig osäkerhet, men den talar mer för att testa än för stöd.')],
    ],
    fyradagar: [
      [H('Folk mår bättre när de är mer lediga.', 'Halvbra: troligt, men visar inte att det går att behålla samma lön.'),
       H('Några företag har infört det och är nöjda.', 'Halvbra: ett tecken, men nöjda företag kan vara de som passar bäst för det.')],
      [H('Det blir dyrare för företagen.', 'Halvbra: kan stämma, men inte för alla jobb – argumentet blir starkare med exempel.'),
       H('Alla jobb är inte likadana.', 'Halvbra: sant, men det behöver förklaras vad skillnaden betyder.')],
      [H('Hur nöjda de anställda var i försöken.', 'Halvbra: viktigt, men säger inte om lika mycket blev gjort.'),
       H('Hur mycket det kostar att anställa fler.', 'Halvbra: en del av svaret, men bara för vissa yrken.')],
    ],
    mobilforbud: [
      [H('Många lärare upplever att det blir lugnare utan mobiler.', 'Halvbra: erfarenheter väger, men det är inte samma sak som mätta resultat.'),
       H('Barn använder mobilen för mycket på fritiden.', 'Halvbra: kanske sant, men gäller fritiden – inte varför förbudet ska gälla i skolan.')],
      [H('Elever kan behöva nå sina föräldrar.', 'Halvbra: ett verkligt behov, men det går att lösa utan att mobilen är framme hela dagen.'),
       H('Ett förbud är svårt att kontrollera.', 'Halvbra: ett praktiskt problem, men inget skäl mot själva idén.')],
      [H('Vad eleverna själva tycker om förbudet.', 'Halvbra: viktigt för hur det fungerar, men avgör inte effekten.'),
       H('Hur mycket tid elever lägger på mobilen under lektionerna.', 'Halvbra: en del av problemet, men inte om förbudet hjälper.')],
    ],
    sockerskatt: [
      [H('Socker ökar risken för karies och diabetes.', 'Halvbra: sant, men förklarar inte att just en skatt ändrar vad folk äter.'),
       H('Andra länder har sockerskatt.', 'Halvbra: ett tecken, men säger inget om resultatet där.')],
      [H('Folk ska få bestämma själva vad de äter.', 'Halvbra: en viktig princip, men den bemöter inte argumentet om effekterna.'),
       H('Det blir krångligt att avgöra vad som ska beskattas.', 'Halvbra: ett praktiskt problem som går att lösa.')],
      [H('Hur mycket socker zorbierna äter i dag.', 'Halvbra: bakgrund, men säger inte om skatten hjälper.'),
       H('Om tillverkarna sänkte sockerhalten i länderna som provat.', 'Halvbra: en del av svaret – men ändrade folk vad de åt?')],
    ],
  };
  s.issues.forEach(is => (ADD[is.id] || []).forEach((extra, k) => { if (is.qs[k]) is.qs[k].opts.push(...extra); }));

  // Fakta / modell / värdering – definitioner
  const fmv = s.sets.find(x => x.id === 'fmv');
  if (fmv) {
    fmv.defTitle = 'Vad är skillnaden? (läs först om du är ny)';
    fmv.defOpen = true;
    const D = {
      fakta: ['Ett påstående som går att kontrollera med mätningar, räkning eller källor. Det kan vara sant eller falskt – men det går att ta reda på. Exempel: "Zorbia har tre miljoner invånare."', 'statistik, nyheter och faktarutor'],
      modell: ['En förutsägelse eller förklaring om orsak och verkan: "om A så B". Den bygger på antaganden och kan vara mer eller mindre säker – men den går att pröva mot verkligheten. Ledord: kommer att, leder till, beror på.', 'prognoser, ekonomi, klimat- och befolkningsberäkningar'],
      varde: ['Ett påstående om vad som är viktigt, bra, rättvist eller rätt. Ingen mätning kan avgöra det – där kan kloka människor tycka olika. Ledord: bör, ska, viktigare, orättvist, värt.', 'debattartiklar, partiprogram och diskussioner vid middagsbordet'],
    };
    fmv.baskets.forEach(b => { const d = D[b.id]; if (d) [b.def, b.where] = d; });
  }

  // Labyrinten: personer med liknande värderingar (historiska och påhittade, inga nu levande politiker)
  const P = {
    'Liberalism': [['John Stuart Mill', 'brittisk filosof (1806–1873) som skrev Om friheten'], ['Pippi Långstrump', 'påhittad – bestämmer själv över sitt liv']],
    'Socialdemokrati och socialism': [['Tage Erlander', 'svensk statsminister 1946–1969, byggde ut välfärden'], ['Robin Hood', 'påhittad – tar från de rika och ger till de fattiga']],
    'Konservatism': [['Edmund Burke', 'irländsk-brittisk tänkare (1729–1797), konservatismens fader'], ['Hobbitarna i Fylke', 'påhittade – vill att allt ska vara som det alltid har varit']],
    'Grön ideologi': [['Rachel Carson', 'amerikansk biolog (1907–1964) som skrev Tyst vår'], ['Loraxen', 'påhittad – "talar för träden" i Dr. Seuss bok']],
    'Libertarianism': [['Robert Nozick', 'amerikansk filosof (1938–2002) som ville ha en minimal stat'], ['Ron Swanson', 'påhittad – tv-seriefigur som helst ser att staten lämnar honom ifred']],
  };
  s.maze.ideas.forEach(id => { if (P[id.n]) id.people = P[id.n]; });
})();
