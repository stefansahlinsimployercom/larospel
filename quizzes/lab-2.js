(window.TRACKS || []).find(t => t.id === 'algolab').labs.push(
  { id: 'laplace', name: 'Laplace och system: stötdämparen', icon: '🚗', blurb: 'Fjäder + dämpare: studsar eller lugnar sig?',
    intro: 'En vikt hänger i en <strong>fjäder</strong> med en <strong>dämpare</strong> (som en bils stötdämpare). Vi knuffar ner den en bit och släpper. Kurvan visar hur långt från viloläget (0) vikten är över tid: <em>x″ + 2ζω·x′ + ω²·x = 0</em>. ζ (zeta) är dämpningen.',
    sliders: [{ id: 'z', label: 'Dämpning ζ (0 = ingen, 1 = precis lagom)', min: 0, max: 1.5, step: 0.05, value: 0.3 }, { id: 'w', label: 'Fjäderstyvhet ω (högre = styvare)', min: 1, max: 6, step: 0.5, value: 3 }],
    draw(c, p, W, H) {
      const T = 6, my = H / 2, A = 95, X = t => 30 + t / T * (W - 50), z = p.z, w = p.w;
      c.strokeStyle = '#bbb'; c.lineWidth = 1; c.beginPath(); c.moveTo(30, my); c.lineTo(W - 10, my); c.moveTo(30, 10); c.lineTo(30, H - 10); c.stroke();
      c.fillStyle = '#888'; c.font = '11px sans-serif'; c.fillText('tid →', W - 45, my + 14); c.fillText('läge', 4, 14);
      let x = 1, v = 0, dt = 0.001, over = 0, max = 0;
      c.strokeStyle = z === 0 ? '#d33' : z < 1 ? '#e07020' : '#2a9d3f'; c.lineWidth = 3; c.beginPath(); c.moveTo(X(0), my - A);
      for (let i = 1; i <= T / dt; i++) {
        v += (-2 * z * w * v - w * w * x) * dt; x += v * dt;
        if (i % 20 === 0) c.lineTo(X(i * dt), my - A * x);
        if (i * dt > 0.3) max = Math.max(max, Math.abs(x));
      }
      c.stroke();
      const typ = z === 0 ? 'Odämpad: svänger för evigt' : z < 1 ? 'Underdämpad: svänger och lugnar sig' : z === 1 ? 'Kritiskt dämpad: snabbast tillbaka utan svängning' : 'Överdämpad: ingen svängning, men trög';
      const re = -z * w, im = z < 1 ? w * Math.sqrt(1 - z * z) : 0;
      const pol = z < 1 ? `${re.toFixed(2)} ± ${im.toFixed(2)}i` : `${(-z * w + w * Math.sqrt(z * z - 1)).toFixed(2)} och ${(-z * w - w * Math.sqrt(z * z - 1)).toFixed(2)}`;
      const st = z === 0 ? '⚠️ gränsstabil (dör aldrig ut)' : '✅ stabil (svängningen dör ut)';
      return `<strong>${typ}</strong><br>${st}<br>Laplace-polerna s = ${pol}. Är realdelen negativ dör svängningen ut; vore den positiv skulle den växa (instabilt). Det kan ingenjören se utan att simulera.`;
    },
    quiz: [
      { q: 'Vad händer med en bil med trasiga stötdämpare (ζ nära 0) efter en gupp?', options: ['Den fortsätter studsa länge', 'Den kör mjukare', 'Den stannar direkt'], answer: 0, why: 'Utan dämpning finns inget som tar bort rörelseenergin, så fjädern svänger på och på.' },
      { q: 'Vilken dämpning vill man ha i en bil?', options: ['Ungefär ζ = 0,3–1: lite eller ingen studs', 'ζ = 0', 'Så hög som möjligt (1,5 eller mer)'], answer: 0, why: 'Nära kritisk dämpning ger snabb återgång utan studs. För hög dämpning gör bilen stötig och trög.' },
      { q: 'Vad gör Laplace-transformen för reglertekniker?', options: ['Förutsäger beteendet (stabilt/instabilt) med enkel algebra', 'Gör motorn starkare', 'Mäter vägens ojämnhet'], answer: 0, why: 'Differentialekvationen blir en vanlig ekvation där polerna avslöjar om svängningar dör ut eller växer, utan simulering.' }] },

  { id: 'bernoulli', name: 'Bernoulli: trångt rör, snabbare vatten', icon: '💧', blurb: 'Smalare rör: högre fart, lägre tryck',
    intro: 'Vatten strömmar åt höger genom ett rör. Gör mitten smalare! Vattnet måste öka farten (<em>v·A = konstant</em>) och då sjunker trycket (<em>p + ½ρv² = konstant</em>). Pilar = fart, trycknivån syns i stapeln till höger.',
    sliders: [{ id: 'd', label: 'Diameter i mitten (% av vanlig)', min: 30, max: 100, step: 5, value: 100 }],
    draw(c, p, W, H) {
      const my = H / 2, R = 60, r = R * p.d / 100, v1 = 1, v2 = v1 * (R / r) ** 2, p1 = 150, rho = 1000;
      const p2 = p1 + 0.5 * rho * (v1 * v1 - v2 * v2) / 1000;
      const hf = x => { const u = Math.min(1, Math.max(0, (x - 120) / 80)), s = Math.min(1, Math.max(0, (x - 300) / 80)); const k = u * (1 - s); return R + (r - R) * (k * k * (3 - 2 * k)); };
      const sp = x => v1 * (R / hf(x)) ** 2;
      for (let x = 20; x < 480; x += 4) { const q = Math.min(1, (sp(x) - 1) / 12); c.fillStyle = `rgb(${Math.round(60 + 190 * q)},${Math.round(150 - 90 * q)},${Math.round(230 - 180 * q)})`; c.fillRect(x, my - hf(x), 4, 2 * hf(x)); }
      c.strokeStyle = '#333'; c.lineWidth = 3; c.beginPath(); c.moveTo(20, my - hf(20)); for (let x = 20; x <= 480; x += 4) c.lineTo(x, my - hf(x)); c.moveTo(20, my + hf(20)); for (let x = 20; x <= 480; x += 4) c.lineTo(x, my + hf(x)); c.stroke();
      c.fillStyle = '#fff'; c.strokeStyle = '#fff'; c.lineWidth = 3;
      [[60, 0], [250, 0], [420, 0]].forEach(([x]) => { const L = 8 + 6 * Math.min(sp(x), 12); c.beginPath(); c.moveTo(x - L / 2, my); c.lineTo(x + L / 2 - 6, my); c.stroke(); c.beginPath(); c.moveTo(x + L / 2, my); c.lineTo(x + L / 2 - 9, my - 6); c.lineTo(x + L / 2 - 9, my + 6); c.fill(); });
      c.fillStyle = '#222'; c.font = '12px sans-serif'; c.fillText('v = ' + v1.toFixed(1) + ' m/s', 40, my + R + 22); c.fillText('v = ' + v2.toFixed(1) + ' m/s', 225, my + R + 22);
      const bx = 530, bh = 200, f = Math.max(0, p2) / 150 * bh;
      c.strokeStyle = '#333'; c.lineWidth = 2; c.strokeRect(bx, 30, 40, bh); c.fillStyle = p2 < 0 ? '#d33' : '#3366cc'; c.fillRect(bx, 30 + bh - f, 40, f);
      c.fillStyle = '#222'; c.fillText('tryck i mitten', bx - 8, 22); c.fillText(p2.toFixed(0) + ' kPa', bx - 2, 30 + bh + 16);
      c.strokeStyle = '#e07020'; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(bx - 6, 30); c.lineTo(bx + 46, 30); c.stroke(); c.setLineDash([]);
      return `Vanlig del: fart ${v1} m/s, tryck ${p1} kPa. Smal del: fart <strong>${v2.toFixed(1)} m/s</strong> (${(v2 / v1).toFixed(1)} gånger så snabbt), tryck <strong>${p2.toFixed(0)} kPa</strong>${p2 < 0 ? ' (negativt – i verkligheten bildas luftbubblor, kavitation)' : ''}. Orange streck = trycket i det vanliga röret.`;
    },
    quiz: [
      { q: 'Röret blir smalare. Vad händer med vattnets fart?', options: ['Den ökar', 'Den minskar', 'Den är oförändrad'], answer: 0, why: 'Lika mycket vatten per sekund ska ta sig igenom en mindre yta, så farten måste öka (v·A = konstant).' },
      { q: 'Och vad händer med trycket i den smala delen?', options: ['Det sjunker', 'Det ökar', 'Det är oförändrat'], answer: 0, why: 'Energin är bevarad: mer rörelseenergi (högre fart) betyder lägre tryck (p + ½ρv² = konstant).' },
      { q: 'Hur kan Bernoulli förklara en flygplansvinge eller en sprayflaska?', options: ['Snabb luft ger lågt tryck som lyfter vingen/suger upp vätska', 'Snabb luft ger högt tryck', 'Det har inget med det att göra'], answer: 0, why: 'Luften går snabbare över vingens ovansida, så trycket är lägre där och vingen lyfts. I sprayflaskan blåser luft förbi ett rör, trycket sjunker och vätskan sugs upp.' }] },

  { id: 'bayes', name: 'Bayes: positivt test – hur säkert?', icon: '🧪', blurb: 'Varför ett positivt test ofta ändå är falsklarm',
    intro: '1000 personer testas. <span style="color:#d33">●</span> sjuk och positiv, <span style="color:#f0a030">●</span> sjuk men negativ, <span style="color:#3366cc">●</span> frisk men positiv (falsklarm), <span style="color:#ccc">●</span> frisk och negativ. Hur stor chans har du att vara sjuk om du testar positivt? Prova att sänka förekomsten.',
    sliders: [{ id: 'pr', label: 'Förekomst av sjukdomen (%)', min: 0.1, max: 20, step: 0.1, value: 1 }, { id: 'se', label: 'Testet hittar sjuka (träffsäkerhet, %)', min: 50, max: 100, step: 1, value: 90 }, { id: 'fp', label: 'Falsklarm bland friska (%)', min: 0.5, max: 20, step: 0.5, value: 5 }],
    draw(c, p, W, H) {
      const sick = Math.max(1, Math.round(10 * p.pr)), tp = Math.round(sick * p.se / 100), fn = sick - tp, healthy = 1000 - sick, fp = Math.round(healthy * p.fp / 100), tn = healthy - fp;
      const cols = [[tp, '#d33'], [fp, '#3366cc'], [fn, '#f0a030'], [tn, '#ddd']]; let i = 0;
      cols.forEach(([n, col]) => { c.fillStyle = col; for (let k = 0; k < n; k++, i++) { c.beginPath(); c.arc(20 + (i % 50) * 12 + 5, 10 + Math.floor(i / 50) * 12 + 5, 4.2, 0, 7); c.fill(); } });
      const s = p.pr / 100, a = p.se / 100, f = p.fp / 100, post = s * a / (s * a + (1 - s) * f);
      return `Av 1000: <strong>${tp + fp}</strong> testar positivt, men bara <span style="color:#d33"><strong>${tp}</strong></span> är sjuka och <span style="color:#3366cc"><strong>${fp}</strong></span> är falsklarm.<br>Chans att verkligen vara sjuk vid positivt test: <strong>${(post * 100).toFixed(1)} %</strong> (sjuka positiva / alla positiva).`;
    },
    quiz: [
      { q: 'Förekomst 1 %, träffsäkerhet 90 %, falsklarm 5 %. Du testar positivt. Ungefär hur sannolikt är det att du är sjuk?', options: ['Cirka 90 %', 'Cirka 15 %', 'Cirka 1 %'], answer: 1, why: 'Av 1000: 10 sjuka (9 positiva) och 990 friska (ca 50 falsklarm). Bara 9 av 59 positiva är sjuka, ungefär 15 %.' },
      { q: 'Vad händer med chansen att vara sjuk vid positivt test när sjukdomen blir ovanligare?', options: ['Den sjunker, falsklarmen dominerar', 'Den stiger', 'Den ändras inte'], answer: 0, why: 'Det finns väldigt många fler friska än sjuka, så även ett litet falsklarmsfel ger fler falsklarm än riktiga träffar.' },
      { q: 'Hur kan man få ett positivt test att bli mer pålitligt?', options: ['Sänka falsklarmsfrekvensen eller testa grupper där sjukdomen är vanligare', 'Testa fler friska personer', 'Det går inte'], answer: 0, why: 'Färre falsklarm eller högre förekomst (till exempel personer med symtom) gör att en större andel av de positiva verkligen är sjuka.' }] },

  { id: 'clt', name: 'Slump blir klockform', icon: '🎲', blurb: 'Summan av många tärningar blir en klockkurva',
    intro: 'Välj hur många tärningar du kastar och summera dem. Tryck <strong>Kasta!</strong> för att göra många försök och se fördelningen av summor. Med många tärningar växer en <span style="color:#d33">klockkurva</span> (normalfördelning) fram: <em>centrala gränsvärdessatsen</em>.',
    sliders: [{ id: 'n', label: 'Antal tärningar per försök', min: 1, max: 30, step: 1, value: 1 }, { id: 't', label: 'Antal försök per knapptryck', min: 10, max: 2000, step: 10, value: 200 }],
    init(p) { p.h = {}; p.N = 0; },
    onSlider(p, id) { if (id === 'n') { p.h = {}; p.N = 0; } },
    actions: [
      { label: 'Kasta!', run(p, r) { for (let k = 0; k < p.t; k++) { let s = 0; for (let j = 0; j < p.n; j++) s += 1 + Math.floor(Math.random() * 6); p.h[s] = (p.h[s] || 0) + 1; p.N++; } r(); } },
      { label: 'Rensa', run(p, r) { p.h = {}; p.N = 0; r(); } }],
    draw(c, p, W, H) {
      const n = p.n, mu = 3.5 * n, sd = Math.sqrt(35 / 12 * n), lo = Math.max(n, Math.floor(mu - 4 * sd)), hi = Math.min(6 * n, Math.ceil(mu + 4 * sd)), m = hi - lo + 1;
      const bw = (W - 40) / m, N = p.N, dens = x => Math.exp(-((x - mu) ** 2) / (2 * sd * sd)) / (sd * Math.sqrt(2 * Math.PI));
      let top = dens(mu) * Math.max(N, 1); for (let s = lo; s <= hi; s++) top = Math.max(top, p.h[s] || 0); top *= 1.1;
      const Y = v => H - 30 - v / top * (H - 50);
      c.fillStyle = '#3a7bd5'; for (let s = lo; s <= hi; s++) { const v = p.h[s] || 0; c.fillRect(20 + (s - lo) * bw + 0.5, Y(v), Math.max(1, bw - 1), H - 30 - Y(v)); }
      if (N) { c.strokeStyle = '#d33'; c.lineWidth = 2.5; c.beginPath(); for (let i = 0; i <= 200; i++) { const x = lo - 0.5 + i / 200 * m; const y = Y(dens(x) * N); i ? c.lineTo(20 + (x - lo + 0.5) * bw, y) : c.moveTo(20 + (x - lo + 0.5) * bw, y); } c.stroke(); }
      c.fillStyle = '#222'; c.font = '11px sans-serif'; c.fillText(String(lo), 16, H - 14); c.fillText(String(hi), W - 30, H - 14); c.fillText('summa av ögonen', W / 2 - 40, H - 14);
      if (!N) { c.font = '14px sans-serif'; c.fillText('Tryck på Kasta! för att börja', W / 2 - 90, H / 2); }
      return N ? `${N} försök med ${n} tärning${n > 1 ? 'ar' : ''}. Medelsumma väntas ${mu.toFixed(1)}. ${n === 1 ? 'Med en tärning är alla utfall lika vanliga: en platt fördelning.' : n < 5 ? 'Redan nu börjar en puckel synas.' : 'Nu är formen en tydlig klocka.'}` : '';
    },
    quiz: [
      { q: 'Hur ser fördelningen ut med bara en tärning?', options: ['Platt: alla sidor lika vanliga', 'Klockformad', 'Bara sexor'], answer: 0, why: 'Varje ögonantal 1–6 har samma chans, så staplarna blir ungefär lika höga.' },
      { q: 'Varför är summan 7 vanligare än 2 vid två tärningar?', options: ['Det finns fler sätt att få 7 (6 kombinationer mot 1)', 'Sjuor är lyckotal', 'Tärningarna fuskar'], answer: 0, why: 'Summan 2 kräver 1+1, men 7 kan fås på sex sätt. Mellansummor har fler kombinationer, vilket ger puckeln.' },
      { q: 'Vad säger centrala gränsvärdessatsen?', options: ['Summan av många oberoende slumpmässiga delar blir ungefär normalfördelad', 'Slump blir alltid exakt lika', 'Fler tärningar ger högre medelvärde per tärning'], answer: 0, why: 'Oavsett hur de enskilda delarna är fördelade ger många sammanlagda en klockform. Därför är normalfördelningen så vanlig.' }] }
);
