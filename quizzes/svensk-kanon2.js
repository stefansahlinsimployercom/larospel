// Svensk kanon 2 – kompletterande quiz utifrån Sveriges officiella kulturkanon (spåret 'svenskkanon').
// KÄLLA: "En kulturkanon för Sverige", SOU 2025:92, Kanonutredningen (Kulturdepartementet), överlämnad till kulturminister
//   Parisa Liljestrand 2 september 2025. Regeringen: https://www.regeringen.se/pressmeddelanden/2025/09/en-kulturkanon-for-sverige-overlamnad-till-parisa-liljestrand/
//   Betänkandet (PDF): https://www.regeringen.se/contentassets/bbb7403c693c4c9cad9758918611bdab/en-kulturkanon-for-sverige-sou-202592.pdf
//   Listan hämtad ur Sveriges Radio Kulturnytt 2025-09-02: https://www.sverigesradio.se/artikel/kulturkanon-har-ar-hela-listan
//   OBS: regeringen/utredningen anger "100 verk", men SR-listan innehåller 109 poster i 11 kategorier (t.ex. några poster är parvisa
//   eller delposter). Alla 109 listade poster täcks nedan. Betänkandets PDF har inte kontrollerats rad för rad.
//
// Alla poster i den officiella kanonen (F = fanns redan i spåret svenskkanon, T = tillagd här):
// Litteratur, prosa: Det går an (Almqvist) T; Giftas (Strindberg) T; Gösta Berlings saga F; Muittalus sámid birra (Turi) T;
//   Kallocain F; Pippi Långstrump F; Utvandrarna F; Katitzi (Taikon) T; Den vedervärdige mannen från Säffle T
// Litteratur, dikter: Lucidor T; Fredmans epistel 30 (Bellman) T; Lenngren T; Stagnelius T; Södergran T; Lagerkvist (Det är vackrast
//   när det skymmer) T; Ferlin T; Ekelöf T; Tranströmer T; Sonja Åkesson T
// Bild och form: Härkeberga kyrka (Albertus Pictor) T; Gripsholms slott T; Ehrenstrahl T; Kungliga slottet (Tessin/Hårleman) T;
//   Nordisk sommarkväll (Bergh) T; Lilla Hyttnäs T; Målningarna till templet (Hilma af Klint) T; Tomtebobarnen F;
//   Stockholms stadshus F; Fahlström T
// Musik: Drottningholmsmusiken T; Sjung med oss mamma T; Midsommarvaka T; Hjort Anders Olsson T; Flyttningssång/Till kåtan och hemmet T;
//   Calle Schewens vals/Möte i monsunen T; Förklädd gud T; Aniara (Blomdahl) T; Jazz på svenska T; Symfoni nr 7 (Pettersson) T
// Film och scenkonst: Drottningholms slottsteater T; Lejonets unge (Stéenhoff) T; Ett drömspel F; Körkarlen T; Gullregn (Karl-Gerhard) T;
//   Fröken Julie (Cullberg) T; Det sjunde inseglet F (nämnt i personquizet; här som fråga); Dom kallar oss mods T; Fars lille påg T; Medeas barn T
// Vetenskap och facklitteratur: Heliga Birgittas uppenbarelser T; Olaus Magnus T; Christinas självbiografi T; Lappländsk resa T;
//   Drömbok (Swedenborg) T; Fädernas gudasaga T; Svenska folkets underbara öden T; Barnets århundrade T; Kris i befolkningsfrågan T; Vägmärken T
// Rätt och rättvisa: Magnus Erikssons landslag T; 1734 års lag T; 1766 tryckfrihetsförordning F; offentlighetsprincipen F;
//   1809 års regeringsform T; Rättegångsbalken T; Europakonventionen T; Brottsbalken T; 1974 års regeringsform T; Allemansrätten T
// Religion: Husaby kyrka T; Vadstena kloster T; Horologium Mirabile Lundense T; Malmö psalmbok T; Gustav Vasas bibel T; Konventikelplakatet T;
//   Marstrands synagoga T; O store Gud T; kvinnliga präster T; Nattvardsgästerna T
// Ekonomi: Falu koppargruva T; Riksbanken T; Storskiftet T; Näringsfrihetsförordningen T; Norrköpings industrilandskap T; Harsprånget T;
//   pensionsreformen T; Saltsjöbadsavtalet T; IKEA Älmhult T; särbeskattningen T
// Uppfinningar: Luft- och eldmaskinen T; Systema naturae T (Linné fanns bara som person); Tabellverket T; Kakelugnen T; JO-ämbetet T;
//   Göta kanal T; Nobelpriset F (som person-fråga); Sfäriska rullagret T; Viggen T; Föräldraledighet T
// Offentligt liv: Gustavianum T; 1634 års regeringsform T; Lappkodicillen T; SAOB T; Läsebok för folkskolan T; Riksdagshuset T;
//   Brunnsviks folkhögskola T; Vasaloppet T; Folkhemstalet T; Radiohuset T
// Sammanlagt: 109 poster; 8 fanns redan (delvis), 101 tillagda. (Spelets äldre verk som Röda rummet, Hemsöborna, Nils Holgersson,
//   Fridas visor och Aniara (Martinson) finns INTE i den officiella kanonen.)
(() => {
  const N = (q, a, info) => ({ q, a, ...(info ? { info } : {}) });
  const track = (window.TRACKS || []).find(t => t.id === 'svenskkanon');
  if (!track) return;
  const have = new Set(track.quizzes.map(z => z.id));
  const add = z => { if (!have.has(z.id)) { have.add(z.id); track.quizzes.push(z); } };

  add({ id: 'svenskkanon/kanon-litteratur', title: 'Kulturkanonen: Litteratur', time: 600, items: [
    N('Almqvists roman om ett par som vägrar gifta sig, 1839', ['Det går an']),
    N('Strindbergs novellsamling om äktenskap, 1884–86', ['Giftas', 'Giftas Äktenskapshistorier', 'Äktenskapshistorier']),
    N('Vem skrev Muittalus sámid birra (En bok om lapparnas liv, 1910)?', ['Johan Turi', 'Turi']),
    N('Vem skrev böckerna om den romska flickan Katitzi?', ['Katarina Taikon', 'Taikon']),
    N('Vilket författarpar skrev Den vedervärdige mannen från Säffle?', ['Sjöwall och Wahlöö', 'Maj Sjöwall och Per Wahlöö', 'Sjöwall Wahlöö', 'Maj Sjöwall and Per Wahlöö']),
    N('Vem skrev dikten Skulle jag sörja, då vore jag tokot (1600-tal)?', ['Lasse Lucidor', 'Lucidor']),
    N('Bellmans Fredmans epistlar: epistel nr 30 börjar "Drick ur ditt glas, se..." vad?', ['Döden på dig väntar', 'Döden']),
    N('Vem skrev Några ord till min k. dotter, ifall jag hade någon (Skaldeförsök)?', ['Anna Maria Lenngren', 'Lenngren']),
    N('Vem skrev Vän! I förödelsens stund?', ['Stagnelius', 'Erik Johan Stagnelius']),
    N('Vem skrev Triumf att finnas till... (Septemberlyran)?', ['Edith Södergran', 'Södergran']),
    N('Vem skrev Det är vackrast när det skymmer (Kaos)?', ['Pär Lagerkvist', 'Lagerkvist']),
    N('Vem skrev Stjärnorna kvittar det lika (En döddansares visor)?', ['Nils Ferlin', 'Ferlin']),
    N('Vem skrev Eufori ur Färjesång?', ['Gunnar Ekelöf', 'Ekelöf']),
    N('Vem skrev Den halvfärdiga himlen?', ['Tomas Tranströmer', 'Tranströmer']),
    N('Vem skrev Äktenskapsfrågan I–II ur Husfrid?', ['Sonja Åkesson', 'Åkesson']),
  ] });

  add({ id: 'svenskkanon/kanon-bild', title: 'Kulturkanonen: Bild och form', time: 600, items: [
    N('Medeltida kalkmålningar i Härkeberga kyrka – vem målade dem?', ['Albertus Pictor', 'Albertus']),
    N('Vilket slott i Mariefred rymmer statens porträttsamling?', ['Gripsholm', 'Gripsholms slott']),
    N('Vem målade Självporträtt med allegorier (1600-tal)?', ['Ehrenstrahl', 'David Klöcker Ehrenstrahl', 'Klöcker Ehrenstrahl']),
    N('Vilket slott ritades av Tessin d.y. och Carl Hårleman och ligger på Stadsholmen?', ['Kungliga slottet', 'Stockholms slott', 'Slottet']),
    N('Vem målade Nordisk sommarkväll (1899–1900)?', ['Richard Bergh', 'Bergh']),
    N('Vilket hem i Sundborn skapades av Karin och Carl Larsson?', ['Lilla Hyttnäs', 'Hyttnäs']),
    N('Vem målade Målningarna till templet?', ['Hilma af Klint', 'af Klint']),
    N('Vem skrev och tecknade Tomtebobarnen?', ['Elsa Beskow', 'Beskow']),
    N('Vilken byggnad av Ragnar Östberg invigdes 1923 vid Riddarfjärden?', ['Stockholms stadshus', 'Stadshuset']),
    N('Vem skapade verket Sitting… Six months later. Version A?', ['Öyvind Fahlström', 'Fahlström']),
  ] });

  add({ id: 'svenskkanon/kanon-musik', title: 'Kulturkanonen: Musik', time: 600, items: [
    N('Vem komponerade Drottningholmsmusiken (1744)?', ['Johan Helmich Roman', 'Roman', 'Helmich Roman']),
    N('Vem skrev barnvisesamlingen Sjung med oss mamma?', ['Alice Tegnér', 'Tegnér']),
    N('Vem komponerade Midsommarvaka (Svensk rapsodi nr 1)?', ['Hugo Alfvén', 'Alfvén']),
    N('Vilken spelman från Delsbo finns inspelad med bl.a. tre låtar i kanonen?', ['Hjort Anders Olsson', 'Hjort Anders']),
    N('Vilka två samiska personer skrev Flyttningssång och Till kåtan och hemmet?', ['Lars Sikku och Frida Johansson', 'Sikku och Johansson', 'Lars Sikku', 'Frida Johansson']),
    N('Vem skrev Calle Schewens vals och Möte i monsunen?', ['Evert Taube', 'Taube']),
    N('Vem komponerade Förklädd gud (op 24)?', ['Lars-Erik Larsson', 'Larsson']),
    N('Vem komponerade operan Aniara (1959)?', ['Karl-Birger Blomdahl', 'Blomdahl']),
    N('Vem spelade in Jazz på svenska (1964)?', ['Jan Johansson', 'Johansson']),
    N('Vem komponerade Symfoni nr 7?', ['Allan Pettersson', 'Pettersson']),
  ] });

  add({ id: 'svenskkanon/kanon-film-scen', title: 'Kulturkanonen: Film och scenkonst', time: 600, items: [
    N('Vilken slottsteater byggdes av Carl Fredrik Adelcrantz och är bevarad från 1766?', ['Drottningholms slottsteater', 'Drottningholm', 'Drottningholmsteatern']),
    N('Vem skrev pjäsen Lejonets unge, uppförd på Sundsvalls teater?', ['Frida Stéenhoff', 'Stéenhoff', 'Steenhoff']),
    N('Vem skrev pjäsen Ett drömspel?', ['Strindberg', 'August Strindberg']),
    N('Vem regisserade stumfilmen Körkarlen (1921)?', ['Victor Sjöström', 'Sjöström']),
    N('Vilken revy av Karl-Gerhard innehåller kupletten Den ökända hästen från Troja?', ['Gullregn']),
    N('Vem koreograferade baletten Fröken Julie (1950)?', ['Birgit Cullberg', 'Cullberg']),
    N('Vem regisserade Det sjunde inseglet (1957)?', ['Ingmar Bergman', 'Bergman']),
    N('Vilka gjorde dokumentärfilmen Dom kallar oss mods (1968)?', ['Stefan Jarl och Jan Lindqvist', 'Stefan Jarl', 'Jarl']),
    N('Vilken skådespelare är förknippad med filmfarsen Fars lille påg?', ['Nils Poppe', 'Poppe']),
    N('Vilken pjäs av Suzanne Osten och Per Lysander sattes upp på Unga Klara?', ['Medeas barn']),
  ] });

  add({ id: 'svenskkanon/kanon-fackbok', title: 'Kulturkanonen: Vetenskap och facklitteratur', time: 600, items: [
    N('Vilken helgon fick Uppenbarelser som nedtecknades på 1300-talet?', ['Birgitta', 'Heliga Birgitta', 'Sankta Birgitta']),
    N('Vem skrev Historia om de nordiska folken (1555)?', ['Olaus Magnus']),
    N('Vilken drottning skrev en självbiografi?', ['Kristina', 'Drottning Kristina', 'Christina']),
    N('Vem skrev Lappländsk resa (Iter Lapponicum)?', ['Linné', 'Carl von Linné']),
    N('Vem skrev Drömbok, en dagbok över sina drömmar (1700-tal)?', ['Swedenborg', 'Emanuel Swedenborg']),
    N('Vem skrev Fädernas gudasaga?', ['Viktor Rydberg', 'Rydberg']),
    N('Vem skrev Svenska folkets underbara öden?', ['Carl Grimberg', 'Grimberg']),
    N('Vem skrev Barnets århundrade (1900)?', ['Ellen Key', 'Key']),
    N('Vilka skrev Kris i befolkningsfrågan (1934)?', ['Alva och Gunnar Myrdal', 'Myrdal', 'Myrdals', 'Alva Myrdal och Gunnar Myrdal']),
    N('Vem skrev Vägmärken, utgiven postumt 1963?', ['Dag Hammarskjöld', 'Hammarskjöld']),
  ] });

  add({ id: 'svenskkanon/kanon-ratt', title: 'Kulturkanonen: Rätt och rättvisa', time: 600, items: [
    N('Vilken kung gav ut ett landslag på 1300-talet?', ['Magnus Eriksson']),
    N('Vilket års lag gällde i stora delar i över 200 år från 1734?', ['1734 års lag', 'Sveriges rikes lag', '1734']),
    N('Vilket års regeringsform antogs efter Gustav IV Adolfs avsättning?', ['1809']),
    N('Vilken balk från 1942 reglerar rättegången?', ['Rättegångsbalken']),
    N('Vilken europeisk konvention skyddar mänskliga rättigheter och ingår i kanonen?', ['Europakonventionen', 'Europeiska konventionen', 'Europakonventionen om de mänskliga rättigheterna']),
    N('Vilken lag från 1962 innehåller Sveriges straffbestämmelser?', ['Brottsbalken']),
    N('Vilken regeringsform trädde i kraft 1975 (antagen 1974)?', ['1974 års regeringsform', 'Regeringsformen']),
    N('Vilken rätt gör att alla får vistas i naturen och plocka bär?', ['Allemansrätten', 'Allemansrätt']),
    N('Vilken princip ger alla rätt att ta del av allmänna handlingar?', ['Offentlighetsprincipen']),
    N('Vilken förordning från 1766 var världens första om tryckfrihet?', ['Tryckfrihetsförordningen', '1766 års tryckfrihetsförordning']),
  ] });

  add({ id: 'svenskkanon/kanon-religion', title: 'Kulturkanonen: Religion', time: 600, items: [
    N('Vilken kyrka vid Skara anses vara Sveriges äldsta kristna plats (olofskällan)?', ['Husaby', 'Husaby kyrka']),
    N('Vilket kloster grundades av Heliga Birgitta?', ['Vadstena kloster', 'Vadstena', 'Vadstena abbey']),
    N('Vilket astronomiskt ur i Lunds domkyrka kallas på latin Horologium ...?', ['Horologium Mirabile Lundense', 'Lunds astronomiska ur', 'Astronomiska uret']),
    N('Vilken psalmbok gavs ut av Christiern Pedersen på 1500-talet?', ['Malmö psalmbok', 'Malmöpsalmboken']),
    N('Vilken bokutgåva från 1541 är en svensk översättning kallad Gustav Vasas ...?', ['Bibel', 'Gustav Vasas bibel', 'Bibeln']),
    N('Vilket placat från 1726 förbjöd enskilda religiösa sammankomster?', ['Konventikelplakatet', 'Konventikelplakat']),
    N('Vilken stad på västkusten har en synagoga från 1800-talet?', ['Marstrand']),
    N('Vilken psalm skrevs av Carl Boberg 1885?', ['O store Gud']),
    N('Vilket beslut 1958 gjorde att kvinnor kunde prästvigas?', ['Kyrkomötets beslut om kvinnliga präster', 'Kvinnliga präster', 'Kvinnliga prästers rätt', 'Prästvigning av kvinnor']),
    N('Vilken Bergmanfilm från 1963 om en präst i tvivel finns i kanonen under religion?', ['Nattvardsgästerna']),
  ] });

  add({ id: 'svenskkanon/kanon-ekonomi', title: 'Kulturkanonen: Ekonomi', time: 600, items: [
    N('Vilken gruva i Dalarna är UNESCO-världsarv?', ['Falu koppargruva', 'Falun', 'Stora Kopparberget']),
    N('Vilken är världens äldsta centralbank, grundad 1668?', ['Riksbanken', 'Sveriges Riksbank']),
    N('Vilken jordreform från 1749 samlade böndernas utspridda ägor?', ['Storskiftet', 'Storskifte']),
    N('Vilken förordning av Gripenstedt 1864 avskaffade skråtvånget?', ['Näringsfrihetsförordningen', 'Näringsfriheten']),
    N('Vilken industristad vid Motala ström har ett välbevarat industrilandskap?', ['Norrköping']),
    N('Vilket stora vattenkraftverk i Lule älv invigdes på 1950-talet?', ['Harsprånget']),
    N('Vilken reform på 1990-talet ändrade pensionssystemet?', ['Pensionsreformen', 'Pensionsreform']),
    N('Vilket avtal mellan LO och SAF slöts 1938?', ['Saltsjöbadsavtalet', 'Saltsjöbadsavtal']),
    N('Vilket varuhus i Älmhult grundades av Ingvar Kamprad?', ['IKEA', 'Ikea']),
    N('Vilken beskattningsreform från 1971 gjorde makar skattemässigt separata?', ['Särbeskattning', 'Särbeskattningen', 'Särbeskattning av gifta']),
  ] });

  add({ id: 'svenskkanon/kanon-uppfinningar', title: 'Kulturkanonen: Uppfinningar och innovationer', time: 600, items: [
    N('Vilken sorts maskin byggde Mårten Triewald (Luft- och ...)?', ['Eldmaskinen', 'Luft- och eldmaskinen', 'Luft och eldmaskin']),
    N('Vilket av Linnés verk från 1735 klassificerar naturen?', ['Systema naturae']),
    N('Vilken kommission under Pehr Wargentin skapade befolkningsstatistik?', ['Tabellverket', 'Tabellkommissionen']),
    N('Vilken uppvärmningsapparat uppfanns av Wrede och Cronstedt?', ['Kakelugn', 'Kakelugnen']),
    N('Vilket ämbete skapades av Hans Järta för att granska myndigheter?', ['Justitieombudsmannen', 'JO', 'Riksdagens ombudsmän']),
    N('Vilken kanal byggdes av Baltzar von Platen?', ['Göta kanal']),
    N('Vilket pris skapades av Alfred Nobel?', ['Nobelpriset']),
    N('Vilket lager uppfann Sven Wingquist (SKF)?', ['Sfäriska rullagret', 'Kullager', 'Det sfäriska rullagret', 'Självinställande kullager']),
    N('Vilket stridsflygplan från Saab togs fram på 1960-talet?', ['Viggen', 'Saab 37 Viggen']),
    N('Vilken reform från 1974 gav pappor rätt till betald ledighet?', ['Föräldraledighet', 'Pappaledighet', 'Föräldraförsäkringen']),
  ] });

  add({ id: 'svenskkanon/kanon-offentligt', title: 'Kulturkanonen: Offentligt liv', time: 600, items: [
    N('Vilken byggnad i Uppsala (1600-tal) rymmer ett anatomiskt teater?', ['Gustavianum']),
    N('Vilken regeringsform skrevs av Axel Oxenstierna 1634?', ['1634 års regeringsform', 'Regeringsformen 1634']),
    N('Vilket tillägg 1751 gav samerna rättigheter över gränsen mellan Sverige och Norge?', ['Lappkodicillen', 'Lappkodicill']),
    N('Vilken ordbok började ges ut 1893 (förkortas SAOB)?', ['Svenska Akademiens ordbok', 'SAOB']),
    N('Vilken skolbok från 1868 användes i folkskolan?', ['Läsebok för folkskolan']),
    N('Vilken byggnad vid Helgeandsholmen ritades av Helgo Zettervall?', ['Riksdagshuset', 'Riksdagshuset i Stockholm', 'Riksdagen']),
    N('Vilken folkhögskola vid Dalälven startades av Karl-Erik Forsslund?', ['Brunnsviks folkhögskola', 'Brunnsvik']),
    N('Vilket skidlopp går från Sälen till Mora?', ['Vasaloppet']),
    N('Vilket tal av Per Albin Hansson 1928 handlade om samhället som ett hem?', ['Folkhemstalet', 'Folkhemmet', 'Folkhem']),
    N('Vilken byggnad i Stockholm är Sveriges Radios hus (Erik Ahnborg, Sune Lindström)?', ['Radiohuset']),
  ] });
})();
