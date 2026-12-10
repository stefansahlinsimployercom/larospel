// AI-labbet: se modellerna arbeta. 5 interaktiva labb (motor: lab.js). Ingen animationstimer – allt ritas om vid reglage/knapp.
// Slumpdata skapas med fast seed så att resultatet är stabilt. Knappar ändrar aldrig reglagevärden (egna tillstånd i p).
(function () {
  const txt = (c, s, x, y, col, f, al) => { c.fillStyle = col || '#222'; c.font = f || '13px sans-serif'; c.textAlign = al || 'left'; c.fillText(s, x, y); };
  const nf = (v, d) => (Math.abs(v) < 0.5 * Math.pow(10, -(d == null ? 0 : d)) ? 0 : v).toFixed(d == null ? 0 : d).replace('.', ',').replace('-', '−');
  const big = (v, d) => !isFinite(v) ? 'oändligt' : Math.abs(v) >= 1e6 ? v.toExponential(1).replace('.', ',').replace('+', '') : nf(v, d == null ? 1 : d);
  const pct = v => nf(100 * v, 0) + ' %';
  const BLUE = '#2060d0', ORG = '#e07020', GRN = '#2a9d3f', RED = '#d03030', GRY = '#888';
  const PAL = ['#2060d0', '#e07020', '#2a9d3f', '#9b3fc0', '#d03030', '#10a0a0'];
  const PALL = ['#dbe6fb', '#fbe6d4', '#d8f0dd', '#ebdcf4', '#f8dcdc', '#d4f0f0'];
  const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gauss = r => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const frame = (c, x, y, w, h) => { c.strokeStyle = '#444'; c.lineWidth = 2; c.strokeRect(x, y, w, h); };

  // ---------- 1. Linjär regression och gradient descent ----------
  const REGN = 30;
  const regData = () => { const r = mulberry(11), d = []; for (let i = 0; i < REGN; i++) { const x = 0.3 + 9.4 * (i + r() * 0.8) / REGN; d.push([x, 2 * x + 3 + 2.2 * gauss(r)]); } return d; };
  const mse = (d, a, b) => { let s = 0; for (let i = 0; i < d.length; i++) { const e = d[i][1] - (a * d[i][0] + b); s += e * e; } return s / d.length; };
  const best = d => { let mx = 0, my = 0; d.forEach(q => { mx += q[0]; my += q[1]; }); mx /= d.length; my /= d.length; let sxy = 0, sxx = 0; d.forEach(q => { sxy += (q[0] - mx) * (q[1] - my); sxx += (q[0] - mx) * (q[0] - mx); }); const a = sxy / sxx; return [a, my - a * mx]; };
  const regStep = p => {
    if (p.div) return;
    const lr = p.lr / 1000; let da = 0, db = 0;
    p.d.forEach(q => { const e = q[1] - (p.ga * q[0] + p.gb); da += -2 * q[0] * e; db += -2 * e; });
    da /= p.d.length; db /= p.d.length;
    const na = p.ga - lr * da, nb = p.gb - lr * db;
    if (!isFinite(na) || !isFinite(nb) || Math.abs(na) > 1e6 || Math.abs(nb) > 1e6) { p.div = true; return; }
    p.ga = na; p.gb = nb; p.n++; p.hist.push(mse(p.d, na, nb)); if (p.hist.length > 400) p.hist.shift();
  };
  const regReset = p => { p.ga = 0; p.gb = 0; p.n = 0; p.div = false; p.hist = [mse(p.d, 0, 0)]; };
  const reg = {
    id: 'regression', name: 'Linjär regression och gradient descent', icon: '📈', blurb: 'Modellen lär sig genom att minska felet steg för steg',
    intro: '<strong>Vad ser du?</strong> Punkter med brus kring en rät linje. <b>Blå linje</b> ställer du själv in med reglagen (lutning och skärning). <b>Orange linje</b> lär sig själv: varje tryck på <b>Ett steg</b> räknar ut åt vilket håll felet (MSE, medelkvadratfelet) minskar snabbast – <i>gradienten</i> – och flyttar linjen lite åt det hållet. Steglängden styrs av <b>inlärningstakten</b>. <strong>I verkligheten:</strong> så tränas i princip alla neurala nätverk, fast med miljarder parametrar i stället för två. Testa en för stor inlärningstakt – då studsar modellen över målet och felet exploderar.',
    sliders: [{ id: 'a', label: 'Din lutning (värdet ÷ 10)', min: -20, max: 60, step: 1, value: 10 }, { id: 'b', label: 'Din skärning (värdet ÷ 10)', min: -50, max: 100, step: 1, value: 0 }, { id: 'lr', label: 'Inlärningstakt (värdet ÷ 1000)', min: 1, max: 40, step: 1, value: 10 }],
    init(p) { p.d = regData(); regReset(p); },
    actions: [{ label: '👣 Ett steg', run(p, r) { regStep(p); r(); } }, { label: '⏩ 20 steg', run(p, r) { for (let i = 0; i < 20; i++) regStep(p); r(); } }, { label: '↺ Börja om', run(p, r) { regReset(p); r(); } }],
    draw(c, p) {
      const X = v => 40 + v / 10 * 580, Y = v => 230 - clamp(v, -5, 35) / 30 * 215;
      frame(c, 40, 15, 580, 215);
      for (let v = 0; v <= 30; v += 10) { txt(c, String(v), 34, Y(v) + 4, '#444', '11px sans-serif', 'right'); }
      for (let v = 0; v <= 10; v += 2) txt(c, String(v), X(v), 246, '#444', '11px sans-serif', 'center');
      c.save(); c.beginPath(); c.rect(40, 15, 580, 215); c.clip();
      const a = p.a / 10, b = p.b / 10;
      c.strokeStyle = BLUE; c.lineWidth = 2.5; c.beginPath(); c.moveTo(X(0), Y(b)); c.lineTo(X(10), Y(10 * a + b)); c.stroke();
      c.strokeStyle = ORG; c.lineWidth = 2.5; c.beginPath(); c.moveTo(X(0), Y(p.gb)); c.lineTo(X(10), Y(10 * p.ga + p.gb)); c.stroke();
      c.fillStyle = '#333'; p.d.forEach(q => { c.beginPath(); c.arc(X(q[0]), Y(q[1]), 4, 0, 7); c.fill(); });
      c.restore();
      txt(c, 'blå = din linje', 50, 32, BLUE, 'bold 12px sans-serif'); txt(c, 'orange = lär sig själv', 50, 47, ORG, 'bold 12px sans-serif');
      const m1 = mse(p.d, a, b), m2 = mse(p.d, p.ga, p.gb), bs = best(p.d), mb = mse(p.d, bs[0], bs[1]);
      const h = p.hist.slice(-6).map(v => big(v)).join(' → ');
      return `<strong>Din linje:</strong> y = ${nf(a, 1)}·x + ${nf(b, 1)}, fel (MSE) <strong>${big(m1)}</strong>. <strong>Lärande linje:</strong> y = ${nf(p.ga, 2)}·x + ${nf(p.gb, 2)} efter ${p.n} steg, MSE <strong>${big(m2)}</strong>. ` + (p.div ? '<strong>Den divergerade – inlärningstakten är för stor, så varje steg skjuter över.</strong> Tryck Börja om och sänk takten. ' : `Felet de senaste stegen: ${h}. `) + `Bästa möjliga linje ligger på y = ${nf(bs[0], 2)}·x + ${nf(bs[1], 2)} med MSE ${nf(mb, 1)} (bruset går inte att ta bort).`;
    },
    quiz: [
      { q: 'Vad gör ett gradientsteg?', options: ['Flyttar parametrarna lite åt det håll där felet minskar snabbast', 'Slumpar nya parametrar', 'Tar bort den punkt som ligger längst bort'], answer: 0, why: 'Gradienten pekar åt det håll där felet ökar snabbast; vi går åt motsatt håll, en liten bit i taget (steget = inlärningstakt × gradient).' },
      { q: 'Inlärningstakten är mycket för hög. Vad händer ofta?', options: ['Modellen skjuter över målet och felet växer i stället för att minska', 'Modellen lär sig bara snabbare utan nackdel', 'Ingenting ändras'], answer: 0, why: 'Med för långa steg hoppar man förbi minimum till andra sidan, och nästa steg blir ännu längre. Då divergerar träningen.' },
      { q: 'Varför blir MSE aldrig 0 här, ens med bästa linjen?', options: ['Punkterna har brus och ligger inte exakt på en linje', 'Datorn räknar fel', 'Lutningen är för liten'], answer: 0, why: 'Bruset är slumpmässigt och kan inte förklaras av en rät linje. Ett litet kvarvarande fel är normalt; det är gränsen för vad modellen kan nå.' }]
  };

  // ---------- 2. k-NN ----------
  const knnData = () => { const r = mulberry(5), d = []; for (let i = 0; i < 40; i++) { const c = i % 2; const m = c ? 6.4 : 3.6; d.push({ x: clamp(m + 1.7 * gauss(r), 0.2, 9.8), y: clamp(m + 1.7 * gauss(r), 0.2, 9.8), c }); } return d; };
  const knn = (d, qx, qy, k) => {
    const idx = d.map((q, i) => i).sort((i, j) => (Math.hypot(d[i].x - qx, d[i].y - qy) - Math.hypot(d[j].x - qx, d[j].y - qy)) || (i - j)).slice(0, k);
    let v1 = 0; idx.forEach(i => { v1 += d[i].c; }); return { idx, v1, v0: idx.length - v1, cls: v1 > idx.length - v1 ? 1 : 0 };
  };
  const knnLab = {
    id: 'knn', name: 'k-NN: de närmaste grannarna bestämmer', icon: '📍', blurb: 'Klassa en ny punkt genom att fråga grannarna',
    intro: '<strong>Vad ser du?</strong> Blå och orange punkter är två klasser. Den <b>svarta ringen</b> är en ny punkt som du flyttar med reglagen. Den klassas efter vad <b>majoriteten av de k närmaste grannarna</b> tillhör. Bakgrundsfärgen visar vad en punkt just där skulle få för klass. <strong>I verkligheten:</strong> rekommendationer ("de som liknar dig gillade…"), bildigenkänning i liten skala, avvikelsedetektering. Med <b>k = 1</b> följer modellen varje enskild punkt, även bruset – klassgränsen blir fläckig (<i>överanpassning</i>). Med större k blir gränsen jämnare.',
    sliders: [{ id: 'x', label: 'Ny punkt x (värdet ÷ 10)', min: 0, max: 100, step: 1, value: 50 }, { id: 'y', label: 'Ny punkt y (värdet ÷ 10)', min: 0, max: 100, step: 1, value: 50 }, { id: 'k', label: 'Antal grannar k', min: 1, max: 15, step: 2, value: 3 }],
    init(p) { p.d = knnData(); p.sw = 0; },
    actions: [{ label: '🎨 Visa/dölj bakgrundskarta', run(p, r) { p.sw = p.sw ? 0 : 1; r(); } }],
    draw(c, p) {
      const X = v => 20 + v / 10 * 600, Y = v => 250 - v / 10 * 240, k = p.k;
      if (!p.sw) { for (let gx = 0; gx < 50; gx++) for (let gy = 0; gy < 20; gy++) { const vx = (gx + 0.5) / 5, vy = 10 - (gy + 0.5) / 2; c.fillStyle = knn(p.d, vx, vy, k).cls ? '#fbe6d4' : '#dbe6fb'; c.fillRect(20 + gx * 12, 10 + gy * 12, 12, 12); } }
      frame(c, 20, 10, 600, 240);
      const qx = p.x / 10, qy = p.y / 10, r = knn(p.d, qx, qy, k);
      c.strokeStyle = '#555'; c.lineWidth = 1.5; r.idx.forEach(i => { c.beginPath(); c.moveTo(X(qx), Y(qy)); c.lineTo(X(p.d[i].x), Y(p.d[i].y)); c.stroke(); });
      p.d.forEach((q, i) => { c.fillStyle = q.c ? ORG : BLUE; c.beginPath(); c.arc(X(q.x), Y(q.y), r.idx.indexOf(i) >= 0 ? 6 : 4, 0, 7); c.fill(); });
      c.fillStyle = r.cls ? ORG : BLUE; c.strokeStyle = '#000'; c.lineWidth = 3; c.beginPath(); c.arc(X(qx), Y(qy), 9, 0, 7); c.fill(); c.stroke();
      return `Ny punkt (${nf(qx, 1)} ; ${nf(qy, 1)}). De <strong>${k}</strong> närmaste grannarna: <strong>${r.v0} blå</strong> och <strong>${r.v1} orange</strong> → klassas som <strong>${r.cls ? 'orange' : 'blå'}</strong>. ` + (k === 1 ? 'Med k = 1 avgör en enda granne – kolla bakgrundskartan: små öar och hack kring enskilda punkter är överanpassning till bruset. ' : k >= 11 ? 'Med stort k blir gränsen mycket jämn, men små detaljer kan försvinna (underanpassning). ' : 'Flytta punkten nära gränsen och ändra k – klassen kan slå om. ');
    },
    quiz: [
      { q: 'Hur klassar k-NN en ny punkt?', options: ['Efter majoriteten bland de k närmaste punkterna', 'Efter punktens avstånd till origo', 'Efter den punkt som ligger längst bort'], answer: 0, why: 'Man mäter avståndet till alla träningspunkter, tar de k närmaste och låter dem rösta.' },
      { q: 'Vad är problemet med k = 1?', options: ['Modellen följer varje enskild punkt inklusive bruset (överanpassning)', 'Den blir för långsam', 'Den kan bara klassa blå punkter'], answer: 0, why: 'En enda granne kan vara en avvikare. Gränsen blir fläckig och generaliserar sämre till nya data.' },
      { q: 'Varför väljer man ofta udda k vid två klasser?', options: ['Då kan rösterna aldrig sluta lika', 'Udda tal räknar snabbare', 'Det är en regel i matematiken'], answer: 0, why: 'Med k = 4 kan det bli 2–2 och man måste hitta på ett avgörande. Med udda k finns alltid en majoritet.' }]
  };

  // ---------- 3. k-means ----------
  const kmData = () => { const r = mulberry(21), cs = [[2.4, 2.6], [7.6, 3], [5, 7.6]], d = []; for (let i = 0; i < 60; i++) { const c = cs[i % 3]; d.push({ x: clamp(c[0] + 1.0 * gauss(r), 0.2, 9.8), y: clamp(c[1] + 1.0 * gauss(r), 0.2, 9.8) }); } return d; };
  const kmInit = p => { const r = mulberry(100 + p.re * 37 + p.kk), used = [], cen = []; while (cen.length < p.kk) { const i = Math.floor(r() * p.d.length); if (used.indexOf(i) < 0) { used.push(i); cen.push({ x: p.d[i].x, y: p.d[i].y, px: p.d[i].x, py: p.d[i].y }); } } p.cen = cen; p.it = 0; p.conv = false; };
  const kmAssign = p => p.d.map(q => { let b = 0, bd = 1e18; p.cen.forEach((c, i) => { const dd = (q.x - c.x) * (q.x - c.x) + (q.y - c.y) * (q.y - c.y); if (dd < bd) { bd = dd; b = i; } }); return b; });
  const kmStep = p => {
    const a = kmAssign(p), sx = p.cen.map(() => 0), sy = sx.slice(), n = sx.slice(); let mv = 0;
    p.d.forEach((q, i) => { sx[a[i]] += q.x; sy[a[i]] += q.y; n[a[i]]++; });
    p.cen.forEach((c, i) => { c.px = c.x; c.py = c.y; if (n[i]) { const nx = sx[i] / n[i], ny = sy[i] / n[i]; mv = Math.max(mv, Math.hypot(nx - c.x, ny - c.y)); c.x = nx; c.y = ny; } });
    p.it++; p.conv = mv < 1e-9;
  };
  const kmeans = {
    id: 'kmeans', name: 'k-means: hitta grupperna själv', icon: '🔵', blurb: 'Klustring utan facit',
    intro: '<strong>Vad ser du?</strong> 60 punkter utan etiketter (ingen vet vilka som hör ihop). Du väljer <b>antal kluster</b>. Algoritmen börjar med slumpade centrum (rutorna) och upprepar två steg: <b>1) tilldela</b> varje punkt till närmaste centrum, <b>2) flytta</b> varje centrum till medelpunkten av sina punkter. <b>Ett steg</b> gör båda. Summan av kvadratavstånd till centrum (<i>tröghet</i>) minskar tills inget ändras. <strong>I verkligheten:</strong> kundsegmentering, färgreducering i bilder, att gruppera dokument eller gener. Det här är <i>oövervakad inlärning</i>: ingen har gett något facit. Olika startpunkter kan ge olika slutresultat – prova <b>Slumpa om</b>.',
    sliders: [{ id: 'kk', label: 'Antal kluster k', min: 1, max: 6, step: 1, value: 3 }],
    init(p) { p.d = kmData(); p.re = 0; kmInit(p); },
    onSlider(p) { kmInit(p); },
    actions: [{ label: '👣 Ett steg', run(p, r) { kmStep(p); r(); } }, { label: '🎲 Slumpa om', run(p, r) { p.re++; kmInit(p); r(); } }],
    draw(c, p) {
      const X = v => 20 + v / 10 * 600, Y = v => 250 - v / 10 * 240;
      frame(c, 20, 10, 600, 240);
      const a = kmAssign(p);
      p.d.forEach((q, i) => { c.fillStyle = PAL[a[i] % 6]; c.beginPath(); c.arc(X(q.x), Y(q.y), 5, 0, 7); c.fill(); });
      p.cen.forEach((ce, i) => {
        if (p.it > 0 && (ce.px !== ce.x || ce.py !== ce.y)) { c.strokeStyle = '#999'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(X(ce.px), Y(ce.py)); c.lineTo(X(ce.x), Y(ce.y)); c.stroke(); }
        c.fillStyle = PAL[i % 6]; c.strokeStyle = '#000'; c.lineWidth = 2.5; c.fillRect(X(ce.x) - 8, Y(ce.y) - 8, 16, 16); c.strokeRect(X(ce.x) - 8, Y(ce.y) - 8, 16, 16);
      });
      let inert = 0; p.d.forEach((q, i) => { const ce = p.cen[a[i]]; inert += (q.x - ce.x) * (q.x - ce.x) + (q.y - ce.y) * (q.y - ce.y); });
      const cnt = p.cen.map((ce, i) => a.filter(v => v === i).length).join(', ');
      return `k = <strong>${p.kk}</strong> kluster, steg <strong>${p.it}</strong>. Tröghet (summa av kvadratavstånd till centrum): <strong>${nf(inert, 1)}</strong>. Punkter per kluster: ${cnt}. ` + (p.conv ? '<strong>Klart – centrumen flyttar sig inte längre (konvergens).</strong> ' : p.it === 0 ? 'Tryck <b>Ett steg</b> och se centrumen glida mot grupperna. ' : '') + (p.kk === 3 ? 'k = 3 passar datan (tre verkliga grupper). ' : p.kk < 3 ? 'För lågt k slår ihop grupper som egentligen är skilda. ' : 'För högt k delar upp en verklig grupp i onödan; tröghet minskar alltid när k växer, så den ensam kan inte välja k. ');
    },
    quiz: [
      { q: 'Vilka två steg upprepar k-means?', options: ['Tilldela punkter till närmaste centrum, flytta centrum till medelpunkten', 'Sortera punkterna och ta bort de längst bort', 'Dra en rät linje och mät felet'], answer: 0, why: 'Tilldelning och uppdatering växlar tills inga punkter byter kluster. Då har algoritmen konvergerat (till ett lokalt optimum).' },
      { q: 'Varför kallas k-means oövervakad inlärning?', options: ['Datan har inga etiketter eller facit', 'Den kräver ingen dator', 'Den ger alltid rätt svar'], answer: 0, why: 'Algoritmen hittar struktur på egen hand. Vid övervakad inlärning (som k-NN och regression) finns rätt svar för träningsdatan.' },
      { q: 'Du kör om med andra startcentrum och får ett annat resultat. Varför?', options: ['Algoritmen kan fastna i olika lokala optimum beroende på start', 'Datorn räknar slumpmässigt fel', 'k-means fungerar inte'], answer: 0, why: 'Resultatet beror på startpositionerna. Därför kör man ofta flera starter och väljer den med lägst tröghet.' }]
  };

  // ---------- 4. Beslutsträd ----------
  const treeGen = (seed, n) => { const r = mulberry(seed), d = []; for (let i = 0; i < n; i++) { let c = i % 2; const m = c ? 63 : 37; const x = clamp(m + 17 * gauss(r), 2, 98), y = clamp(m + 17 * gauss(r), 2, 98); if (r() < 0.12) c = 1 - c; d.push({ x, y, c }); } return d; };
  const gini = (a, b) => { const n = a + b; return n ? 1 - (a / n) * (a / n) - (b / n) * (b / n) : 0; };
  const build = (pts, depth) => {
    let n1 = 0; pts.forEach(q => { n1 += q.c; }); const n0 = pts.length - n1, leaf = { leaf: 1, cls: n1 > n0 ? 1 : 0 };
    if (depth === 0 || n0 === 0 || n1 === 0 || pts.length < 2) return leaf;
    let bs = null, bg = 1e9;
    ['x', 'y'].forEach(f => {
      const s = pts.slice().sort((p1, p2) => p1[f] - p2[f]); let l0 = 0, l1 = 0;
      for (let i = 0; i < s.length - 1; i++) {
        if (s[i].c) l1++; else l0++;
        if (s[i + 1][f] === s[i][f]) continue;
        const g = ((i + 1) * gini(l0, l1) + (s.length - i - 1) * gini(n0 - l0, n1 - l1)) / s.length;
        if (g < bg - 1e-12) { bg = g; bs = { f, t: (s[i][f] + s[i + 1][f]) / 2 }; }
      }
    });
    if (!bs || bg >= gini(n0, n1) - 1e-12) return leaf;
    return { f: bs.f, t: bs.t, l: build(pts.filter(q => q[bs.f] <= bs.t), depth - 1), r: build(pts.filter(q => q[bs.f] > bs.t), depth - 1) };
  };
  const predict = (t, q) => t.leaf ? t.cls : predict(q[t.f] <= t.t ? t.l : t.r, q);
  const leaves = t => t.leaf ? 1 : leaves(t.l) + leaves(t.r);
  const acc = (t, d) => d.filter(q => predict(t, q) === q.c).length / d.length;
  const treeLab = {
    id: 'trad', name: 'Beslutsträd och överanpassning', icon: '🌳', blurb: 'Fler frågor ger bättre träning – men sämre på nya data?',
    intro: '<strong>Vad ser du?</strong> Varje punkt är ett djur med <b>längd</b> (x) och <b>vikt</b> (y), blå eller orange art. Ett <b>beslutsträd</b> ställer ja/nej-frågor ("är längden under 52?") och delar planet i rektanglar; varje rektangel får den klass de flesta träningspunkter har. Reglaget styr trädets <b>djup</b> = hur många frågor i rad. <b>Fyllda punkter</b> är träningsdata (som trädet lär sig från), <b>ringar</b> är testdata (som trädet aldrig sett). <strong>I verkligheten:</strong> kreditbeslut, medicinska riktlinjer, och byggstenar i kraftfulla modeller (skogar och boosting). Datan har ett par felmärkta punkter (brus). Ett djupt träd lär sig bruset utantill – <i>överanpassning</i> – och klarar testdatan sämre.',
    sliders: [{ id: 'dp', label: 'Trädets djup (antal frågor i rad)', min: 0, max: 8, step: 1, value: 2 }],
    init(p) { p.tr = treeGen(31, 60); p.te = treeGen(77, 60); p.cache = {}; },
    draw(c, p) {
      const X = v => 30 + v / 100 * 590, Y = v => 235 - v / 100 * 225;
      if (!p.cache[p.dp]) p.cache[p.dp] = build(p.tr, p.dp);
      const t = p.cache[p.dp];
      const fill = (n, x0, y0, x1, y1) => {
        if (n.leaf) { c.fillStyle = n.cls ? '#fbe6d4' : '#dbe6fb'; c.fillRect(X(x0), Y(y1), X(x1) - X(x0), Y(y0) - Y(y1)); return; }
        if (n.f === 'x') { fill(n.l, x0, y0, n.t, y1); fill(n.r, n.t, y0, x1, y1); } else { fill(n.l, x0, y0, x1, n.t); fill(n.r, x0, n.t, x1, y1); }
      };
      const lines = (n, x0, y0, x1, y1) => {
        if (n.leaf) return;
        c.strokeStyle = '#555'; c.lineWidth = 1.5; c.beginPath();
        if (n.f === 'x') { c.moveTo(X(n.t), Y(y0)); c.lineTo(X(n.t), Y(y1)); lines(n.l, x0, y0, n.t, y1); lines(n.r, n.t, y0, x1, y1); } else { c.moveTo(X(x0), Y(n.t)); c.lineTo(X(x1), Y(n.t)); lines(n.l, x0, y0, x1, n.t); lines(n.r, x0, n.t, x1, y1); }
        c.stroke();
      };
      fill(t, 0, 0, 100, 100); lines(t, 0, 0, 100, 100); frame(c, 30, 10, 590, 225);
      txt(c, 'längd →', 620, 252, '#444', '12px sans-serif', 'right'); txt(c, 'vikt ↑', 34, 8, '#444', '12px sans-serif');
      p.tr.forEach(q => { c.fillStyle = q.c ? ORG : BLUE; c.beginPath(); c.arc(X(q.x), Y(q.y), 4.5, 0, 7); c.fill(); });
      c.lineWidth = 2; p.te.forEach(q => { c.strokeStyle = q.c ? ORG : BLUE; c.beginPath(); c.arc(X(q.x), Y(q.y), 4.5, 0, 7); c.stroke(); });
      const a1 = acc(t, p.tr), a2 = acc(t, p.te), nl = leaves(t);
      return `Djup <strong>${p.dp}</strong>, ${nl} ${nl === 1 ? 'löv (rektangel)' : 'löv (rektanglar)'}. Träffsäkerhet på <strong>träningsdata ${pct(a1)}</strong> (fyllda), på <strong>testdata ${pct(a2)}</strong> (ringar). ` + (p.dp === 0 ? 'Utan frågor gissar trädet alltid den vanligaste arten: ungefär 50 %. ' : a1 - a2 > 0.1 ? '<strong>Gapet mellan träning och test är stort – överanpassning.</strong> Trädet har lärt sig brusets punkter utantill. ' : 'Öka djupet och se hur träningssiffran stiger mot 100 % medan testsiffran slutar förbättras eller sjunker. ');
    },
    quiz: [
      { q: 'Vad betyder det att ett beslutsträd är överanpassat?', options: ['Det passar träningsdatan nästan perfekt men klarar nya data sämre', 'Det är för litet', 'Det är för snabbt'], answer: 0, why: 'Trädet har lärt sig brus och slumpmönster i träningsdatan. Det syns som hög träffsäkerhet på träning och lägre på test.' },
      { q: 'Varför mäter man träffsäkerheten på separata testdata?', options: ['För att se hur modellen klarar data den aldrig sett', 'För att få högre siffror', 'För att spara tid'], answer: 0, why: 'Träningsfelet är orättvist optimistiskt. Testdatan visar den verkliga förmågan att generalisera, vilket är hela poängen med maskininlärning.' },
      { q: 'Hur kan man minska överanpassning hos ett träd?', options: ['Begränsa djupet eller beskära trädet', 'Använda ännu fler frågor', 'Ta bort testdatan'], answer: 0, why: 'Ett grundare träd kan inte hänga upp sig på enskilda punkter. Mellanläget – tillräckligt djup för mönstret men inte för bruset – ger bäst testresultat.' }]
  };

  // ---------- 5. Perceptron ----------
  const PTS = [[0, 0], [0, 1], [1, 0], [1, 1]];
  const DS = { AND: [0, 0, 0, 1], OR: [0, 1, 1, 1], XOR: [0, 1, 1, 0] };
  const pOut = (w1, w2, b, x1, x2) => (w1 * x1 + w2 * x2 + b > 0 ? 1 : 0);
  const pTrain = (p, n) => {
    const t = DS[p.ds];
    for (let s = 0; s < n; s++) {
      const q = PTS[p.i], e = t[p.i] - pOut(p.tw1, p.tw2, p.tb, q[0], q[1]), lr = p.lr / 10;
      p.last = { i: p.i, e }; p.tw1 += lr * e * q[0]; p.tw2 += lr * e * q[1]; p.tb += lr * e; p.steps++; p.i = (p.i + 1) % 4;
    }
  };
  const pReset = p => { p.tw1 = 0; p.tw2 = 0; p.tb = 0; p.i = 0; p.steps = 0; p.last = null; };
  const perc = {
    id: 'perceptron', name: 'Perceptronen: en enda neuron', icon: '⚡', blurb: 'Vikter, tröskel och varför XOR är omöjligt',
    intro: '<strong>Vad ser du?</strong> En artificiell neuron har två ingångar x1 och x2 (0 eller 1). Den räknar <b>s = w1·x1 + w2·x2 + b</b> och ger <b>1 om s &gt; 0</b>, annars 0. Vikterna w och <i>bias</i> b (minus tröskeln) bestämmer en rät linje i planet; på ena sidan svarar neuronen 1 (grönt område). Med reglagen ställer du in <b>din neuron</b>. Knappen <b>Träna ett steg</b> låter en <b>andra neuron</b> (orange linje) lära sig själv med perceptronregeln: vid fel flyttas vikterna lite mot rätt svar. Välj mellan AND, OR och XOR. <strong>I verkligheten:</strong> neuronen är byggstenen i alla neurala nätverk. En ensam neuron kan bara dra en rät linje, så XOR går inte – därför behövs flera lager. Det var ett av skälen till den första "AI-vintern".',
    sliders: [{ id: 'w1', label: 'Din vikt w1 (värdet ÷ 10)', min: -20, max: 20, step: 1, value: 10 }, { id: 'w2', label: 'Din vikt w2 (värdet ÷ 10)', min: -20, max: 20, step: 1, value: 10 }, { id: 'b', label: 'Din bias b (värdet ÷ 10)', min: -30, max: 30, step: 1, value: -15 }, { id: 'lr', label: 'Inlärningstakt för tränad neuron (värdet ÷ 10)', min: 1, max: 10, step: 1, value: 5 }],
    init(p) { p.ds = 'AND'; pReset(p); },
    actions: [{ label: '👣 Träna ett steg', run(p, r) { pTrain(p, 1); r(); } }, { label: '🔁 Träna en omgång (4 steg)', run(p, r) { pTrain(p, 4); r(); } }, { label: '↺ Nollställ träning', run(p, r) { pReset(p); r(); } },
      { label: 'AND', run(p, r) { p.ds = 'AND'; pReset(p); r(); } }, { label: 'OR', run(p, r) { p.ds = 'OR'; pReset(p); r(); } }, { label: 'XOR', run(p, r) { p.ds = 'XOR'; pReset(p); r(); } }],
    draw(c, p) {
      const L = -0.3, S = 1.6, bx = 30, by = 10, sz = 240, X = v => bx + (v - L) / S * sz, Y = v => by + sz - (v - L) / S * sz;
      const w1 = p.w1 / 10, w2 = p.w2 / 10, b = p.b / 10, t = DS[p.ds];
      for (let i = 0; i < 30; i++) for (let j = 0; j < 30; j++) { const x1 = L + (i + 0.5) / 30 * S, x2 = L + (j + 0.5) / 30 * S; c.fillStyle = pOut(w1, w2, b, x1, x2) ? '#d8f0dd' : '#f4f4f4'; c.fillRect(bx + i * 8, by + sz - (j + 1) * 8, 8, 8); }
      frame(c, bx, by, sz, sz);
      c.save(); c.beginPath(); c.rect(bx, by, sz, sz); c.clip();
      c.strokeStyle = BLUE; c.lineWidth = 2.5; c.setLineDash([]);
      const line = (a1, a2, a0) => { c.beginPath(); if (Math.abs(a2) > 1e-9) { c.moveTo(X(L), Y(-(a1 * L + a0) / a2)); c.lineTo(X(L + S), Y(-(a1 * (L + S) + a0) / a2)); } else if (Math.abs(a1) > 1e-9) { c.moveTo(X(-a0 / a1), Y(L)); c.lineTo(X(-a0 / a1), Y(L + S)); } else return; c.stroke(); };
      line(w1, w2, b); c.strokeStyle = ORG; c.setLineDash([7, 5]); line(p.tw1, p.tw2, p.tb); c.setLineDash([]); c.restore();
      PTS.forEach((q, i) => { const ok = pOut(w1, w2, b, q[0], q[1]) === t[i]; c.fillStyle = t[i] ? GRN : RED; c.beginPath(); c.arc(X(q[0]), Y(q[1]), 9, 0, 7); c.fill(); c.strokeStyle = ok ? '#000' : '#fff'; c.lineWidth = 2; c.stroke(); txt(c, String(t[i]), X(q[0]), Y(q[1]) + 4, '#fff', 'bold 12px sans-serif', 'center'); });
      txt(c, 'x1 →', bx + sz, by + sz + 12, '#444', '11px sans-serif', 'right'); txt(c, 'x2 ↑', bx - 2, by + 10, '#444', '11px sans-serif', 'right');
      txt(c, 'Grönt = din neuron svarar 1.  Blå linje = din, orange streckad = tränad.', bx, by + sz + 24, '#444', '11px sans-serif');
      // tabell
      const tx = 310; txt(c, `Mål: ${p.ds}`, tx, 28, '#222', 'bold 14px sans-serif');
      ['x1', 'x2', 'mål', 'din', 'tränad'].forEach((h, i) => txt(c, h, tx + 10 + i * 62, 52, '#444', 'bold 12px sans-serif'));
      let a1 = 0, a2 = 0;
      PTS.forEach((q, i) => {
        const o1 = pOut(w1, w2, b, q[0], q[1]), o2 = pOut(p.tw1, p.tw2, p.tb, q[0], q[1]); a1 += o1 === t[i] ? 1 : 0; a2 += o2 === t[i] ? 1 : 0;
        const y = 76 + i * 24; if (p.last && p.last.i === i) { c.fillStyle = '#fff4c8'; c.fillRect(tx, y - 16, 320, 22); }
        [String(q[0]), String(q[1]), String(t[i])].forEach((s, k) => txt(c, s, tx + 10 + k * 62, y, '#222', '13px sans-serif'));
        txt(c, o1 + (o1 === t[i] ? ' ✓' : ' ✗'), tx + 10 + 3 * 62, y, o1 === t[i] ? GRN : RED, 'bold 13px sans-serif'); txt(c, o2 + (o2 === t[i] ? ' ✓' : ' ✗'), tx + 10 + 4 * 62, y, o2 === t[i] ? GRN : RED, 'bold 13px sans-serif');
      });
      txt(c, `Din neuron: ${a1}/4 rätt`, tx, 190, BLUE, 'bold 13px sans-serif'); txt(c, `Tränad neuron: ${a2}/4 rätt efter ${p.steps} steg`, tx, 210, ORG, 'bold 13px sans-serif');
      txt(c, `Tränade vikter: w1 = ${nf(p.tw1, 1)}, w2 = ${nf(p.tw2, 1)}, b = ${nf(p.tb, 1)}`, tx, 230, '#444', '12px sans-serif');
      p.a1 = a1; p.a2 = a2;
      return `<strong>Din neuron:</strong> s = ${nf(w1, 1)}·x1 + ${nf(w2, 1)}·x2 + ${nf(b, 1)} → <strong>${a1}/4 rätt</strong> för ${p.ds}. <strong>Tränad neuron:</strong> ${a2}/4 rätt efter ${p.steps} steg` + (p.last ? ` (senaste steget: punkt ${PTS[p.last.i][0]},${PTS[p.last.i][1]}, fel ${p.last.e > 0 ? '+1' : p.last.e < 0 ? '−1' : '0 – inget ändras'})` : '') + '. ' + (p.ds === 'XOR' ? '<strong>XOR:</strong> prova vilka reglage du vill – du får aldrig 4/4. Orange vikter hoppar runt i all evighet. Ingen rät linje kan skilja {0,1} och {1,0} från {0,0} och {1,1}; det krävs ett dolt lager.' : 'Tryck <b>Träna en omgång</b> några gånger: för AND och OR hittar perceptronregeln en lösning och slutar ändra sig.');
    },
    quiz: [
      { q: 'Vad räknar en enkel neuron (perceptron) ut?', options: ['En viktad summa av ingångarna plus bias, och ger 1 om den är över noll', 'Medelvärdet av ingångarna', 'Den största ingången'], answer: 0, why: 's = w1·x1 + w2·x2 + b; är s > 0 svarar neuronen 1, annars 0. Vikterna och biasen är det som tränas.' },
      { q: 'Varför kan en enda neuron inte lösa XOR?', options: ['Punkterna kan inte skiljas åt med en enda rät linje', 'Den har för få ingångar för att räkna', 'XOR är för svårt för alla datorer'], answer: 0, why: 'XOR är inte linjärt separerbart: {0,1} och {1,0} ligger diagonalt mot {0,0} och {1,1}. Med ett dolt lager av neuroner går det lätt.' },
      { q: 'Vad gör perceptronregeln när neuronen svarar rätt?', options: ['Ingenting – vikterna ändras bara vid fel', 'Den dubblerar vikterna', 'Den nollställer biasen'], answer: 0, why: 'Felet e = mål − svar är 0 vid rätt svar, så uppdateringen (takt × e × ingång) blir noll. Vid fel flyttas linjen lite mot rätt sida.' }]
  };

  (window.TRACKS ||= []).push({ id: 'ailab', name: 'AI-labbet: se modellerna arbeta', icon: '🧪', type: 'lab', labs: [reg, knnLab, kmeans, treeLab, perc] });
})();
