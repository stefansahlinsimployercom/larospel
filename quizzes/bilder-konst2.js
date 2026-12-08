// 30 konstverk till i Känn igen bilden › Berömda konstverk. Bara verk vars Wikipedia-bild ligger på Commons (fri licens)
// är valda – spelet hoppar annars över bilden. Format som övriga bilduppsättningar: n = svar, w = Wikipedia-artikel, info = fakta efter svaret.
(() => {
  const bilder = (window.TRACKS || []).find(t => t.id === 'bilder'); if (!bilder) return;
  const set = bilder.sets.find(s => s.id === 'konst'); if (!set) return;
  const have = new Set(set.items.map(i => i.w));
  const add = (n, w, info) => { if (!have.has(w)) { have.add(w); set.items.push({ n, w, info }); } };
  add('Las Meninas (Velázquez)', 'en:Las_Meninas', 'Hovmålaren Velázquez målar sig själv i bilden – tillsammans med den spanska prinsessan och hennes hovdamer. Spegeln i bakgrunden visar kungaparet.');
  add('Kyssen (Klimt)', 'en:The_Kiss_(Klimt)', 'Ett par svepta i guld och mönster – jugendens (Wiener Secession) mest kända verk, målat 1907–08.');
  add('American Gothic (Grant Wood)', 'en:American_Gothic', 'Bonden med grep och hans dotter framför ett hus i gotisk stil – 1930, en av USA:s mest parodierade målningar.');
  add('Impression, soluppgång (Monet)', 'en:Impression,_Sunrise', 'Titeln gav impressionismen dess namn – en kritiker använde ordet som förlöjligande 1874.');
  add('Lustarnas trädgård (Bosch)', 'en:The_Garden_of_Earthly_Delights', 'Ett triptyk med paradiset, lustarna och helvetet – fantasifulla varelser och detaljer från ca 1500.');
  add('Adams skapelse (Michelangelo)', 'en:The_Creation_of_Adam', 'Gud och Adam som nästan nuddar varandras fingrar – del av taket i Sixtinska kapellet, ca 1511.');
  add('Frihet som leder folket (Delacroix)', 'en:Liberty_Leading_the_People', 'Marianne med trikoloren leder folket över barrikaderna i julirevolutionen 1830 – Frankrikes nationalsymbol.');
  add('Whistlers mor', 'en:Whistler\'s_Mother', 'Egentligen "Arrangemang i grått och svart nr 1" – ett lugnt profilporträtt av konstnärens mor, 1871.');
  add('Nighthawks (Hopper)', 'en:Nighthawks_(Hopper)', 'Nattgäster på ett upplyst hörncafé i en tom storstad – 1942, symbol för modern ensamhet.');
  add('Arnolfinis bröllop (van Eyck)', 'en:Arnolfini_Portrait', 'Spegeln bakom paret visar hela rummet – med konstnären själv. Oljemåleri från 1434 med enormt noggranna detaljer.');
  add('Hövagnen (Constable)', 'en:The_Hay_Wain', 'Ett engelskt landskap vid floden Stour, 1821 – Constable målade natur som den såg ut, inte som idealbild.');
  add('Vandraren över dimhavet (Friedrich)', 'en:Wanderer_above_the_Sea_of_Fog', 'En ensam man med ryggen mot oss framför ett dimmigt berglandskap – romantikens mest kända bild, ca 1818.');
  add('Axplockerskorna (Millet)', 'en:The_Gleaners', 'Tre fattiga kvinnor plockar kvarlämnade ax efter skörden, 1857 – realismen tog arbetarna på allvar.');
  add('Roddarnas frukost (Renoir)', 'en:Luncheon_of_the_Boating_Party', 'Vänner äter och dricker på en terrass vid Seine, 1881 – impressionismens glada ljus och sällskapsliv.');
  add('Olympia (Manet)', 'en:Olympia_(Manet)', 'En naken kvinna som blickar rakt på betraktaren – väckte skandal på Salongen 1865.');
  add('En söndagseftermiddag på La Grande Jatte (Seurat)', 'en:A_Sunday_Afternoon_on_the_Island_of_La_Grande_Jatte', 'Gjord av tusentals små färgprickar – pointillismen, 1884–86.');
  add('Medusas flotte (Géricault)', 'en:The_Raft_of_the_Medusa', 'Överlevande från ett förlist fartyg 1816 – ett upprörande, verklighetsbaserat motiv i romantikens stil.');
  add('Mjölkpigan (Vermeer)', 'en:The_Milkmaid_(Vermeer)', 'En piga som hälver mjölk – vardagsliv i holländskt ljus, ca 1658.');
  add('Vy över Delft (Vermeer)', 'en:View_of_Delft', 'Staden i molnigt ljus över vattnet, ca 1660 – Proust kallade det "världens vackraste målning".');
  add('Den vitruvianska människan (Leonardo)', 'en:Vitruvian_Man', 'En människa i en cirkel och en kvadrat – Leonardos studie av kroppens proportioner, ca 1490.');
  add('Den tredje maj 1808 (Goya)', 'en:The_Third_of_May_1808', 'Franska soldater skjuter spanska rebeller – en av de första stora anklagelserna mot krigets grymhet.');
  add('Saturnus slukar sitt barn (Goya)', 'en:Saturn_Devouring_His_Son', 'En av Goyas "svarta målningar" som han målade på väggen i sitt eget hus – mörk och skräckinjagande.');
  add('Jägarna i snön (Bruegel)', 'en:Hunters_in_the_Snow', 'Ett vinterlandskap med jägare, hundar och skridskoåkare, 1565 – ett av konsthistoriens mest älskade årstidsbilder.');
  add('Dam med hermelin (Leonardo)', 'en:Lady_with_an_Ermine', 'Ett av Leonardos fyra bevarade kvinnoporträtt – en ung kvinna med ett litet djur i famnen, ca 1490.');
  add('Mattheus kallelse (Caravaggio)', 'en:The_Calling_of_Saint_Matthew', 'Ljuset strålar in i det mörka rummet – barockens dramatiska kontraster (chiaroscuro), ca 1600.');
  add('Ofelia (Millais)', 'en:Ophelia_(Millais)', 'Shakespeares Ofelia flyter i en blommande flod – en detaljrik prerafaelitisk målning, 1851–52.');
  add('Babels torn (Bruegel)', 'en:The_Tower_of_Babel_(Bruegel)', 'Det jättelika tornet som aldrig blev färdigt – bibelns berättelse om språkförbistringen, 1563.');
  add('Den sovande zigenerskan (Rousseau)', 'en:The_Sleeping_Gypsy', 'En drömlik, naivistisk bild där ett lejon luktar på en sovande kvinna i månljus, 1897.');
  add('Näckrosor (Monet)', 'en:Water_Lilies', 'Monet målade ett 250-tal näckrosbilder i sin trädgård i Giverny – han fångade ljus och reflektioner i vattnet.');
  add('Anatomilektionen (Rembrandt)', 'en:The_Anatomy_Lesson_of_Dr._Nicolaes_Tulp', 'Doktor Tulp visar hur armens senor fungerar på ett lik – ett grupporträtt från 1632 som gjorde Rembrandt känd.');
})();
