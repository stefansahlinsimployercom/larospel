// Spår: Meningsbygge – grammatik som algebra. En mening + operationskort (dåtid, fråga, nekande …) → målmeningen.
// Meningen beskrivs som delar; motorn (sentalg.js) böjer och ordnar dem enligt svenska regler (V2, inte, partiklar).
//   s: subjekt · v: verbets former [presens, preteritum, supinum, infinitiv] · p: partikel (frivillig) · o: resten
(window.TRACKS ||= []).push({
  id: 'meningar', name: 'Meningsbygge', icon: '🧩', type: 'sentence',
  sentences: [
    { id: 'ata', s: 'du', v: ['äter', 'åt', 'ätit', 'äta'], o: 'äpplet' },
    { id: 'dricka', s: 'hon', v: ['dricker', 'drack', 'druckit', 'dricka'], o: 'kaffe' },
    { id: 'lasa', s: 'vi', v: ['läser', 'läste', 'läst', 'läsa'], o: 'boken' },
    { id: 'springa', s: 'han', v: ['springer', 'sprang', 'sprungit', 'springa'], o: 'till skolan' },
    { id: 'skriva', s: 'ni', v: ['skriver', 'skrev', 'skrivit', 'skriva'], o: 'ett brev' },
    { id: 'kopa', s: 'de', v: ['köper', 'köpte', 'köpt', 'köpa'], o: 'en bil' },
    { id: 'kanna', s: 'du', v: ['känner', 'kände', 'känt', 'känna'], p: 'igen', o: 'henne' },
    { id: 'tycka', s: 'jag', v: ['tycker', 'tyckte', 'tyckt', 'tycka'], p: 'om', o: 'glass' },
    { id: 'halla', s: 'hon', v: ['håller', 'höll', 'hållit', 'hålla'], p: 'med', o: 'dig' },
    { id: 'ge', s: 'de', v: ['ger', 'gav', 'gett', 'ge'], p: 'upp', o: 'tävlingen' },
  ],
});
