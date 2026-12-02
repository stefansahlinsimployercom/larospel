// 🤖 Granska AI:n (AI-omgång 3, 2 dec 2026): typiska AI-svar på frågor – med AI:ns vanliga fel:
// säkra detaljer som inte stämmer, påhittade källor, rätt svar med fel resonemang. q = frågan som ställdes.
(() => {
  const AI = { ai: true, batch: 'ai-3' };
  window.TRACKS.find(t => t.id === 'bluff').claims.push(...[
    { id: 'aig-mur', q: 'När föll Berlinmuren?', parts: ['Berlinmuren föll den 9 november 1991', ', två år efter Tysklands återförening.'], bad: 0, types: ['tid'],
      why: 'Muren föll den 9 november 1989. Återföreningen kom först den 3 oktober 1990 – alltså efter murens fall, inte före.', refs: [{ t: 'hist', n: 'Berlinmuren faller' }] },
    { id: 'aig-everest', q: 'Hur hög är Mount Everest?', parts: ['Mount Everest är 8 849 meter hög', ' enligt en mätning som NASA gjorde 2019.'], bad: 1, types: ['kalla'],
      why: 'Höjden stämmer, men den kommer från en gemensam kinesisk-nepalesisk mätning som presenterades 2020 – inte från NASA. AI:er hittar gärna på källor som låter trovärdiga.', refs: [{ t: 'geo', n: 'Mount Everest' }] },
    { id: 'aig-lampa', q: 'Hur stor ström drar en lampa på 60 W vid 230 V?', parts: ['Strömmen blir ungefär 0,26 ampere', ' – räknat med I = U / P.'], bad: 1, types: ['samband'],
      why: 'Svaret är rätt men formeln är fel: I = P / U = 60 / 230 ≈ 0,26 A. Med U / P blir det 3,8 – AI:n har alltså räknat rätt men förklarat fel.', refs: [{ t: 'node', id: 'fy-el2' }] },
    { id: 'aig-val', q: 'Är valen en fisk?', parts: ['Nej, valen är ett däggdjur', ' – den andas med lungor och ger sina ungar di.'], bad: null, types: [],
      why: 'Det stämmer helt. Ett bra AI-svar: rätt, kort och med skälet.', refs: [{ t: 'zoo', set: 'grupper', n: 'Val' }] },
    { id: 'aig-eratosthenes', q: 'Hur stor är jordens omkrets?', parts: ['Ungefär 40 000 km', ' – exakt det värde som Eratosthenes räknade fram för 2 200 år sedan.'], bad: 1, types: ['fakta'],
      why: 'Omkretsen stämmer, men Eratosthenes resultat var en uppskattning – hur nära den låg vet vi inte ens, eftersom längden på hans måttenhet (stadion) är osäker. AI:er lägger gärna till säkra detaljer som inte håller.', refs: [{ t: 'node', id: 'ge3' }] },
    { id: 'aig-manen', q: 'Vem var först på månen?', parts: ['Neil Armstrong', ' gick först ut på månen 1969.'], bad: null, types: [],
      why: 'Det stämmer – den 20 juli 1969, med Apollo 11.', refs: [{ t: 'hist', n: 'Första människan på månen' }] },
    { id: 'aig-procent', q: 'Hur mycket kostar en jacka på 800 kr med 25 % rabatt?', parts: ['Rabatten är 200 kr', ', så jackan kostar 640 kr.'], bad: 1, types: ['storlek'],
      why: '25 % av 800 är 200 kr – då kostar jackan 800 − 200 = 600 kr, inte 640. AI:er kan räkna fel i sista steget trots rätt mellansteg.', refs: [{ t: 'node', id: 'ar-proc' }] },
  ].map(c => ({ ...c, ...AI })));
})();
