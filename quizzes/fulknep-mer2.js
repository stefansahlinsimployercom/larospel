// Ännu fler fulknep, mest lömska. Påhittade världar så att bara knepet syns.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'fulknep'); if (!t) return;
  const S = id => t.sets.find(s => s.id === id);
  const kl = S('klassiska'), lo = S('lomska');
  if (kl) kl.items.push(
    { n: '"Du vill att vi sparar på snigelparken? Då gillar du alltså inte natur."', e: '🌳', b: 'halm', why: 'Halmgubbe: att spara pengar är inte samma sak som att ogilla natur.' },
    { n: '"Du får inte kritisera vår bananskatt. Vad gjorde du själv med ditt lån 2014?"', e: '🍌', b: 'what', why: 'Whataboutism: det gamla lånet säger inget om skatten är bra.' },
    { n: '"Han har ju varit arbetslös – klart att hans råd om budgeten är värdelöst."', e: '💼', b: 'person', why: 'Personangrepp: rådet ska bedömas på sina argument, inte på hans historia.' },
    { n: '"Du är antingen med fruktrådet eller emot oss alla."', e: '⚔️', b: 'dilemma', why: 'Falskt dilemma: man kan vara delvis enig eller ha en tredje åsikt.' },
    { n: '"Börjar vi med gratis snigelmat blir allt gratis, och till slut finns det inga jobb kvar."', e: '🥬', b: 'slope', why: 'Sluttande plan: ingen länk i kedjan är belagd.' },
    { n: '"Fem miljoner Zorbier har sett filmen, så den måste vara bra."', e: '🎬', b: 'massa', why: 'Alla gör det: antal tittare säger inget om kvaliteten.' },
  );
  if (lo) lo.items.push(
    { n: '"Läkemedlet är naturligt, alltså är det ofarligt." (Giftsvampar är också naturliga.)', e: '🍄', b: 'ekvi', why: 'Ord som byter betydelse: "naturligt" används som om det betydde "säkert".' },
    { n: '"Han kallas ju bank-direktör, så han måste förstå sig på snigelrace." (direktör = chef, inte expert)', e: '🔀', b: 'ekvi', why: 'Ord som byter betydelse: titeln flyttas från ett område till ett annat.' },
    { n: 'Först: "Alla politiker i Zorbia är korrupta." Pressad: "Jag menar bara att vissa har tagit emot gåvor."', e: '🏰', b: 'motte', why: 'Motte-and-bailey: den kaxiga tesen byts mot en självklar när någon invänder.' },
    { n: 'Först: "Skolan är värdelös." Ifrågasatt: "Jag sa bara att provet i fredags var för svårt."', e: '🏫', b: 'motte', why: 'Motte-and-bailey: bakom det lilla påståendet göms det stora.' },
    { n: '"Ingen enskild snöflinga orsakar snöskred – så snö orsakar inte skred."', e: '❄️', b: 'skagg', why: 'Skäggets paradox: många små bidrag kan ge en stor effekt.' },
    { n: '"Ett extra sockerrör gör ingen sjuk, så tio kilo i veckan går bra."', e: '🍬', b: 'skagg', why: 'Skäggets paradox: ingen gräns är skarp, men gränsen finns.' },
    { n: '"Kom med bevis!" – Du visar en studie. – "Den räknas inte, för den är gjord av universitetet."', e: '🥅', b: 'mal', why: 'Flyttade målstolpar: kravet på bevis ändras när det uppfylls.' },
    { n: '"Visa mig EN snigel som kan simma." – Du visar en. – "Jag menade en som kan simma över havet."', e: '🏊', b: 'mal', why: 'Flyttade målstolpar: villkoret skärps efter att det klarats.' },
    { n: '"Ingen riktig Zorbier äter pizza med ananas." – "Min morfar gör det." – "Då är han inte riktigt härifrån."', e: '🍍', b: 'skotte', why: 'Ingen sann skotte: definitionen ändras så att undantaget försvinner.' },
    { n: '"En sann vän lämnar aldrig någon i sticket." – "Men Kim gjorde det." – "Då var Kim aldrig en sann vän."', e: '🤝', b: 'skotte', why: 'Ingen sann skotte: motexemplet förklaras bort i efterhand.' },
    { n: '"Tre av fyra tandläkare hos oss gillar tandkrämen." (Bara fyra tillfrågades, alla anställda av tillverkaren.)', e: '🦷', b: 'korsbar', why: 'Körsbärsplockning: ett litet, valt urval får se ut som en helhet.' },
    { n: '"Aktien steg 40 procent!" (Räknat från botten, mätt tre dagar efter ett stort fall.)', e: '📈', b: 'korsbar', why: 'Körsbärsplockning: startpunkten är vald för att ge ett fint resultat.' },
    { n: '"Fler glassar säljs när det är varmt, och fler badar. Alltså orsakar glass drunkning."', e: '🍦', b: 'korsbar', why: 'Körsbärsplockning av samband: en tredje faktor (värmen) förklarar båda.' },
  );
})();
