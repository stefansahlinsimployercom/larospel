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
              { n: 'Näbbdjur', w: 'sv:Näbbdjur', lat: 'Ornithorhynchus anatinus', e: '🦫', note: 'lägger ägg' },
              { n: 'Pungdjur och placentadjur', lat: 'Theria', c: [
                { n: 'Känguru', w: 'sv:Kängurudjur', lat: 'Macropus', e: '🦘', note: 'pungdjur' },
                { n: 'Placentadjur', lat: 'Placentalia', c: [
                  { n: 'Elefant', w: 'sv:Elefanter', lat: 'Loxodonta africana', e: '🐘', note: 'afrikansk gren (Afrotheria)' },
                  { n: 'Boreoeutheria', lat: 'Boreoeutheria', c: [
                    { n: 'Primater och gnagare', lat: 'Euarchontoglires', c: [
                      { n: 'Primater', lat: 'Primates', c: [{ n: 'Människa', w: 'sv:Människa', lat: 'Homo sapiens', e: '🧍' }, { n: 'Schimpans', w: 'sv:Schimpans', lat: 'Pan troglodytes', e: '🐒' }] },
                      { n: 'Mus', w: 'sv:Husmus', lat: 'Mus musculus', e: '🐁', note: 'gnagare' },
                    ] },
                    { n: 'Laurasiatheria', lat: 'Laurasiatheria', c: [
                      { n: 'Fladdermus', w: 'sv:Fladdermöss', lat: 'Chiroptera', e: '🦇' },
                      { n: 'Rovdjur och hovdjur', lat: 'Fereuungulata', c: [
                        { n: 'Rovdjur', lat: 'Carnivora', c: [{ n: 'Hund', w: 'sv:Hund', lat: 'Canis familiaris', e: '🐕' }, { n: 'Katt', w: 'sv:Katt', lat: 'Felis catus', e: '🐈' }] },
                        { n: 'Valar och flodhästar', lat: 'Whippomorpha', c: [{ n: 'Val', w: 'sv:Knölval', lat: 'Cetacea', e: '🐋' }, { n: 'Flodhäst', w: 'sv:Flodhäst', lat: 'Hippopotamus amphibius', e: '🦛' }] },
                      ] },
                    ] },
                  ] },
                ] },
              ] },
            ] },
            { n: 'Kräldjur och fåglar', lat: 'Sauropsida', c: [
              { n: 'Fjällbärande kräldjur', lat: 'Squamata', c: [{ n: 'Ödla', w: 'sv:Ödlor', lat: 'Lacertilia', e: '🦎' }, { n: 'Orm', w: 'sv:Ormar', lat: 'Serpentes', e: '🐍' }] },
              { n: 'Archelosaurier', lat: 'Archelosauria', c: [
                { n: 'Sköldpadda', w: 'en:Turtle', lat: 'Testudines', e: '🐢' },
                { n: 'Härskarödlor', lat: 'Archosauria', c: [{ n: 'Krokodil', w: 'sv:Krokodiler', lat: 'Crocodylia', e: '🐊' }, { n: 'Fåglar', lat: 'Aves', c: [{ n: 'Höna', w: 'sv:Tamhöna', lat: 'Gallus gallus', e: '🐔', note: 'fågel – en levande dinosaurie' }, { n: 'Pingvin', w: 'sv:Pingviner', lat: 'Spheniscidae', e: '🐧', note: 'fågel som inte flyger' }] }] },
              ] },
            ] },
          ] },
        ] },
      ] },
    ] },
  ] },
  // Bra frågor: [par som är närmast släkt, udda]
  picks: [['Val', 'Flodhäst', 'Haj'], ['Krokodil', 'Höna', 'Ödla'], ['Människa', 'Lungfisk', 'Lax'], ['Orm', 'Ödla', 'Sköldpadda'], ['Sköldpadda', 'Krokodil', 'Ödla'],
    ['Val', 'Hund', 'Känguru'], ['Människa', 'Schimpans', 'Hund'], ['Groda', 'Människa', 'Lax'], ['Höna', 'Krokodil', 'Människa'], ['Lax', 'Lungfisk', 'Haj'],
    ['Människa', 'Mus', 'Hund'], ['Fladdermus', 'Hund', 'Mus'], ['Känguru', 'Människa', 'Näbbdjur'], ['Hund', 'Katt', 'Elefant'], ['Pingvin', 'Höna', 'Krokodil'], ['Val', 'Fladdermus', 'Elefant']],
  facts: {
    'Flodhäst|Val': 'Valarnas närmaste nu levande släktingar är flodhästarna – valarnas förfäder var fyrbenta landdjur.',
    'Höna|Krokodil': 'Fåglar är levande dinosaurier – och krokodilerna är deras närmaste nu levande släktingar, närmare än ödlor.',
    'Lungfisk|Människa': 'Lungfisken är närmare släkt med oss än med laxen – fyrfotadjuren utvecklades ur lobfeniga fiskar.',
    'Orm|Ödla': 'Ormar är en gren av ödlorna som tappat benen.',
    'Krokodil|Sköldpadda': 'Sköldpaddor är närmare släkt med krokodiler och fåglar än med ödlor.',
    'Människa|Mus': 'Människan är närmare släkt med möss än med hundar – primater och gnagare är en egen gren av däggdjuren.',
    'Fladdermus|Hund': 'Fladdermöss är närmare släkt med hundar, katter och valar än med möss.',
    'Känguru|Människa': 'Näbbdjuret lägger ägg och skildes från övriga däggdjur för ungefär 180 miljoner år sedan – kängurun är närmare släkt med oss.',
    'Fladdermus|Val': 'Valar och fladdermöss hör båda till Laurasiatheria – och båda navigerar med ekolod!',
    'Lax|Lungfisk': 'Benfiskarna (inklusive oss fyrfotadjur!) är en egen gren – hajarna med broskskelett skildes av ännu tidigare.',
  },
});
