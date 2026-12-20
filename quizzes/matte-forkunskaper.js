// Förkunskaper i matteträdet: vilka tidigare steg (ofta i andra grenar) ett steg bygger på – och varför.
// Används av math.js för raden "Bygger på" och för "Fastnat?"-hjälpen. Steg utan egen rad här faller tillbaka på steget som kommer rakt före i trädet (req).
// Texterna är skrivna från minnet.
window.MATH_NEEDS = {
  al2: [{ id: 'ar-div', why: 'att dela båda sidor' }],
  al3: [{ id: 'ar-neg', why: 'att räkna med minustecken' }],
  al4: [{ id: 'ar-neg', why: 'att flytta över med minustecken' }],
  al5: [{ id: 'ar-ordning', why: 'att multiplicera in i en parentes (räkneordning)' }],
  al6: [{ id: 'ar-pot', why: 'att kvadrera ett tal' }, { id: 'ar-neg', why: 'minus gånger minus blir plus' }],
  al7: [{ id: 'ar-pot', why: 'att kvadrera ett tal' }],
  al8: [{ id: 'ar-neg', why: 'att räkna med negativa tal' }, { id: 'ar-tabell', why: 'multiplikationstabellen (vilka tal ger produkten?)' }],
  al9: [{ id: 'rx-kvrot', why: 'att ta roten ur' }, { id: 'ar-neg', why: 'minus gånger minus blir plus' }, { id: 'al2', why: 'att dela båda sidor' }],
  al10: [{ id: 'ar-neg', why: 'att räkna med negativa tal' }],
  al11: [{ id: 'rx-kvrot', why: 'att ta roten ur' }, { id: 'ar-neg', why: 'att dra ifrån och räkna med minustecken' }, { id: 'ar-div', why: 'att halvera och dela' }],
  al12: [{ id: 'rx-kubrot', why: 'att ta tredjeroten' }],
  'al-sys1': [{ id: 'al4', why: 'att lösa en ekvation med x på båda sidor' }],
  ge4: [{ id: 'ar-pot', why: 'kvadrater (a² + b² = c²)' }, { id: 'rx-kvrot', why: 'att ta roten ur' }],
  ge5: [{ id: 'rx-kvrot', why: 'att ta roten ur' }, { id: 'al2', why: 'att lösa ut en sida' }],
  ge6: [{ id: 'al2', why: 'att lösa ut en sida i en formel' }],
  'rx-kvrot': [{ id: 'ar-pot', why: 'att kvadrera ett tal – roten ur är motsatsen' }],
  'st-std': [{ id: 'rx-kvrot', why: 'att ta roten ur' }],
  an1: [{ id: 'ar-pot', why: 'potenser (x² och x³)' }, { id: 'an0', why: 'lutning' }],
  'ko-rak': [{ id: 'al6', why: 'kvadreringsreglerna' }],
};
