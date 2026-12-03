// Spår: Biologi – släktträd (evolution). Ett förenklat men korrekt träd över ryggradsdjuren:
// varje nod = en grupp (klad) med svenskt och latinskt namn; löven är djur. Motor: evotree.js.
// w: Wikipedia-artikel vars Commons-bild visas på kortet (picquiz.js). facts: överraskande släktskap som visas när paret dyker upp.
(window.TRACKS ||= []).push({
  id: 'biologi', name: 'Biologi', icon: '🧬', type: 'evotree',
  tree: { n: 'Ryggradsdjur', lat: 'Vertebrata', c: [
    { n: 'Haj', w: 'sv:Hajar', lat: 'Selachimorpha', e: '🦈', note: 'broskfisk' },
    { n: 'Benfiskar och landdjur', lat: 'Osteichthyes', c: [
      { n: 'Lax', w: 'sv:Laxfiskar', lat: 'Salmo salar', e: '🐟', note: 'strålfenig fisk' },
      { n: 'Lobfeniga', lat: 'Sarcopterygii', c: [
        { n: 'Lungfisk', w: 'sv:Lungfiskar', lat: 'Dipnoi', e: '🐠' },
        { n: 'Fyrfotadjur', lat: 'Tetrapoda', c: [
          { n: 'Groda', w: 'sv:Grodor', lat: 'Anura', e: '🐸' },
          { n: 'Amnioter', lat: 'Amniota', c: [
            { n: 'Däggdjur', lat: 'Mammalia', c: [
              { n: 'Känguru', w: 'sv:Kängurudjur', lat: 'Macropus', e: '🦘', note: 'pungdjur' },
              { n: 'Placentadjur', lat: 'Placentalia', c: [
                { n: 'Primater', lat: 'Primates', c: [{ n: 'Människa', w: 'sv:Människa', lat: 'Homo sapiens', e: '🧍' }, { n: 'Schimpans', w: 'sv:Schimpans', lat: 'Pan troglodytes', e: '🐒' }] },
                { n: 'Laurasiatheria', lat: 'Laurasiatheria', c: [
                  { n: 'Hund', w: 'sv:Hund', lat: 'Canis familiaris', e: '🐕' },
                  { n: 'Valar och flodhästar', lat: 'Whippomorpha', c: [{ n: 'Val', w: 'sv:Knölval', lat: 'Cetacea', e: '🐋' }, { n: 'Flodhäst', w: 'sv:Flodhäst', lat: 'Hippopotamus amphibius', e: '🦛' }] },
                ] },
              ] },
            ] },
            { n: 'Kräldjur och fåglar', lat: 'Sauropsida', c: [
              { n: 'Fjällbärande kräldjur', lat: 'Squamata', c: [{ n: 'Ödla', w: 'sv:Ödlor', lat: 'Lacertilia', e: '🦎' }, { n: 'Orm', w: 'sv:Ormar', lat: 'Serpentes', e: '🐍' }] },
              { n: 'Archelosaurier', lat: 'Archelosauria', c: [
                { n: 'Sköldpadda', w: 'en:Turtle', lat: 'Testudines', e: '🐢' },
                { n: 'Härskarödlor', lat: 'Archosauria', c: [{ n: 'Krokodil', w: 'sv:Krokodiler', lat: 'Crocodylia', e: '🐊' }, { n: 'Höna', w: 'sv:Tamhöna', lat: 'Gallus gallus', e: '🐔', note: 'fågel – en levande dinosaurie' }] },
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
['kemi|Kemi|⚗️', 'ekonomi|Ekonomi|💰'].forEach(s => { const [id, name, icon] = s.split('|'); window.TRACKS.push({ id, name, icon, type: 'soon' }); });
