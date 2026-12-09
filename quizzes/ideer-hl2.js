// Idéer: tre nya Högre eller lägre-spår (kultur, historia, kroppen).
(() => {
  const T = (window.TRACKS ||= []);
  const reg = (area, id) => { const A = (window.TRACK_AREAS || []).find(a => a[0] === area); if (A && !A[2].includes(id)) A[2].push(id); };

  T.push({
    id: 'kultur-hl', name: 'Kulturens siffror', icon: '🎭', type: 'higherlower', categories: [
      { id: 'khl-bok', name: 'Bästsäljande böcker', icon: '📚', unit: 'miljoner ex', more: 'Fler sålda', less: 'Färre sålda', items: [
        { n: 'Sagan om ringen', v: 150, e: '💍', note: 'Såldes ofta som en bok trots att den kom i tre delar.' },
        { n: 'Lille prinsen', v: 140, e: '👑', note: 'Översatt till över 500 språk och dialekter.' },
        { n: 'Harry Potter och de vises sten', v: 120, e: '⚡', note: 'Refuserades av ett dussin förlag innan den antogs.' },
        { n: 'Hobbiten', v: 100, e: '🐉' },
        { n: 'Da Vinci-koden', v: 80, e: '🔍' },
        { n: 'Alkemisten', v: 65, e: '🧪', note: 'Skrevs av Paulo Coelho på två veckor.' },
        { n: 'Räddaren i nöden', v: 65, e: '🌾' },
        { n: 'Anne Franks dagbok', v: 30, e: '📓' },
        { n: '1984', v: 30.5, e: '👁️' },
      ] },
      { id: 'khl-film', name: 'Filmernas intäkter', icon: '🎬', unit: 'miljarder USD', more: 'Mer intäkter', less: 'Mindre intäkter', items: [
        { n: 'Avatar (2009)', v: 2.92, e: '🔵', note: 'Har återtagit förstaplatsen efter nypremiärer.' },
        { n: 'Avengers: Endgame', v: 2.80, e: '🦸' },
        { n: 'Avatar: The Way of Water', v: 2.32, e: '🌊' },
        { n: 'Titanic', v: 2.26, e: '🚢' },
        { n: 'Star Wars: The Force Awakens', v: 2.07, e: '⚔️' },
        { n: 'Lejonkungen (2019)', v: 1.66, e: '🦁' },
        { n: 'Frost 2', v: 1.45, e: '❄️' },
        { n: 'Sagan om konungens återkomst', v: 1.15, e: '🧙', note: 'Vann elva Oscars, lika många som Titanic.' },
        { n: 'Jurassic Park', v: 1.1, e: '🦖' },
        { n: 'Lejonkungen (1994)', v: 0.97, e: '🌅' },
      ] },
      { id: 'khl-bygg', name: 'Byggnaders höjd', icon: '🏙️', unit: 'meter', more: 'Högre', less: 'Lägre', items: [
        { n: 'Burj Khalifa', v: 828, e: '🏙️', note: 'Världens högsta byggnad, i Dubai.' },
        { n: 'Shanghai Tower', v: 632, e: '🇨🇳' },
        { n: 'Lotte World Tower', v: 555, e: '🇰🇷' },
        { n: 'One World Trade Center', v: 541, e: '🗽' },
        { n: 'Taipei 101', v: 508, e: '🇹🇼' },
        { n: 'Empire State Building (med antenn)', v: 443, e: '🏢' },
        { n: 'Eiffeltornet', v: 330, e: '🗼', note: 'Växer ett par decimeter på sommaren när järnet utvidgas.' },
        { n: 'Chrysler Building', v: 319, e: '🏛️' },
        { n: 'Turning Torso, Malmö', v: 190, e: '🌀', note: 'Sveriges högsta bostadshus.' },
        { n: 'Kölnerdomen', v: 157, e: '⛪' },
        { n: 'Kaknästornet', v: 155, e: '📡' },
        { n: 'Cheopspyramiden (i dag)', v: 139, e: '🔺', note: 'Var 146 meter när den var ny, och världens högsta i ca 3800 år.' },
        { n: 'Stockholms stadshus (tornet)', v: 106, e: '🏰' },
        { n: 'Frihetsgudinnan (med sockel)', v: 93, e: '🗽' },
      ] },
    ],
  });
  reg('kultur', 'kultur-hl');

  T.push({
    id: 'historia-hl', name: 'Historiens siffror', icon: '🏺', type: 'higherlower', categories: [
      { id: 'hhl-stad', name: 'Städer år 1900', icon: '🏙️', unit: 'miljoner inv.', more: 'Fler invånare', less: 'Färre invånare', items: [
        { n: 'London', v: 6.5, e: '🇬🇧', note: 'Världens största stad vid förra sekelskiftet.' },
        { n: 'New York', v: 3.4, e: '🗽' },
        { n: 'Paris', v: 2.7, e: '🇫🇷' },
        { n: 'Berlin', v: 1.9, e: '🇩🇪' },
        { n: 'Chicago', v: 1.7, e: '🌬️' },
        { n: 'Sankt Petersburg', v: 1.4, e: '🇷🇺' },
        { n: 'Moskva', v: 1.0, e: '🏰' },
        { n: 'Kairo', v: 0.6, e: '🇪🇬' },
        { n: 'Stockholm', v: 0.3, e: '🇸🇪', note: 'Runt 300 000 invånare, ungefär en trettiondel av i dag.' },
      ] },
      { id: 'hhl-krig', name: 'Krigens dödstal', icon: '⚔️', unit: 'miljoner döda', more: 'Fler döda', less: 'Färre döda', items: [
        { n: 'Andra världskriget', v: 70, e: '🌍', note: 'Det dödligaste kriget i historien (uppskattning).' },
        { n: 'Första världskriget', v: 20, e: '🪖', note: 'Inklusive civila, ungefärligt.' },
        { n: 'Trettioåriga kriget', v: 8, e: '🔥', note: 'Delar av Tyskland förlorade en tredjedel av befolkningen.' },
        { n: 'Ryska inbördeskriget', v: 7, e: '🚩' },
        { n: 'Napoleonkrigen', v: 5, e: '🎖️' },
        { n: 'Koreakriget', v: 3, e: '🇰🇷' },
        { n: 'Vietnamkriget', v: 2, e: '🇻🇳' },
        { n: 'Amerikanska inbördeskriget', v: 0.62, e: '🇺🇸' },
        { n: 'Krimkriget', v: 0.5, e: '⚓' },
      ] },
      { id: 'hhl-uppf', name: 'Uppfinningar', icon: '💡', unit: 'år', more: 'Senare', less: 'Tidigare', items: [
        { n: 'Boktryckarkonsten (Gutenberg)', v: 1440, e: '📖' },
        { n: 'Teleskopet', v: 1608, e: '🔭' },
        { n: 'Vaccinet (Jenner)', v: 1796, e: '💉' },
        { n: 'Fotografiet', v: 1826, e: '📷' },
        { n: 'Telefonen', v: 1876, e: '☎️' },
        { n: 'Glödlampan', v: 1879, e: '💡' },
        { n: 'Bilen (Benz)', v: 1886, e: '🚗' },
        { n: 'Flygplanet (bröderna Wright)', v: 1903, e: '✈️' },
        { n: 'Penicillinet', v: 1928, e: '🧫' },
        { n: 'Transistorn', v: 1947, e: '🔌' },
        { n: 'World Wide Web', v: 1989, e: '🌐', note: 'Uppfanns av Tim Berners-Lee på CERN.' },
      ] },
    ],
  });
  reg('samhalle', 'historia-hl');

  T.push({
    id: 'kropp-hl', name: 'Kroppen och hälsan', icon: '🫀', type: 'higherlower', categories: [
      { id: 'khl-antal', name: 'Kroppen i antal', icon: '🦴', unit: 'st', more: 'Fler', less: 'Färre', items: [
        { n: 'Muskler i kroppen (ungefär)', v: 600, e: '💪' },
        { n: 'Ben hos en vuxen', v: 206, e: '🦴', note: 'Barn föds med fler, som sedan växer ihop.' },
        { n: 'Kotor i ryggraden', v: 33, e: '🧍' },
        { n: 'Tänder hos en vuxen', v: 32, e: '🦷' },
        { n: 'Ben i en hand med handled', v: 27, e: '✋', note: 'Varje hand har fler ben än en fjärdedel av kroppens totala.' },
        { n: 'Ben i en fot', v: 26, e: '🦶' },
        { n: 'Revben', v: 24, e: '🫁' },
        { n: 'Ben i skallen', v: 22, e: '💀' },
        { n: 'Mjölktänder', v: 20, e: '😁' },
        { n: 'Kammare i hjärtat', v: 4, e: '🫀' },
        { n: 'Njurar', v: 2, e: '🫘' },
      ] },
      { id: 'khl-organ', name: 'Organens vikt', icon: '⚖️', unit: 'gram', more: 'Tyngre', less: 'Lättare', items: [
        { n: 'Huden', v: 4000, e: '🧴', note: 'Kroppens största organ.' },
        { n: 'Levern', v: 1500, e: '🟤', note: 'Det tyngsta inre organet.' },
        { n: 'Hjärnan', v: 1400, e: '🧠' },
        { n: 'Lungorna (tillsammans)', v: 1300, e: '🫁' },
        { n: 'Hjärtat', v: 300, e: '❤️', note: 'Ungefär lika stort som din knutna näve.' },
        { n: 'En njure', v: 150, e: '🫘' },
        { n: 'Bukspottkörteln', v: 100, e: '🥓' },
        { n: 'Sköldkörteln', v: 20, e: '🦋' },
        { n: 'Ett ögonglob', v: 7.5, e: '👁️' },
      ] },
      { id: 'khl-somn', name: 'Djurs sömn', icon: '😴', unit: 'tim/dygn', more: 'Sover mer', less: 'Sover mindre', items: [
        { n: 'Brun fladdermus', v: 20, e: '🦇', note: 'Sover bort nästan hela dygnet.' },
        { n: 'Tiger', v: 16, e: '🐅' },
        { n: 'Lejon', v: 14, e: '🦁' },
        { n: 'Huskatt', v: 12.5, e: '🐈' },
        { n: 'Hund', v: 10, e: '🐕' },
        { n: 'Människa', v: 8, e: '🧍' },
        { n: 'Giraff', v: 4.6, e: '🦒' },
        { n: 'Elefant', v: 4, e: '🐘' },
        { n: 'Häst', v: 3, e: '🐎', note: 'Kan sova stående och behöver få djupsömn bara en liten stund.' },
      ] },
    ],
  });
  reg('natur', 'kropp-hl');
})();
