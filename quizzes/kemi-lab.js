// Kemilabbet: 5 interaktiva labb (motor: lab.js). Ingen animationstimer – allt ritas om vid reglage/knapp.
(function () {
  const txt = (c, s, x, y, col, f, al) => { c.fillStyle = col || '#222'; c.font = f || '13px sans-serif'; c.textAlign = al || 'left'; c.fillText(s, x, y); };
  const axes = (c, x, y, w, h) => { c.strokeStyle = '#444'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + h); c.lineTo(x + w, y + h); c.stroke(); };
  const fr = v => v - Math.floor(v);
  const nf = (v, d) => v.toFixed(d == null ? 0 : d).replace('.', ',');
  const sci = v => { const e = Math.floor(Math.log10(v) + 1e-9), m = v / Math.pow(10, e); return (Math.abs(m - 1) < 0.005 ? '' : nf(m, 1) + '·') + '10^' + e; };
  const BLUE = '#2060d0', ORG = '#e07020', GRN = '#2a9d3f', RED = '#d03030';
  const lerp = (a, b, t) => a + (b - a) * t;
  // Universalindikator: pH -> färg
  const IND = [[0, [220, 30, 40]], [2, [235, 60, 40]], [4, [245, 140, 40]], [5.5, [250, 215, 50]], [7, [80, 190, 70]], [8.5, [40, 160, 150]], [10, [50, 110, 200]], [12, [90, 60, 170]], [14, [110, 40, 140]]];
  const phCol = ph => {
    ph = Math.max(0, Math.min(14, ph));
    for (let i = 1; i < IND.length; i++) if (ph <= IND[i][0]) { const a = IND[i - 1], b = IND[i], t = (ph - a[0]) / (b[0] - a[0]); return 'rgb(' + [0, 1, 2].map(k => Math.round(lerp(a[1][k], b[1][k], t))).join(',') + ')'; }
    return 'rgb(110,40,140)';
  };
  const beaker = (c, x, y, w, h, fill, lvl) => {
    c.fillStyle = fill; c.fillRect(x, y + h * (1 - lvl), w, h * lvl);
    c.strokeStyle = '#444'; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + h); c.lineTo(x + w, y + h); c.lineTo(x + w, y); c.stroke();
  };

  // ---------- 1. pH-skalan ----------
  const ITEMS = [['magsyra', 1.5], ['citron', 2.2], ['läsk', 3], ['kaffe', 5], ['vatten', 7], ['blod', 7.4], ['natron', 8.5], ['tvål', 10], ['ammoniak', 11.5], ['avloppsrens', 13.5]];
  const ph = {
    id: 'phskala', name: 'pH-skalan', icon: '🍋', blurb: 'Surt, neutralt, basiskt – tio gånger per steg',
    intro: '<strong>Vad ser du?</strong> pH mäter hur mycket <b>H⁺</b> en lösning innehåller: <b>[H⁺] = 10<sup>−pH</sup> mol/l</b>. Skalan är logaritmisk, så <b>varje pH-steg är en faktor 10</b>. pH under 7 är surt, 7 neutralt och över 7 basiskt. Lösningens färg visar hur <i>universalindikator</i> skulle se ut. <strong>I verkligheten:</strong> pH styr allt från hudvård och poolvatten till jordens näringsupptag, magsäckens matsmältning och havens försurning.',
    sliders: [{ id: 'ph', label: 'pH', min: 0, max: 14, step: 0.1, value: 7 }],
    init(p) { },
    actions: [{ label: '🍋 Hoppa till citron', run(p, r) { p.ph = 2.2; r(); } }],
    draw(c, p) {
      const v = p.ph, col = phCol(v);
      beaker(c, 25, 40, 110, 150, col, 0.75); txt(c, 'Universalindikator', 80, 215, '#444', '12px sans-serif', 'center');
      txt(c, 'pH ' + nf(v, 1), 80, 28, '#222', 'bold 15px sans-serif', 'center');
      const x0 = 180, w = 440, y0 = 120, X = t => x0 + t / 14 * w;
      for (let i = 0; i < w; i++) { c.fillStyle = phCol(i / w * 14); c.fillRect(x0 + i, y0, 2, 26); }
      c.strokeStyle = '#444'; c.lineWidth = 1; c.strokeRect(x0, y0, w, 26);
      for (let t = 0; t <= 14; t += 1) txt(c, String(t), X(t), y0 + 42, '#444', '11px sans-serif', 'center');
      txt(c, 'surt', x0, y0 + 60, RED, 'bold 12px sans-serif'); txt(c, 'basiskt', x0 + w, y0 + 60, BLUE, 'bold 12px sans-serif', 'right'); txt(c, 'neutralt', X(7), y0 + 60, GRN, 'bold 12px sans-serif', 'center');
      ITEMS.forEach((it, i) => { const x = X(it[1]), up = i % 2 ? 1 : 0, ty = up ? y0 - 52 : y0 - 22; c.strokeStyle = '#999'; c.beginPath(); c.moveTo(x, ty + 4); c.lineTo(x, y0); c.stroke(); txt(c, it[0], x, ty, '#222', '12px sans-serif', 'center'); });
      c.fillStyle = '#000'; c.beginPath(); c.moveTo(X(v), y0 + 28); c.lineTo(X(v) - 7, y0 + 40); c.lineTo(X(v) + 7, y0 + 40); c.fill();
      const near = ITEMS.reduce((a, b) => Math.abs(b[1] - v) < Math.abs(a[1] - v) ? b : a);
      txt(c, '[H⁺] = 10^−' + nf(v, 1) + ' = ' + sci(Math.pow(10, -v)) + ' mol/l', 180, 235, '#222', 'bold 13px sans-serif');
      const d = v - 7, f = Math.pow(10, Math.abs(d));
      return `pH ${nf(v, 1)} ⇒ [H⁺] ≈ <strong>${sci(Math.pow(10, -v))} mol/l</strong>. ` + (Math.abs(d) < 0.05 ? 'Neutralt: [H⁺] = [OH⁻] = 10⁻⁷. ' : `Jämfört med rent vatten (pH 7) är lösningen <strong>${f >= 100 ? nf(f) : nf(f, 1)} gånger ${d < 0 ? 'mer H⁺ (surare)' : 'mindre H⁺ (basiskare)'}</strong>. `) + `Närmast på skalan: ${near[0]} (pH ≈ ${nf(near[1], 1)}). Varje steg uppåt = 10 gånger mindre H⁺.`;
    },
    quiz: [
      { q: 'Hur många gånger mer H⁺ har en lösning med pH 3 än en med pH 6?', options: ['1000 gånger', '3 gånger', '30 gånger'], answer: 0, why: 'Skillnaden är 3 pH-steg och varje steg är en faktor 10: 10·10·10 = 1000.' },
      { q: 'Vad är [H⁺] i en lösning med pH 9?', options: ['10⁻⁹ mol/l', '9 mol/l', '10⁹ mol/l'], answer: 0, why: '[H⁺] = 10^−pH, alltså 10⁻⁹ mol/l.' },
      { q: 'Vilken av dessa är basisk?', options: ['Tvållösning (pH ≈ 10)', 'Kaffe (pH ≈ 5)', 'Citronsaft (pH ≈ 2)'], answer: 0, why: 'Basiska lösningar har pH över 7. Citron och kaffe är sura.' }]
  };

  // ---------- 2. Titrering ----------
  const titPH = (p, V) => { const na = p.ca * 25, nb = p.cb * V, d = na - nb, vt = 25 + V; if (Math.abs(d) < 1e-9) return 7; return d > 0 ? -Math.log10(d / vt) : 14 + Math.log10(-d / vt); };
  const tit = {
    id: 'titrering', name: 'Titrering: syra möter bas', icon: '🧪', blurb: 'pH-kurvan och ekvivalenspunkten',
    intro: '<strong>Vad ser du?</strong> 25 ml stark syra (HCl) står i bägaren. Du droppar i stark bas (NaOH) från en byrett. H⁺ + OH⁻ → H₂O. pH ändras långsamt – tills syran nästan är slut, då hoppar kurvan upp. Vid <b>ekvivalenspunkten</b> är substansmängden bas lika med substansmängden syra: <b>c<sub>syra</sub>·25 = c<sub>bas</sub>·V</b>, och pH = 7. <strong>I verkligheten:</strong> titrering används för att mäta syrahalt i vin, juice och vatten, och för att bestämma okända koncentrationer i labb.',
    sliders: [{ id: 'ca', label: 'Syrans koncentration (mol/l)', min: 0.05, max: 0.3, step: 0.05, value: 0.1 }, { id: 'cb', label: 'Basens koncentration (mol/l)', min: 0.1, max: 0.5, step: 0.1, value: 0.1 }, { id: 'V', label: 'Tillsatt bas (ml)', min: 0, max: 100, step: 1, value: 10 }],
    init(p) { p.fen = false; },
    actions: [{ label: '🌸 Fenolftalein av/på', run(p, r) { p.fen = !p.fen; r(); } }],
    draw(c, p) {
      const ve = p.ca * 25 / p.cb, h = titPH(p, p.V);
      const fill = p.fen ? (h > 8.2 ? 'rgb(235,70,150)' : 'rgb(235,240,245)') : phCol(h);
      c.fillStyle = '#bbb'; c.fillRect(75, 8, 10, 46); c.fillStyle = '#e8f0ff'; c.fillRect(77, 10, 6, 42);
      if (p.V > 0) { c.fillStyle = BLUE; c.beginPath(); c.arc(80, 66, 3, 0, 7); c.fill(); }
      beaker(c, 25, 90, 110, 110, fill, 0.45 + 0.4 * Math.min(1, p.V / 100));
      txt(c, 'pH ' + nf(h, 1), 80, 222, '#222', 'bold 14px sans-serif', 'center'); txt(c, p.fen ? 'fenolftalein' : 'universalindikator', 80, 240, '#666', '11px sans-serif', 'center');
      const gx = 200, gy = 20, gw = 410, gh = 190, X = v => gx + v / 100 * gw, Y = v => gy + gh - v / 14 * gh;
      axes(c, gx, gy, gw, gh);
      for (let t = 0; t <= 14; t += 2) txt(c, String(t), gx - 5, Y(t) + 4, '#444', '11px sans-serif', 'right');
      for (let t = 0; t <= 100; t += 20) txt(c, String(t), X(t), gy + gh + 15, '#444', '11px sans-serif', 'center');
      txt(c, 'tillsatt bas (ml)', gx + gw / 2, gy + gh + 32, '#888', '11px sans-serif', 'center'); txt(c, 'pH', gx + 6, gy - 6, '#444', '12px sans-serif');
      c.strokeStyle = '#ccc'; c.lineWidth = 1; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(gx, Y(7)); c.lineTo(gx + gw, Y(7)); c.moveTo(X(ve), gy); c.lineTo(X(ve), gy + gh); c.stroke(); c.setLineDash([]);
      if (ve <= 100) txt(c, 'ekvivalens ' + nf(ve, 1) + ' ml', X(ve) + 4, gy + 12, GRN, 'bold 12px sans-serif');
      c.strokeStyle = BLUE; c.lineWidth = 2.5; c.beginPath();
      for (let v = 0; v <= p.V + 1e-9; v += 0.25) { const y = Y(titPH(p, Math.min(v, p.V))); v ? c.lineTo(X(v), y) : c.moveTo(X(v), y); }
      c.stroke(); c.fillStyle = RED; c.beginPath(); c.arc(X(p.V), Y(h), 5, 0, 7); c.fill();
      const na = p.ca * 25, nb = p.cb * p.V;
      return `Syra: ${nf(na, 2)} mmol H⁺. Tillsatt bas: ${nf(nb, 2)} mmol OH⁻. Ekvivalenspunkt vid V = ${nf(p.ca, 2)}·25/${nf(p.cb, 1)} = <strong>${nf(ve, 1)} ml</strong>. ` + (Math.abs(p.V - ve) < 0.5 ? '<strong>Du är vid ekvivalenspunkten: pH ≈ 7.</strong> ' : p.V < ve ? 'Ännu <b>överskott av syra</b>. ' : 'Nu <b>överskott av bas</b>. ') + `pH = ${nf(h, 2)}. Prova V runt ekvivalenspunkten: några droppar flyttar pH flera enheter.`;
    },
    quiz: [
      { q: '25 ml 0,1 M HCl titreras med 0,1 M NaOH. Hur många ml bas går åt till ekvivalenspunkten?', options: ['25 ml', '50 ml', '12,5 ml'], answer: 0, why: 'n(H⁺) = 0,1·25 = 2,5 mmol och n(OH⁻) = 0,1·V. Lika när V = 25 ml.' },
      { q: 'Vilket pH har ekvivalenspunkten för stark syra mot stark bas?', options: ['7', '1', '14'], answer: 0, why: 'Kvar finns bara vatten och salt (NaCl), som är neutralt: pH = 7.' },
      { q: 'Syran görs dubbelt så koncentrerad. Vad händer med ekvivalenspunkten?', options: ['Den flyttas till dubbelt så många ml bas', 'Den halveras', 'Den ändras inte'], answer: 0, why: 'V = c(syra)·25/c(bas). Dubbel syrakoncentration kräver dubbelt så mycket bas.' }]
  };

  // ---------- 3. Gaslagen ----------
  const gpts = p => { p.pts = []; for (let i = 0; i < 60; i++) p.pts.push({ u: Math.random(), v: Math.random(), a: Math.random() * 6.283 }); };
  const gas = {
    id: 'gaslagen', name: 'Gaslagen: tryck, volym, temperatur', icon: '🎈', blurb: 'P·V = n·R·T',
    intro: '<strong>Vad ser du?</strong> En gas i en cylinder med rörlig kolv. Partiklarna flyger omkring (streck visar fart) och trycket kommer från att de slår mot väggarna. <b>P = n·R·T / V</b> (P i atm, V i liter, T i kelvin, R = 0,0821). Högre T ⇒ snabbare partiklar ⇒ högre tryck. Mindre V ⇒ tätare ⇒ högre tryck. <strong>I verkligheten:</strong> bildäck, tryckkokare, ballonger som krymper i kyla, sprayburkar och luftballonger i varmluftsballonger.',
    sliders: [{ id: 'T', label: 'Temperatur T (kelvin)', min: 200, max: 600, step: 10, value: 300 }, { id: 'V', label: 'Volym V (liter)', min: 5, max: 30, step: 1, value: 15 }, { id: 'n', label: 'Mängd gas n (mol)', min: 0.5, max: 3, step: 0.5, value: 1 }],
    init(p) { gpts(p); },
    actions: [{ label: '🎲 Ny slumpning', run(p, r) { gpts(p); r(); } }],
    draw(c, p) {
      const x0 = 30, y0 = 40, bw = 40 + p.V * 10, bh = 170, P = p.n * 0.0821 * p.T / p.V, cnt = Math.round(p.n * 20), L = 0.6 * Math.sqrt(p.T);
      c.fillStyle = '#f4f8ff'; c.fillRect(x0, y0, bw, bh); c.strokeStyle = '#444'; c.lineWidth = 3; c.beginPath(); c.moveTo(x0 + bw, y0 - 8); c.lineTo(x0, y0 - 8); c.lineTo(x0, y0 + bh + 8); c.lineTo(x0 + bw, y0 + bh + 8); c.stroke();
      c.fillStyle = '#888'; c.fillRect(x0 + bw, y0 - 8, 10, bh + 16); c.fillRect(x0 + bw + 10, y0 + bh / 2 - 4, 40, 8);
      txt(c, 'V = ' + p.V + ' L', x0 + bw / 2, y0 + bh + 28, '#222', 'bold 13px sans-serif', 'center');
      const hot = (p.T - 200) / 400, pc = 'rgb(' + Math.round(lerp(40, 220, hot)) + ',' + Math.round(lerp(110, 60, hot)) + ',' + Math.round(lerp(220, 40, hot)) + ')';
      c.lineWidth = 1.5;
      for (let i = 0; i < cnt; i++) {
        const q = p.pts[i], x = x0 + 8 + q.u * (bw - 16), y = y0 + 8 + q.v * (bh - 16);
        c.strokeStyle = pc + ''; c.beginPath(); c.moveTo(x, y); c.lineTo(Math.max(x0 + 2, Math.min(x0 + bw - 2, x - Math.cos(q.a) * L)), Math.max(y0 + 2, Math.min(y0 + bh - 2, y - Math.sin(q.a) * L))); c.stroke();
        c.fillStyle = pc; c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill();
      }
      const gx = 470, gh = 170, Y = v => y0 + gh - v / 30 * gh; axes(c, gx, y0, 130, gh);
      c.fillStyle = P > 10 ? RED : ORG; c.fillRect(gx + 30, Y(P), 70, y0 + gh - Y(P));
      for (let t = 0; t <= 30; t += 10) txt(c, String(t), gx - 5, Y(t) + 4, '#444', '11px sans-serif', 'right');
      txt(c, 'Tryck P (atm)', gx + 65, y0 - 10, '#222', 'bold 13px sans-serif', 'center'); txt(c, nf(P, 2) + ' atm', gx + 65, Math.min(Y(P) - 6, y0 + gh - 8), '#000', 'bold 12px sans-serif', 'center');
      txt(c, 'T = ' + p.T + ' K (' + nf(p.T - 273, 0) + ' °C)', x0, 22, '#222', 'bold 13px sans-serif');
      return `P = n·R·T/V = ${nf(p.n, 1)}·0,0821·${p.T}/${p.V} = <strong>${nf(P, 2)} atm</strong>. Partiklarnas medelfart växer som √T: de strecken är ${nf(Math.sqrt(p.T / 200), 2)} gånger längre än vid 200 K. Dubbla T (med V och n konstanta) ⇒ dubbelt tryck; halvera V ⇒ dubbelt tryck.`;
    },
    quiz: [
      { q: 'Gasen hålls i konstant volym och temperaturen (i kelvin) dubbleras. Vad händer med trycket?', options: ['Det dubbleras', 'Det halveras', 'Det är oförändrat'], answer: 0, why: 'P = nRT/V: P är proportionellt mot T när n och V är konstanta.' },
      { q: 'Kolven trycks ihop så volymen halveras (samma T och n). Trycket…', options: ['dubbleras', 'halveras', 'blir fyra gånger så stort'], answer: 0, why: 'P·V är konstant vid konstant T och n (Boyles lag), så när V halveras dubbleras P.' },
      { q: 'Varför ger högre temperatur högre tryck?', options: ['Partiklarna rör sig snabbare och slår hårdare och oftare mot väggen', 'Partiklarna blir fler', 'Partiklarna blir större'], answer: 0, why: 'Temperatur är ett mått på partiklarnas rörelseenergi. Snabbare partiklar ger fler och hårdare stötar och därmed högre tryck.' }]
  };

  // ---------- 4. Reaktionshastighet ----------
  const rpts = p => { p.pts = []; for (let i = 0; i < 80; i++) p.pts.push({ x: Math.random(), y: Math.random() }); };
  const rprob = (T, cat) => Math.min(1, Math.exp(-(cat ? 30 : 50) * 1000 / 8.314 * (1 / T - 1 / 373)) * 0.5);
  const rrate = (p, tc, cat) => p.c * p.c * Math.sqrt(tc + 273) * rprob(tc + 273, cat);
  const rate = {
    id: 'hastighet', name: 'Reaktionshastighet', icon: '💥', blurb: 'Kollisioner, temperatur och katalysator',
    intro: '<strong>Vad ser du?</strong> Partiklar i en reaktionsbehållare (en ruta = ett ögonblick). När två partiklar <b>kolliderar</b> (linje) reagerar de bara om kollisionen har tillräckligt med energi, <b>aktiveringsenergin</b> (röd stjärna = lyckad). Högre <b>temperatur</b> ⇒ fler kollisioner och en mycket större andel energirika. Högre <b>koncentration</b> ⇒ fler kollisioner. En <b>katalysator</b> sänker aktiveringsenergin utan att förbrukas. <strong>I verkligheten:</strong> kylskåpet fördröjer matens förruttnelse, tryckkokaren snabbar på, och katalysatorn i bilen och enzymer i kroppen styr reaktioner.',
    sliders: [{ id: 'tc', label: 'Temperatur (°C)', min: 0, max: 100, step: 5, value: 25 }, { id: 'c', label: 'Koncentration (relativ)', min: 1, max: 10, step: 1, value: 5 }, { id: 'cat', label: 'Katalysator (0 = av, 1 = på)', min: 0, max: 1, step: 1, value: 0 }],
    init(p) { rpts(p); },
    actions: [{ label: '🎲 Ny ruta', run(p, r) { rpts(p); r(); } }],
    draw(c, p) {
      const bx = 15, by = 15, bw = 400, bh = 230, N = p.c * 8, T = p.tc + 273, pr = rprob(T, p.cat), d = 14 * Math.sqrt(T / 298) * 0.0 + 12 * Math.sqrt(T / 298);
      c.fillStyle = '#f8fbff'; c.fillRect(bx, by, bw, bh); c.strokeStyle = '#444'; c.lineWidth = 2; c.strokeRect(bx, by, bw, bh);
      const P = p.pts, pos = i => [bx + 10 + P[i].x * (bw - 20), by + 10 + P[i].y * (bh - 20)];
      let coll = 0, ok = 0; const hits = [];
      for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
        const a = pos(i), b = pos(j);
        if (Math.hypot(a[0] - b[0], a[1] - b[1]) < d) { coll++; const succ = fr(Math.sin(i * 12.9898 + j * 78.233) * 43758.5453) < pr; if (succ) ok++; hits.push([a, b, succ]); }
      }
      hits.forEach(h => { c.strokeStyle = h[2] ? RED : '#999'; c.lineWidth = h[2] ? 3 : 1.5; c.beginPath(); c.moveTo(h[0][0], h[0][1]); c.lineTo(h[1][0], h[1][1]); c.stroke(); if (h[2]) txt(c, '★', (h[0][0] + h[1][0]) / 2, (h[0][1] + h[1][1]) / 2 - 4, RED, 'bold 16px sans-serif', 'center'); });
      for (let i = 0; i < N; i++) { const a = pos(i); c.fillStyle = i % 2 ? BLUE : ORG; c.beginPath(); c.arc(a[0], a[1], 4, 0, 7); c.fill(); }
      const gx = 450, gy = 40, gw = 170, gh = 160, mx = rrate(p, 100, 1) || 1, X = t => gx + t / 100 * gw, Y = v => gy + gh - v / mx * gh * 0.95;
      axes(c, gx, gy, gw, gh); txt(c, 'Hastighet mot temperatur', gx + gw / 2, gy - 12, '#222', 'bold 12px sans-serif', 'center'); txt(c, '0', gx, gy + gh + 14, '#444', '11px sans-serif', 'center'); txt(c, '100 °C', gx + gw, gy + gh + 14, '#444', '11px sans-serif', 'center');
      [[0, '#888'], [1, GRN]].forEach(s => { c.strokeStyle = s[1]; c.lineWidth = 2; c.beginPath(); for (let t = 0; t <= 100; t += 5) { const y = Y(rrate(p, t, s[0])); t ? c.lineTo(X(t), y) : c.moveTo(X(t), y); } c.stroke(); });
      txt(c, 'utan katalysator', gx + gw - 4, gy + gh - 8, '#666', '11px sans-serif', 'right'); txt(c, 'med katalysator', gx + 6, gy + 14, GRN, '11px sans-serif');
      c.fillStyle = RED; c.beginPath(); c.arc(X(p.tc), Y(rrate(p, p.tc, p.cat)), 5, 0, 7); c.fill();
      return `Partiklar: ${N}. Kollisioner i rutan: <strong>${coll}</strong>, varav <strong>${ok} lyckade</strong> (andel med tillräcklig energi ≈ ${nf(100 * pr, 1)} %, Ea ≈ ${p.cat ? 30 : 50} kJ/mol). Höj temperaturen: andelen lyckade växer snabbt. Slå på katalysatorn: lägre Ea, fler lyckade vid samma temperatur. Rutan är en slumpad bild – tryck <b>Ny ruta</b> för en annan.`;
    },
    quiz: [
      { q: 'Vad gör en katalysator?', options: ['Sänker aktiveringsenergin så fler kollisioner lyckas', 'Höjer temperaturen', 'Förbrukas och blir en produkt'], answer: 0, why: 'En katalysator ger en reaktionsväg med lägre aktiveringsenergi och finns kvar oförändrad efteråt.' },
      { q: 'Varför går de flesta reaktioner snabbare vid högre temperatur?', options: ['Fler kollisioner har tillräcklig energi', 'Partiklarna blir fler', 'Aktiveringsenergin försvinner'], answer: 0, why: 'Högre T ger fler energirika kollisioner (och lite fler kollisioner). Som tumregel dubbleras ofta hastigheten per 10 °C.' },
      { q: 'Du fördubblar koncentrationen av två reagerande ämnen. Vad händer med antalet kollisioner?', options: ['Det ökar kraftigt (ungefär fyrdubblas)', 'Det halveras', 'Oförändrat'], answer: 0, why: 'Fler partiklar per volym ger tätare kollisioner; för två reaktanter där båda fördubblas blir kollisionerna ungefär fyra gånger fler.' }]
  };

  // ---------- 5. Löslighet och mättnad ----------
  const TT = [0, 20, 40, 60, 80, 100], SOL = { 'NaCl': [35.7, 35.9, 36.4, 37.1, 38, 39.2], 'KNO₃': [13, 32, 64, 110, 169, 246] };
  const solAt = (k, t) => { const a = SOL[k], i = Math.min(4, Math.floor(t / 20)), f = (t - TT[i]) / 20; return lerp(a[i], a[i + 1], f); };
  const sol = {
    id: 'loslighet', name: 'Löslighet och mättnad', icon: '🧂', blurb: 'Hur mycket salt får plats i vattnet?',
    intro: '<strong>Vad ser du?</strong> Salt (gram) i 100 g vatten. Upp till <b>löslighetsgränsen</b> löser sig allt; mer än så blir kvar som bottensats och lösningen är <b>mättad</b>. Gränsen beror på temperaturen och på ämnet: <b>NaCl</b> (bordssalt) löser sig nästan lika bra i kallt som varmt, medan <b>KNO₃</b> (kaliumnitrat) löser sig mycket mer i varmt vatten. <strong>I verkligheten:</strong> sockerlösning som kristalliserar till kandisk, havssalt som utvinns genom avdunstning, och varm saltlösning som bildar kristaller när den svalnar.',
    sliders: [{ id: 'T', label: 'Temperatur (°C)', min: 0, max: 100, step: 5, value: 20 }, { id: 'm', label: 'Tillsatt salt (g per 100 g vatten)', min: 10, max: 250, step: 10, value: 50 }],
    init(p) { p.k = 'KNO₃'; },
    actions: [{ label: '🔁 Byt salt (NaCl / KNO₃)', run(p, r) { p.k = p.k === 'NaCl' ? 'KNO₃' : 'NaCl'; r(); } }],
    draw(c, p) {
      const s = solAt(p.k, p.T), diss = Math.min(p.m, s), ex = Math.max(0, p.m - s), sat = ex > 0;
      const bx = 25, by = 30, bw = 120, bh = 170;
      beaker(c, bx, by, bw, bh, 'rgba(140,190,240,0.55)', 0.8);
      const nd = Math.round(diss / 250 * 60);
      c.fillStyle = 'rgba(255,255,255,0.9)'; for (let i = 0; i < nd; i++) c.fillRect(bx + 6 + fr(Math.sin(i * 12.9898) * 43758.5453) * (bw - 16), by + 40 + fr(Math.sin(i * 78.233) * 43758.5453) * (bh - 60), 3, 3);
      c.fillStyle = '#f2f2f2'; const hh = Math.min(70, ex / 250 * 120); c.fillRect(bx + 2, by + bh - hh, bw - 4, hh);
      c.strokeStyle = '#aaa'; c.lineWidth = 1; c.strokeRect(bx + 2, by + bh - hh, bw - 4, hh);
      txt(c, p.k + ' i 100 g vatten', bx + bw / 2, by + bh + 22, '#222', 'bold 12px sans-serif', 'center'); txt(c, sat ? 'MÄTTAD – bottensats' : 'Omättad', bx + bw / 2, by - 8, sat ? RED : GRN, 'bold 13px sans-serif', 'center');
      const gx = 215, gy = 30, gw = 390, gh = 170, X = t => gx + t / 100 * gw, Y = v => gy + gh - v / 250 * gh; axes(c, gx, gy, gw, gh);
      for (let v = 0; v <= 250; v += 50) txt(c, String(v), gx - 5, Y(v) + 4, '#444', '11px sans-serif', 'right');
      for (let t = 0; t <= 100; t += 20) txt(c, String(t), X(t), gy + gh + 15, '#444', '11px sans-serif', 'center');
      txt(c, 'temperatur (°C)', gx + gw / 2, gy + gh + 32, '#888', '11px sans-serif', 'center'); txt(c, 'löslighet (g/100 g vatten)', gx + 6, gy - 8, '#444', '12px sans-serif');
      [['NaCl', BLUE], ['KNO₃', ORG]].forEach(a => { c.strokeStyle = a[1]; c.lineWidth = a[0] === p.k ? 3.5 : 1.5; c.beginPath(); for (let t = 0; t <= 100; t += 5) { const y = Y(solAt(a[0], t)); t ? c.lineTo(X(t), y) : c.moveTo(X(t), y); } c.stroke(); txt(c, a[0], X(100) - 4, Y(solAt(a[0], 100)) - 6, a[1], 'bold 12px sans-serif', 'right'); });
      c.fillStyle = sat ? RED : GRN; c.beginPath(); c.arc(X(p.T), Y(p.m), 6, 0, 7); c.fill(); txt(c, p.m + ' g', X(p.T) + 9, Y(p.m) + 4, '#222', '12px sans-serif');
      return `${p.k} vid ${p.T} °C: löslighetsgräns ≈ <strong>${nf(s, 0)} g</strong> per 100 g vatten. Du tillsatte ${p.m} g ⇒ ` + (sat ? `${nf(diss, 0)} g löst och <strong>${nf(ex, 0)} g bottensats</strong> (mättad lösning). Punkten ligger över kurvan.` : `allt löst (omättad). Punkten ligger under kurvan; ${nf(s - p.m, 0)} g till ryms.`) + ` Byt salt och jämför: NaCl ändras knappt (${nf(solAt('NaCl', 0), 1)} → ${nf(solAt('NaCl', 100), 1)} g) men KNO₃ ökar ${nf(solAt('KNO₃', 100) / solAt('KNO₃', 0), 0)} gånger mellan 0 och 100 °C.`;
    },
    quiz: [
      { q: 'Vilket salt ändrar löslighet mest med temperaturen?', options: ['KNO₃', 'NaCl', 'Båda lika mycket'], answer: 0, why: 'KNO₃ går från ca 13 g till ca 246 g per 100 g vatten mellan 0 och 100 °C, medan NaCl bara ändras från 36 till 39 g.' },
      { q: 'Vad händer när en varm mättad KNO₃-lösning svalnar?', options: ['Kristaller bildas', 'Mer salt löser sig', 'Ingenting'], answer: 0, why: 'Lösligheten sjunker med temperaturen. Det överskott som inte längre ryms faller ut som kristaller.' },
      { q: 'Du har 50 g NaCl i 100 g vatten vid 20 °C. Hur ser lösningen ut?', options: ['Mättad med ca 14 g bottensats', 'Omättad, allt löst', 'Mättad med 50 g bottensats'], answer: 0, why: 'Gränsen för NaCl är ca 36 g/100 g vatten vid 20 °C. De återstående ca 14 g blir kvar som bottensats.' }]
  };

  (window.TRACKS ||= []).push({ id: 'kemilab', name: 'Kemilabbet', icon: '⚗️', type: 'lab', labs: [ph, tit, gas, rate, sol] });
})();
