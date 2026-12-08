// Svensk kanon och samhällskunskap – tre Sporcle-quiz: författare och verk, kulturpersoner, och hur Sverige styrs.
// Format: { id, title, time, items: [{ q, a: [godkända svar], info }] }. Svar utan accenter godkänns också.
(() => {
  const N = (q, a, info) => ({ q, a, ...(info ? { info } : {}) });
  (window.TRACKS ||= []).push({ id: 'svenskkanon', name: 'Svensk kanon och samhälle', icon: '🇸🇪', quizzes: [
    { id: 'svenskkanon/verk', title: 'Vem skrev det? Svensk litteratur', time: 600, items: [
      N('Röda rummet', ['Strindberg', 'August Strindberg'], 'Utkom 1879 och räknas som Sveriges första moderna roman.'),
      N('Fröken Julie', ['Strindberg', 'August Strindberg'], 'Pjäs från 1888 om klass och makt.'),
      N('Nils Holgerssons underbara resa genom Sverige', ['Lagerlöf', 'Selma Lagerlöf'], 'Skriven som läsebok i geografi. Selma Lagerlöf fick Nobelpriset 1909.'),
      N('Gösta Berlings saga', ['Lagerlöf', 'Selma Lagerlöf'], 'Hennes debutroman från 1891.'),
      N('Pippi Långstrump', ['Lindgren', 'Astrid Lindgren'], 'Första boken kom 1945.'),
      N('Bröderna Lejonhjärta', ['Lindgren', 'Astrid Lindgren']),
      N('Hemsöborna', ['Strindberg', 'August Strindberg'], 'Roman från 1887 som utspelar sig i Stockholms skärgård.'),
      N('Fridas visor', ['Karlfeldt', 'Erik Axel Karlfeldt'], 'Karlfeldt tilldelades Nobelpriset postumt 1931.'),
      N('Aniara', ['Martinson', 'Harry Martinson'], 'Epos om ett rymdskepp på väg mot Mars som kommer ur kurs. Martinson fick Nobelpriset 1974 tillsammans med Eyvind Johnson.'),
      N('Barabbas', ['Lagerkvist', 'Pär Lagerkvist'], 'Lagerkvist fick Nobelpriset 1951.'),
      N('Mio, min Mio', ['Lindgren', 'Astrid Lindgren']),
      N('Utvandrarna', ['Moberg', 'Vilhelm Moberg'], 'Fyra romaner om Karl Oskar och Kristina som emigrerar till Minnesota.'),
      N('Kallocain', ['Boye', 'Karin Boye'], 'Dystopi från 1940 om en övervakningsstat.'),
      N('Doktor Glas', ['Söderberg', 'Hjalmar Söderberg'], 'Roman från 1905 om en läkare som funderar på mord.'),
      N('Ett drömspel', ['Strindberg', 'August Strindberg']),
      N('Pelle Svanslös', ['Gösta Knutsson', 'Knutsson'], 'Katten som bor i Uppsala.'),
    ] },

    { id: 'svenskkanon/personer', title: 'Svenska kulturpersoner – vem är det?', time: 600, items: [
      N('Skapade Nobelpriset och uppfann dynamiten', ['Nobel', 'Alfred Nobel']),
      N('Regissör: Det sjunde inseglet och Fanny och Alexander', ['Bergman', 'Ingmar Bergman']),
      N('Skådespelerska i Hollywood, född i Stockholm 1915 – Casablanca', ['Ingrid Bergman', 'Bergman']),
      N('Gruppen som vann Eurovision 1974 med Waterloo', ['ABBA', 'Abba']),
      N('Botanikern som skapade systemet för namngivning av växter och djur', ['Linné', 'Carl von Linné', 'Carl Linnaeus', 'Linnaeus']),
      N('Uppfann säkerhetständstickan', ['Lundström', 'Johan Edvard Lundström', 'Lundström bröder']),
      N('Fick Nobelpriset i fysik 1912 för solventilen som gjorde fyrar självgående (AGA)', ['Dalén', 'Gustaf Dalén']),
      N('Målade Midvinterblot och Ett hem', ['Carl Larsson']),
      N('Skapade Muminfigurerna, men var finländsk – vem?', ['Tove Jansson', 'Jansson']),
      N('Skapade Karlsson på taket och Emil i Lönneberga', ['Astrid Lindgren', 'Lindgren']),
      N('Arkitekten bakom Stockholms stadshus', ['Ragnar Östberg', 'Östberg']),
      N('Vem skrev Förvillelser (1895)?', ['Hjalmar Söderberg', 'Söderberg']),
      N('Vem skrev och tecknade Tomtebobarnen?', ['Elsa Beskow', 'Beskow']),
    ] },

    { id: 'svenskkanon/samhalle', title: 'Hur styrs Sverige?', time: 600, items: [
      N('Hur många ledamöter har Sveriges riksdag?', ['349']),
      N('Hur ofta hålls val till riksdagen?', ['Vart fjärde år', 'Var fjärde år', '4', 'Fyra år', 'vart 4:e år']),
      N('Vilken ställning har kungen i Sveriges politiska system?', ['Statschef', 'Ceremoniell', 'Symbolisk', 'Ceremoniell statschef']),
      N('Vem leder regeringen?', ['Statsministern', 'Statsminister']),
      N('Vilket organ röstar om statsministerkandidaten som talmannen föreslår?', ['Riksdagen']),
      N('Vilket organ granskar regeringen och dess ministrar?', ['Konstitutionsutskottet', 'KU']),
      N('Vilken lag skyddar tryckfriheten sedan 1766?', ['Tryckfrihetsförordningen']),
      N('Vilka fyra grundlagar har Sverige? Nämn en', ['Regeringsformen', 'Successionsordningen', 'Tryckfrihetsförordningen', 'Yttrandefrihetsgrundlagen']),
      N('Vilket organ är kommunens högsta beslutande församling?', ['Kommunfullmäktige', 'Kommunen']),
      N('Hur många regioner (tidigare landsting) finns det i Sverige?', ['21']),
      N('Vem ansvarar för sjukvården i första hand?', ['Regionen', 'Regionerna', 'Landstinget']),
      N('Vem ansvarar för skolan i grundskolan?', ['Kommunen', 'Kommunerna']),
      N('Hur gammal måste man vara för att rösta i riksdagsval?', ['18', 'Arton']),
      N('Vad heter Sveriges högsta domstol?', ['Högsta domstolen', 'HD']),
      N('Vilket datum firas Sveriges nationaldag?', ['6 juni', '6/6', '6 Juni']),
      N('Vem är riksdagens ordförande?', ['Talmannen', 'Talman']),
      N('Vilken myndighet driver rättsprocesser mot misstänkta brottslingar?', ['Åklagarmyndigheten', 'Åklagaren']),
      N('Vilken grundlag innehåller offentlighetsprincipen (rätten att ta del av allmänna handlingar)?', ['Tryckfrihetsförordningen']),
      N('Vilket år beslutade riksdagen om allmän och lika rösträtt för kvinnor (de röstade första gången 1921)?', ['1919', '1921']),
      N('Vilket EU-organ finns i Bryssel och föreslår EU:s lagar?', ['Europeiska kommissionen', 'Kommissionen']),
    ] },
  ] });
})();
