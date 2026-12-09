(window.TRACKS || []).find(t => t.id === 'algolab').labs.push(
  { id: 'spektrum', name: 'Fourier 2: vilka toner finns i ljudet?', icon: '📊', blurb: 'Våg uppåt, spektrum nedåt',
    intro: 'Överst ser du en <strong>sammansatt våg</strong> – summan av tre rena toner (1, 3 och 5 Hz). Nederst ser du dess <strong>spektrum</strong>: en stapel per ton som visar hur mycket av den som ingår. Så fungerar equalizern, Shazam och mp3: spektrumet säger <em>vilka</em> frekvenser som finns, och de svaga staplarna kan strykas nästan utan att man hör det.',
    sliders: [
      { id: 'a1', label: 'Amplitud ton 1 Hz', min: 0, max: 1, step: 0.1, value: 1 },
      { id: 'a3', label: 'Amplitud ton 3 Hz', min: 0, max: 1, step: 0.1, value: 0.5 },
      { id: 'a5', label: 'Amplitud ton 5 Hz', min: 0, max: 1, step: 0.1, value: 0.3 }],
    draw(c, p, W, H) {
      const am = [p.a1, p.a3, p.a5], fr = [1, 3, 5], col = ['#3366cc', '#2a9d3f', '#e07020'];
      const my = 62, sc = 55 / Math.max(1.5, am[0] + am[1] + am[2]);
      c.fillStyle = '#666'; c.font = '12px sans-serif'; c.fillText('Sammansatt våg (1 sekund)', 8, 14);
      c.strokeStyle = '#ddd'; c.lineWidth = 1; c.beginPath(); c.moveTo(20, my); c.lineTo(W - 20, my); c.stroke();
      c.strokeStyle = '#333'; c.lineWidth = 2.5; c.beginPath();
      for (let i = 0; i <= 400; i++) { const x = i / 400; let s = 0; for (let k = 0; k < 3; k++) s += am[k] * Math.sin(2 * Math.PI * fr[k] * x); const px = 20 + x * (W - 40); i ? c.lineTo(px, my - s * sc) : c.moveTo(px, my - s * sc); }
      c.stroke();
      c.fillStyle = '#666'; c.fillText('Spektrum: hur mycket av varje frekvens?', 8, 140);
      const base = H - 22, bh = 85;
      c.strokeStyle = '#999'; c.beginPath(); c.moveTo(20, base); c.lineTo(W - 20, base); c.stroke();
      for (let f = 0; f <= 6; f++) { const x = 40 + f * ((W - 80) / 6); c.fillStyle = '#666'; c.textAlign = 'center'; c.fillText(f + ' Hz', x, H - 6); }
      for (let k = 0; k < 3; k++) { const x = 40 + fr[k] * ((W - 80) / 6), h = am[k] * bh; c.fillStyle = col[k]; c.fillRect(x - 16, base - h, 32, h); c.fillStyle = '#333'; c.fillText(am[k].toFixed(1), x, base - h - 4); }
      c.textAlign = 'left';
      const weak = am.map((a, k) => a > 0 && a <= 0.3 ? fr[k] + ' Hz' : null).filter(Boolean);
      return weak.length ? `Svaga toner (${weak.join(', ')}) kan en mp3-kodare stryka – vågen ser nästan likadan ut.` : 'Sänk en stapel till nära noll och se hur den tonen försvinner ur vågen.';
    },
    quiz: [
      { q: 'Du sätter 3 Hz och 5 Hz till 0. Hur ser vågen ut?', options: ['En ren sinusvåg på 1 Hz', 'En rak linje', 'Fortfarande knölig'], answer: 0, why: 'Bara 1 Hz-tonen återstår, och en enskild ton är en ren sinusvåg.' },
      { q: 'Vad visar ett spektrum?', options: ['Hur ljudet ändras över tid', 'Vilka frekvenser som ingår och hur starka de är', 'Ljudets längd'], answer: 1, why: 'Fouriertransformen delar upp en våg i sina toner – spektrumet är en stapel per ton.' },
      { q: 'Hur kan mp3 spara plats?', options: ['Genom att stryka frekvenser vi knappt hör (svaga staplar)', 'Genom att spela ljudet snabbare', 'Genom att slumpa bort hälften av tiden'], answer: 0, why: 'Svaga eller ohörbara frekvenser tas bort eller sparas grovt, så mindre data behövs.' },
      { q: 'Hur gör Shazam för att känna igen en låt?', options: ['Den lyssnar på texten', 'Den räknar ut spektrum och jämför de starkaste topparna med en databas', 'Den mäter volymen'], answer: 1, why: 'Spektrumets toppar över tid blir ett slags fingeravtryck som är motståndskraftigt mot brus.' }] },

  { id: 'ranta', name: 'Exponentiell tillväxt: ränta på ränta', icon: '💰', blurb: 'Varför tidigt sparande vinner',
    intro: 'Med <strong>enkel ränta</strong> (<span style="color:#888">grå</span>) får du samma kronor varje år. Med <strong>ränta på ränta</strong> (<span style="color:#2a9d3f">grön</span>) ränteberäknas även tidigare ränta, så kurvan kröker uppåt. Regel 72: kapitalet dubblas på ungefär 72 ÷ räntan år.',
    sliders: [
      { id: 'k', label: 'Startkapital (kr)', min: 1000, max: 100000, step: 1000, value: 10000 },
      { id: 'r', label: 'Årlig ränta (%)', min: 0, max: 15, step: 0.5, value: 5 },
      { id: 'n', label: 'Antal år', min: 1, max: 60, step: 1, value: 30 }],
    draw(c, p, W, H) {
      const f = y => p.k * (1 + p.r / 100) ** y, g = y => p.k * (1 + p.r / 100 * y);
      const mx = Math.max(f(p.n), g(p.n), p.k * 1.01), L = 70, B = H - 28, T = 14, R = W - 14;
      const X = y => L + y / p.n * (R - L), Y = v => B - (v - 0) / mx * (B - T);
      c.strokeStyle = '#999'; c.lineWidth = 1; c.beginPath(); c.moveTo(L, T); c.lineTo(L, B); c.lineTo(R, B); c.stroke();
      c.fillStyle = '#666'; c.font = '12px sans-serif'; c.textAlign = 'right'; c.fillText(Math.round(mx).toLocaleString('sv-SE') + ' kr', L - 4, T + 8); c.fillText('0', L - 4, B);
      c.textAlign = 'center'; c.fillText('år 0', L, H - 10); c.fillText('år ' + p.n, R - 10, H - 10); c.textAlign = 'left';
      [[g, '#888'], [f, '#2a9d3f']].forEach(([fn, col]) => { c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= 200; i++) { const y = i / 200 * p.n; i ? c.lineTo(X(y), Y(fn(y))) : c.moveTo(X(y), Y(fn(y))); } c.stroke(); });
      const kr = v => Math.round(v).toLocaleString('sv-SE') + ' kr';
      const dbl = p.r > 0 ? `Regel 72: 72 ÷ ${p.r} ≈ <strong>${(72 / p.r).toFixed(1)} år</strong> (exakt: ${(Math.log(2) / Math.log(1 + p.r / 100)).toFixed(1)} år)` : 'Utan ränta dubblas inget.';
      return `Efter ${p.n} år: ränta på ränta <strong style="color:#2a9d3f">${kr(f(p.n))}</strong> · enkel ränta <strong style="color:#888">${kr(g(p.n))}</strong>. ${dbl}`;
    },
    quiz: [
      { q: 'Med 6 % ränta – ungefär hur lång tid tar det att dubbla pengarna enligt regel 72?', options: ['6 år', '12 år', '72 år'], answer: 1, why: '72 ÷ 6 = 12 år. Det är en snabb huvudräkningsregel, bra för räntor mellan ca 2 och 15 %.' },
      { q: 'Vad skiljer ränta på ränta från enkel ränta?', options: ['Räntan beräknas även på tidigare ränta', 'Räntan är högre', 'Man sätter in pengar varje år'], answer: 0, why: 'Varje år blir basen större, så tillväxten accelererar – kurvan är exponentiell, inte rak.' },
      { q: 'Varför slår den som börjar spara tidigt den som börjar sent?', options: ['Pengarna hinner dubblas fler gånger', 'Tidiga pengar har högre ränta', 'Det gör de inte'], answer: 0, why: 'Tid är den viktigaste faktorn: varje extra dubbling är värd lika mycket som allt tidigare tillsammans.' },
      { q: 'Skjut Antal år från 30 till 60 vid 5 %. Vad händer med slutbeloppet?', options: ['Det dubblas ungefär', 'Det blir drygt fyra gånger så stort', 'Det ökar med 5 %'], answer: 1, why: '1,05³⁰ ≈ 4,3 och 1,05⁶⁰ ≈ 18,7, alltså nästan 4,3 gånger så mycket – en ny period av 30 år multiplicerar igen.' }] },

  { id: 'pagerank', name: 'PageRank: den slumpmässiga surfaren', icon: '🌐', blurb: 'Viktiga sidor får många besök',
    intro: 'Sex sidor länkar till varandra. En surfare klickar på en slumpad länk – men med <strong>15 %</strong> chans hoppar hon till en helt slumpad sida. Räkna hur ofta varje sida besöks: det är (nästan) Googles <strong>PageRank</strong>. Sida A får länkar från alla, och B får länk från den viktiga A – så B blir också högt rankad.',
    actions: [
      { label: 'Surfa 1 klick', run(p, r) { p.step(); r(); } },
      { label: 'Surfa 200 klick', run(p, r) { for (let i = 0; i < 200; i++) p.step(); r(); } },
      { label: 'Börja om', run(p, r) { p.reset(); r(); } }],
    init(p) {
      p.names = 'ABCDEF'; p.out = [[1], [0], [0, 1], [0, 2], [0, 3], [4, 0]];
      p.pos = [[320, 40], [510, 100], [510, 200], [320, 235], [130, 200], [130, 100]];
      p.reset = () => { p.v = [0, 0, 0, 0, 0, 0]; p.cur = 2; p.n = 0; p.jump = 0; };
      p.step = () => { p.cur = Math.random() < 0.15 ? (p.jump++, Math.floor(Math.random() * 6)) : p.out[p.cur][Math.floor(Math.random() * p.out[p.cur].length)]; p.v[p.cur]++; p.n++; };
      let r = Array(6).fill(1 / 6); for (let it = 0; it < 100; it++) { const nr = Array(6).fill(0.15 / 6); r.forEach((x, i) => p.out[i].forEach(j => nr[j] += 0.85 * x / p.out[i].length)); r = nr; }
      p.pr = r; p.reset();
    },
    draw(c, p, W, H) {
      c.lineWidth = 1.5; c.strokeStyle = '#aaa'; c.fillStyle = '#aaa';
      p.out.forEach((o, i) => o.forEach(j => {
        const [x1, y1] = p.pos[i], [x2, y2] = p.pos[j], a = Math.atan2(y2 - y1, x2 - x1), off = 0.12 * (i < j ? 1 : -1);
        const sx = x1 + 24 * Math.cos(a + off), sy = y1 + 24 * Math.sin(a + off), ex = x2 - 28 * Math.cos(a - off), ey = y2 - 28 * Math.sin(a - off);
        c.beginPath(); c.moveTo(sx, sy); c.lineTo(ex, ey); c.stroke();
        const b = Math.atan2(ey - sy, ex - sx); c.beginPath(); c.moveTo(ex, ey); c.lineTo(ex - 9 * Math.cos(b - 0.4), ey - 9 * Math.sin(b - 0.4)); c.lineTo(ex - 9 * Math.cos(b + 0.4), ey - 9 * Math.sin(b + 0.4)); c.fill();
      }));
      const tot = Math.max(1, p.n);
      p.pos.forEach(([x, y], i) => {
        const share = p.v[i] / tot, rad = 14 + share * 70;
        c.fillStyle = i === p.cur && p.n ? '#e03030' : '#3366cc'; c.globalAlpha = 0.85; c.beginPath(); c.arc(x, y, rad, 0, 7); c.fill(); c.globalAlpha = 1;
        c.fillStyle = '#fff'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.fillText(p.names[i], x, y + 5);
      });
      c.textAlign = 'left'; c.fillStyle = '#666'; c.font = '11px sans-serif'; c.fillText('Röd = där surfaren är nu', 8, 14);
      const ranked = p.v.map((v, i) => [i, v]).sort((a, b) => b[1] - a[1]);
      const tr = p.pr.map((v, i) => p.names[i] + ' ' + (v * 100).toFixed(0) + ' %').join(' · ');
      return `Klick: ${p.n} (varav ${p.jump} slumphopp). Besök: ${p.v.map((v, i) => p.names[i] + ' ' + (p.n ? (v / p.n * 100).toFixed(0) : 0) + ' %').join(' · ')}${p.n >= 200 ? ` → högst: <strong>${p.names[ranked[0][0]]}</strong>` : ''}<br>Exakt PageRank (beräknad): ${tr}`;
    },
    quiz: [
      { q: 'Tryck Surfa 200 klick några gånger. Vilken sida får flest besök?', options: ['A – många länkar pekar dit', 'F – den har inga inkommande länkar', 'Alla lika'], answer: 0, why: 'A får länkar från nästan alla sidor, så surfaren hamnar där oftast.' },
      { q: 'B har bara två inkommande länkar men ändå högt rank. Varför?', options: ['Slump', 'En av länkarna kommer från den viktiga sidan A', 'B är nyast'], answer: 1, why: 'En länk från en viktig sida är värd mer än många länkar från oviktiga – rank "ärvs" via länkarna.' },
      { q: 'Varför finns slumphoppet (15 %)?', options: ['För att surfaren inte ska fastna i en slinga och för att alla sidor ska nås', 'För att göra det snabbare', 'För att sänka rank'], answer: 0, why: 'Utan hopp kunde surfaren cirkla i en liten klunga av sidor; hoppet ger varje sida en minsta chans.' },
      { q: 'Efter hundratusentals klick – vad händer med besöksandelarna?', options: ['De närmar sig sidornas PageRank', 'De blir lika stora', 'De blir slumpmässiga'], answer: 0, why: 'Andelarna konvergerar mot ett fast fördelningsmönster – det är sidornas PageRank.' }] },

  { id: 'rovdjur', name: 'Biologi: rovdjur och bytesdjur (Lotka–Volterra)', icon: '🦊', blurb: 'Två populationer som jagar varandra i cykler',
    intro: '<span style="color:#2a9d3f"><strong>Bytesdjur</strong></span> (t.ex. harar) förökar sig, <span style="color:#d33"><strong>rovdjur</strong></span> (t.ex. rävar) äter dem. Fler harar ger fler rävar, fler rävar ger färre harar, färre harar ger färre rävar … så svänger populationerna. Titta: rovdjurstoppen kommer <strong>efter</strong> bytestoppen.',
    sliders: [
      { id: 'a', label: 'Bytesdjurens tillväxt', min: 0.3, max: 1.5, step: 0.1, value: 0.8 },
      { id: 'b', label: 'Rovdjurens aptit (jaktframgång)', min: 0.3, max: 1.5, step: 0.1, value: 0.8 }],
    draw(c, p, W, H) {
      const T = 40, N = 4000, dt = T / N, xs = [], ys = [];
      let x = 1, y = 0.5 * p.a / p.b;
      const d = (x, y) => [p.a * x - p.b * x * y, -y + x * y];
      for (let i = 0; i <= N; i++) {
        xs.push(x); ys.push(y);
        const k1 = d(x, y), k2 = d(x + dt / 2 * k1[0], y + dt / 2 * k1[1]), k3 = d(x + dt / 2 * k2[0], y + dt / 2 * k2[1]), k4 = d(x + dt * k3[0], y + dt * k3[1]);
        x += dt / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]); y += dt / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      }
      const mx = Math.max(...xs, ...ys), L = 14, R = W - 14, B = H - 24, Tp = 14;
      const X = i => L + i / N * (R - L), Y = v => B - v / mx * (B - Tp);
      c.strokeStyle = '#999'; c.lineWidth = 1; c.beginPath(); c.moveTo(L, Tp); c.lineTo(L, B); c.lineTo(R, B); c.stroke();
      c.fillStyle = '#666'; c.font = '12px sans-serif'; c.fillText('tid →', R - 36, H - 8);
      const pk = s => { for (let i = 2; i < N; i++) if (s[i] > s[i - 1] && s[i] >= s[i + 1]) return i; return -1; };
      const ix = pk(xs), iy = pk(ys);
      [[xs, '#2a9d3f'], [ys, '#d33']].forEach(([s, col]) => { c.strokeStyle = col; c.lineWidth = 3; c.beginPath(); s.forEach((v, i) => i ? c.lineTo(X(i), Y(v)) : c.moveTo(X(i), Y(v))); c.stroke(); });
      c.setLineDash([4, 4]);
      [[ix, '#2a9d3f'], [iy, '#d33']].forEach(([i, col]) => { if (i > 0) { c.strokeStyle = col; c.beginPath(); c.moveTo(X(i), Tp); c.lineTo(X(i), B); c.stroke(); } });
      c.setLineDash([]);
      const per = (2 * Math.PI / Math.sqrt(p.a)).toFixed(1);
      return `Gröna kurvan = bytesdjur, röda = rovdjur. ${ix > 0 && iy > 0 ? `Första bytestoppen vid tid ${(ix * dt).toFixed(1)}, rovdjurstoppen <strong>${(iy * dt).toFixed(1)}</strong> – ${iy > ix ? 'efter' : 'före'} bytestoppen.` : ''} Jämvikt: bytesdjur = 1, rovdjur = ${(p.a / p.b).toFixed(2)}. En svängning tar ca ${per} tidsenheter.`;
    },
    quiz: [
      { q: 'Vilken topp kommer först – bytesdjuren eller rovdjuren?', options: ['Bytesdjuren, sedan rovdjuren', 'Rovdjuren, sedan bytesdjuren', 'Samtidigt'], answer: 0, why: 'Först när det finns gott om byten kan rovdjuren föröka sig, så deras topp släpar efter.' },
      { q: 'Vad händer med jämviktsnivån av rovdjur när du ökar bytesdjurens tillväxt?', options: ['Den ökar – mer mat bär fler rovdjur', 'Den minskar', 'Den ändras inte'], answer: 0, why: 'Jämvikten för rovdjur är a/b: snabbare tillväxt hos bytena ger fler rovdjur.' },
      { q: 'Människor utrotar rovdjuren. Varför kan det skada bytesdjuren?', options: ['Bytesdjuren ökar för mycket, äter upp maten och svälter sedan', 'Bytesdjuren blir färre direkt', 'Inget händer'], answer: 0, why: 'Utan rovdjur som håller nere antalet kan bytena överbefolka, tömma sin föda och drabbas av massdöd eller sjukdom.' },
      { q: 'Varför går kurvorna i cykler istället för att stanna vid jämvikt?', options: ['Varje art reagerar på den andras antal med fördröjning', 'Det finns en klocka i naturen', 'Därför att slumpen styr'], answer: 0, why: 'Fler rovdjur ger färre byten men först senare färre rovdjur – fördröjd återkoppling skapar svängningar.' }] }
);
