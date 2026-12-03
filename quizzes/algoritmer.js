// Spår: Algoritmerna som formar världen – prototyp: var används vilken idé? Sorteringsmotorn.
// Nästa steg (se att göra-listan): sandlådor med reglage, "spela algoritmen" och koppling till matteträdet.
(window.TRACKS ||= []).push({
  id: 'algoritmer', name: 'Algoritmerna som formar världen', icon: '🧮', type: 'sort',
  sets: [
    { id: 'var', name: 'Var används den?', icon: '🌍', speed: 0.45,
      desc: 'Några få matematiska idéer finns i nästan allt digitalt. Fourier: dela upp en signal i vågor. Kortaste vägen (Dijkstra): hitta snabbaste rutten. PageRank: viktig är den som viktiga länkar till. Bayes: uppdatera din gissning med nya bevis. Gradientnedstigning: ta små steg nedför tills felet är minst. Kryptering (RSA): lätt åt ena hållet, nästan omöjligt baklänges. Sortera tillämpningen till rätt idé.',
      baskets: [
        { id: 'fourier', name: 'Fourier', icon: '🌊' }, { id: 'dijkstra', name: 'Kortaste vägen', icon: '🗺️' }, { id: 'pagerank', name: 'PageRank', icon: '🔗' },
        { id: 'bayes', name: 'Bayes', icon: '🎲' }, { id: 'gradient', name: 'Gradientnedstigning', icon: '⛷️' }, { id: 'rsa', name: 'Kryptering (RSA)', icon: '🔐' },
      ],
      items: [
        { n: 'MP3 – musik som tar liten plats', e: '🎵', b: 'fourier', why: 'Ljudet delas upp i frekvenser (Fourier) och de vi ändå inte hör slängs bort.' },
        { n: 'JPEG – komprimerade bilder', e: '🖼️', b: 'fourier', why: 'Bilden delas upp i vågmönster (en släkting till Fourier) och fina detaljer sparas grovt.' },
        { n: 'Shazam känner igen en låt', e: '🎧', b: 'fourier', why: 'Låtens "fingeravtryck" av frekvenser över tid jämförs med en databas.' },
        { n: 'GPS:en hittar snabbaste vägen', e: '🚗', b: 'dijkstra', why: 'Vägnätet är en graf – kortaste-vägen-algoritmer hittar billigaste rutten.' },
        { n: 'Datatrafik hittar väg genom internet', e: '📡', b: 'dijkstra', why: 'Routrar räknar ut kortaste vägar mellan nätverk.' },
        { n: 'Sökmotorn rangordnar sidor', e: '🔎', b: 'pagerank', why: 'En sida är viktig om viktiga sidor länkar till den – Googles ursprungliga idé.' },
        { n: 'Vem är mest inflytelserik i ett nätverk?', e: '🕸️', b: 'pagerank', why: 'Samma idé används för att hitta nyckelpersoner i sociala nätverk.' },
        { n: 'Spamfiltret sorterar bort skräppost', e: '📧', b: 'bayes', why: 'Varje ord ändrar sannolikheten att mejlet är spam – Bayes sats.' },
        { n: 'Ett positivt test för en ovanlig sjukdom', e: '🩺', b: 'bayes', why: 'Bayes visar varför de flesta positiva svar kan vara falsklarm när sjukdomen är ovanlig.' },
        { n: 'En AI lär sig känna igen katter', e: '🐈', b: 'gradient', why: 'Nätverkets vikter justeras i små steg så att felet blir mindre och mindre.' },
        { n: 'Rekommendationer i streamingtjänster', e: '📺', b: 'gradient', why: 'Modellerna bakom tränas med gradientnedstigning på miljontals betyg.' },
        { n: 'Hänglåset i webbläsaren (HTTPS)', e: '🔒', b: 'rsa', why: 'Nycklar byts säkert med kryptering som bygger på att stora tal är svåra att faktorisera.' },
        { n: 'Bank-id och digitala signaturer', e: '🏦', b: 'rsa', why: 'Den privata nyckeln signerar, den publika kontrollerar – utan att avslöja hemligheten.' },
      ] },
  ],
});
