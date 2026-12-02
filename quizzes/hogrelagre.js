// Spår: Högre eller lägre? – är nästa sak högre eller lägre än den förra?
// Kategori: { id, name, icon, unit, more/less (knapptexter), items: [{ n, v, e, note }] }
// Värdena är avrundade och ungefärliga (rekord och mätningar ändras) – note visar källa/förbehåll i facit.
// fromHistory: true = kategorin byggs av historiens händelser (årtal) – se higherlower.js.
(window.TRACKS ||= []).push({
  id: 'hogrelagre', name: 'Högre eller lägre?', icon: '⬆️', type: 'higherlower',
  categories: [
    { id: 'berg', name: 'Berg', icon: '🏔️', unit: 'm', more: 'Högre', less: 'Lägre', items: [
      { n: 'Mount Everest', v: 8849, e: '🏔️' }, { n: 'K2', v: 8611, e: '🏔️' }, { n: 'Aconcagua', v: 6961, e: '🏔️' },
      { n: 'Denali', v: 6190, e: '🏔️' }, { n: 'Kilimanjaro', v: 5895, e: '🌋' }, { n: 'Mont Blanc', v: 4806, e: '🏔️' },
      { n: 'Galdhøpiggen', v: 2469, e: '⛰️' }, { n: 'Kebnekaise', v: 2097, e: '⛰️', note: 'Toppen krymper när glaciären smälter.' },
    ] },
    { id: 'byggnader', name: 'Byggnader och torn', icon: '🏙️', unit: 'm', more: 'Högre', less: 'Lägre', items: [
      { n: 'Burj Khalifa', v: 828, e: '🏙️' }, { n: 'Tokyo Skytree', v: 634, e: '🗼' }, { n: 'Shanghai Tower', v: 632, e: '🏙️' },
      { n: 'CN Tower', v: 553, e: '🗼' }, { n: 'Empire State Building', v: 443, e: '🏢', note: 'Med antenn.' }, { n: 'Eiffeltornet', v: 330, e: '🗼' },
      { n: 'Turning Torso', v: 190, e: '🏢' }, { n: 'Kaknästornet', v: 155, e: '🗼' }, { n: 'Cheopspyramiden', v: 139, e: '🔺', note: 'Ursprungligen ca 146 m.' },
    ] },
    { id: 'floder', name: 'Floder', icon: '🌊', unit: 'km', more: 'Längre', less: 'Kortare', items: [
      { n: 'Nilen', v: 6650, e: '🌊' }, { n: 'Amazonas', v: 6400, e: '🌊', note: 'Längden är omdiskuterad – vissa mätningar gör den längre än Nilen.' },
      { n: 'Yangtze', v: 6300, e: '🌊' }, { n: 'Mississippi', v: 3730, e: '🌊' }, { n: 'Volga', v: 3530, e: '🌊' },
      { n: 'Donau', v: 2850, e: '🌊' }, { n: 'Rhen', v: 1230, e: '🌊' }, { n: 'Klarälven–Göta älv', v: 720, e: '🌊', note: 'Sveriges längsta vattendrag.' },
    ] },
    { id: 'fart', name: 'Djurens toppfart', icon: '🐆', unit: 'km/h', more: 'Snabbare', less: 'Långsammare', items: [
      { n: 'Pilgrimsfalk (störtdyk)', v: 390, e: '🦅' }, { n: 'Gepard', v: 110, e: '🐆' }, { n: 'Gaffelantilop', v: 88, e: '🦌' },
      { n: 'Lejon', v: 80, e: '🦁' }, { n: 'Struts', v: 70, e: '🪶' }, { n: 'Brunbjörn', v: 56, e: '🐻' },
      { n: 'Huskatt', v: 48, e: '🐈' }, { n: 'Människa (Usain Bolt)', v: 45, e: '🏃', note: 'Toppfart under världsrekordet på 100 m (9,58 s).' },
    ] },
    { id: 'planeter', name: 'Planeternas storlek', icon: '🪐', unit: 'km i diameter', more: 'Större', less: 'Mindre', items: [
      { n: 'Jupiter', v: 139820, e: '🪐' }, { n: 'Saturnus', v: 116460, e: '🪐' }, { n: 'Uranus', v: 50724, e: '🔵' },
      { n: 'Neptunus', v: 49244, e: '🔵' }, { n: 'Jorden', v: 12742, e: '🌍' }, { n: 'Venus', v: 12104, e: '🟡' },
      { n: 'Mars', v: 6779, e: '🔴' }, { n: 'Merkurius', v: 4879, e: '⚪' }, { n: 'Månen', v: 3474, e: '🌙', note: 'Månen är ingen planet – men större än man tror.' },
    ] },
    { id: 'vikt', name: 'Djurens vikt', icon: '⚖️', unit: 'kg', more: 'Tyngre', less: 'Lättare', items: [
      { n: 'Blåval', v: 150000, e: '🐋' }, { n: 'Afrikansk elefant', v: 6000, e: '🐘' }, { n: 'Flodhäst', v: 1500, e: '🦛' },
      { n: 'Giraff', v: 1000, e: '🦒' }, { n: 'Isbjörn', v: 450, e: '🐻‍❄️' }, { n: 'Lejon', v: 190, e: '🦁' },
      { n: 'Kejsarpingvin', v: 30, e: '🐧' }, { n: 'Huskatt', v: 4, e: '🐈' },
    ] },
    { id: 'lander', name: 'Ländernas yta', icon: '🗺️', unit: 'km²', more: 'Större', less: 'Mindre', items: [
      { n: 'Ryssland', v: 17100000, e: '🗺️' }, { n: 'Kanada', v: 9985000, e: '🗺️' }, { n: 'USA', v: 9834000, e: '🗺️' },
      { n: 'Kina', v: 9597000, e: '🗺️' }, { n: 'Brasilien', v: 8516000, e: '🗺️' }, { n: 'Australien', v: 7692000, e: '🗺️' },
      { n: 'Sverige', v: 450000, e: '🗺️' }, { n: 'Danmark', v: 43000, e: '🗺️', note: 'Utan Grönland.' },
    ] },
    { id: 'historia', name: 'Vad hände senare?', icon: '⏳', unit: '', more: 'Senare', less: 'Tidigare', fromHistory: true, items: [] },
  ],
});
