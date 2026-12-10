// Högre eller lägre? – 29 kategorier till: toppfart hos fordon, äldsta varelser, byggnaders ålder, jordens tidsskala, månar, stjärnor, mikrovärlden,
// organens vikt, föremåls vikt, smältpunkter, densitet, energi, utsläpp, BNP, språk, öknar och sjöar, ljusets restid, rymdfart, gener, filmintäkter,
// böcker, friidrottsrekord, kalorier, spelens tal, befolkningens historia, avstånd i rymden, stora tal och reaktionstid.
// Alla värden är avrundade; där källorna spretar finns en note.
(() => {
  const T = window.TRACKS ||= [];
  const t = T.find(x => x.id === 'hogrelagre'); if (!t) return;
  const hist = t.categories.findIndex(c => c.fromHistory);
  const have = new Set(t.categories.map(c => c.id));
  // items: [namn, värde, emoji, note?]
  const mk = (id, name, icon, unit, more, less, rows) => ({ id, name, icon, unit, more, less,
    items: rows.map(r => { const o = { n: r[0], v: r[1], e: r[2] }; if (r[3]) o.note = r[3]; return o; }) });
  const S = 'Större', s = 'Mindre';
  const cats = [
    mk('fordonsfart', 'Fordons toppfart', '🚀', 'km/h', 'Snabbare', 'Långsammare', [
      ['Cykel (vanlig fart)', 25, '🚲'], ['Galopperande häst', 70, '🐎'], ['X2000 (maxfart i trafik)', 200, '🚆'], ['Formel 1-bil', 370, '🏎️', 'Över 370 km/h på de snabbaste banorna.'],
      ['Bugatti Chiron Super Sport 300+', 490, '🚗', 'Rekord på testbana 490 km/h.'], ['TGV (världsrekord på räls)', 575, '🚄'], ['Jumbojet (marschfart)', 900, '✈️'],
      ['Concorde', 2180, '🛩️'], ['Apollo 10 (på väg hem från Månen)', 39900, '🚀', 'Snabbaste bemannade farten någonsin.'],
    ]),
    mk('aldstalevande', 'Äldsta levande varelserna', '🌳', 'år', 'Äldre', 'Yngre', [
      ['Gamla Tjikko (gran, Dalarna)', 9500, '🌲', 'Rotsystemet är så gammalt; stammen byts ut.'], ['Methuselah (tall, Kalifornien)', 4800, '🌲'], ['General Sherman (jättesekvoja)', 2300, '🌳'],
      ['Ming (havsmussla)', 507, '🐚'], ['Grönlandshaj', 400, '🦈', 'Äldsta kända exemplar uppskattas till 250-500 år.'], ['Jonathan (jättesköldpadda)', 190, '🐢'],
      ['Jeanne Calment (människa)', 122, '👵'], ['Asiatisk elefant', 65, '🐘'],
    ]),
    mk('byggnadsalder', 'Hur gammalt är bygget?', '🏛️', 'år', 'Äldre', 'Yngre', [
      ['Stonehenge', 5000, '🗿'], ['Cheopspyramiden', 4500, '🔺'], ['Kolosseum', 1950, '🏟️'], ['Hagia Sofia', 1500, '🕌'],
      ['Chichén Itzá (pyramiden)', 1000, '🛕', 'Ungefär.'], ['Notre-Dame', 860, '⛪', 'Bygget började 1163.'], ['Vasaskeppet', 400, '⛵'], ['Eiffeltornet', 137, '🗼'],
    ]),
    mk('geotid', 'Jordens och livets tidsskala', '🦖', 'miljoner år sedan', 'Längre sedan', 'Närmare', [
      ['Universums födelse (big bang)', 13800, '💥'], ['Solsystemet bildas', 4600, '☀️'], ['Första livet (bakterier)', 3700, '🦠', 'Äldsta tydliga spåren ca 3,5-3,7 miljarder år.'],
      ['Kambriska explosionen', 540, '🦐'], ['Landväxter', 470, '🌿'], ['Första dinosaurierna', 230, '🦕'], ['Dinosaurierna dör ut', 66, '☄️'],
      ['Homo sapiens uppstår', 0.3, '🧑'], ['Jordbruket börjar', 0.012, '🌾'],
    ]),
    mk('manar', 'Månar och dvärgplaneter', '🌙', 'km i diameter', S, s, [
      ['Ganymedes (Jupiter)', 5268, '🪐', 'Större än planeten Merkurius.'], ['Titan (Saturnus)', 5150, '🟠'], ['Callisto (Jupiter)', 4821, '🪐'], ['Io (Jupiter)', 3643, '🌋'],
      ['Jordens måne', 3474, '🌙'], ['Europa (Jupiter)', 3122, '🧊'], ['Triton (Neptunus)', 2707, '🔵'], ['Pluto', 2377, '⚪'], ['Enceladus (Saturnus)', 504, '❄️'], ['Phobos (Mars)', 22, '🪨'],
    ]),
    mk('stjarnradie', 'Stjärnors storlek', '⭐', 'solradier', S, s, [
      ['Jorden', 0.009, '🌍', 'Solen rymmer drygt en miljon jordklot.'], ['Proxima Centauri', 0.15, '🔴'], ['Solen', 1, '☀️'], ['Sirius A', 1.7, '✨'], ['Arcturus', 25, '🟠'],
      ['Aldebaran', 44, '🟠'], ['Rigel', 79, '🔵'], ['Betelgeuse', 760, '🔴', 'Osäker, ungefär 700-900 solradier.'],
    ]),
    mk('mikrovarlden', 'Hur litet är det?', '🔬', 'nanometer', S, s, [
      ['Väteatom', 0.1, '⚛️'], ['DNA-spiralens bredd', 2, '🧬'], ['Hemoglobin-molekyl', 5, '🩸'], ['Influensavirus', 100, '🦠'], ['Bakterien E. coli (längd)', 2000, '🧫'],
      ['Röd blodkropp', 7000, '🔴'], ['Mänskligt hårstrå (tjocklek)', 70000, '💇', 'Ungefär 0,07 mm.'], ['Äggcell', 100000, '🥚', '0,1 mm, nästan synlig för blotta ögat.'],
    ]),
    mk('organvikt', 'Kroppsdelars vikt', '🫀', 'gram', 'Tyngre', 'Lättare', [
      ['Huden', 4000, '🧍', 'Kroppens största organ.'], ['Levern', 1500, '🫀'], ['Hjärnan', 1400, '🧠'], ['Lungorna (båda)', 1000, '🫁'], ['Hjärtat', 300, '❤️'],
      ['Njurarna (båda)', 290, '🫘'], ['Mjälten', 150, '🩸'], ['Sköldkörteln', 20, '🦋'],
    ]),
    mk('foremalsvikt', 'Vad väger det?', '⚖️', 'kg', 'Tyngre', 'Lättare', [
      ['Enkrona (mynt)', 0.007, '🪙', 'Ungefär 7 gram.'], ['Smartphone', 0.18, '📱'], ['Fotboll', 0.43, '⚽'], ['Bowlingklot', 7, '🎳'], ['Skivstång (OS-stång)', 20, '🏋️'],
      ['Personbil', 1500, '🚗'], ['Spårvagn', 40000, '🚋', 'Ungefär.'], ['Eiffeltornet', 10100000, '🗼'], ['Cheopspyramiden', 5900000000, '🔺', 'Ungefär 5,9 miljoner ton.'],
    ]),
    mk('smaltpunkt', 'Smältpunkt', '🔥', '°C', 'Högre', 'Lägre', [
      ['Kvicksilver', -39, '🌡️', 'Flytande vid rumstemperatur.'], ['Is (vatten)', 0, '🧊'], ['Gallium', 30, '🫠', 'Smälter i handen.'], ['Tenn', 232, '🥫'], ['Bly', 327, '⚙️'],
      ['Aluminium', 660, '🥤'], ['Guld', 1064, '🥇'], ['Koppar', 1085, '🔌'], ['Järn', 1538, '🔩'], ['Wolfram', 3422, '💡', 'Högst av alla metaller.'],
    ]),
    mk('densitet', 'Vad är tyngst per liter?', '🧪', 'g/cm³', 'Tätare', 'Lättare', [
      ['Luft', 0.0012, '💨'], ['Kork', 0.24, '🍾'], ['Ek (trä)', 0.75, '🌳'], ['Is', 0.92, '🧊', 'Därför flyter isen i vatten.'], ['Vatten', 1, '💧', 'Definierar måttet 1 g/cm³.'],
      ['Aluminium', 2.7, '🥤'], ['Järn', 7.9, '🔩'], ['Kvicksilver', 13.5, '🌡️'], ['Guld', 19.3, '🥇'], ['Osmium', 22.6, '⚫', 'Tätaste grundämnet.'],
    ]),
    mk('energikwh', 'Hur mycket energi?', '🔋', 'kWh', 'Mer', 'Mindre', [
      ['Ladda en mobil', 0.015, '📱'], ['En glödlampa (60 W) i en timme', 0.06, '💡'], ['En tvätt', 1, '🧺', 'Varierar med program.'], ['Din mat under ett dygn', 2.4, '🍝', '2000 kcal är ungefär 2,3 kWh.'],
      ['En liter bensin', 9, '⛽'], ['Elbil, 100 km', 18, '🔌'], ['Villans el under ett år', 20000, '🏠', 'Stor spridning, särskilt med eluppvärmning.'], ['Sveriges elanvändning under ett år', 135000000000, '⚡', 'Ca 135 TWh.'],
    ]),
    mk('utslapp', 'Klimatutsläpp', '🌍', 'kg koldioxid', 'Mer', 'Mindre', [
      ['Tåg, 100 km i Sverige', 0.5, '🚆', 'Mycket låg tack vare fossilfri el; ungefärligt.'], ['Bil (bensin), 100 km', 15, '🚗', 'Ungefär 6 liter per 100 km.'], ['Kyckling, 1 kg', 6, '🍗', 'Ungefär.'],
      ['Nötkött, 1 kg', 30, '🥩', 'Stor spridning, ungefär 15-60.'], ['Flyg Stockholm-Malaga t/r', 700, '✈️', 'Ungefär per person.'], ['Flyg Stockholm-New York t/r', 1200, '🗽', 'Ungefär per person.'],
      ['Genomsnittssvensk konsumtion, ett år', 9000, '🇸🇪', 'Ungefär, inklusive importerade varor.'],
    ]),
    mk('bnp', 'Rikedom per invånare', '💰', 'US-dollar per person och år', 'Rikare', 'Fattigare', [
      ['Norge', 87000, '🇳🇴', 'BNP per capita, ungefär 2023.'], ['USA', 80000, '🇺🇸'], ['Sverige', 56000, '🇸🇪'], ['Kina', 12500, '🇨🇳'], ['Brasilien', 10000, '🇧🇷'],
      ['Indien', 2500, '🇮🇳'], ['Nigeria', 1100, '🇳🇬'], ['Burundi', 200, '🇧🇮'],
    ]),
    mk('sprakantal', 'Språk: antal talare', '🗣️', 'miljoner', 'Fler', 'Färre', [
      ['Engelska', 1500, '🇬🇧', 'Inklusive andraspråkstalare.'], ['Mandarin', 1100, '🇨🇳'], ['Spanska', 560, '🇪🇸'], ['Franska', 310, '🇫🇷'], ['Ryska', 255, '🇷🇺'],
      ['Svenska', 13, '🇸🇪', 'Ungefär 10 miljoner med svenska som modersmål.'], ['Finska', 5.5, '🇫🇮'], ['Isländska', 0.35, '🇮🇸'],
    ]),
    mk('oknarsjoar', 'Öknar och sjöar', '🏜️', 'km²', S, s, [
      ['Sahara', 9200000, '🏜️'], ['Gobi', 1300000, '🐪'], ['Kalahari', 900000, '🦒', 'Ungefär.'], ['Kaspiska havet (sjö)', 371000, '🌊', 'Världens största insjö.'], ['Atacama', 105000, '🌵', 'Torraste platsen utanför polerna.'],
      ['Övre sjön', 82000, '🍁'], ['Vänern', 5650, '🌊'], ['Vättern', 1900, '🌊'],
    ]),
    mk('ljusrestid', 'Hur länge är ljuset på väg?', '💡', 'sekunder', 'Längre', 'Kortare', [
      ['Runt jordklotet', 0.13, '🌍', 'Ljuset hinner 7,5 varv på en sekund.'], ['Till en geostationär satellit', 0.12, '🛰️'], ['Till Månen', 1.3, '🌙'], ['Till Solen', 499, '☀️', 'Drygt 8 minuter.'],
      ['Till Jupiter (genomsnitt)', 2600, '🪐'], ['Till Neptunus (genomsnitt)', 15000, '🔵', 'Ungefär 4 timmar.'], ['Till Pluto (genomsnitt)', 20000, '⚪'], ['Till Proxima Centauri', 134000000, '⭐', 'Ungefär 4,2 år.'],
    ]),
    mk('rymdfart', 'Fart i rymden', '🌌', 'km/s', 'Snabbare', 'Långsammare', [
      ['Ljud i luft', 0.34, '🔊'], ['Jordens rotation vid ekvatorn', 0.46, '🌍'], ['Voyager 1', 17, '🛰️'], ['Jorden runt Solen', 30, '🌍', 'Ungefär 108 000 km/h.'],
      ['Parker Solar Probe (rekord)', 190, '☀️'], ['Solen runt Vintergatans mitt', 230, '🌌'], ['Vintergatan mot bakgrundsstrålningen', 600, '💫', 'Ungefär.'], ['Ljuset', 299792, '💡'],
    ]),
    mk('genantal', 'Hur många gener?', '🧬', 'gener (ungefär)', 'Fler', 'Färre', [
      ['HIV', 9, '🦠'], ['Bakterien E. coli', 4300, '🧫'], ['Bagerijäst', 6000, '🍞'], ['Bananfluga', 14000, '🪰'], ['Människa', 20000, '🧑', 'Färre än många växter.'],
      ['Mus', 22000, '🐭'], ['Vattenloppa', 31000, '🦐', 'Fler gener än en människa.'], ['Ris', 40000, '🌾', 'Ungefärligt.'],
    ]),
    mk('filmintakter', 'Filmers intäkter', '🎬', 'miljoner US-dollar', 'Mer', 'Mindre', [
      ['Avatar', 2920, '🔵', 'Ungefär, biljettintäkter världen över, ej inflationsjusterat.'], ['Avengers: Endgame', 2800, '🦸'], ['Titanic', 2260, '🚢'], ['Barbie', 1440, '💖'],
      ['Jurassic Park', 1050, '🦖'], ['Gudfadern', 250, '🕴️', 'Ungefär, i dåtidens dollar.'],
    ]),
    mk('bocker', 'Mest sålda böcker', '📚', 'miljoner exemplar', 'Fler', 'Färre', [
      ['Don Quijote', 500, '🏇', 'Uppskattningar; äldre böcker är svåra att räkna.'], ['Sagan om ringen', 150, '💍'], ['Lille prinsen', 140, '🌹'], ['Harry Potter och De Vises Sten', 120, '⚡'],
      ['Hobbiten', 100, '🐉'], ['Lejonet, häxan och garderoben', 85, '🦁'], ['Da Vinci-koden', 80, '🔍'], ['Alkemisten', 65, '✨'], ['Anne Franks dagbok', 30, '📓'],
    ]),
    mk('friidrott', 'Friidrottsrekord (herrar)', '🏅', 'meter', 'Längre/högre', 'Kortare/lägre', [
      ['Höjdhopp', 2.45, '🏃', 'Javier Sotomayor, 1993.'], ['Stavhopp', 6.3, '🤸', 'Duplantis har höjt rekordet flera gånger; kan ha höjts igen.'], ['Längdhopp', 8.95, '🦘', 'Mike Powell, 1991.'],
      ['Kulstötning', 23.56, '⚫'], ['Diskus', 74.35, '🥏'], ['Släggkastning', 86.74, '🔨'], ['Spjut', 98.48, '🎯', 'Jan Železný, 1996.'],
    ]),
    mk('kalorier', 'Energi i maten', '🍽️', 'kcal per 100 g', 'Mer energi', 'Mindre energi', [
      ['Gurka', 15, '🥒', 'Nästan bara vatten.'], ['Äpple', 52, '🍎'], ['Kokt potatis', 77, '🥔'], ['Kokt ris', 130, '🍚'], ['Vitt bröd', 260, '🍞'],
      ['Mjölkchoklad', 540, '🍫'], ['Jordnötter', 590, '🥜'], ['Matolja', 880, '🫒', 'Rent fett ger mest energi per gram.'],
    ]),
    mk('spelental', 'Spelens och pusslens tal', '♟️', 'möjligheter', 'Fler', 'Färre', [
      ['Två tärningar (utfall)', 36, '🎲'], ['Schack: möjliga positioner efter 3 halvdrag', 8902, '♟️', 'Ett halvdrag är ett drag av en spelare.'], ['Schack: efter 4 halvdrag', 197281, '♟️'],
      ['Pokerhänder (fem kort)', 2598960, '🃏'], ['Schack: efter 5 halvdrag', 4865609, '♟️'], ['Lotto (7 av 35)', 6724520, '🎟️'], ['Rubiks kub', 43252003274489856000, '🧊', 'Ungefär 43 triljoner.'],
      ['Sudoku (fyllda rutnät)', 6670903752021072936960, '🔢', 'Ungefär 6,7 triljarder.'],
    ]),
    mk('sverigebefolkning', 'Sveriges befolkning genom tiderna', '🇸🇪', 'miljoner invånare', 'Fler', 'Färre', [
      ['År 1750', 1.8, '📜'], ['År 1800', 2.35, '📜'], ['År 1850', 3.5, '🚂'], ['År 1900', 5.1, '🏭'], ['År 1950', 7, '🏠'], ['År 1970', 8, '📺'], ['År 2000', 8.9, '💻'], ['År 2020', 10.35, '📱'],
    ]),
    mk('varldenbefolkning', 'Hur många människor fanns det?', '🌐', 'miljarder', 'Fler', 'Färre', [
      ['År 1 e.Kr.', 0.25, '🏛️', 'Uppskattning, 200-300 miljoner.'], ['År 1500', 0.5, '⛵'], ['År 1800', 1, '🏭'], ['År 1900', 1.6, '🚂'], ['År 1927', 2, '📻'], ['År 1960', 3, '🚀'],
      ['År 1999', 6, '💻'], ['År 2022', 8, '📱'],
    ]),
    mk('rymdavstand', 'Hur långt bort?', '🔭', 'km', 'Längre bort', 'Närmare', [
      ['Gränsen till rymden (Kármánlinjen)', 100, '🌌'], ['Internationella rymdstationen', 420, '🛰️'], ['GPS-satelliterna', 20200, '📡'], ['Geostationär bana', 35786, '🛰️'], ['Månen', 384400, '🌙'],
      ['Solen', 149600000, '☀️'], ['Neptunus', 4500000000, '🔵'], ['Proxima Centauri', 40000000000000, '⭐', 'Ungefär 4,2 ljusår.'],
    ]),
    mk('storatal', 'Stora tal', '🔢', 'stycken', 'Fler', 'Färre', [
      ['Människor idag', 8000000000, '🧑'], ['Nervceller i hjärnan', 86000000000, '🧠'], ['Människor som någonsin levat', 117000000000, '👣', 'Uppskattning.'], ['Stjärnor i Vintergatan', 200000000000, '🌌', 'Osäkert: 100-400 miljarder.'],
      ['Galaxer i det observerbara universum', 2000000000000, '💫', 'Uppskattning.'], ['Celler i en människokropp', 37000000000000, '🔬', 'Uppskattning.'], ['Myror på jorden', 20000000000000000, '🐜', 'Uppskattning.'],
    ]),
    mk('reaktionstid', 'Hur snabbt hinner du?', '⏱️', 'millisekunder', 'Längre tid', 'Kortare tid', [
      ['Kamerans slutartid (1/1000 s)', 1, '📷'], ['En bildruta på 60 Hz-skärm', 17, '📺'], ['Falskstartgräns i sprint', 100, '🏃', 'Reagerar man snabbare räknas det som tjuvstart.'], ['Ett ögonblink', 130, '👁️'],
      ['Reaktion på ljud', 150, '🔊'], ['Reaktion på syn', 250, '👀'], ['Ett hjärtslag i vila', 1000, '❤️'], ['Hjärnans "nu"', 3000, '🧠', 'Ungefär 2-3 sekunder.'],
    ]),
  ].filter(c => !have.has(c.id));
  cats.forEach(c => have.add(c.id));
  t.categories.splice(hist < 0 ? t.categories.length : hist, 0, ...cats);
})();
