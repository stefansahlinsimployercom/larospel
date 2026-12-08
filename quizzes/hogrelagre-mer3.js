// Högre eller lägre? – djurens antal i världen, länders befolkning (ca 2024) och fler länder i Ländernas yta. Alla värden är avrundade uppskattningar.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'hogrelagre'); if (!t) return;
  const hist = t.categories.findIndex(c => c.fromHistory);
  const add = [
    { id: 'djurantal', name: 'Hur många finns det? (djur)', icon: '🐘', unit: 'individer i världen', more: 'Fler', less: 'Färre', items: [
      { n: 'Jättepanda (vilda)', v: 1900, e: '🐼', note: 'Det fanns ungefär 1 800 vilda 2016, då hotstatusen sänktes.' },
      { n: 'Tiger (vilda)', v: 5500, e: '🐅', note: 'För hundra år sedan fanns uppskattningsvis 100 000.' },
      { n: 'Lejon (vilda)', v: 25000, e: '🦁' },
      { n: 'Isbjörn', v: 26000, e: '🐻‍❄️', note: 'Uppskattningen är osäker – mellan 22 000 och 31 000.' },
      { n: 'Blåval', v: 15000, e: '🐋', note: 'Det största djur som någonsin levt – men bara en bråkdel av före valfångsten.' },
      { n: 'Kejsarpingvin', v: 600000, e: '🐧' },
      { n: 'Afrikansk elefant', v: 415000, e: '🐘', note: 'Savann- och skogselefant tillsammans, ungefär.' },
      { n: 'Älg i Sverige', v: 300000, e: '🫎', note: 'Vinterstammen före jakten, ungefär.' },
      { n: 'Hund (tamhund)', v: 900000000, e: '🐕', note: 'Mer än hälften är gatuhundar utan ägare.' },
      { n: 'Nötkreatur', v: 1500000000, e: '🐄' },
      { n: 'Människa', v: 8100000000, e: '🧍', note: 'Ungefär 8,1 miljarder 2024.' },
      { n: 'Tamhöna', v: 25000000000, e: '🐔', note: 'Världens vanligaste fågel – ungefär tre höns per människa.' },
    ] },
    { id: 'befolkning', name: 'Länders befolkning (2024)', icon: '👥', unit: 'invånare', more: 'Fler', less: 'Färre', items: [
      { n: 'Indien', v: 1430000000, e: '🇮🇳', note: 'Passerade Kina som folkrikast 2023.' },
      { n: 'Kina', v: 1410000000, e: '🇨🇳' },
      { n: 'USA', v: 340000000, e: '🇺🇸' },
      { n: 'Indonesien', v: 280000000, e: '🇮🇩' },
      { n: 'Nigeria', v: 225000000, e: '🇳🇬' },
      { n: 'Brasilien', v: 216000000, e: '🇧🇷' },
      { n: 'Ryssland', v: 144000000, e: '🇷🇺' },
      { n: 'Japan', v: 124000000, e: '🇯🇵' },
      { n: 'Tyskland', v: 84000000, e: '🇩🇪' },
      { n: 'Storbritannien', v: 68000000, e: '🇬🇧' },
      { n: 'Sydkorea', v: 52000000, e: '🇰🇷' },
      { n: 'Sverige', v: 10500000, e: '🇸🇪' },
      { n: 'Danmark', v: 5900000, e: '🇩🇰' },
      { n: 'Norge', v: 5500000, e: '🇳🇴' },
      { n: 'Island', v: 380000, e: '🇮🇸' },
    ] },
    { id: 'europabefolkning', name: 'Europas länder (befolkning)', icon: '🇪🇺', unit: 'invånare', more: 'Fler', less: 'Färre', items: [
      { n: 'Tyskland', v: 84000000, e: '🇩🇪' }, { n: 'Frankrike', v: 68000000, e: '🇫🇷' }, { n: 'Italien', v: 59000000, e: '🇮🇹' },
      { n: 'Spanien', v: 48000000, e: '🇪🇸' }, { n: 'Polen', v: 37000000, e: '🇵🇱' }, { n: 'Nederländerna', v: 18000000, e: '🇳🇱' },
      { n: 'Sverige', v: 10500000, e: '🇸🇪', note: 'Nästan lika många som Grekland (ca 10,4 miljoner).' },
      { n: 'Finland', v: 5600000, e: '🇫🇮' }, { n: 'Irland', v: 5300000, e: '🇮🇪' }, { n: 'Luxemburg', v: 660000, e: '🇱🇺' },
      { n: 'Malta', v: 540000, e: '🇲🇹' }, { n: 'Liechtenstein', v: 40000, e: '🇱🇮' }, { n: 'Vatikanstaten', v: 800, e: '🇻🇦', note: 'Världens minsta land.' },
    ] },
  ];
  // Fler länder i den befintliga kategorin Ländernas yta (de som redan finns hoppas över)
  const lander = t.categories.find(c => c.id === 'lander');
  if (lander) [
    { n: 'Ryssland', v: 17100000, e: '🇷🇺' },
    { n: 'Kanada', v: 9980000, e: '🇨🇦' },
    { n: 'USA', v: 9830000, e: '🇺🇸' },
    { n: 'Kina', v: 9600000, e: '🇨🇳' },
    { n: 'Brasilien', v: 8520000, e: '🇧🇷' },
    { n: 'Australien', v: 7690000, e: '🇦🇺' },
    { n: 'Indien', v: 3290000, e: '🇮🇳' },
    { n: 'Argentina', v: 2780000, e: '🇦🇷' },
    { n: 'Frankrike', v: 640000, e: '🇫🇷', note: 'Inklusive utomeuropeiska områden.' },
    { n: 'Sverige', v: 450000, e: '🇸🇪' },
    { n: 'Tyskland', v: 358000, e: '🇩🇪' },
    { n: 'Storbritannien', v: 244000, e: '🇬🇧' },
    { n: 'Danmark', v: 43000, e: '🇩🇰', note: 'Utan Grönland och Färöarna.' },
    { n: 'Schweiz', v: 41000, e: '🇨🇭' }
  ].forEach(it => { if (!lander.items.some(x => x.n === it.n)) lander.items.push(it); });
  if (hist >= 0) t.categories.splice(hist, 0, ...add); else t.categories.push(...add);
})();
