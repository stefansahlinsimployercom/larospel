// Fler länder i Konturer. [engelskt namn i Natural Earth (world-atlas), svenskt namn]
(() => {
  const k = (window.TRACKS || []).find(t => t.id === 'konturer'); if (!k) return;
  k.countries.push(
    ['United States of America', 'USA'], ['Peru', 'Peru'], ['Colombia', 'Colombia'], ['Venezuela', 'Venezuela'], ['Bolivia', 'Bolivia'],
    ['Ecuador', 'Ecuador'], ['Uruguay', 'Uruguay'], ['Panama', 'Panama'], ['Jamaica', 'Jamaica'], ['Haiti', 'Haiti'],
    ['Morocco', 'Marocko'], ['Algeria', 'Algeriet'], ['Libya', 'Libyen'], ['Ethiopia', 'Etiopien'], ['Kenya', 'Kenya'],
    ['Tanzania', 'Tanzania'], ['Angola', 'Angola'], ['Namibia', 'Namibia'], ['Ghana', 'Ghana'], ['Mali', 'Mali'],
    ['Sudan', 'Sudan'], ['Zimbabwe', 'Zimbabwe'], ['Mozambique', 'Moçambique'], ['Austria', 'Österrike'], ['Switzerland', 'Schweiz'],
    ['Netherlands', 'Nederländerna'], ['Belgium', 'Belgien'], ['Czechia', 'Tjeckien'], ['Hungary', 'Ungern'], ['Romania', 'Rumänien'],
    ['Croatia', 'Kroatien'], ['Estonia', 'Estland'], ['Latvia', 'Lettland'], ['Lithuania', 'Litauen'], ['Belarus', 'Belarus'],
    ['Kazakhstan', 'Kazakstan'], ['Pakistan', 'Pakistan'], ['Afghanistan', 'Afghanistan'], ['Iraq', 'Irak'], ['Israel', 'Israel'],
    ['South Korea', 'Sydkorea'], ['North Korea', 'Nordkorea'], ['Philippines', 'Filippinerna'], ['Indonesia', 'Indonesien'], ['Malaysia', 'Malaysia'],
    ['Papua New Guinea', 'Papua Nya Guinea'], ['Nepal', 'Nepal'], ['Bangladesh', 'Bangladesh'], ['Myanmar', 'Myanmar'], ['Cambodia', 'Kambodja'],
  );
})();
