// Två Sporcle-quiz i Geografi: Landnamnens ursprung (vad betyder namnet?) och Största städerna i olika länder.
// Format: { id, title, time, items: [{ q, a: [godkända svar], info }] }. Svar utan accenter godkänns också.
(() => {
  const N = (q, a, info) => ({ q, a, ...(info ? { info } : {}) });
  (window.TRACKS ||= []).push({ id: 'landnamn', name: 'Landets namn – vad betyder det?', icon: '📛', type: 'namnquiz', quizzes: [
    { id: 'landnamn/ursprung', title: 'Vilket land? Namnets ursprung', time: 600, items: [
      N('Latin för "silver" (argentum)', ['Argentina']),
      N('Spanska för "ekvatorn" – landet ligger precis där', ['Ecuador']),
      N('Efter ett träd som gav röd färg (pau-brasil)', ['Brasilien', 'Brazil']),
      N('Ett irokesiskt ord för "by" (kanata)', ['Kanada', 'Canada']),
      N('"Det södra landet" på latin (Terra Australis)', ['Australien', 'Australia']),
      N('"Indiens öar" på grekiska', ['Indonesien', 'Indonesia']),
      N('Uppkallat efter den spanske kungen Filip II', ['Filippinerna', 'Philippines', 'The Philippines']),
      N('Uppkallat efter frihetskämpen Simón Bolívar', ['Bolivia']),
      N('Uppkallat efter upptäcktsresanden Christofer Columbus', ['Colombia']),
      N('Uppkallat efter släkten Saud', ['Saudiarabien', 'Saudi Arabia', 'Saudi-Arabien']),
      N('Latin för "fri" – grundat för frigivna slavar', ['Liberia']),
      N('"Den rika kusten" på spanska', ['Costa Rica']),
      N('Franska "Côte d’Ivoire" – efter handeln med elfenben', ['Elfenbenskusten', 'Ivory Coast', 'Cote d’Ivoire', 'Côte d’Ivoire']),
      N('"De renas land" på urdu och persiska', ['Pakistan']),
      N('Sanskrit för "lejonstaden"', ['Singapore']),
      N('Betyder "det svarta berget"', ['Montenegro']),
      N('Portugisiska för "lejonberg"', ['Sierra Leone']),
      N('Betyder "den gröna udden" på portugisiska', ['Kap Verde', 'Cape Verde', 'Cabo Verde']),
      N('Från den romerska hamnen Portus Cale', ['Portugal']),
      N('"Lilla Venedig" – husen på pålar påminde upptäcktsresande om staden', ['Venezuela']),
      N('Grekiska för "brända ansikten"', ['Etiopien', 'Ethiopia']),
      N('Betyder "stenhus" på shona – efter den gamla stenstaden', ['Zimbabwe']),
      N('"Svearnas land"', ['Sverige', 'Sweden']),
      N('"Vägen norrut"', ['Norge', 'Norway']),
      N('"Danernas mark"', ['Danmark', 'Denmark']),
      N('Erik den röde gav ön namnet för att locka nybyggare dit', ['Grönland', 'Greenland']),
      N('"Isens land"', ['Island', 'Iceland']),
    ] },
  ] });

  const city = (rank, names) => N(`Nr ${rank}`, names);
  (window.TRACKS ||= []).push({ id: 'storstader', name: 'Största städerna', icon: '🏙️', quizzes: [
    { id: 'storstader/sverige', title: 'Sveriges 10 största tätorter', time: 300, items: [
      ['Stockholm'], ['Göteborg', 'Goteborg', 'Gothenburg'], ['Malmö', 'Malmo'], ['Uppsala'], ['Västerås', 'Vasteras'], ['Örebro', 'Orebro'],
      ['Linköping', 'Linkoping'], ['Helsingborg'], ['Jönköping', 'Jonkoping'], ['Norrköping', 'Norrkoping'],
    ].map((n, k) => city(k + 1, n)) },
    { id: 'storstader/tyskland', title: 'Tysklands 10 största städer', time: 300, items: [
      ['Berlin'], ['Hamburg'], ['München', 'Munchen', 'Munich'], ['Köln', 'Koln', 'Cologne'], ['Frankfurt'], ['Stuttgart'],
      ['Düsseldorf', 'Dusseldorf'], ['Leipzig'], ['Dortmund'], ['Essen'],
    ].map((n, k) => city(k + 1, n)) },
    { id: 'storstader/frankrike', title: 'Frankrikes 10 största städer', time: 300, items: [
      ['Paris'], ['Marseille'], ['Lyon'], ['Toulouse'], ['Nice'], ['Nantes'], ['Montpellier'], ['Strasbourg', 'Strasbourg'], ['Bordeaux'], ['Lille'],
    ].map((n, k) => city(k + 1, n)) },
    { id: 'storstader/italien', title: 'Italiens 10 största städer', time: 300, items: [
      ['Rom', 'Roma', 'Rome'], ['Milano', 'Milan'], ['Neapel', 'Napoli', 'Naples'], ['Turin', 'Torino'], ['Palermo'], ['Genua', 'Genova', 'Genoa'],
      ['Bologna'], ['Florens', 'Firenze', 'Florence'], ['Bari'], ['Catania'],
    ].map((n, k) => city(k + 1, n)) },
    { id: 'storstader/spanien', title: 'Spaniens 10 största städer', time: 300, items: [
      ['Madrid'], ['Barcelona'], ['Valencia'], ['Sevilla', 'Seville'], ['Zaragoza', 'Saragossa'], ['Málaga', 'Malaga'], ['Murcia'],
      ['Palma', 'Palma de Mallorca'], ['Las Palmas', 'Las Palmas de Gran Canaria'], ['Bilbao'],
    ].map((n, k) => city(k + 1, n)) },
  ] });
})();
