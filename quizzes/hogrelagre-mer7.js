// Högre eller lägre? – människa, teknik och samhälle (mat, byggnader, rekord, löner m.m.). Alla värden är avrundade uppskattningar.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'hogrelagre'); if (!t) return;
  const hist = t.categories.findIndex(c => c.fromHistory);
  const add = [
    { id: 'kalorier100', name: 'Matens kalorier (per 100 g)', icon: '🍎', unit: 'kcal per 100 g', more: 'Fler kalorier', less: 'Färre kalorier', items: [
      { n: 'Gurka', v: 15, e: '🥒' }, { n: 'Tomat', v: 18, e: '🍅' }, { n: 'Äpple', v: 52, e: '🍎' },
      { n: 'Banan', v: 89, e: '🍌' }, { n: 'Kokt potatis', v: 77, e: '🥔' }, { n: 'Kokt ris', v: 130, e: '🍚' },
      { n: 'Ägg', v: 143, e: '🥚' }, { n: 'Kycklingfilé', v: 165, e: '🍗' }, { n: 'Pizza', v: 266, e: '🍕' },
      { n: 'Pommes frites', v: 312, e: '🍟' }, { n: 'Bröd (vitt)', v: 265, e: '🍞' }, { n: 'Choklad', v: 540, e: '🍫' },
      { n: 'Jordnötter', v: 590, e: '🥜' }, { n: 'Smör', v: 717, e: '🧈' }, { n: 'Olivolja', v: 884, e: '🫒' },
      { n: 'Kokt pasta', v: 158, e: '🍝' }, { n: 'Glass', v: 207, e: '🍦' }
    ] },
    { id: 'matpris', name: 'Vad kostar maten? (Sverige)', icon: '🛒', unit: 'kronor', more: 'Dyrare', less: 'Billigare', items: [
      { n: 'Banan (1 kg)', v: 25, e: '🍌' }, { n: 'Mjölk (1 liter)', v: 16, e: '🥛' }, { n: 'Ägg (12-pack)', v: 40, e: '🥚' },
      { n: 'Bröd (limpa)', v: 35, e: '🍞' }, { n: 'Smör (500 g)', v: 60, e: '🧈' }, { n: 'Kaffe (500 g)', v: 85, e: '☕' },
      { n: 'Kycklingfilé (1 kg)', v: 120, e: '🍗' }, { n: 'Köttfärs (1 kg)', v: 110, e: '🥩' }, { n: 'Laxfilé (1 kg)', v: 250, e: '🐟' },
      { n: 'Pizza på restaurang', v: 135, e: '🍕' }, { n: 'Hamburgare på restaurang', v: 150, e: '🍔' }, { n: 'Kanelbulle på café', v: 42, e: '🥐' },
      { n: 'Ost (1 kg)', v: 140, e: '🧀' }, { n: 'Kaviar (tub)', v: 30, e: '🐟' }, { n: 'Chokladkaka', v: 28, e: '🍫' },
      { n: 'Skinka (1 kg)', v: 160, e: '🍖' }
    ] },
    { id: 'uppfinningsalder', name: 'Hur gammal är uppfinningen?', icon: '💡', unit: 'år sedan (ca)', more: 'Äldre', less: 'Yngre', items: [
      { n: 'Hjulet', v: 5500, e: '🛞', note: 'Äldsta kända hjul är från ca 3500 f.Kr.' },
      { n: 'Papper', v: 1900, e: '📄' }, { n: 'Kompassen', v: 1000, e: '🧭' },
      { n: 'Boktryckarkonsten', v: 585, e: '📖', note: 'Gutenberg, ca 1440.' },
      { n: 'Mikroskopet', v: 420, e: '🔬' }, { n: 'Ångmaskinen', v: 310, e: '🚂' },
      { n: 'Glödlampan', v: 145, e: '💡' }, { n: 'Telefonen', v: 150, e: '☎️' },
      { n: 'Bilen', v: 140, e: '🚗' }, { n: 'Flygplanet', v: 120, e: '✈️' },
      { n: 'Radion', v: 125, e: '📻' }, { n: 'Tv:n', v: 100, e: '📺' },
      { n: 'Datorn (elektronisk)', v: 80, e: '🖥️' }, { n: 'Internet', v: 55, e: '🌐' },
      { n: 'Mobiltelefonen', v: 50, e: '📱' }, { n: 'Smartphone (iPhone)', v: 19, e: '📲' }
    ] },
    { id: 'byggnadshojd', name: 'Byggnaders höjd', icon: '🏙️', unit: 'meter', more: 'Högre', less: 'Lägre', items: [
      { n: 'Burj Khalifa', v: 828, e: '🏙️' }, { n: 'Eiffeltornet', v: 330, e: '🗼' },
      { n: 'Empire State Building', v: 443, e: '🏢' }, { n: 'Kaknästornet', v: 155, e: '📡' },
      { n: 'Turning Torso', v: 190, e: '🏗️' }, { n: 'Frihetsgudinnan', v: 93, e: '🗽' },
      { n: 'Cheopspyramiden', v: 139, e: '🔺' }, { n: 'Big Ben', v: 96, e: '🕰️' },
      { n: 'Uppsala domkyrka', v: 118, e: '⛪' }, { n: 'Globen', v: 85, e: '⚽' },
      { n: 'Tokyo Skytree', v: 634, e: '🗼' }, { n: 'Kolossen (Rhodos, antik)', v: 33, e: '🗿' },
      { n: 'Pisa torn', v: 56, e: '🗼' }, { n: 'Stockholms stadshus', v: 106, e: '🏛️' },
      { n: 'Sears Tower (Chicago)', v: 442, e: '🏢' }
    ] },
    { id: 'broarslangd', name: 'Broars längd', icon: '🌉', unit: 'meter', more: 'Längre', less: 'Kortare', items: [
      { n: 'Golden Gate Bridge', v: 2737, e: '🌉' }, { n: 'Öresundsbron', v: 7845, e: '🌉' },
      { n: 'Brooklyn Bridge', v: 1825, e: '🌉' }, { n: 'Tower Bridge', v: 244, e: '🌉' },
      { n: 'Ölandsbron', v: 6072, e: '🌉' }, { n: 'Tjörnbron', v: 664, e: '🌉' },
      { n: 'Högakustbron', v: 1800, e: '🌉' }, { n: 'Vasco da Gama-bron (Lissabon)', v: 17200, e: '🌉' },
      { n: 'Akashi Kaikyō (Japan)', v: 3911, e: '🌉' }, { n: 'Rialtobron (Venedig)', v: 48, e: '🌉' },
      { n: 'Storebæltsbron', v: 6790, e: '🌉' }, { n: 'Tacoma Narrows', v: 1810, e: '🌉' },
      { n: 'Pont du Gard (romersk)', v: 275, e: '🏛️' }, { n: 'Sundsvallsbron', v: 2109, e: '🌉' },
      { n: 'Danyang–Kunshan (Kina)', v: 164800, e: '🚄', note: 'Världens längsta bro, en järnvägsviadukt.' }
    ] },
    { id: 'fartygslangd', name: 'Fartygs längd', icon: '🚢', unit: 'meter', more: 'Längre', less: 'Kortare', items: [
      { n: 'Titanic', v: 269, e: '🚢' }, { n: 'Vasaskeppet', v: 69, e: '⛵', note: 'Inklusive bogspröt.' },
      { n: 'Viking-långskepp', v: 30, e: '⛵' }, { n: 'Columbus Santa María', v: 18, e: '⛵' },
      { n: 'Symphony of the Seas', v: 362, e: '🛳️' }, { n: 'Hurtigruten-fartyg', v: 140, e: '🚢' },
      { n: 'Stena Line-färja (Göteborg–Kiel)', v: 240, e: '⛴️' }, { n: 'Hangarfartyg (USA, Nimitz)', v: 333, e: '🛳️' },
      { n: 'Fiskebåt (större)', v: 25, e: '🎣' }, { n: 'Ubåt (Gotland-klass)', v: 60, e: '🛥️' },
      { n: 'Oljetankern Seawise Giant', v: 458, e: '🛢️' }, { n: 'Gokstadsskeppet', v: 24, e: '⛵' },
      { n: 'Segelbåt (vanlig)', v: 10, e: '⛵' }, { n: 'Kryssningsfartyg (liten)', v: 200, e: '🛳️' },
      { n: 'HMS Victory', v: 70, e: '⚓' }, { n: 'Kanalbåt (Göta kanal)', v: 31, e: '🚤' }
    ] },
    { id: 'flygfart', name: 'Flygplans fart', icon: '✈️', unit: 'km/h (topphastighet)', more: 'Snabbare', less: 'Långsammare', items: [
      { n: 'Bröderna Wrights flygplan (1903)', v: 48, e: '🛩️' }, { n: 'Cessna 172', v: 230, e: '🛩️' },
      { n: 'Helikopter (typisk)', v: 250, e: '🚁' }, { n: 'Saab 340 (propeller)', v: 520, e: '🛫' },
      { n: 'Boeing 747', v: 990, e: '✈️' }, { n: 'Airbus A380', v: 1090, e: '✈️' },
      { n: 'Concorde', v: 2180, e: '✈️' }, { n: 'JAS 39 Gripen', v: 2130, e: '🛩️', note: 'Ungefär Mach 2.' },
      { n: 'SR-71 Blackbird', v: 3540, e: '🛩️' }, { n: 'Spitfire (andra världskriget)', v: 590, e: '🛩️' },
      { n: 'Rymdfärjan i omloppsbana', v: 28000, e: '🚀' }, { n: 'Drönare (konsument)', v: 70, e: '🛸' },
      { n: 'Boeing 737', v: 950, e: '✈️' }, { n: 'Segelflygplan (typisk toppfart)', v: 280, e: '🪂' },
      { n: 'Lockheed F-35', v: 1930, e: '🛩️' }
    ] },
    { id: 'datorminne', name: 'Datorns minne och lagring', icon: '💾', unit: 'megabyte', more: 'Större', less: 'Mindre', items: [
      { n: 'Diskett (1,44 MB)', v: 1.44, e: '💾' }, { n: 'CD-skiva', v: 700, e: '💿' },
      { n: 'DVD-skiva', v: 4700, e: '📀' }, { n: 'Blu-ray-skiva', v: 25000, e: '📀' },
      { n: 'USB-minne (32 GB)', v: 32000, e: '🔌' }, { n: 'Mobil (256 GB)', v: 256000, e: '📱' },
      { n: 'Bärbar dator (1 TB)', v: 1000000, e: '💻' }, { n: 'Commodore 64 (arbetsminne)', v: 0.064, e: '🕹️' },
      { n: 'Apollo-datorn (minne)', v: 0.07, e: '🚀', note: 'Cirka 70 kB totalt.' },
      { n: 'En MP3-låt', v: 4, e: '🎵' }, { n: 'Ett foto från mobilen', v: 3, e: '📷' },
      { n: 'En film i HD (2 tim)', v: 4000, e: '🎬' }, { n: 'Spelkonsol (1 TB)', v: 1100000, e: '🎮' },
      { n: 'Datacenter (1 petabyte)', v: 1000000000, e: '🏢' }, { n: 'Ett Word-dokument', v: 0.05, e: '📝' },
      { n: 'Skolans server (10 TB)', v: 10000000, e: '🖥️' }
    ] },
    { id: 'rekordtid', name: 'Världsrekord i löpning', icon: '🏃', unit: 'sekunder', more: 'Längre tid', less: 'Kortare tid', items: [
      { n: '100 m (Usain Bolt)', v: 9.58, e: '🏃' }, { n: '200 m (Usain Bolt)', v: 19.19, e: '🏃' },
      { n: '400 m (Wayde van Niekerk)', v: 43.03, e: '🏃' }, { n: '800 m (David Rudisha)', v: 100.91, e: '🏃' },
      { n: '1 500 m (Hicham El Guerrouj)', v: 206, e: '🏃' }, { n: '1 mile', v: 223, e: '🏃' },
      { n: '5 000 m (herrar)', v: 755, e: '🏃' }, { n: '10 000 m (herrar)', v: 1571, e: '🏃' },
      { n: 'Maraton (herrar)', v: 7235, e: '🏅' }, { n: '100 m (damer)', v: 10.49, e: '🏃‍♀️' },
      { n: '100 m frisim (herrar)', v: 46.4, e: '🏊' }, { n: '50 m frisim (herrar)', v: 20.9, e: '🏊' },
      { n: '110 m häck (herrar)', v: 12.8, e: '🏃' }, { n: '60 m inomhus (herrar)', v: 6.34, e: '🏃' },
      { n: '3 000 m hinder (herrar)', v: 453, e: '🏃' }
    ] },
    { id: 'rekordmeter', name: 'Världsrekord i hopp och kast', icon: '🥇', unit: 'meter', more: 'Längre/högre', less: 'Kortare/lägre', items: [
      { n: 'Höjdhopp (herrar)', v: 2.45, e: '🦘' }, { n: 'Stavhopp (herrar)', v: 6.26, e: '🏑' },
      { n: 'Längdhopp (herrar)', v: 8.95, e: '🦘' }, { n: 'Tresteg (herrar)', v: 18.29, e: '🦘' },
      { n: 'Kulstötning (herrar)', v: 23.56, e: '⚫' }, { n: 'Diskus (herrar)', v: 74.35, e: '🥏' },
      { n: 'Släggkastning (herrar)', v: 86.74, e: '🔨' }, { n: 'Spjut (herrar)', v: 98.48, e: '🏹' },
      { n: 'Stavhopp (damer)', v: 5.06, e: '🏑' }, { n: 'Höjdhopp (damer)', v: 2.09, e: '🦘' },
      { n: 'Längdhopp (damer)', v: 7.52, e: '🦘' }, { n: 'Spjut (damer)', v: 72.28, e: '🏹' },
      { n: 'Kulstötning (damer)', v: 22.63, e: '⚫' }, { n: 'Diskus (damer)', v: 76.8, e: '🥏' },
      { n: 'Tresteg (damer)', v: 15.67, e: '🦘' }
    ] },
    { id: 'manadslon', name: 'Lön per yrke (Sverige)', icon: '💼', unit: 'kronor i månaden (ca)', more: 'Högre lön', less: 'Lägre lön', items: [
      { n: 'Undersköterska', v: 31000, e: '🩺' }, { n: 'Lärare (grundskola)', v: 38000, e: '🧑‍🏫' },
      { n: 'Sjuksköterska', v: 40000, e: '👩‍⚕️' }, { n: 'Barnskötare', v: 29000, e: '🧸' },
      { n: 'Busschaufför', v: 32000, e: '🚌' }, { n: 'Snickare', v: 35000, e: '🔨' },
      { n: 'Elektriker', v: 37000, e: '🔌' }, { n: 'Läkare (specialist)', v: 78000, e: '🧑‍⚕️' },
      { n: 'Programmerare', v: 52000, e: '💻' }, { n: 'Polis', v: 36000, e: '👮' },
      { n: 'Brandman', v: 34000, e: '🧑‍🚒' }, { n: 'Kock', v: 30000, e: '👨‍🍳' },
      { n: 'Pilot (flygkapten)', v: 90000, e: '👨‍✈️' }, { n: 'Ekonom', v: 48000, e: '📊' },
      { n: 'Städare', v: 27000, e: '🧹' }, { n: 'Advokat', v: 65000, e: '⚖️' },
      { n: 'Butiksbiträde', v: 28500, e: '🛍️' }
    ] },
    { id: 'stadsfolkmangd', name: 'Svenska städer (folkmängd, kommunen)', icon: '🏘️', unit: 'invånare (ca)', more: 'Fler', less: 'Färre', items: [
      { n: 'Stockholm', v: 985000, e: '🏙️' }, { n: 'Göteborg', v: 600000, e: '🏙️' },
      { n: 'Malmö', v: 360000, e: '🏙️' }, { n: 'Uppsala', v: 247000, e: '🎓' },
      { n: 'Linköping', v: 167000, e: '🏘️' }, { n: 'Örebro', v: 159000, e: '🏘️' },
      { n: 'Västerås', v: 160000, e: '🏘️' }, { n: 'Helsingborg', v: 156000, e: '🏘️' },
      { n: 'Norrköping', v: 145000, e: '🏘️' }, { n: 'Jönköping', v: 146000, e: '🏘️' },
      { n: 'Umeå', v: 133000, e: '🏘️' }, { n: 'Lund', v: 128000, e: '🎓' },
      { n: 'Borås', v: 114000, e: '🏘️' }, { n: 'Sundsvall', v: 100000, e: '🏘️' },
      { n: 'Gävle', v: 104000, e: '🏘️' }, { n: 'Kiruna', v: 23000, e: '⛏️' },
      { n: 'Visby (Gotland)', v: 62000, e: '🏰', note: 'Hela Gotlands kommun.' }
    ] },
    { id: 'kroppslangd', name: 'Kroppen: längd och vikt hos en vuxen', icon: '🦴', unit: 'centimeter (ca)', more: 'Längre', less: 'Kortare', items: [
      { n: 'Lårbenet (femur)', v: 48, e: '🦴' }, { n: 'Ryggraden', v: 71, e: '🦴' },
      { n: 'Tunntarmen', v: 600, e: '🫃' }, { n: 'Tjocktarmen', v: 150, e: '🫃' },
      { n: 'Hjärtat', v: 12, e: '🫀' }, { n: 'Örat (yttre)', v: 6, e: '👂' },
      { n: 'Näsan', v: 5, e: '👃' }, { n: 'Handen', v: 18, e: '✋' },
      { n: 'Foten', v: 26, e: '🦶' }, { n: 'Armbågen–handleden', v: 27, e: '💪' },
      { n: 'Tungan', v: 9, e: '👅' }, { n: 'Luftstrupen', v: 11, e: '🫁' },
      { n: 'Håret (växer på ett år)', v: 15, e: '💇' }, { n: 'Hela människan (snittlängd)', v: 172, e: '🧍' },
      { n: 'Tummen', v: 6.5, e: '👍' }
    ] }
  ];
  if (hist >= 0) t.categories.splice(hist, 0, ...add); else t.categories.push(...add);
})();
