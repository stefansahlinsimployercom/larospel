// Fler vanliga ord i "Svenska: en eller ett?".
(() => {
  const g = (window.TRACKS || []).find(t => t.id === 'grammatik'), s = g && g.sets.find(x => x.id === 'sv-genus');
  if (!s) return;
  const have = new Set(s.items.map(i => i.n));
  const add = (b, list) => list.split(',').map(x => x.trim()).filter(n => n && !have.has(n)).forEach(n => { have.add(n); s.items.push({ n, e: '', b, why: `${b} ${n}` }); });
  add('en', 'stuga, ficka, burk, flaska, skål, kanna, hink, låda, påse, kartong, filt, gardin, hylla, byrå, dusch, toalett, tvål, handduk, tandborste, kam, nål, tråd, knapp, kofta, halsduk, keps, slips, stövel, ring, klänning, kjol, tidning, saga, dikt, gitarr, trumma, fiol, boll, docka, ballong');
  add('ett', 'badkar, lakan, täcke, handfat, element, skrivbord, armband, halsband, smycke, örhänge, bälte, linne, förkläde, mynt, kvitto, recept, foto, schema, prov, betyg, kalas, bröllop, bestick, nät, rep, snöre, lås, hål, däck, hjul, rör, verktyg, batteri, tangentbord, konto, lösenord, vattenfall, träsk, åskväder, fyrverkeri');
})();
