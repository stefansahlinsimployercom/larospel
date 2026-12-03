// Fler fulknep (läggs till i spåret 'fulknep'). Allt i påhittade världar – Zorbia, Snigelligan, fruktråden – så att bara knepet syns.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'fulknep'); if (!t) return;
  const S = id => t.sets.find(s => s.id === id);
  const kl = S('klassiska'), lo = S('lomska');
  if (kl) kl.items.push(
    { n: '"Fruktrådet vill ha fler cykelbanor. Så de hatar alltså bilister."', e: '🚲', b: 'halm', why: 'Halmgubbe: att vilja ha cykelbanor är inte samma sak som att hata bilister.' },
    { n: '"Min motståndare vill låta sniglarna vila en dag i veckan. Han tycker uppenbarligen att sniglar inte ska jobba alls!"', e: '🐌', b: 'halm', why: 'Halmgubbe: en liten förändring görs om till en extrem ståndpunkt.' },
    { n: '"Ni säger att vår mangoskatt är för hög – men ni höjde ju päronskatten för tio år sedan!"', e: '🍐', b: 'what', why: 'Whataboutism: vad motparten gjort förr svarar inte på om mangoskatten är för hög.' },
    { n: '"Varför pratar alla om vår försenade bro? Grannlandet har ju inte ens en bro!"', e: '🌉', b: 'what', why: 'Whataboutism: att någon annan har det sämre förklarar inte förseningen.' },
    { n: '"Hon som föreslår nya skoltider var själv ofta sen till skolan. Lyssna inte på henne."', e: '⏰', b: 'person', why: 'Personangrepp: hennes egen skolgång säger inget om förslaget.' },
    { n: '"Han är ju bara en bonde – vad vet han om ekonomi?"', e: '👨‍🌾', b: 'person', why: 'Personangrepp: man avfärdar personen i stället för att granska vad han säger.' },
    { n: '"Antingen bygger vi en jättestor fruktbutik, eller så får ingen i Zorbia frukt alls."', e: '🛒', b: 'dilemma', why: 'Falskt dilemma: det finns fler lösningar, till exempel flera små butiker.' },
    { n: '"Vill du ha en säker snigelbana eller vill du att sniglarna ska ha roligt?"', e: '🐌', b: 'dilemma', why: 'Falskt dilemma: banan kan vara både säker och rolig.' },
    { n: '"Om vi tillåter mobiler på rasten kommer eleverna snart att sluta prata med varandra helt."', e: '📱', b: 'slope', why: 'Sluttande plan: ett litet steg påstås leda till en extrem följd utan bevis.' },
    { n: '"Ger vi bonusbananer i dag vill alla ha bonusbananer varje dag, och sedan går banken i konkurs."', e: '🍌', b: 'slope', why: 'Sluttande plan: kedjan av följder är inte visad.' },
    { n: '"Alla mina kompisar har slutat äta frukost – så frukost är uppenbarligen onödigt."', e: '🥣', b: 'massa', why: 'Alla gör det: att kompisarna gör något bevisar inte att det är bra.' },
    { n: '"Den här snigelsalvan är Zorbias mest sålda – den måste ju fungera."', e: '🧴', b: 'massa', why: 'Alla gör det: populär är inte samma sak som verksam.' },
  );
  if (lo) lo.items.push(
    { n: '"Lagen säger att man ska vara ärlig. Alltså är det olagligt att ljuga för sin snigel." (ärlig = i avtal, sedan = alltid)', e: '🔀', b: 'ekvi', why: 'Ord som byter betydelse: "ärlig" betyder en sak i lagen och en annan i slutsatsen.' },
    { n: '"Att sniglar behöver vatten är bara en teori – och teorier är ju bara gissningar." (teori = vetenskaplig förklaring)', e: '🔀', b: 'ekvi', why: 'Ord som byter betydelse: i vetenskapen är en teori en väl prövad förklaring, inte en gissning.' },
    { n: 'Först: "Fruktrådet ljuger om allt!" Ifrågasatt: "Jag sa bara att de inte berättar allt."', e: '🏰', b: 'motte', why: 'Motte-and-bailey: det stora påståendet byts mot ett litet när det kritiseras – och sedan tillbaka.' },
    { n: 'Först: "Bananer gör en dum!" Pressad: "Jag menade att man inte ska äta tjugo om dagen."', e: '🍌', b: 'motte', why: 'Motte-and-bailey: den svåra borgen överges för den lätta tills kritiken lagt sig.' },
    { n: '"Ingen kan säga exakt när ett barn blir vuxet – så det finns ingen skillnad på barn och vuxna."', e: '🧒', b: 'skagg', why: 'Skäggets paradox: att gränsen är luddig betyder inte att skillnaden saknas.' },
    { n: '"En banan till gör ingen fet. Alltså kan man äta hur många bananer som helst."', e: '🍌', b: 'skagg', why: 'Skäggets paradox: små steg kan tillsammans bli en stor skillnad.' },
    { n: '"Visa att snigelbanan är säker!" – Testet visar säker. – "Ja, men på vintern då?" – Säker. – "Men på natten?"', e: '🥅', b: 'mal', why: 'Flyttade målstolpar: kravet ändras varje gång det uppfylls.' },
    { n: '"Om fler än hundra skriver på, ändrar vi oss." – 200 skriver på. – "Vi menade tusen."', e: '🥅', b: 'mal', why: 'Flyttade målstolpar: målet flyttas när det nås.' },
    { n: '"En äkta frukthandlare säljer aldrig billigt." – "Min handlare gör det." – "Då är han ingen äkta frukthandlare."', e: '🍏', b: 'skotte', why: 'Ingen sann skotte: motexemplet definieras bort i stället för att tas på allvar.' },
    { n: '"Riktiga sniglar är aldrig rädda." – "Min snigel är rädd för fåglar." – "Då är det ingen riktig snigel."', e: '🐌', b: 'skotte', why: 'Ingen sann skotte: påståendet görs omöjligt att motbevisa.' },
    { n: '"Kolla de här tre nöjda kunderna!" (Tusen andra lämnade klagomål.)', e: '🍒', b: 'korsbar', why: 'Körsbärsplockning: bara de exempel som passar visas.' },
    { n: '"Vårt lag vann tre matcher i rad!" (Säsongen innan förlorade de tjugo.)', e: '🏆', b: 'korsbar', why: 'Körsbärsplockning: en kort bra period får representera helheten.' },
  );
  // Ny uppsättning: knep med auktoritet, känslor och orsaker
  t.sets.push({ id: 'retorik', speed: 0.35, name: 'Retoriska knep', icon: '🎙️', desc: 'Knep som lånar tyngd från något annat än själva argumentet: en auktoritet, en känsla eller en orsak som inte finns.',
    baskets: [
      { id: 'auktoritet', name: 'Falsk auktoritet', icon: '🎓' }, { id: 'kansla', name: 'Känsloappell', icon: '😢' }, { id: 'orsak', name: 'Falsk orsak', icon: '🔗' },
      { id: 'cirkel', name: 'Cirkelresonemang', icon: '🔄' }, { id: 'laddad', name: 'Laddad fråga', icon: '❓' }, { id: 'tradition', name: 'Det har alltid varit så', icon: '📜' },
    ],
    items: [
      { n: '"En känd fotbollsspelare säger att snigelsalva botar förkylning – då stämmer det."', e: '⚽', b: 'auktoritet', why: 'Falsk auktoritet: fotbollsspelaren är expert på fotboll, inte på medicin.' },
      { n: '"Min tandläkare säger att Zorbias ekonomi kommer att krascha."', e: '🦷', b: 'auktoritet', why: 'Falsk auktoritet: en expert inom ett område är inte automatiskt expert på ett annat.' },
      { n: '"Experter säger att mango är farligt." (Vilka experter? Det sägs aldrig.)', e: '🥭', b: 'auktoritet', why: 'Falsk auktoritet: anonyma "experter" går inte att granska.' },
      { n: '"Tänk på de stackars små sniglarna! Hur kan du rösta emot snigelbanan?"', e: '🐌', b: 'kansla', why: 'Känsloappell: medlidande ersätter argument om banan är bra.' },
      { n: '"Om du verkligen älskade din familj skulle du köpa vår fruktförsäkring."', e: '❤️', b: 'kansla', why: 'Känsloappell: kärleken till familjen används för att sälja – inte skäl.' },
      { n: '"Var rädd, var mycket rädd – utan vår mur kommer päronen att ta över!"', e: '😱', b: 'kansla', why: 'Känsloappell (rädsla): skräck i stället för fakta.' },
      { n: '"Jag bar mina turstrumpor och vi vann. Strumporna fungerar!"', e: '🧦', b: 'orsak', why: 'Falsk orsak: att något hände efter betyder inte att det hände på grund av.' },
      { n: '"Sedan nya borgmästaren kom har det regnat mer. Hon har förstört vädret."', e: '🌧️', b: 'orsak', why: 'Falsk orsak: samtidighet är inte orsak.' },
      { n: '"De som äter glass drunknar oftare – glass är farligt att äta!" (Båda ökar på sommaren.)', e: '🍦', b: 'orsak', why: 'Falsk orsak: en tredje faktor – värmen – ligger bakom båda.' },
      { n: '"Fruktboken är sann, för det står i fruktboken att den är sann."', e: '📖', b: 'cirkel', why: 'Cirkelresonemang: slutsatsen används som bevis för sig själv.' },
      { n: '"Han är pålitlig, för han säger att han aldrig ljuger."', e: '🤥', b: 'cirkel', why: 'Cirkelresonemang: man litar på honom för att han säger att man kan lita på honom.' },
      { n: '"Snigellagen är rättvis, eftersom allt som är lag är rättvist."', e: '⚖️', b: 'cirkel', why: 'Cirkelresonemang: det man ska bevisa finns redan i premissen.' },
      { n: '"Har du slutat fuska i snigelloppet?"', e: '❓', b: 'laddad', why: 'Laddad fråga: både ja och nej erkänner att du har fuskat.' },
      { n: '"Varför hatar du bananer så mycket?"', e: '🍌', b: 'laddad', why: 'Laddad fråga: frågan förutsätter något som inte är visat.' },
      { n: '"Hur länge tänker fruktrådet fortsätta slösa våra pengar?"', e: '💸', b: 'laddad', why: 'Laddad fråga: slöseriet tas för givet i stället för att visas.' },
      { n: '"Vi har alltid haft snigellopp på midsommar – därför ska vi fortsätta."', e: '📜', b: 'tradition', why: 'Det har alltid varit så: att något är gammalt gör det inte rätt.' },
      { n: '"Mormor tvättade aldrig frukten, och hon blev 90."', e: '👵', b: 'tradition', why: 'Det har alltid varit så (plus ett enda exempel): vanor bevisar inte att något är bra.' },
      { n: '"Zorbia har aldrig haft kvinnor i fruktrådet, varför ändra nu?"', e: '🏛️', b: 'tradition', why: 'Det har alltid varit så: tradition är inget skäl i sig.' },
    ] });
})();
