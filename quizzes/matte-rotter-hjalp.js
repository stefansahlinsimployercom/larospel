// Rötter och exponenter: tydligare frågor (inget "□ = ?") och delfrågor i steg-för-steg-läget.
// Lindar in generatorerna i matte-mer3.js: lägger till guided/html och skriver om otydliga frågetexter.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const node = id => m.branches.flatMap(b => b.nodes).find(n => n.id === id);
  const G = (q, answer, h) => ({ q, answer, h });
  const SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9 };
  const supNum = s => +[...s].map(c => SUP[c]).join('');
  const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
  const sg = x => String(x).replace('-', '−');
  const Q = (pre, post) => `<div class="eqline">${pre}<span class="qm">?</span>${post || ''}</div>`;
  const ask = (t, h, q) => `${h}<div class="small">${q}</div>`;
  const wrap = (id, fn) => { const n = node(id); if (!n) return; const g = n.gen; n.gen = () => { const t = g(); return fn(t) || t; }; };

  wrap('rx-neg', t => {
    let x;
    if ((x = t.text.match(/^(\d+)⁻([⁰¹²³⁴⁵⁶⁷⁸⁹]+) = 1\/□/))) {
      const a = +x[1], n = supNum(x[2]);
      return { ...t, text: `${a}⁻${sup(n)} = 1 / ?  (vilket tal ska stå under bråkstrecket?)`, html: ask(t, Q(`${a}<sup>−${n}</sup> = 1 / `), 'Vilket tal ska stå under bråkstrecket, där frågetecknet är?'), guided: [
        G(`Ett minustecken i exponenten betyder "ett genom". ${a}⁻${sup(n)} = 1 / ${a}${sup(n)}. Räkna ut ${a}${sup(n)} (${a} multiplicerat med sig självt ${n} gånger) = ?`, a ** n, [`Börja med ${a} och multiplicera med ${a} totalt ${n - 1} gånger till.`, `${Array(n).fill(a).join(' · ')}.`])] };
    }
    if ((x = t.text.match(/^(\d+)⁰ \+ (\d+)¹ = \?/))) {
      const a = +x[1], b = +x[2];
      return { ...t, guided: [G(`Vad är ${a}⁰? (Allt utom 0 upphöjt till noll är 1.)`, 1, 'Regel: a⁰ = 1.'), G(`Vad är ${b}¹? (Upphöjt till ett är talet själv.)`, b, 'Regel: a¹ = a.'), G(`Nu: 1 + ${b} = ?`, 1 + b)] };
    }
    if ((x = t.text.match(/^10⁻([⁰¹²³⁴⁵⁶⁷⁸⁹]+) = \?/))) {
      const n = supNum(x[1]);
      return { ...t, guided: [G(`10⁻${sup(n)} = 1 / 10${sup(n)}. Hur många nollor har 10${sup(n)} = ${10 ** n}? (Svara med antalet nollor.)`, n, `10${sup(n)} är en etta följd av ${n} nollor.`), G(`1 delat med ${10 ** n} som decimaltal = ? (en etta på plats nummer ${n} efter kommatecknet)`, t.answer, `0,1 har en decimal, 0,01 två decimaler.`)] };
    }
    if ((x = t.text.match(/^(\d+)⁻([⁰¹²³⁴⁵⁶⁷⁸⁹]+) · \d+([⁰¹²³⁴⁵⁶⁷⁸⁹]+) = \?/))) {
      const a = +x[1], p = supNum(x[2]), q = supNum(x[3]);
      return { ...t, guided: [G(`Samma bas (${a}): exponenterna adderas. −${p} + ${q} = ?`, q - p, `${q} − ${p}.`), G(`Nu återstår ${a}${sup(q - p)}. Räkna ut det talet = ?`, t.answer, `${a} multiplicerat med sig självt ${q - p} gånger.`)] };
    }
  });

  wrap('rx-forenkla', t => {
    let x;
    if ((x = t.text.match(/^√(\d+) = a√(\d+)\. a = \?/))) {
      const N = +x[1], mm = +x[2], k = t.answer;
      return { ...t, text: `√${N} = ? · √${mm}. Vilket tal ska stå före √${mm}?`, html: ask(t, `<div class="eqline">√${N} = <span class="qm">?</span> · √${mm}</div>`, `Vilket tal ska stå framför √${mm}?`), guided: [
        G(`Leta efter en kvadrat som går jämnt upp i ${N}. ${k * k} · ${mm} = ${N}, så √${N} = √${k * k} · √${mm}. Vilket tal gånger sig självt blir ${k * k}? (Alltså √${k * k} = ?)`, k, [`Pröva 2·2, 3·3, 4·4 …`, `${k} · ${k} = ${k * k}.`])] };
    }
    if ((x = t.text.match(/^√(\d+) · √(\d+) = \?/))) {
      const X = +x[1], Y = +x[2];
      return { ...t, guided: [G(`Multiplicera det som står under rötterna: ${X} · ${Y} = ?`, X * Y, `Regel: √a · √b = √(a · b).`), G(`Nu återstår √${X * Y}. Vilket tal gånger sig självt blir ${X * Y}?`, t.answer, `Pröva dig fram från ${Math.floor(Math.sqrt(X * Y)) - 1}.`)] };
    }
  });

  wrap('rx-rationalisera', t => {
    const x = t.text.match(/^(\d+)\/√(\d+) = a√\d+\. a = \?/); if (!x) return;
    const N = +x[1], k = +x[2], a = t.answer;
    const q = `Skriv om ${N}/√${k} så att det inte står någon rot under bråkstrecket. Svaret blir ett tal gånger √${k}. Vilket tal?`;
    return { ...t, text: q, html: `<div class="eqline">${N} / √${k} = <span class="qm">?</span> · √${k}</div><div class="small">Vi ska skriva samma tal på ett annat sätt, så att roten hamnar uppe i stället för nere. Vilket tal ska stå framför √${k}?</div>`, guided: [
      G(`<strong>Målet:</strong> få bort roten under bråkstrecket. <strong>Knepet:</strong> multiplicera uppe och nere med samma tal – värdet ändras inte (som 3/3 = 1). Vi multiplicerar med √${k}: uppe blir det ${N} · √${k} = ${N}√${k}. Nere blir det √${k} · √${k}. Vad är √${k} · √${k}?`, k, [`Roten ur ett tal gånger sig själv blir talet: √4 · √4 = 2 · 2 = 4.`, `Så √${k} · √${k} = ${k}.`]),
      G(`Nu står det ${N}√${k} / ${k}, och roten finns bara uppe. Förenkla genom att dela ${N} med ${k}: ${N} ÷ ${k} = ? (Då blir det <em>det talet</em> · √${k}.)`, a, `${a} · ${k} = ${N}.`)] };
  });

  wrap('rx-tvapot', t => {
    let x;
    if ((x = t.text.match(/^2\^□ = ([\d\s\u00a0\u202f]+)\./))) {
      const N = +x[1].replace(/\s/g, ''), n = t.answer;
      return { ...t, text: `2 upphöjt till ? = ${N.toLocaleString('sv-SE')}. Vilken exponent ska stå där?`, html: ask(t, `<div class="eqline">2<sup class="qm">?</sup> = ${N.toLocaleString('sv-SE')}</div>`, 'Hur många tvåor ska multipliceras? Vilken exponent ska stå där frågetecknet är?'), guided: [
        G(`Börja på 1 och dubbla steg för steg: 2, 4, 8, 16 … Hur många gånger måste du dubbla för att nå ${N.toLocaleString('sv-SE')}?`, n, [`Varje dubbling = en tvåa till i multiplikationen.`, `Tvåpotenserna: 2¹=2, 2²=4, 2³=8, 2⁴=16, 2⁵=32, 2⁶=64, 2⁷=128, 2⁸=256, 2⁹=512, 2¹⁰=1 024.`])] };
    }
    if ((x = t.text.match(/^2([⁰¹²³⁴⁵⁶⁷⁸⁹]+) = \?/))) {
      const n = supNum(x[1]);
      if (n <= 10) return { ...t, guided: [G(`Dubbla steg för steg från 2: 2, 4, 8, 16 … Vad är 2${sup(n)}? (2 multiplicerat med sig självt ${n} gånger)`, t.answer, [`Tvåpotenserna: 2¹=2, 2²=4, 2³=8, 2⁴=16, 2⁵=32, 2⁶=64, 2⁷=128, 2⁸=256, 2⁹=512, 2¹⁰=1 024.`, `Börja på 2 och dubbla ${n - 1} gånger.`])] };
      return { ...t, guided: [G(`Dela upp: 2${sup(n)} = 2¹⁰ · 2${sup(n - 10)}. Vad är 2¹⁰? (Det är ungefär tusen.)`, 1024, '2¹⁰ = 1 024 – den är bra att kunna.'), G(`Och 2${sup(n - 10)} = ${2 ** (n - 10)}. Så 2${sup(n)} = 1 024 · ${2 ** (n - 10)} = ?`, t.answer, `Dubbla 1 024 ${n - 10} gånger.`)] };
    }
    if ((x = t.text.match(/^Hur många olika värden kan ett (\d+)-bitars tal anta/))) {
      const n = +x[1];
      return { ...t, guided: [G(`Varje bit kan vara 0 eller 1 – alltså 2 val. Med ${n} bitar dubblas antalet möjligheter ${n} gånger, så svaret är 2${sup(n)}. Räkna ut det: 2 multiplicerat med sig självt ${n} gånger = ?`, t.answer, [`Dubbla steg för steg: 2, 4, 8, 16 …`, `2⁵ = 32, 2⁶ = 64, 2⁷ = 128, 2⁸ = 256, 2⁹ = 512, 2¹⁰ = 1 024.`])] };
    }
  });

  wrap('rx-prefix', t => {
    let x;
    if ((x = t.text.match(/^(\S+) betyder 10\^□/))) return { ...t, text: `${x[1]} betyder 10 upphöjt till ?. Vilken exponent?`, html: ask(t, `<div class="eqline">${x[1]} = 10<sup class="qm">?</sup></div>`, `Vilken exponent (tiopotens) står prefixet ${x[1]} för? Minus betyder delar, som milli.`), guided: [G(`Prefix är förkortade tiopotenser. Stora: kilo 10³ (tusen), mega 10⁶ (miljon), giga 10⁹ (miljard), tera 10¹². Små: milli 10⁻³, mikro 10⁻⁶, nano 10⁻⁹. Vilken exponent hör till ${x[1]}? (Minustecken om det är en liten del.)`, t.answer, [`Stora prefix har plus: kilo 3, mega 6, giga 9, tera 12.`, `Små prefix har minus: milli −3, mikro −6, nano −9.`])] };
    const PN = { k: 'kilo', M: 'mega', G: 'giga', T: 'tera', m: 'milli', 'µ': 'mikro', n: 'nano' }, UN = { m: 'meter', g: 'gram', W: 'watt', s: 'sekunder' };
    const grp = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    if ((x = t.text.match(/^(\d+) (\S)(\S) = □ \S/))) { // stort prefix → grundenhet
      const n = +x[1], s = x[2], u = x[3], e = Math.round(Math.log10(t.answer / n)), pn = PN[s], un = UN[u];
      return { ...t, text: `${n} ${s}${u} = ? ${u}. (${s}${u} läses ${pn}${un}. Svara med hur många ${un} det är, som ett helt tal – mellanslag går bra.)`,
        html: `<div class="eqline">${n} ${s}${u} = <span class="qm">?</span> ${u}</div><div class="small">${s}${u} läses <strong>${pn}${un}</strong> (${pn} = 10<sup>${e}</sup>). Hur många <strong>${un}</strong> är ${n} ${s}${u}? Skriv det som ett helt tal (mellanslag går bra).</div>`,
        guided: [
          G(`${s}${u} läses ${pn}${un}: prefixet <strong>${pn}</strong> (${s}) och enheten <strong>${un}</strong> (${u}). ${pn[0].toUpperCase() + pn.slice(1)} betyder 10${sup(e)}, alltså en etta följd av ${e} nollor. Hur många ${un} är <strong>1</strong> ${s}${u}? (Skriv som ett helt tal.)`, 10 ** e, [`${e} nollor efter ettan.`, `Dela nollorna i grupper om tre så att du inte tappar räkningen: ${grp(10 ** e)}.`]),
          G(`Då är ${n} ${s}${u} = ${n} · ${grp(10 ** e)} ${u}. Hur många ${un} är det? (Skriv som ett helt tal.)`, t.answer, `Skriv ${n} och sedan ${e} nollor efter.`)] };
    }
    if ((x = t.text.match(/^(\d+) (\S) = □ (\S)(\S)$/))) { // grundenhet → litet prefix
      const n = +x[1], s = x[3], u = x[4], k = Math.round(t.answer / n), pn = PN[s], un = UN[u];
      return { ...t, text: `${n} ${u} = ? ${s}${u}. (${s}${u} läses ${pn}${un}. Hur många ${pn}${un} är ${n} ${un}? Svara med ett helt tal.)`,
        html: `<div class="eqline">${n} ${u} = <span class="qm">?</span> ${s}${u}</div><div class="small">${s}${u} läses <strong>${pn}${un}</strong> – en liten del av en ${un.replace(/er$/, '')}. Hur många ${pn}${un} är ${n} ${un}? Skriv som ett helt tal.</div>`,
        guided: [
          G(`${pn[0].toUpperCase() + pn.slice(1)}${un} är en liten del av 1 ${u}: det går ${grp(k)} ${s}${u} på 1 ${u}. Hur många ${s}${u} är <strong>1</strong> ${u}? (Skriv som ett helt tal.)`, k, `Milli: tusen på en enhet, mikro: en miljon, nano: en miljard.`),
          G(`Då är ${n} ${u} = ${n} · ${grp(k)} ${s}${u}. Hur många ${s}${u} är det?`, t.answer, `Skriv ${n} och sedan lika många nollor som i ${grp(k)}.`)] };
    }
  });

  { const n = node('rx-brakexp'); if (n) { const g0 = n.gen; n.gen = () => { for (let i = 0; i < 20; i++) { const t = g0(); const x = t.text.match(/\^\((\d+)\/(\d+)\)/); if (!x || x[1] !== x[2]) return t; } return g0(); }; } }
  wrap('rx-brakexp', t => {
    const x = t.text.match(/^(\d+)\^\((\d+)\/(\d+)\) = \?/); if (!x) return;
    const N = +x[1], p = +x[2], n = +x[3], b = Math.round(N ** (1 / n));
    const g = [G(`Nämnaren ${n} betyder att vi tar ${n}:te roten ur ${N}. Vilket tal multiplicerat med sig självt ${n} gånger blir ${N}?`, b, `Pröva ${Math.max(2, b - 1)}, ${b}, ${b + 1} …`)];
    if (p > 1) g.push(G(`Täljaren ${p} betyder att vi sedan upphöjer till ${p}: ${b}${sup(p)} = ?`, b ** p, `${Array(p).fill(b).join(' · ')}.`));
    return { ...t, guided: g };
  });
})();
