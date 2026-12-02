// Spår: Känn igen bilden – bilder från Wikimedia Commons, visas direkt därifrån (lagras inte här).
// Varje sak pekar på en Wikipedia-artikel (w: 'sv:Blåmes' eller 'en:Mona_Lisa'); spelet använder artikelns bild
// om den ligger på Commons (fri licens) och visar upphovsperson och licens. Se picquiz.js.
(window.TRACKS ||= []).push({
  id: 'bilder', name: 'Känn igen bilden', icon: '🖼️', type: 'pictures',
  sets: [
    { id: 'faglar', name: 'Svenska fåglar', icon: '🐦', items: [
      { n: 'Blåmes', w: 'sv:Blåmes' }, { n: 'Talgoxe', w: 'sv:Talgoxe' }, { n: 'Koltrast', w: 'sv:Koltrast' }, { n: 'Domherre', w: 'sv:Domherre' },
      { n: 'Gråsparv', w: 'sv:Gråsparv' }, { n: 'Skata', w: 'sv:Skata' }, { n: 'Kråka', w: 'sv:Kråka' }, { n: 'Gräsand', w: 'sv:Gräsand' },
      { n: 'Knölsvan', w: 'sv:Knölsvan' }, { n: 'Rödhake', w: 'sv:Rödhake' }, { n: 'Gråtrut', w: 'sv:Gråtrut' }, { n: 'Ladusvala', w: 'sv:Ladusvala' },
    ] },
    { id: 'svampar', name: 'Svampar', icon: '🍄', warn: 'Lär dig aldrig plocka svamp efter bilder i ett spel – flera giftiga svampar liknar matsvampar. Fråga en svampkunnig.', items: [
      { n: 'Kantarell', w: 'sv:Kantarell' }, { n: 'Karljohansvamp', w: 'sv:Karljohansvamp' }, { n: 'Röd flugsvamp', w: 'sv:Röd flugsvamp' },
      { n: 'Vit flugsvamp', w: 'sv:Vit flugsvamp' }, { n: 'Trattkantarell', w: 'sv:Trattkantarell' }, { n: 'Stolt fjällskivling', w: 'sv:Stolt fjällskivling' },
      { n: 'Toppmurkla', w: 'sv:Toppmurkla' }, { n: 'Svavelticka', w: 'sv:Svavelticka' },
    ] },
    { id: 'konst', name: 'Berömda konstverk', icon: '🎨', items: [
      { n: 'Mona Lisa', w: 'en:Mona_Lisa' }, { n: 'Stjärnenatten (van Gogh)', w: 'en:The_Starry_Night' }, { n: 'Skriet (Munch)', w: 'en:The_Scream' },
      { n: 'Flickan med pärlörhänget', w: 'en:Girl_with_a_Pearl_Earring' }, { n: 'Venus födelse', w: 'en:The_Birth_of_Venus' },
      { n: 'Nattvakten (Rembrandt)', w: 'en:The_Night_Watch' }, { n: 'Den stora vågen vid Kanagawa', w: 'en:The_Great_Wave_off_Kanagawa' },
      { n: 'Nattvarden (Leonardo)', w: 'en:The_Last_Supper_(Leonardo)' }, { n: 'Midvinterblot (Carl Larsson)', w: 'sv:Midvinterblot' },
    ] },
    { id: 'byggnader', name: 'Kända byggnader', icon: '🏛️', items: [
      { n: 'Eiffeltornet', w: 'sv:Eiffeltornet' }, { n: 'Colosseum', w: 'sv:Colosseum' }, { n: 'Taj Mahal', w: 'sv:Taj Mahal' },
      { n: 'Kinesiska muren', w: 'sv:Kinesiska muren' }, { n: 'Frihetsgudinnan', w: 'sv:Frihetsgudinnan' }, { n: 'Operahuset i Sydney', w: 'en:Sydney_Opera_House' },
      { n: 'Cheopspyramiden', w: 'sv:Cheopspyramiden' }, { n: 'Akropolis', w: 'en:Acropolis_of_Athens' }, { n: 'Machu Picchu', w: 'sv:Machu Picchu' },
      { n: 'Stockholms stadshus', w: 'sv:Stockholms stadshus' }, { n: 'Sagrada Família', w: 'sv:Sagrada Família' }, { n: 'Big Ben', w: 'en:Big_Ben' },
    ] },
  ],
});
