// 🎭 Kultur – fler händelser (musik, litteratur, film och teater, arkitektur) och två sorteringsset
(() => {
  const T = window.TRACKS || [];
  const kt = T.find(t => t.id === 'kulturtid');
  if (kt) {
    const used = new Set();
    T.forEach(t => (t.categories || []).forEach(c => (c.events || []).forEach(x => used.add(x.e))));
    const cat = (id, name, icon, list) => {
      const events = list.filter(([e]) => !used.has(e)).map(([e, y, more]) => { used.add(e); return more ? { e, y, more } : { e, y }; });
      if (!kt.categories.some(c => c.id === id)) kt.categories.push({ id, name, icon, events });
    };
    cat('musik', 'Musikhistoria – när hände det?', '🎼', [
      ['Cristofori bygger det första pianot', 1700, 'Bartolomeo Cristofori i Florens kallade det gravicembalo col piano e forte.'],
      ['Bach skriver Brandenburgkonserterna', 1721],
      ['Vivaldi skriver Årstiderna', 1725],
      ['Händel uruppför Messias i Dublin', 1742],
      ['Mozarts opera Trollflöjten har premiär', 1791],
      ['Bellman ger ut Fredmans epistlar', 1790],
      ['Haydn skriver oratoriet Skapelsen', 1798],
      ['Beethovens nionde symfoni uruppförs', 1824, 'Med Glädjens ode – numera Europas hymn.'],
      ['Saxofonen patenteras av Adolphe Sax', 1846],
      ['Verdis opera La traviata har premiär', 1853],
      ['Edison uppfinner fonografen', 1877],
      ['Tjajkovskijs balett Svansjön har premiär', 1877],
      ['Debussy skriver Faunens eftermiddag', 1894],
      ['Sibelius skriver Finlandia', 1900],
      ['Stravinskijs Vårofferriten ger tumult i Paris', 1913],
      ['Gershwin skriver Rhapsody in Blue', 1924],
      ['Beatles ger ut debutalbumet Please Please Me', 1963],
      ['Woodstockfestivalen i USA', 1969],
      ['Hiphopen föds på en fest i Bronx', 1973],
      ['ABBA vinner Eurovision med Waterloo', 1974],
      ['Michael Jackson ger ut Thriller', 1982],
      ['Spotify startar i Stockholm', 2008],
    ]);
    cat('litteratur', 'Litteratur – när kom böckerna?', '📚', [
      ['Gutenberg trycker sin bibel', 1455],
      ['Don Quijote del 1 utkommer', 1605],
      ['Shakespeares First Folio ges ut', 1623],
      ['Robinson Crusoe av Daniel Defoe utkommer', 1719],
      ['Gullivers resor av Jonathan Swift utkommer', 1726],
      ['Goethes Faust del 1 utkommer', 1808],
      ['Mary Shelley skriver Frankenstein', 1818],
      ['Dickens Oliver Twist utkommer', 1838],
      ['Melvilles Moby Dick utkommer', 1851],
      ['Dostojevskijs Brott och straff utkommer', 1866],
      ['Lewis Carrolls Alice i Underlandet utkommer', 1865],
      ['Tolstojs Krig och fred utkommer', 1869],
      ['Jules Vernes Jorden runt på 80 dagar utkommer', 1872],
      ['Strindbergs Röda rummet utkommer', 1879],
      ['Ibsens Ett dockhem har urpremiär', 1879],
      ['Bram Stokers Dracula utkommer', 1897],
      ['Första Nobelpriset i litteratur delas ut', 1901],
      ['Selma Lagerlöfs Nils Holgerssons underbara resa utkommer', 1906],
      ['Selma Lagerlöf får Nobelpriset i litteratur', 1909],
      ['Joyces Ulysses utkommer', 1922],
      ['Kafkas Processen utkommer', 1925],
      ['Astrid Lindgrens Pippi Långstrump utkommer', 1945],
      ['Orwells 1984 utkommer', 1949],
      ['Tolkiens Härskarringen utkommer', 1954],
      ['Harry Potter och De Vises Sten utkommer', 1997],
      ['Bob Dylan får Nobelpriset i litteratur', 2016],
    ]);
    cat('filmteater', 'Film, teater och scen', '🎬', [
      ['Globe Theatre öppnar i London', 1599],
      ['Molière skriver Tartuffe', 1664],
      ['Gustav III invigar Operan i Stockholm', 1773],
      ['Dramaten grundas i Stockholm', 1788],
      ['Bröderna Lumière visar film för publik i Paris', 1895],
      ['Georges Méliès gör Resa till månen', 1902],
      ['Jazzsångaren blir första ljudfilmen', 1927],
      ['Fritz Lang gör Metropolis', 1927],
      ['Första Oscarsgalan hålls', 1929],
      ['Disneys Snövit blir första långa tecknade filmen', 1937],
      ['Trollkarlen från Oz och Borta med vinden har premiär', 1939],
      ['Orson Welles gör Medborgare Kane', 1941],
      ['Bergmans Sjunde inseglet har premiär', 1957],
      ['Spielbergs Hajen blir första sommarsuccén', 1975],
      ['Stjärnornas krig har premiär', 1977],
      ['Toy Story blir första datoranimerade långfilmen', 1995],
      ['Titanic har premiär', 1997],
      ['Netflix börjar med streaming', 2007],
      ['Sydkoreanska Parasit vinner Oscar för bästa film', 2020],
    ]);
    cat('arkitektur', 'Byggnader – när byggdes de?', '🏛️', [
      ['Parthenon på Akropolis börjar byggas', -447],
      ['Colosseum i Rom invigs', 80],
      ['Hagia Sofia i Konstantinopel invigs', 537],
      ['Notre-Dame i Paris börjar byggas', 1163],
      ['Brunelleschis kupol i Florens blir klar', 1436],
      ['Peterskyrkan i Rom invigs', 1626],
      ['Bygget av Taj Mahal påbörjas', 1632],
      ['Kristallpalatset i London invigs', 1851],
      ['Sagrada Família i Barcelona påbörjas', 1882],
      ['Eiffeltornet invigs i Paris', 1889],
      ['Bauhausskolan grundas i Weimar', 1919],
      ['Stockholms stadshus invigs', 1923],
      ['Villa Savoye ritas av Le Corbusier', 1931],
      ['Empire State Building blir klart', 1931],
      ['Frank Lloyd Wright bygger Fallingwater', 1937],
      ['Sydney Opera House invigs', 1973],
      ['Centre Pompidou invigs i Paris', 1977],
      ['Glaspyramiden vid Louvren invigs', 1989],
      ['Guggenheimmuseet i Bilbao öppnar', 1997],
      ['Burj Khalifa i Dubai invigs', 2010],
    ]);
  }

  // Två sorteringsset i spåret Kultur
  const ks = T.find(t => t.id === 'kultur');
  if (ks) {
    const B = (id, name, icon, years, def, where) => ({ id, name, icon, def: `${years}. ${def}`, where });
    const I = ([n, e, b, why]) => ({ n, e, b, why });
    const set = (id, name, icon, baskets, items, desc, defTitle) => ({ id, name, icon, speed: 0.35, defTitle, desc, baskets, items: items.map(I) });
    const M = {
      bar: B('bar', 'Barock', '🕯️', 'ca 1600–1750', 'Ornamenterad, dramatisk musik med generalbas.', 'Italien, Tyskland, Frankrike'),
      kla: B('kla', 'Wienklassicism', '🎻', 'ca 1750–1820', 'Klar form, balans och melodi – symfonin och stråkkvartetten föds.', 'Wien'),
      rom: B('rom', 'Romantik', '🌹', 'ca 1820–1900', 'Stora känslor, virtuoser och nationell musik.', 'Hela Europa'),
      nyt: B('nyt', '1900-talet och senare', '🎸', 'från 1900', 'Nya klanger – från Stravinskij till jazz, rock och pop.', 'Världen'),
    };
    const L = {
      tidig: B('tidig', 'Före 1800', '🪶', 'till 1799', 'Böcker från renässans, barock och upplysning.', 'Europa'),
      a1800: B('a1800', '1800-talet', '🕯️', '1800–1899', 'Romantikens och realismens romaner.', 'Europa och USA'),
      a1900: B('a1900', 'Första hälften av 1900-talet', '📰', '1900–1949', 'Modernismen och krigens tid.', 'Världen'),
      senare: B('senare', 'Från 1950', '🚀', 'från 1950', 'Efterkrigstidens och nutidens böcker.', 'Världen'),
    };
    const add = [
      set('musik-tid', 'Musikhistoria i tidsordning', '🎼', [M.bar, M.kla, M.rom, M.nyt], [
        ['Johann Sebastian Bach', '🎼', 'bar', 'Brandenburgkonserterna och Matteuspassionen.'],
        ['Antonio Vivaldi', '🎼', 'bar', 'Årstiderna – fyra violinkonserter.'],
        ['Georg Friedrich Händel', '🎼', 'bar', 'Messias med Hallelujakören.'],
        ['Joseph Haydn', '🎼', 'kla', 'Kallas symfonins fader.'],
        ['Wolfgang Amadeus Mozart', '🎼', 'kla', 'Trollflöjten och Figaros bröllop.'],
        ['Ludwig van Beethoven', '🎼', 'kla', 'Nio symfonier – bryggan mot romantiken.'],
        ['Frédéric Chopin', '🎼', 'rom', 'Pianomusik – nocturner och polonäser.'],
        ['Giuseppe Verdi', '🎼', 'rom', 'Operorna Aida och La traviata.'],
        ['Richard Wagner', '🎼', 'rom', 'Nibelungens ring – operor i jättelängd.'],
        ['Pjotr Tjajkovskij', '🎼', 'rom', 'Svansjön och Nötknäpparen.'],
        ['Igor Stravinskij', '🎼', 'nyt', 'Vårofferriten 1913 väckte skandal.'],
        ['George Gershwin', '🎼', 'nyt', 'Rhapsody in Blue – jazz möter konstmusik.'],
        ['The Beatles', '🎼', 'nyt', 'Popgruppen från Liverpool på 1960-talet.'],
        ['ABBA', '🎼', 'nyt', 'Vann Eurovision 1974 med Waterloo.'],
      ], 'Vilken tid hör tonsättaren eller musiken till? Dra till rätt epok.', 'Musiken genom tiderna'),
      set('litteratur-tid', 'Litteratur genom tiderna', '📚', [L.tidig, L.a1800, L.a1900, L.senare], [
        ['Don Quijote (Cervantes)', '📚', 'tidig', 'Del ett kom 1605.'],
        ['Robinson Crusoe (Defoe)', '📚', 'tidig', 'Utkom 1719.'],
        ['Gullivers resor (Swift)', '📚', 'tidig', 'Utkom 1726.'],
        ['Fredmans epistlar (Bellman)', '📚', 'tidig', 'Utkom 1790.'],
        ['Frankenstein (Mary Shelley)', '📚', 'a1800', 'Utkom 1818.'],
        ['Moby Dick (Melville)', '📚', 'a1800', 'Utkom 1851.'],
        ['Krig och fred (Tolstoj)', '📚', 'a1800', 'Utkom 1869.'],
        ['Röda rummet (Strindberg)', '📚', 'a1800', 'Utkom 1879.'],
        ['Dracula (Bram Stoker)', '📚', 'a1800', 'Utkom 1897.'],
        ['Nils Holgerssons underbara resa (Lagerlöf)', '📚', 'a1900', 'Utkom 1906–1907.'],
        ['Ulysses (Joyce)', '📚', 'a1900', 'Utkom 1922.'],
        ['Pippi Långstrump (Astrid Lindgren)', '📚', 'a1900', 'Utkom 1945.'],
        ['1984 (Orwell)', '📚', 'a1900', 'Utkom 1949.'],
        ['Härskarringen (Tolkien)', '📚', 'senare', 'Utkom 1954–1955.'],
        ['Harry Potter och De Vises Sten (Rowling)', '📚', 'senare', 'Utkom 1997.'],
      ], 'När kom boken ut? Dra den till rätt tidsperiod.', 'Böckerna genom tiderna'),
    ];
    add.forEach(s => { if (!ks.sets.some(x => x.id === s.id)) ks.sets.push(s); });
  }
})();
