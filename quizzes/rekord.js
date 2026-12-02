// 🤖 Världsrekord som ankare i Uppskattningar och Bluffkollen (AI-omgång 2, 2 dec 2026).
// Idrottsrekord ändras – årtal står i texten. Kontrolleras av tools/validera.js.
(() => {
  const AI = { ai: true, batch: 'ai-2' };
  window.TRACKS.find(t => t.id === 'uppskatta').questions.push(...[
    { id: 'rek-bolt', q: 'Världsrekordet på 100 m är 9,58 s (Usain Bolt, 2009). Vilken medelhastighet blir det i km/h?', unit: 'km/h', answer: 100 / 9.58 * 3.6,
      steps: ['Medelhastighet: v = s / t', '100 m / 9,58 s ≈ 10,4 m/s', 'm/s → km/h: gånger 3,6 → ≈ 37,6 km/h'], refs: [{ t: 'node', id: 'fy-me1' }] },
    { id: 'rek-burj', q: 'Burj Khalifa är 828 m hög. Hur många Burj Khalifa på varandra behövs för att nå Mount Everests topp (8 849 m)?', unit: 'st', answer: 8849 / 828,
      steps: ['Dela höjderna: 8 849 / 828', '≈ 10,7 – alltså ungefär elva byggnader på varandra'], refs: [{ t: 'geo', n: 'Mount Everest' }] },
    { id: 'rek-maraton', q: 'Maratonrekordet är 2:00:35 för 42,195 km (Kelvin Kiptum, 2023). Vilken medelhastighet i km/h?', unit: 'km/h', answer: 42.195 / (2 + 35 / 3600),
      steps: ['Tiden i timmar: 2 h + 35 s ≈ 2,01 h', 'v = s / t = 42,195 / 2,01', '≈ 21 km/h – i över två timmar!'], refs: [{ t: 'node', id: 'fy-me1' }, { t: 'node', id: 'fy-me2' }] },
  ].map(q => ({ ...q, ...AI })));

  window.TRACKS.find(t => t.id === 'bluff').claims.push(...[
    { id: 'rek-bolt-bluff', parts: ['Usain Bolt springer 100 meter på 9,58 sekunder', ' – det är över 60 km/h i snitt.'], bad: 1, types: ['storlek'],
      why: '100 m / 9,58 s ≈ 10,4 m/s, och 10,4 · 3,6 ≈ 37,6 km/h. Toppfarten under loppet var runt 45 km/h – långt från 60.', refs: [{ t: 'node', id: 'fy-me1' }] },
    { id: 'rek-burj-bluff', parts: ['Burj Khalifa är världens högsta byggnad', ' och sticker upp högre än Mount Everest.'], bad: 1, types: ['storlek', 'jamforelse'],
      why: 'Burj Khalifa är 828 m – Mount Everest är 8 849 m, mer än tio gånger högre.', refs: [{ t: 'geo', n: 'Mount Everest' }] },
    { id: 'rek-maraton-sant', parts: ['Maratonrekordet för män', ' ligger på drygt två timmar.'], bad: null, types: [],
      why: 'Det stämmer – 2:00:35 (Kelvin Kiptum, 2023). Det är ungefär 21 km/h i över två timmar.', refs: [{ t: 'node', id: 'fy-me1' }] },
  ].map(c => ({ ...c, ...AI })));
})();
