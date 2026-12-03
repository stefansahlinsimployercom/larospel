// Ännu fler historiska händelser: världen i stort, och Portugal och Brasilien (portugisiska är ett prioriterat språk).
(function () {
  const h = (window.TRACKS || []).find(t => t.id === 'historia');
  if (!h) return;
  h.categories.push(
    { id: 'varlden2', name: 'Världen: fler händelser', icon: '🌍', events: [
      { e: 'Hammurabis lagar skrivs ner', y: -1754, more: 'En av de äldsta bevarade lagsamlingarna – "öga för öga".' },
      { e: 'Qin Shi Huang enar Kina', y: -221, more: 'Kinas första kejsare – han lät också bygga ihop delar av den kinesiska muren.' },
      { e: 'Muhammed flyttar till Medina (hijra)', y: 622, more: 'Starten för den islamiska tideräkningen.' },
      { e: 'Mingdynastin tar makten i Kina', y: 1368 },
      { e: 'Gutenberg trycker sin bibel', y: 1455, more: 'Boktryckarkonsten med lösa typer gjorde böcker billiga – kunskap spreds snabbare.' },
      { e: 'Magellans expedition har seglat jorden runt', y: 1522, more: 'Magellan själv dog på vägen – bara ett av fem fartyg kom hem.' },
      { e: 'Westfaliska freden avslutar trettioåriga kriget', y: 1648 },
      { e: 'Amerikanska inbördeskriget börjar', y: 1861 },
      { e: 'Slaveriet avskaffas i hela USA', y: 1865 },
      { e: 'Meijirestaurationen – Japan moderniseras', y: 1868 },
      { e: 'Titanic sjunker', y: 1912 },
      { e: 'Spanska sjukan sprids över världen', y: 1918 },
      { e: 'Börskraschen på Wall Street', y: 1929, more: 'Startskottet för den stora depressionen.' },
      { e: 'Indien blir självständigt', y: 1947 },
      { e: 'Folkrepubliken Kina utropas', y: 1949 },
      { e: 'Kubakrisen', y: 1962, more: 'Kanske det närmaste världen varit ett kärnvapenkrig.' },
      { e: 'Martin Luther Kings tal "I have a dream"', y: 1963 },
      { e: 'Kärnkraftsolyckan i Tjernobyl', y: 1986 },
      { e: 'Nelson Mandela blir Sydafrikas president', y: 1994 },
      { e: 'Terrorattackerna den 11 september', y: 2001 },
      { e: 'Lehman Brothers går i konkurs – finanskrisen', y: 2008 },
      { e: 'Covid-19 förklaras som pandemi', y: 2020 },
    ] },
    { id: 'lusofon', name: 'Portugal och Brasilien', icon: '🇵🇹', events: [
      { e: 'Afonso Henriques utropar sig till kung av Portugal', y: 1139 },
      { e: 'Tordesillasfördraget delar världen mellan Spanien och Portugal', y: 1494, more: 'En linje drogs genom Atlanten – därför talar man portugisiska i Brasilien.' },
      { e: 'Vasco da Gama når Indien sjövägen', y: 1498 },
      { e: 'Pedro Álvares Cabral når Brasilien', y: 1500 },
      { e: 'Jordbävningen i Lissabon', y: 1755, more: 'Jordbävning, tsunami och bränder förstörde stora delar av staden.' },
      { e: 'Portugals kungafamilj flyr till Brasilien undan Napoleon', y: 1807 },
      { e: 'Brasilien blir självständigt', y: 1822 },
      { e: 'Slaveriet avskaffas i Brasilien', y: 1888, more: 'Brasilien var det sista landet i Amerika som avskaffade slaveriet.' },
      { e: 'Brasilien blir republik', y: 1889 },
      { e: 'Brasília blir Brasiliens nya huvudstad', y: 1960 },
      { e: 'Nejlikerevolutionen i Portugal', y: 1974, more: 'En nästan blodlös militärkupp som gav Portugal demokrati.' },
      { e: 'Portugal går med i EG (nuvarande EU)', y: 1986 },
    ] },
  );
})();
