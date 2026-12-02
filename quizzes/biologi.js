// Spår: Biologi – släktträd (evolution). Ett förenklat men korrekt träd över ryggradsdjuren:
// varje nod = en grupp (klad) med svenskt och latinskt namn; löven är djur. Motor: evotree.js.
// facts: överraskande släktskap som visas när paret dyker upp.
(window.TRACKS ||= []).push({
  id: 'biologi', name: 'Biologi', icon: '🧬', type: 'evotree',
  tree: { n: 'Ryggradsdjur', lat: 'Vertebrata', c: [
    { n: 'Haj', lat: 'Selachimorpha', e: '🦈', note: 'broskfisk' },
    { n: 'Benfiskar och landdjur', lat: 'Osteichthyes', c: [
      { n: 'Lax', lat: 'Salmo salar', e: '🐟', note: 'strålfenig fisk' },
      { n: 'Lobfeniga', lat: 'Sarcopterygii', c: [
        { n: 'Lungfisk', lat: 'Dipnoi', e: '🐠' },
        { n: 'Fyrfotadjur', lat: 'Tetrapoda', c: [
          { n: 'Groda', lat: 'Anura', e: '🐸' },
          { n: 'Amnioter', lat: 'Amniota', c: [
            { n: 'Däggdjur', lat: 'Mammalia', c: [
              { n: 'Känguru', lat: 'Macropus', e: '🦘', note: 'pungdjur' },
              { n: 'Placentadjur', lat: 'Placentalia', c: [
                { n: 'Primater', lat: 'Primates', c: [{ n: 'Människa', lat: 'Homo sapiens', e: '🧍' }, { n: 'Schimpans', lat: 'Pan troglodytes', e: '🐒' }] },
                { n: 'Laurasiatheria', lat: 'Laurasiatheria', c: [
                  { n: 'Hund', lat: 'Canis familiaris', e: '🐕' },
                  { n: 'Valar och flodhästar', lat: 'Whippomorpha', c: [{ n: 'Val', lat: 'Cetacea', e: '🐋' }, { n: 'Flodhäst', lat: 'Hippopotamus amphibius', e: '🦛' }] },
                ] },
              ] },
            ] },
            { n: 'Kräldjur och fåglar', lat: 'Sauropsida', c: [
              { n: 'Fjällbärande kräldjur', lat: 'Squamata', c: [{ n: 'Ödla', lat: 'Lacertilia', e: '🦎' }, { n: 'Orm', lat: 'Serpentes', e: '🐍' }] },
              { n: 'Archelosaurier', lat: 'Archelosauria', c: [
                { n: 'Sköldpadda', lat: 'Testudines', e: '🐢' },
                { n: 'Härskarödlor', lat: 'Archosauria', c: [{ n: 'Krokodil', lat: 'Crocodylia', e: '🐊' }, { n: 'Höna', lat: 'Gallus gallus', e: '🐔', note: 'fågel – en levande dinosaurie' }] },
              ] },
            ] },
          ] },
        ] },
      ] },
    ] },
  ] },
  // Bra frågor: [par som är närmast släkt, udda]
  picks: [['Val', 'Flodhäst', 'Haj'], ['Krokodil', 'Höna', 'Ödla'], ['Människa', 'Lungfisk', 'Lax'], ['Orm', 'Ödla', 'Sköldpadda'], ['Sköldpadda', 'Krokodil', 'Ödla'],
    ['Val', 'Hund', 'Känguru'], ['Människa', 'Schimpans', 'Hund'], ['Groda', 'Människa', 'Lax'], ['Höna', 'Krokodil', 'Människa'], ['Lax', 'Lungfisk', 'Haj']],
  facts: {
    'Flodhäst|Val': 'Valarnas närmaste nu levande släktingar är flodhästarna – valarnas förfäder var fyrbenta landdjur.',
    'Höna|Krokodil': 'Fåglar är levande dinosaurier – och krokodilerna är deras närmaste nu levande släktingar, närmare än ödlor.',
    'Lungfisk|Människa': 'Lungfisken är närmare släkt med oss än med laxen – fyrfotadjuren utvecklades ur lobfeniga fiskar.',
    'Orm|Ödla': 'Ormar är en gren av ödlorna som tappat benen.',
    'Krokodil|Sköldpadda': 'Sköldpaddor är närmare släkt med krokodiler och fåglar än med ödlor.',
    'Lax|Lungfisk': 'Benfiskarna (inklusive oss fyrfotadjur!) är en egen gren – hajarna med broskskelett skildes av ännu tidigare.',
  },
});
// Platshållare för ämnen som kommer (visas som "Kommer snart")
['spelteori|Spelteori|♟️', 'kemi|Kemi|⚗️', 'ekonomi|Ekonomi|💰'].forEach(s => { const [id, name, icon] = s.split('|'); window.TRACKS.push({ id, name, icon, type: 'soon' }); });
