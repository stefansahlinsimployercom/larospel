// 👑 Svenska monarker – när blev de kung eller drottning? Spelas med alla historialägen (tidslinje, årtal från högen, fritext …).
(() => {
  const h = (window.TRACKS || []).find(t => t.id === 'historia'); if (!h) return;
  const K = (namn, y, more, drottning) => ({ e: `${namn} blir ${drottning ? 'drottning' : 'kung'}`, y, more });
  h.categories.push({ id: 'monarker', name: 'Svenska monarker', icon: '👑', events: [
    K('Magnus Ladulås', 1275, 'Fick sitt namn för att han sägs ha skyddat bönderna mot stormännens krav ("lås för ladorna").'),
    K('Magnus Eriksson', 1319, 'Blev kung som treåring och var också kung av Norge. Hans landslag var Sveriges första gemensamma lag.'),
    K('Albrekt av Mecklenburg', 1364, 'Tysk furste som stormännen tog in mot Magnus Eriksson – avsattes av Margareta.'),
    K('Margareta', 1389, 'Härskade över Danmark, Norge och Sverige och skapade Kalmarunionen 1397.', true),
    K('Karl Knutsson (Bonde)', 1448, 'Valdes till kung tre gånger – och avsattes två gånger – under kampen om Kalmarunionen.'),
    K('Gustav Vasa', 1523, 'Valdes den 6 juni 1523, i dag nationaldagen. Bröt med Kalmarunionen och gjorde kungamakten ärftlig.'),
    K('Erik XIV', 1560, 'Gustav Vasas son. Mördade flera stormän (Sturemorden), blev avsatt och dog i fångenskap – kanske förgiftad.'),
    K('Johan III', 1568, 'Erik XIV:s halvbror, som tog makten från honom. Lät bygga om Vadstena och Kalmar slott.'),
    K('Sigismund', 1592, 'Både kung av Polen och Sverige – och katolik. Avsattes efter striden vid Stångebro 1598.'),
    K('Karl IX', 1604, 'Vasaättens yngste son. Styrde i praktiken redan från 1599 men kröntes först 1604.'),
    K('Gustav II Adolf', 1611, 'Gjorde Sverige till stormakt i trettioåriga kriget. Stupade vid Lützen 1632.'),
    K('Kristina', 1632, 'Blev drottning som sexåring. Abdikerade 1654, konverterade till katolicismen och flyttade till Rom.', true),
    K('Karl X Gustav', 1654, 'Tågade över de frusna Bälten och vann Skåne, Halland och Blekinge vid freden i Roskilde 1658.'),
    K('Karl XI', 1660, 'Blev kung som fyraåring. Genomförde reduktionen och gjorde kungen enväldig.'),
    K('Karl XII', 1697, 'Krigarkungen. Stormaktstiden slutade efter nederlaget vid Poltava 1709; han stupade i Norge 1718.'),
    K('Ulrika Eleonora', 1719, 'Karl XII:s syster. Lämnade efter ett år över kronan till sin make Fredrik.', true),
    K('Fredrik I', 1720, 'Kung under frihetstiden, då riksdagen och inte kungen hade makten.'),
    K('Adolf Fredrik', 1751, 'Förste kungen av huset Holstein-Gottorp. Sägs ha dött efter en alltför stor middag med semlor.'),
    K('Gustav III', 1771, 'Teaterkungen – grundade Svenska Akademien och Operan. Sköts på en maskeradbal 1792.'),
    K('Gustav IV Adolf', 1792, 'Under hans tid förlorades Finland till Ryssland (1809). Han avsattes i en statskupp.'),
    K('Karl XIII', 1809, 'Kung när 1809 års regeringsform skrevs. Var barnlös – därför hämtades en fransk marskalk som tronföljare.'),
    K('Karl XIV Johan', 1818, 'Född Jean Baptiste Bernadotte i Frankrike, Napoleons marskalk. Grundade dagens kungahus.'),
    K('Oscar I', 1844, 'Karl XIV Johans son. Mer liberal – införde bland annat lika arvsrätt för döttrar och söner.'),
    K('Karl XV', 1859, 'Under hans tid ersattes ståndsriksdagen av en tvåkammarriksdag (1866).'),
    K('Oscar II', 1872, 'Kung när unionen med Norge upplöstes 1905.'),
    K('Gustaf V', 1907, 'Regerade i 43 år, genom båda världskrigen. Den siste kungen som hade verklig politisk makt.'),
    K('Gustaf VI Adolf', 1950, 'Arkeolog och expert på kinesisk konst. Blev kung som 67-åring.'),
    K('Carl XVI Gustaf', 1973, 'Sveriges längst regerande monark. Sedan 1974 års regeringsform har kungen bara ceremoniella uppgifter.'),
  ] });
})();
