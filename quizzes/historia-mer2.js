// Ännu fler historiska händelser (medeltid–1800-tal och 1900-talet) – och bluffar som bygger på dem.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const h = TR('historia');
  if (h) h.categories.push(
    { id: 'medeltid', name: 'Från vikingar till Napoleon', icon: '🏰', events: [
      { e: 'Leif Eriksson når Nordamerika', y: 1000, more: 'Ungefär år 1000 – nästan 500 år före Columbus.' },
      { e: 'Första korståget börjar', y: 1096 },
      { e: 'Djingis khan enar mongolerna', y: 1206 },
      { e: 'Marco Polo kommer till Kina', y: 1275 },
      { e: 'Hundraårskriget börjar', y: 1337, more: 'Mellan England och Frankrike – det varade i 116 år.' },
      { e: 'Jeanne d\'Arc bränns på bål', y: 1431 },
      { e: 'Leonardo da Vinci börjar måla Mona Lisa', y: 1503 },
      { e: 'Michelangelo målar klart Sixtinska kapellets tak', y: 1512 },
      { e: 'Cortés erövrar aztekernas huvudstad', y: 1521 },
      { e: 'Shakespeare dör', y: 1616 },
      { e: 'Mayflower når Amerika', y: 1620 },
      { e: 'Taj Mahal börjar byggas', y: 1632 },
      { e: 'Peter den store grundar Sankt Petersburg', y: 1703 },
      { e: 'Napoleon kröns till kejsare', y: 1804 },
      { e: 'Slaget vid Waterloo', y: 1815 },
    ] },
    { id: 'sekel20', name: '1900-talet och framåt', icon: '📻', events: [
      { e: 'Hindenburg-luftskeppet brinner', y: 1937 },
      { e: 'Japan anfaller Pearl Harbor', y: 1941 },
      { e: 'Staten Israel bildas', y: 1948 },
      { e: 'Koreakriget börjar', y: 1950 },
      { e: 'Stalin dör', y: 1953 },
      { e: 'Jurij Gagarin – första människan i rymden', y: 1961 },
      { e: 'Saigons fall – Vietnamkriget slutar', y: 1975 },
      { e: 'Det första provrörsbarnet föds', y: 1978 },
      { e: 'Nelson Mandela släpps fri', y: 1990 },
      { e: 'Euron blir kontanter', y: 2002 },
      { e: 'Facebook grundas', y: 2004 },
      { e: 'Barack Obama blir USA:s president', y: 2009 },
    ] },
  );
  const b = TR('bluff');
  const H = n => ({ t: 'hist', n });
  if (b) b.claims.push(
    { id: 'h2-magna', parts: ['Magna Carta skrevs under', ' efter', ' att Columbus nått Amerika.'], bad: 1, types: ['tid'],
      why: 'Magna Carta är från 1215 – nästan 300 år före Columbus resa 1492.', refs: [H('Magna Carta undertecknas'), H('Columbus når Amerika')] },
    { id: 'h2-monalisa', parts: ['Leonardo da Vinci började måla Mona Lisa', ' samma år som', ' Columbus nådde Amerika.'], bad: 1, types: ['tid'],
      why: 'Columbus kom fram 1492, Mona Lisa påbörjades omkring 1503 – drygt tio år senare.', refs: [H('Leonardo da Vinci börjar måla Mona Lisa'), H('Columbus når Amerika')] },
    { id: 'h2-waterloo', parts: ['Napoleon förlorade vid Waterloo', ' drygt tio år efter', ' att han krönts till kejsare.'], bad: null, types: [],
      why: 'Det stämmer: kejsare 1804, Waterloo 1815 – elva år senare.', refs: [H('Napoleon kröns till kejsare'), H('Slaget vid Waterloo')] },
    { id: 'h2-gagarin', parts: ['Jurij Gagarin blev den första människan i rymden', ' efter', ' den första månlandningen.'], bad: 1, types: ['tid'],
      why: 'Gagarin flög 1961 – åtta år före månlandningen 1969.', refs: [H('Jurij Gagarin – första människan i rymden'), H('Första människan på månen')] },
    { id: 'h2-vasa', parts: ['Det gick ungefär hundra år', ' mellan att Gustav Vasa valdes till kung', ' och att Vasaskeppet sjönk.'], bad: null, types: [],
      why: 'Det stämmer: 1523 till 1628 är 105 år. Skeppet byggdes för Gustav II Adolf, Gustav Vasas sonson.', refs: [H('Gustav Vasa väljs till kung'), H('Regalskeppet Vasa sjunker')] },
    { id: 'h2-eu', parts: ['Sverige gick med i EU', ' före', ' att Berlinmuren föll.'], bad: 1, types: ['tid'],
      why: 'Berlinmuren föll 1989, Sverige gick med i EU 1995.', refs: [H('Sverige går med i EU'), H('Berlinmuren faller')] },
    { id: 'h2-mayflower', parts: ['Mayflower nådde Amerika', ' över hundra år efter', ' Columbus.'], bad: null, types: [],
      why: 'Det stämmer: 1492 till 1620 är 128 år.', refs: [H('Mayflower når Amerika'), H('Columbus når Amerika')] },
    { id: 'h2-titanic', parts: ['Titanic sjönk', ' samma år som', ' första världskriget började.'], bad: 1, types: ['tid'],
      why: 'Titanic sjönk 1912, kriget började 1914.', refs: [H('Titanic sjunker'), H('Första världskriget börjar')] },
    { id: 'h2-hammurabi', parts: ['Hammurabis lagar är', ' mer än tusen år äldre', ' än staden Rom.'], bad: null, types: [],
      why: 'Det stämmer: omkring 1754 f.Kr. mot 753 f.Kr. – ungefär tusen år, och lite till.', refs: [H('Hammurabis lagar skrivs ner'), H('Rom grundas (enligt sägnen)')] },
    { id: 'h2-leif', parts: ['Leif Eriksson nådde Nordamerika', ' ungefär 50 år före', ' Columbus.'], bad: 1, types: ['storlek'],
      why: 'Leif Eriksson kom fram omkring år 1000 – nästan 500 år före Columbus 1492.', refs: [H('Leif Eriksson når Nordamerika'), H('Columbus når Amerika')] },
  );
})();
