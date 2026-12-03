// Nobelpriset – "vad förändrade det?" Läggs som kategori i Historia: årtalet = prisåret (det året priset gäller).
// Vem som fick det och när upptäckten gjordes står i fördjupningen (ℹ️), som etymologin – årtal och betydelse först.
(function () {
  const h = (window.TRACKS || []).find(t => t.id === 'historia');
  if (!h) return;
  h.categories.push({ id: 'nobel', name: 'Nobelpriset – vad förändrade det?', icon: '🏅', events: [
    { e: 'Nobelpris: röntgenstrålar – se in i kroppen utan att skära', y: 1901, more: 'Fysik. Wilhelm Röntgen fick det allra första fysikpriset. Han hade upptäckt strålningen 1895 – redan året efter användes den på sjukhus.' },
    { e: 'Nobelpris: radioaktivitet upptäcks och förklaras', y: 1903, more: 'Fysik. Henri Becquerel, Pierre Curie och Marie Curie. Marie Curie fick också kemipriset 1911 – den första människan med två Nobelpris.' },
    { e: 'Nobelpris: konstgödsel ur luftens kväve', y: 1918, more: 'Kemi. Fritz Haber (utdelat 1919). Haber–Bosch-metoden gör konstgödsel och anses föda ungefär halva jordens befolkning. Haber ledde också Tysklands gaskrigföring under första världskriget – ett av prisets mest omstridda.' },
    { e: 'Nobelpris: ljuset som slår loss elektroner – grunden för solceller', y: 1921, more: 'Fysik. Albert Einstein (utdelat 1922) – för den fotoelektriska effekten, inte för relativitetsteorin, som då fortfarande var omstridd.' },
    { e: 'Nobelpris: insulin – diabetes blir en sjukdom man kan leva med', y: 1923, more: 'Medicin. Frederick Banting och John Macleod. Före insulinet var typ 1-diabetes en dödsdom. Banting delade sin prissumma med medarbetaren Charles Best.' },
    { e: 'Nobelpris: blodgrupperna – säkra blodtransfusioner', y: 1930, more: 'Medicin. Karl Landsteiner hade upptäckt blodgrupperna A, B och 0 redan 1901.' },
    { e: 'Nobelpris: penicillinet – det första antibiotikumet', y: 1945, more: 'Medicin. Alexander Fleming, Ernst Chain och Howard Florey. Fleming upptäckte mögelsvampens effekt 1928; Chain och Florey gjorde det till ett läkemedel under andra världskriget.' },
    { e: 'Nobelpris: transistorn – byggstenen i alla datorer', y: 1956, more: 'Fysik. William Shockley, John Bardeen och Walter Brattain. Transistorn byggdes 1947; en mobil i dag har miljarder av dem.' },
    { e: 'Nobelpris: DNA-molekylens dubbelspiral', y: 1962, more: 'Medicin. James Watson, Francis Crick och Maurice Wilkins. Rosalind Franklins röntgenbilder var avgörande – hon dog 1958, och priset delas inte ut efter döden.' },
    { e: 'Nobelpris: principen bakom lasern', y: 1964, more: 'Fysik. Charles Townes, Nikolaj Basov och Aleksandr Prochorov. Lasern finns i dag i streckkodsläsare, ögonoperationer och fiberinternet.' },
    { e: 'Nobelpris: PCR – kopiera DNA miljontals gånger', y: 1993, more: 'Kemi. Kary Mullis, som kom på metoden 1983. PCR används i coronatester, rättsmedicin och släktforskning.' },
    { e: 'Nobelpris: datorchippet (den integrerade kretsen)', y: 2000, more: 'Fysik. Jack Kilby, som byggde den första integrerade kretsen 1958 – många transistorer på en enda bit kisel.' },
    { e: 'Nobelpris: magsår orsakas av en bakterie', y: 2005, more: 'Medicin. Barry Marshall och Robin Warren. Ingen trodde dem – så Marshall drack en kultur av bakterien själv och blev sjuk. I dag botas magsår med antibiotika.' },
    { e: 'Nobelpris: ljus i glasfiber – internets ryggrad', y: 2009, more: 'Fysik. Charles Kao räknade ut hur rent glaset måste vara för att ljus ska kunna färdas långt. Samma år fick Willard Boyle och George Smith priset för bildsensorn i digitalkameror.' },
    { e: 'Nobelpris: blå lysdiod – vita LED-lampor blir möjliga', y: 2014, more: 'Fysik. Isamu Akasaki, Hiroshi Amano och Shuji Nakamura. Röda och gröna lysdioder fanns länge – den blå saknades för att kunna göra vitt ljus.' },
    { e: 'Nobelpris: gravitationsvågor uppmäts', y: 2017, more: 'Fysik. Rainer Weiss, Barry Barish och Kip Thorne. Einstein förutsade vågorna 1916; de mättes första gången 2015.' },
    { e: 'Nobelpris: litiumjonbatteriet', y: 2019, more: 'Kemi. John Goodenough, Stanley Whittingham och Akira Yoshino. Goodenough var 97 år – den äldste pristagaren hittills.' },
    { e: 'Nobelpris: gensaxen CRISPR', y: 2020, more: 'Kemi. Emmanuelle Charpentier och Jennifer Doudna – det första naturvetenskapliga priset till två kvinnor tillsammans.' },
    { e: 'Nobelpris: mRNA – grunden för covidvaccinen', y: 2023, more: 'Medicin. Katalin Karikó och Drew Weissman. Karikó fick under många år nej till forskningsanslag för idén.' },
    { e: 'Nobelpris: neurala nätverk – grunden för dagens AI', y: 2024, more: 'Fysik. John Hopfield och Geoffrey Hinton. Samma år gick kemipriset till AI-verktyget AlphaFold, som förutsäger proteiners form.' },
  ] });
})();
