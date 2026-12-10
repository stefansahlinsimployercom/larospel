// Ekonomilabbet: ränta, lån och pension: 5 interaktiva labb (motor: lab.js). Ingen animationstimer – allt ritas om vid reglage/knapp. Förenklade modeller, ingen rådgivning.
(function () {
  const txt = (c, s, x, y, col, f, al) => { c.fillStyle = col || '#222'; c.font = f || '13px sans-serif'; c.textAlign = al || 'left'; c.fillText(s, x, y); };
  const axes = (c, x, y, w, h) => { c.strokeStyle = '#444'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + h); c.lineTo(x + w, y + h); c.stroke(); };
  const nf = (v, d) => { const s = v.toFixed(d == null ? 0 : d), n = s.split('.'); n[0] = n[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); return n.join(',').replace('-', '\u2212'); };
  const kr = v => nf(v) + ' kr';
  const BLUE = '#2060d0', ORG = '#e07020', GRN = '#2a9d3f', RED = '#d03030', GRY = '#999';
  const line = (c, pts, col, w) => { c.strokeStyle = col; c.lineWidth = w || 2.5; c.beginPath(); pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); };

  // ---------- 1. Ränta på ränta ----------
  const cmp = (m, r, y) => { const a = [0], i = r / 1200; let b = 0; for (let k = 1; k <= y * 12; k++) { b = b * (1 + i) + m; if (k % 12 === 0) a.push(b); } return a; };
  const ranta = {
    id: 'rantapaanta', name: 'Ränta på ränta: tiden jobbar för dig', icon: '📈', blurb: 'Sparande som växer exponentiellt',
    intro: '<strong>Vad ser du?</strong> Du sparar ett fast belopp varje månad. <b>Blå kurva</b> = värdet med ränta, <b>grå linje</b> = det du själv satt in. Ytan mellan är ränta, och den får själv ränta, därför kröker kurvan uppåt. Tryck <b>Börja 10 år senare</b> för att se vad förseningen kostar. <strong>I verkligheten:</strong> fonder, ISK och sparkonton fungerar så; ju tidigare du börjar, desto mer arbetar tiden för dig. Förenklad modell: fast ränta, ingen skatt eller avgift.',
    sliders: [{ id: 'm', label: 'Sparande per månad (kr)', min: 100, max: 10000, step: 100, value: 2000 }, { id: 'r', label: 'Ränta/avkastning per år (%)', min: 0, max: 12, step: 0.5, value: 6 }, { id: 'y', label: 'Antal år', min: 1, max: 50, step: 1, value: 30 }],
    init(p) { p.late = false; },
    actions: [{ label: '⏳ Börja 10 år senare (på/av)', run(p, r) { p.late = !p.late; r(); } }],
    draw(c, p) {
      const a = cmp(p.m, p.r, p.y), ins = p.m * 12 * p.y, end = a[p.y], gx = 80, gy = 20, w = 540, h = 195;
      const lt = p.late && p.y > 10 ? cmp(p.m, p.r, p.y - 10) : null, mx = Math.max(end, ins, 1);
      axes(c, gx, gy, w, h);
      const X = i => gx + i / p.y * w, Y = v => gy + h - v / mx * h;
      c.fillStyle = 'rgba(32,96,208,0.12)'; c.beginPath(); c.moveTo(X(0), Y(0));
      for (let i = 0; i <= p.y; i++) c.lineTo(X(i), Y(a[i])); for (let i = p.y; i >= 0; i--) c.lineTo(X(i), Y(p.m * 12 * i)); c.fill();
      line(c, a.map((v, i) => [X(i), Y(v)]), BLUE); line(c, a.map((v, i) => [X(i), Y(p.m * 12 * i)]), GRY, 2);
      if (lt) line(c, lt.map((v, i) => [X(i + 10), Y(v)]), ORG, 2.5);
      txt(c, kr(mx), gx - 5, gy + 5, '#444', '11px sans-serif', 'right'); txt(c, '0', gx - 5, gy + h, '#444', '11px sans-serif', 'right');
      txt(c, '0', gx, gy + h + 15, '#444', '11px sans-serif', 'center'); txt(c, p.y + ' år', gx + w, gy + h + 15, '#444', '11px sans-serif', 'center');
      txt(c, 'Med ränta', X(p.y) - 6, Y(end) - 6, BLUE, 'bold 12px sans-serif', 'right'); txt(c, 'Insatt', X(p.y) - 6, Y(ins) + 14, '#666', 'bold 12px sans-serif', 'right');
      if (lt) txt(c, 'Börjar 10 år senare', X(p.y) - 6, Y(lt[p.y - 10]) - 6, ORG, 'bold 12px sans-serif', 'right');
      return `Efter ${p.y} år: insatt <strong>${kr(ins)}</strong>, värde <strong>${kr(end)}</strong>, alltså <strong>${kr(end - ins)}</strong> i ränta (${nf(ins ? end / ins : 0, 2)} gånger insatt belopp). ` + (lt ? `Börjar du 10 år senare blir slutvärdet ${kr(lt[p.y - 10])} – du förlorar ${kr(end - lt[p.y - 10])} trots att du bara sparar ${kr(p.m * 12 * 10)} mindre.` : (p.y > 10 ? 'Tryck <b>Börja 10 år senare</b> och jämför.' : 'Höj antal år över 10 för att jämföra med sen start.')) + ' Sätt räntan till 0 och se kurvan bli rak.';
    },
    quiz: [
      { q: 'Du sparar 1 000 kr/mån i 10 år utan ränta. Hur mycket har du?', options: ['120 000 kr', '10 000 kr', '12 000 kr'], answer: 0, why: '1 000 · 12 · 10 = 120 000 kr. Utan ränta blir kurvan en rak linje.' },
      { q: 'Varför kröker kurvan uppåt med ränta?', options: ['Räntan läggs till kapitalet och ger i sin tur ränta', 'Räntan höjs varje år', 'Man sätter in mer pengar över tid'], answer: 0, why: 'Det kallas ränta på ränta: kapitalet växer med faktorn (1+r) per period, alltså exponentiellt.' },
      { q: 'Vad är oftast mest värdefullt för slutresultatet?', options: ['Att börja tidigt, så att tiden hinner arbeta', 'Att börja sent men spara mer', 'Det spelar ingen roll'], answer: 0, why: 'De första insättningarna får växa längst. Tidig start ger mycket ränta på ränta i slutet.' }]
  };

  // ---------- 2. Amorteringslån ----------
  const loanSched = (L, r, y, rak) => {
    const n = y * 12, i = r / 1200, ann = i ? L * i / (1 - Math.pow(1 + i, -n)) : L / n, rows = []; let b = L, tot = 0;
    for (let yr = 0; yr < y; yr++) { let ri = 0, am = 0, pay = 0; for (let k = 0; k < 12; k++) { const int = b * i, a = rak ? L / n : ann - int; ri += int; am += a; pay += int + a; b -= a; } tot += ri; rows.push({ ri, am, pay: pay / 12 }); }
    return { rows, tot, first: rows[0].pay, last: rows[y - 1].pay, ann };
  };
  const lan = {
    id: 'amortering', name: 'Amorteringslånet: ränta och amortering', icon: '🏠', blurb: 'Hur lånet betalas av över tid',
    intro: '<strong>Vad ser du?</strong> Varje stapel är ett år av lånet och visar vad du betalar: <b style="color:#d03030">röd = ränta</b> (kostnaden för att låna) och <b style="color:#2a9d3f">grön = amortering</b> (avbetalning av skulden). Med <i>annuitet</i> är månadsbeloppet lika varje månad: först mest ränta, sedan mest amortering. Tryck <b>Växla</b> för <i>rak amortering</i> (lika stor avbetalning, sjunkande kostnad). <strong>I verkligheten:</strong> bolån och billån. Förenklad modell: fast ränta, ingen uppläggningsavgift.',
    sliders: [{ id: 'L', label: 'Lånebelopp (kr)', min: 100000, max: 5000000, step: 50000, value: 2000000 }, { id: 'r', label: 'Ränta per år (%)', min: 0.5, max: 10, step: 0.5, value: 4 }, { id: 'y', label: 'Löptid (år)', min: 5, max: 50, step: 1, value: 30 }],
    init(p) { p.rak = false; },
    actions: [{ label: '🔁 Växla annuitet / rak amortering', run(p, r) { p.rak = !p.rak; r(); } }],
    draw(c, p) {
      const s = loanSched(p.L, p.r, p.y, p.rak), gx = 70, gy = 20, w = 550, h = 190, mx = Math.max.apply(null, s.rows.map(q => q.ri + q.am)), bw = w / p.y;
      axes(c, gx, gy, w, h);
      s.rows.forEach((q, k) => { const x = gx + k * bw, ha = q.am / mx * h, hi = q.ri / mx * h; c.fillStyle = GRN; c.fillRect(x + 1, gy + h - ha, bw - 2, ha); c.fillStyle = RED; c.fillRect(x + 1, gy + h - ha - hi, bw - 2, hi); });
      txt(c, kr(mx) + '/år', gx - 5, gy + 5, '#444', '11px sans-serif', 'right'); txt(c, 'år 1', gx, gy + h + 15, '#444', '11px sans-serif', 'center'); txt(c, 'år ' + p.y, gx + w, gy + h + 15, '#444', '11px sans-serif', 'center');
      return `<strong>${p.rak ? 'Rak amortering' : 'Annuitet'}:</strong> månadskostnad ${p.rak ? `från <strong>${kr(s.first)}</strong> ned till ${kr(s.last)}` : `<strong>${kr(s.first)}</strong> (lika varje månad)`}. Total ränta under hela lånet: <strong>${kr(s.tot)}</strong>, alltså ${nf(100 * s.tot / p.L)} % av lånebeloppet. År 1 är ${nf(100 * s.rows[0].ri / (s.rows[0].ri + s.rows[0].am))} % av betalningen ränta, sista året ${nf(100 * s.rows[p.y - 1].ri / (s.rows[p.y - 1].ri + s.rows[p.y - 1].am))} %. Prova kortare löptid: dyrare per månad men mycket mindre ränta totalt.`;
    },
    quiz: [
      { q: 'Vid annuitet, vad gäller för fördelningen mellan ränta och amortering över tid?', options: ['Räntedelen minskar och amorteringsdelen ökar', 'Räntedelen ökar', 'Båda är konstanta'], answer: 0, why: 'Skulden minskar, så räntan (skuld · ränta) blir lägre. Totalbeloppet är konstant, alltså växer amorteringen.' },
      { q: 'Vad händer med total ränta om du väljer längre löptid?', options: ['Den ökar, men månadskostnaden blir lägre', 'Den minskar', 'Ingen skillnad'], answer: 0, why: 'Skulden står kvar längre och ger ränta längre. Månadsbeloppet sprids ut och blir lägre.' },
      { q: 'Ett lån på 120 000 kr amorteras rakt på 10 år. Hur mycket amorterar du per månad?', options: ['1 000 kr', '12 000 kr', '10 000 kr'], answer: 0, why: '120 000 / (10 · 12) = 1 000 kr per månad, plus ränta på den återstående skulden.' }]
  };

  // ---------- 3. Pension ----------
  const pens = {
    id: 'pension', name: 'Pensionssparande: hur stort blir kapitalet?', icon: '🧓', blurb: 'En grov modell med 4 %-regeln',
    intro: '<strong>Vad ser du?</strong> Du sparar varje månad från din nuvarande ålder fram till pensionen. Kurvan visar kapitalet vid varje ålder. <b>4 %-regeln</b> är en tumregel: tar du ut ca 4 % av kapitalet per år brukar pengarna räcka länge. <strong>Viktigt:</strong> detta är en <b>kraftigt förenklad modell, inte rådgivning</b>. Den bortser från inflation, skatt, avgifter, allmän pension, börsfall och hur länge du lever. <strong>I verkligheten</strong> bestäms din pension av många fler delar (allmän, tjänste- och privat pension).',
    sliders: [{ id: 'a', label: 'Ålder nu', min: 20, max: 60, step: 1, value: 30 }, { id: 'pa', label: 'Pensionsålder', min: 55, max: 75, step: 1, value: 65 }, { id: 'm', label: 'Sparande per månad (kr)', min: 500, max: 20000, step: 500, value: 3000 }, { id: 'r', label: 'Förväntad avkastning per år (%)', min: 0, max: 10, step: 0.5, value: 5 }],
    draw(c, p) {
      const y = Math.max(1, p.pa - p.a), a = cmp(p.m, p.r, y), cap = a[y], ins = p.m * 12 * y, gx = 80, gy = 20, w = 540, h = 190, mx = Math.max(cap, 1);
      axes(c, gx, gy, w, h);
      const X = i => gx + i / y * w, Y = v => gy + h - v / mx * h;
      c.fillStyle = 'rgba(32,96,208,0.12)'; c.beginPath(); c.moveTo(X(0), Y(0)); for (let i = 0; i <= y; i++) c.lineTo(X(i), Y(a[i])); c.lineTo(X(y), Y(0)); c.fill();
      line(c, a.map((v, i) => [X(i), Y(v)]), BLUE); line(c, a.map((v, i) => [X(i), Y(p.m * 12 * i)]), GRY, 2);
      txt(c, kr(mx), gx - 5, gy + 5, '#444', '11px sans-serif', 'right'); txt(c, p.a + ' år', gx, gy + h + 15, '#444', '11px sans-serif', 'center'); txt(c, p.pa + ' år', gx + w, gy + h + 15, '#444', '11px sans-serif', 'center');
      txt(c, 'Kapital', X(y) - 6, Y(cap) - 6, BLUE, 'bold 12px sans-serif', 'right'); txt(c, 'Insatt', X(y) - 6, Y(ins) + 14, '#666', 'bold 12px sans-serif', 'right');
      txt(c, 'Förenklad modell – inte rådgivning', gx + 10, gy + 14, RED, 'bold 12px sans-serif');
      return `Efter ${y} års sparande (till ${p.pa} år): kapital <strong>${kr(cap)}</strong>, varav du satt in ${kr(ins)}. Enligt <b>4 %-regeln</b> kan du då ta ut ungefär <strong>${kr(cap * 0.04)}</strong> per år, alltså <strong>${kr(cap * 0.04 / 12)}</strong> per månad före skatt. <i>Förenklad modell: ingen inflation, skatt, avgifter eller allmän pension, och verkligheten ger varierande avkastning. Använd den för att förstå samband, inte för att planera din ekonomi.</i> Prova att höja sparandet eller starta tidigare.`;
    },
    quiz: [
      { q: 'Vad säger 4 %-regeln i grova drag?', options: ['Ta ut ca 4 % av kapitalet per år så brukar pengarna räcka länge', 'Spara 4 % av lönen', 'Avkastningen är alltid 4 %'], answer: 0, why: 'Det är en tumregel för uttag. Med 2 000 000 kr blir det ca 80 000 kr per år. Den är en grov förenkling.' },
      { q: 'Vilket av dessa ger oftast störst effekt på pensionskapitalet vid samma månadssparande?', options: ['Att börja spara tidigare', 'Att spara i en lite dyrare bank', 'Att kolla kursen oftare'], answer: 0, why: 'Fler år ger både fler insättningar och mer ränta på ränta. Tid är den starkaste faktorn.' },
      { q: 'Varför är modellen inte rådgivning?', options: ['Den ignorerar bl.a. inflation, skatt, avgifter och osäker avkastning', 'Den räknar för noga', 'Den är för gammal'], answer: 0, why: 'Verkliga pensioner beror på många faktorer. Modellen visar principer, inte ett löfte om vad du får.' }]
  };

  // ---------- 4. Inflation ----------
  const infl = {
    id: 'inflation', name: 'Inflation: vad är 1 000 kr värt sedan?', icon: '🎈', blurb: 'Priser stiger, pengarnas köpkraft sjunker',
    intro: '<strong>Vad ser du?</strong> <b style="color:#d03030">Röd kurva</b> = prisnivån (startar på 100) som växer med inflationen. <b style="color:#2a9d3f">Grön kurva</b> = lönen som växer med löneökningen. Om lönen växer långsammare än priserna sjunker din <i>reallön</i>. <b>Staplarna</b> visar vad 1 000 kr köper om 10, 20 och 30 år jämfört med idag. <strong>I verkligheten:</strong> pengar på ett konto utan ränta tappar i köpkraft varje år. Förenklad modell: jämn inflation varje år.',
    sliders: [{ id: 'i', label: 'Inflation per år (%)', min: 0, max: 10, step: 0.5, value: 2 }, { id: 'w', label: 'Löneökning per år (%)', min: 0, max: 8, step: 0.5, value: 3 }, { id: 'y', label: 'Antal år (kurvorna)', min: 5, max: 40, step: 1, value: 30 }],
    draw(c, p) {
      const gx = 60, gy = 22, w = 330, h = 190, pr = t => 100 * Math.pow(1 + p.i / 100, t), wg = t => 100 * Math.pow(1 + p.w / 100, t), mx = Math.max(pr(p.y), wg(p.y), 100);
      axes(c, gx, gy, w, h);
      const X = t => gx + t / p.y * w, Y = v => gy + h - v / mx * h, pts = f => { const o = []; for (let t = 0; t <= p.y; t++) o.push([X(t), Y(f(t))]); return o; };
      line(c, pts(pr), RED); line(c, pts(wg), GRN);
      txt(c, 'Index 100 → ' + nf(mx), gx - 5, gy + 5, '#444', '11px sans-serif', 'right'); txt(c, 'Pris', X(p.y) - 4, Y(pr(p.y)) - 6, RED, 'bold 12px sans-serif', 'right'); txt(c, 'Lön', X(p.y) - 4, Y(wg(p.y)) + 14, GRN, 'bold 12px sans-serif', 'right');
      txt(c, '0', gx, gy + h + 15, '#444', '11px sans-serif', 'center'); txt(c, p.y + ' år', gx + w, gy + h + 15, '#444', '11px sans-serif', 'center');
      const bx = 440; txt(c, '1 000 kr köper om…', bx + 90, gy - 4, '#222', 'bold 12px sans-serif', 'center'); axes(c, bx, gy, 190, h);
      [10, 20, 30].forEach((t, k) => { const v = 1000 / Math.pow(1 + p.i / 100, t), x = bx + 15 + k * 60, bh = v / 1000 * h; c.fillStyle = ORG; c.fillRect(x, gy + h - bh, 40, bh); txt(c, nf(v), x + 20, gy + h - bh - 5, '#222', 'bold 12px sans-serif', 'center'); txt(c, t + ' år', x + 20, gy + h + 15, '#444', '11px sans-serif', 'center'); });
      const real = Math.pow((1 + p.w / 100) / (1 + p.i / 100), p.y);
      return `Efter ${p.y} år är priserna ${nf(pr(p.y) / 100, 2)} gånger högre och lönen ${nf(wg(p.y) / 100, 2)} gånger högre, så reallönen är <strong>${nf(100 * real)} %</strong> av dagens (${real >= 1 ? 'du får mer för lönen' : 'du får mindre för lönen'}). 1 000 kr motsvarar köpkraft ${nf(1000 / Math.pow(1 + p.i / 100, 10))} kr om 10 år, <strong>${nf(1000 / Math.pow(1 + p.i / 100, 20))} kr</strong> om 20 år och ${nf(1000 / Math.pow(1 + p.i / 100, 30))} kr om 30 år. Sätt löneökning lägre än inflation och se reallönen sjunka.`;
    },
    quiz: [
      { q: 'Inflationen är 2 % per år. Vad händer med pengars köpkraft?', options: ['Den minskar successivt', 'Den ökar', 'Den är oförändrad'], answer: 0, why: 'När priserna stiger får du färre varor för samma krontal. 1 000 kr köper mindre och mindre.' },
      { q: 'Din lön ökar 2 % och priserna 4 %. Vad händer med din reallön?', options: ['Den sjunker', 'Den ökar', 'Den är oförändrad'], answer: 0, why: 'Reallön = lön justerad för prisnivå. Växer priserna snabbare än lönen sjunker reallönen (ca 2 % per år).' },
      { q: 'Ungefär vad är 1 000 kr värt i dagens pengar om 36 år vid 2 % inflation (72-regeln: 36 år ≈ en halvering)?', options: ['Ca 500 kr', 'Ca 980 kr', 'Ca 100 kr'], answer: 0, why: '72/2 = 36 år för att halvera köpkraften, så 1 000 kr motsvarar ca 500 kr.' }]
  };

  // ---------- 5. Skatt och nettolön ----------
  const SKIKT = 625800;
  const netYear = (g, k) => g - g * k / 100 - Math.max(0, g - SKIKT) * 0.2;
  const skatt = {
    id: 'skatt', name: 'Skatt och nettolön (förenklad modell 2024)', icon: '🧾', blurb: 'Brutto, netto och marginalskatt',
    intro: '<strong>Vad ser du?</strong> En mycket <b>förenklad modell 2024</b>: du betalar kommunalskatt (ca 32 %) på hela lönen, och <b>20 % statlig skatt</b> på den del av årslönen som ligger över skiktgränsen (ca 625 800 kr/år, ca 52 150 kr/mån). Grundavdrag, jobbskatteavdrag, arbetsgivaravgifter, kyrkoavgift m.m. ingår <i>inte</i>, så verklig nettolön blir en annan. <b>Marginalskatten</b> är skatten på nästa tjänade krona: den hoppar upp när du passerar skiktgränsen. <strong>I verkligheten:</strong> det är därför en löneökning inte ger lika mycket netto som brutto.',
    sliders: [{ id: 'g', label: 'Bruttolön per månad (kr)', min: 15000, max: 120000, step: 1000, value: 40000 }, { id: 'k', label: 'Kommunalskatt (%)', min: 29, max: 35, step: 0.5, value: 32 }],
    draw(c, p) {
      const gx = 70, gy = 22, w = 360, h = 190, G = 120000, X = g => gx + g / G * w, Y = v => gy + h - v / G * h, ann = p.g * 12, net = netYear(ann, p.k) / 12, tax = p.g - net, marg = p.g * 12 > SKIKT ? p.k + 20 : p.k;
      axes(c, gx, gy, w, h);
      const pts = []; for (let g = 0; g <= G; g += 2000) pts.push([X(g), Y(netYear(g * 12, p.k) / 12)]);
      line(c, [[X(0), Y(0)], [X(G), Y(G)]], GRY, 1.5); line(c, pts, BLUE);
      c.fillStyle = ORG; c.beginPath(); c.arc(X(p.g), Y(net), 6, 0, 7); c.fill();
      txt(c, 'Brutto', X(G) - 4, Y(G) + 14, '#666', 'bold 12px sans-serif', 'right'); txt(c, 'Netto', X(G) - 4, Y(netYear(G * 12, p.k) / 12) + 16, BLUE, 'bold 12px sans-serif', 'right');
      txt(c, 'brutto 0 → 120 000 kr/mån', gx + w / 2, gy + h + 15, '#444', '11px sans-serif', 'center'); txt(c, '120 000', gx - 5, gy + 5, '#444', '11px sans-serif', 'right');
      const sx = X(SKIKT / 12); c.strokeStyle = RED; c.lineWidth = 1; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(sx, gy); c.lineTo(sx, gy + h); c.stroke(); c.setLineDash([]); txt(c, 'skiktgräns', sx + 4, gy + 12, RED, '11px sans-serif');
      const bx = 480; txt(c, 'Marginalskatt', bx + 60, gy - 4, '#222', 'bold 12px sans-serif', 'center'); axes(c, bx, gy, 130, h);
      [[p.k, 'under'], [p.k + 20, 'över']].forEach((q, k) => { const x = bx + 15 + k * 55, bh = q[0] / 60 * h; c.fillStyle = (marg === q[0]) ? RED : '#cfd6e4'; c.fillRect(x, gy + h - bh, 40, bh); txt(c, nf(q[0], 1) + ' %', x + 20, gy + h - bh - 5, '#222', 'bold 12px sans-serif', 'center'); txt(c, q[1] + ' gräns', x + 20, gy + h + 15, '#444', '11px sans-serif', 'center'); });
      const add = (netYear((p.g + 1000) * 12, p.k) - netYear(p.g * 12, p.k)) / 12;
      return `Brutto <strong>${kr(p.g)}</strong>/mån → skatt ${kr(tax)} (${nf(100 * tax / p.g, 1)} % i snitt) → netto <strong>${kr(net)}</strong>/mån. Marginalskatt just nu: <strong>${nf(marg, 1)} %</strong>, så av en löneökning på 1 000 kr får du <strong>${kr(add)}</strong> kvar. <i>Förenklad modell 2024 för att förstå principen, inte för att räkna ut din verkliga lön.</i> Dra bruttolönen förbi skiktgränsen och se marginalskatten hoppa.`;
    },
    quiz: [
      { q: 'Vad är marginalskatt?', options: ['Skatten på nästa tjänade krona', 'Den totala skatten delat på lönen', 'Skatt på bonusar'], answer: 0, why: 'Marginalskatten är hur stor andel av en extra krona som går till skatt. Den kan vara högre än snittskatten.' },
      { q: 'Vid 32 % kommunalskatt och 20 % statlig skatt över skiktgränsen: hur mycket av en löneökning på 1 000 kr blir netto över gränsen?', options: ['480 kr', '680 kr', '520 kr'], answer: 0, why: 'Marginalskatt = 32 + 20 = 52 %, så 48 % blir kvar: 480 kr.' },
      { q: 'Varför är nettolönen i den här modellen inte exakt verklig?', options: ['Grundavdrag, jobbskatteavdrag m.m. är utelämnade', 'Skatten är för hög', 'Brutto är fel'], answer: 0, why: 'Den verkliga beräkningen innehåller avdrag och regler som ändrar nettot. Modellen visar bara grundprincipen med skiktgräns.' }]
  };

  (window.TRACKS ||= []).push({ id: 'ekolab', name: 'Ekonomilabbet: ränta, lån och pension', icon: '💰', type: 'lab', labs: [ranta, lan, pens, infl, skatt] });
})();
