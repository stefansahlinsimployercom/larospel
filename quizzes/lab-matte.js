// Mattetricks i verkligheten: 7 interaktiva labb (motor: lab.js). Ingen animationstimer – allt ritas om vid reglage/knapp.
(function () {
  const txt = (c, s, x, y, col, f, al) => { c.fillStyle = col || '#222'; c.font = f || '13px sans-serif'; c.textAlign = al || 'left'; c.fillText(s, x, y); };
  const axes = (c, x, y, w, h) => { c.strokeStyle = '#444'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y + h); c.lineTo(x + w, y + h); c.stroke(); };
  const fr = v => v - Math.floor(v);
  const rnd = n => Math.floor(Math.random() * n);
  const pct = v => (100 * v).toFixed(1).replace('.', ',') + ' %';
  const nf = (v, d) => v.toFixed(d == null ? 0 : d).replace('.', ',');
  const BLUE = '#2060d0', ORG = '#e07020', GRN = '#2a9d3f', RED = '#d03030';

  // ---------- 1. Fånga–märk–fånga ----------
  const perm = new Int32Array(1500);
  const recatch = p => {
    for (let i = 0; i < p.T; i++) perm[i] = i;
    for (let i = 0; i < p.n; i++) { const j = i + rnd(p.T - i), t = perm[i]; perm[i] = perm[j]; perm[j] = t; }
    let m = 0; for (let i = 0; i < p.n; i++) if (perm[i] < p.M) m++;
    p.m = m; p.cg = perm.slice(0, p.n);
    if (m > 0) { p.h.push(p.M * p.n / m); if (p.h.length > 50) p.h.shift(); }
  };
  const fx = i => 30 + fr(Math.sin(i * 12.9898 + 1) * 43758.5453) * 580, fy = i => 22 + fr(Math.sin(i * 78.233 + 2) * 43758.5453) * 200;
  const cap = {
    id: 'fanga', name: 'Fånga–märk–fånga: hur många fiskar finns?', icon: '🐟', blurb: 'Räkna det du inte kan se',
    intro: '<strong>Vad ser du?</strong> En damm med okänt antal fiskar. Du märker <b>M</b> fiskar (orange) och släpper tillbaka dem. Sedan fångar du <b>n</b> fiskar (blå ring) och räknar hur många <b>m</b> som är märkta. Andelen märkta i fångsten ≈ andelen märkta i dammen: <b>m/n ≈ M/N</b>, alltså <b>N ≈ M·n/m</b>. <strong>I verkligheten:</strong> ekologer räknar vilda djur, fiskebestånd och insekter; samma idé används för att uppskatta dolda grupper (t.ex. hur många som saknas i ett register).',
    sliders: [{ id: 'M', label: 'Märkta fiskar M', min: 10, max: 200, step: 10, value: 50 }, { id: 'n', label: 'Fångst n', min: 10, max: 200, step: 10, value: 60 }],
    init(p) { p.T = 200 + 100 * rnd(11); p.rev = false; p.h = []; recatch(p); },
    onSlider(p) { p.h = []; recatch(p); },
    actions: [{ label: '🎣 Ny fångst', run(p, r) { recatch(p); r(); } }, { label: '👁 Visa/dölj sann population', run(p, r) { p.rev = !p.rev; r(); } }],
    draw(c, p) {
      c.fillStyle = '#e8f3fb'; c.fillRect(10, 8, 620, 244);
      if (p.rev) { c.fillStyle = '#bcd'; for (let i = p.M; i < p.T; i++) c.fillRect(fx(i), fy(i), 4, 4); }
      c.fillStyle = ORG; for (let i = 0; i < p.M; i++) c.fillRect(fx(i), fy(i), 5, 5);
      c.strokeStyle = BLUE; c.lineWidth = 1.5; c.fillStyle = BLUE;
      for (let k = 0; k < p.cg.length; k++) { const i = p.cg[k]; c.beginPath(); c.arc(fx(i) + 2, fy(i) + 2, 7, 0, 7); c.stroke(); if (i >= p.M) c.fillRect(fx(i), fy(i), 4, 4); }
      const e = p.m ? p.M * p.n / p.m : 0;
      let a = 0; for (let i = 0; i < p.h.length; i++) a += p.h[i]; a = p.h.length ? a / p.h.length : 0;
      return `Märkta M = ${p.M}, fångst n = ${p.n}, märkta i fångsten m = <strong>${p.m}</strong>. ` + (p.m ? `Skattning N ≈ ${p.M}·${p.n}/${p.m} = <strong>${nf(e)}</strong>. ` : 'Inga märkta fångades – ingen skattning, fånga fler! ') + (p.h.length > 1 ? `Medel av ${p.h.length} fångster: ${nf(a)}. ` : 'Tryck <b>Ny fångst</b> flera gånger – skattningarna varierar kring sanningen. ') + (p.rev ? `<strong>Sann population: ${p.T}.</strong>` : 'Sann population är dold.');
    },
    quiz: [
      { q: 'Du märker 100 fiskar, fångar sedan 80 och 10 av dem är märkta. Hur många fiskar finns ungefär?', options: ['800', '180', '1 000'], answer: 0, why: 'N ≈ M·n/m = 100·80/10 = 800. En åttondel av fångsten är märkt, så de 100 märkta är en åttondel av dammen.' },
      { q: 'Du märker fler fiskar (större M) men fångar lika många. Vad händer med antalet märkta i fångsten?', options: ['Fler märkta fångas, skattningen blir säkrare', 'Färre märkta fångas', 'Ingen skillnad'], answer: 0, why: 'Förväntat m = n·M/N växer med M. Med fler träffar blir slumpen mindre i förhållande till m och skattningen stabilare.' },
      { q: 'Vilket antagande kan göra metoden fel?', options: ['Märkta fiskar blir skygga och undviker nätet', 'Dammen är rund', 'Man fångar för många fiskar'], answer: 0, why: 'Metoden kräver att märkta och omärkta har lika stor chans att fångas. Fångstskygga fiskar ger för få märkta, och N överskattas.' }]
  };

  // ---------- 2. Stridsvagnsproblemet ----------
  const tankDraw = (p, n) => { const s = new Set(); while (s.size < n) s.add(1 + rnd(p.T)); return Array.from(s).sort((a, b) => a - b); };
  const tank = {
    id: 'stridsvagn', name: 'Tyska stridsvagnsproblemet', icon: '🔢', blurb: 'Serienummer avslöjar hur många som finns',
    intro: '<strong>Vad ser du?</strong> Tänk dig numrerade föremål 1…T (T okänt för dig). Du ser några slumpade serienummer. Det största numret är <i>minst</i> T – men oftast för lågt. Bättre: <b>T ≈ max + max/n − 1</b> (lägg till ett typiskt mellanrum). Under andra världskriget gav metoden bättre siffror än underrättelsetjänsten. <strong>I verkligheten:</strong> skatta tillverkningstakt, antal fakturor, sedlar, produkter i en konkurrents webbshop med löpnummer.',
    sliders: [{ id: 'T', label: 'Verkligt största nummer T', min: 50, max: 2000, step: 50, value: 500 }, { id: 'n', label: 'Antal observerade nummer n', min: 2, max: 20, step: 1, value: 5 }],
    init(p) { p.s = tankDraw(p, p.n); p.sim = null; },
    onSlider(p) { p.s = tankDraw(p, p.n); p.sim = null; },
    actions: [{ label: '🎲 Ny dragning', run(p, r) { p.s = tankDraw(p, p.n); r(); } },
      { label: '⚙ Kör 1000 dragningar', run(p, r) { let a = 0, b = 0; for (let k = 0; k < 1000; k++) { const s = tankDraw(p, p.n), m = s[s.length - 1]; a += m; b += m + m / p.n - 1; } p.sim = [a / 1000, b / 1000]; r(); } }],
    draw(c, p) {
      const x0 = 30, w = 580, X = v => x0 + v / p.T * w, y = 130, mx = p.s[p.s.length - 1], est = mx + mx / p.n - 1;
      c.strokeStyle = '#444'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y); c.lineTo(x0 + w, y); c.stroke();
      txt(c, '0', x0, y + 20, '#444', '12px sans-serif', 'center'); txt(c, String(p.T), x0 + w, y + 20, GRN, 'bold 12px sans-serif', 'center');
      c.fillStyle = GRN; c.fillRect(X(p.T) - 2, y - 30, 4, 60); txt(c, 'sant T', X(p.T), y - 36, GRN, 'bold 13px sans-serif', 'center');
      c.fillStyle = BLUE; for (let i = 0; i < p.s.length; i++) { c.beginPath(); c.arc(X(p.s[i]), y, 6, 0, 7); c.fill(); }
      c.fillStyle = ORG; c.fillRect(X(mx) - 2, y - 24, 4, 24); txt(c, 'max = ' + mx, X(mx), y - 50, ORG, 'bold 13px sans-serif', 'center');
      c.fillStyle = RED; c.fillRect(X(est) - 2, y, 4, 34); txt(c, 'skattning ' + nf(est), Math.min(X(est), x0 + w - 50), y + 54, RED, 'bold 13px sans-serif', 'center');
      if (p.sim) { txt(c, `Snitt över 1000 dragningar: bara max = ${nf(p.sim[0])} (för lågt), max+max/n−1 = ${nf(p.sim[1])} (träffar nära ${p.T})`, 320, 235, '#222', '13px sans-serif', 'center'); }
      return `Sett: ${p.s.join(', ')}. Max = ${mx}; skattning = ${mx} + ${mx}/${p.n} − 1 = <strong>${nf(est, 1)}</strong>. ${p.sim ? 'Formeln är <i>väntevärdesriktig</i>: i genomsnitt rätt, medan enbart max alltid ligger under.' : 'Tryck <b>Kör 1000 dragningar</b> för att se vilken skattning som i snitt träffar T.'}`;
    },
    quiz: [
      { q: 'Du ser serienumren 17, 60, 33 och 90 (n = 4). Vad blir skattningen max + max/n − 1?', options: ['111,5', '90', '180'], answer: 0, why: '90 + 90/4 − 1 = 90 + 22,5 − 1 = 111,5.' },
      { q: 'Varför är enbart det största numret en dålig skattning av T?', options: ['Det är alltid lägre än eller lika med T, oftast lägre', 'Det är alltid för högt', 'Det slumpar fritt'], answer: 0, why: 'Du kan aldrig se ett nummer större än T, så max underskattar. Tillägget max/n − 1 motsvarar ett typiskt glapp upp till T.' },
      { q: 'Vad händer med skattningens osäkerhet när du ser fler nummer (n växer)?', options: ['Den minskar', 'Den ökar', 'Samma'], answer: 0, why: 'Med fler nummer täcker de intervallet tätare, max hamnar närmare T och glappet max/n krymper.' }]
  };

  // ---------- 3. Födelsedagsparadoxen ----------
  const bd = k => { let q = 1; for (let i = 0; i < k; i++) q *= (365 - i) / 365; return 1 - q; };
  const seen = new Uint16Array(365);
  const birthday = {
    id: 'fodelsedag', name: 'Födelsedagsparadoxen', icon: '🎂', blurb: '23 personer räcker för 50 %',
    intro: '<strong>Vad ser du?</strong> Kurvan visar chansen att minst två av k personer fyller år samma dag. Den stiger förvånansvärt snabbt: redan vid <b>23</b> personer ≈ 50 %. Skälet: det finns k·(k−1)/2 <i>par</i> som kan matcha, och de växer som k². Formeln: <b>P = 1 − (365/365)·(364/365)·…</b> <strong>I verkligheten:</strong> kollisioner i hashar och ID-nummer, kryptering, kodbrytning och att slumpade lotter eller användarnamn oväntat krockar.',
    sliders: [{ id: 'k', label: 'Antal personer k', min: 2, max: 60, step: 1, value: 23 }],
    init(p) { p.sim = null; },
    onSlider(p) { p.sim = null; },
    actions: [{ label: '🎲 Simulera 2000 rum', run(p, r) { let hit = 0; seen.fill(0); for (let t = 1; t <= 2000; t++) { let dup = false; for (let i = 0; i < p.k; i++) { const d = rnd(365); if (seen[d] === t) dup = true; seen[d] = t; } if (dup) hit++; } p.sim = hit / 2000; r(); } }],
    draw(c, p) {
      const gx = 50, gy = 20, gw = 540, gh = 190, X = k => gx + k / 60 * gw, Y = v => gy + gh - v * gh;
      axes(c, gx, gy, gw, gh);
      c.strokeStyle = '#ddd'; c.lineWidth = 1; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(gx, Y(0.5)); c.lineTo(gx + gw, Y(0.5)); c.stroke(); c.setLineDash([]);
      txt(c, '50 %', gx - 6, Y(0.5) + 4, '#444', '12px sans-serif', 'right'); txt(c, '100 %', gx - 6, Y(1) + 4, '#444', '12px sans-serif', 'right'); txt(c, '0', gx - 6, Y(0) + 4, '#444', '12px sans-serif', 'right');
      for (let k = 0; k <= 60; k += 10) txt(c, String(k), X(k), gy + gh + 17, '#444', '12px sans-serif', 'center');
      txt(c, 'antal personer', gx + gw, gy + gh + 34, '#888', '12px sans-serif', 'right');
      c.strokeStyle = BLUE; c.lineWidth = 3; c.beginPath(); let q = 1; c.moveTo(X(0), Y(0));
      for (let k = 1; k <= 60; k++) { q *= (365 - k + 1) / 365; c.lineTo(X(k), Y(1 - q)); } c.stroke();
      const v = bd(p.k); c.fillStyle = RED; c.beginPath(); c.arc(X(p.k), Y(v), 6, 0, 7); c.fill();
      txt(c, pct(v), X(p.k) + 10, Y(v) + (p.k > 45 ? 18 : -8), RED, 'bold 14px sans-serif');
      if (p.sim != null) { c.fillStyle = GRN; c.beginPath(); c.arc(X(p.k), Y(p.sim), 5, 0, 7); c.fill(); }
      return `k = ${p.k}: antal par = ${p.k * (p.k - 1) / 2}. Formel: <strong>${pct(v)}</strong> chans för minst en gemensam födelsedag.` + (p.sim != null ? ` Simulering (2000 rum): <strong style="color:${GRN}">${pct(p.sim)}</strong> (grön prick).` : ' Tryck <b>Simulera</b> för att kontrollera formeln.');
    },
    quiz: [
      { q: 'Ungefär hur många personer behövs för att chansen till en gemensam födelsedag ska passera 50 %?', options: ['23', '183', '365'], answer: 0, why: 'Vid 23 personer är chansen ≈ 50,7 %. Intuitionen tänker på <i>din</i> födelsedag (som kräver ~253), men här räcker vilket par som helst.' },
      { q: 'Hur många par finns i en grupp på 23 personer?', options: ['253', '23', '46'], answer: 0, why: '23·22/2 = 253. Många par ger många chanser till en träff.' },
      { q: 'Vid 60 personer är chansen att två delar födelsedag ungefär…', options: ['över 99 %', '50 %', '16 %'], answer: 0, why: '1 − P(alla olika) ≈ 99,4 %. Kurvan planar ut mot 100 % men når det aldrig.' }]
  };

  // ---------- 4. Monty Hall ----------
  const mhNew = p => { p.car = rnd(p.d); p.pick = -1; p.other = -1; p.s = 0; p.sw = null; };
  const mhFin = (p, sw) => { p.s = 2; p.sw = sw; const fin = sw ? p.other : p.pick, win = fin === p.car, t = p.t[sw ? 1 : 0]; t[0]++; if (win) t[1]++; p.fin = fin; };
  const monty = {
    id: 'monty', name: 'Monty Hall: byt eller behåll?', icon: '🚪', blurb: 'Spela och simulera',
    intro: '<strong>Vad ser du?</strong> Bakom en dörr finns bilen. <b>Klicka på en dörr</b> för att välja. Värden, som vet var bilen är, öppnar alla andra utom en (alltid get-dörrar). Ska du <b>behålla</b> eller <b>byta</b>? Ditt första val hade 1/d chans, och den chansen ändras inte när värden öppnar dörrar – så den återstående dörren har resten: <b>(d−1)/d</b>. Med 3 dörrar vinner byte i 2/3 av fallen. <strong>I verkligheten:</strong> ny information ska uppdatera sannolikheter (Bayes) – i spel, medicinska tester och beslut.',
    sliders: [{ id: 'd', label: 'Antal dörrar', min: 3, max: 10, step: 1, value: 3 }, { id: 'N', label: 'Antal simuleringar', min: 100, max: 5000, step: 100, value: 1000 }],
    init(p) {
      p.t = [[0, 0], [0, 0]]; p.sim = null; mhNew(p);
      const cv = document.querySelector('canvas'); if (!cv) return;
      cv.style.cursor = 'pointer';
      cv.onclick = ev => {
        if (p.s !== 0) return; const x = ev.offsetX / cv.clientWidth * 640, w = 600 / p.d, i = Math.floor((x - 20) / w);
        if (i < 0 || i >= p.d) return;
        p.pick = i; p.other = p.pick === p.car ? (p.pick + 1 + rnd(p.d - 1)) % p.d : p.car; p.s = 1; const c = cv.getContext('2d'); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 640, 260); const t = monty.draw(c, p), inf = document.querySelector('.info'); if (inf) inf.innerHTML = t;
      };
    },
    onSlider(p, id) { if (id === 'd') { mhNew(p); p.t = [[0, 0], [0, 0]]; } p.sim = null; },
    actions: [
      { label: '✋ Behåll', run(p, r) { if (p.s === 1) mhFin(p, false); r(); } },
      { label: '🔄 Byt', run(p, r) { if (p.s === 1) mhFin(p, true); r(); } },
      { label: '➡ Ny omgång', run(p, r) { mhNew(p); r(); } },
      { label: '⚙ Simulera (behåll vs byt)', run(p, r) { let a = 0, b = 0; for (let i = 0; i < p.N; i++) { const car = rnd(p.d), pk = rnd(p.d); if (pk === car) a++; else b++; } p.sim = [a / p.N, b / p.N]; r(); } }],
    draw(c, p) {
      const w = 600 / p.d, dw = Math.min(70, w - 10);
      for (let i = 0; i < p.d; i++) {
        const x = 20 + i * w + (w - dw) / 2, open = p.s === 2 || (p.s === 1 && i !== p.pick && i !== p.other);
        c.fillStyle = open ? '#f4efe0' : '#b5793a'; c.fillRect(x, 30, dw, 110); c.strokeStyle = i === p.pick ? BLUE : '#444'; c.lineWidth = i === p.pick ? 4 : 2; c.strokeRect(x, 30, dw, 110);
        txt(c, open ? (i === p.car ? '🚗' : '🐐') : String(i + 1), x + dw / 2, 100, '#222', open ? '34px sans-serif' : 'bold 26px sans-serif', 'center');
        if (p.s === 1 && i === p.other) txt(c, 'kvar', x + dw / 2, 158, GRN, 'bold 12px sans-serif', 'center');
        if (i === p.pick) txt(c, 'ditt val', x + dw / 2, 20, BLUE, 'bold 12px sans-serif', 'center');
      }
      const msg = p.s === 0 ? 'Klicka på en dörr!' : p.s === 1 ? 'Värden öppnade alla utom en. Behåll eller byt?' : (p.fin === p.car ? '🎉 Du vann bilen!' : '🐐 Get – du förlorade.');
      txt(c, msg, 320, 185, p.s === 2 && p.fin === p.car ? GRN : '#222', 'bold 15px sans-serif', 'center');
      const L = (t) => t[0] ? `${t[1]}/${t[0]} (${pct(t[1] / t[0])})` : '–';
      txt(c, 'Dina omgångar – behåll: ' + L(p.t[0]) + ' · byt: ' + L(p.t[1]), 320, 215, '#444', '13px sans-serif', 'center');
      if (p.sim) txt(c, `Simulering ${p.N}: behåll ${pct(p.sim[0])} · byt ${pct(p.sim[1])}`, 320, 240, GRN, 'bold 14px sans-serif', 'center');
      return `Teori med ${p.d} dörrar: behåll vinner <strong>1/${p.d} = ${pct(1 / p.d)}</strong>, byt vinner <strong>${p.d - 1}/${p.d} = ${pct((p.d - 1) / p.d)}</strong>.`;
    },
    quiz: [
      { q: 'Tre dörrar. Du väljer dörr 1, värden öppnar dörr 3 (get). Vad är chansen att bilen finns bakom dörr 2?', options: ['2/3', '1/2', '1/3'], answer: 0, why: 'Ditt första val hade 1/3 och det ändras inte. De 2/3 som låg på "någon av de andra" samlas nu på den enda stängda – dörr 2.' },
      { q: 'Med 100 dörrar väljer du en, värden öppnar 98 get-dörrar. Vad vinner byte med?', options: ['99 %', '50 %', '1 %'], answer: 0, why: 'Ditt val hade 1/100. Bilen ligger bakom den andra kvarvarande dörren i 99/100 av fallen.' },
      { q: 'Varför funkar inte "det är 50/50, två dörrar kvar"?', options: ['Värden vet var bilen är, så hans val är inte slumpmässigt', 'Det är fel antal dörrar', 'Man får inte byta'], answer: 0, why: 'Två utfall är inte alltid lika sannolika. Värden undviker alltid bilen, så hans öppning ger information som flyttar sannolikheten till den kvarvarande dörren.' }]
  };

  // ---------- 5. Benfords lag ----------
  const BEN = []; for (let d = 1; d <= 9; d++) BEN[d] = Math.log10(1 + 1 / d);
  const genB = p => {
    p.cnt.fill(0);
    for (let i = 0; i < p.N; i++) {
      let d; if (p.fake) d = 1 + rnd(9); else { const x = Math.pow(10, Math.random() * p.span); d = Math.floor(x / Math.pow(10, Math.floor(Math.log10(x)))); if (d > 9) d = 9; }
      p.cnt[d]++;
    }
  };
  const benford = {
    id: 'benford', name: 'Benfords lag: första siffran', icon: '📊', blurb: 'Varför bedrägerier syns i siffrorna',
    intro: '<strong>Vad ser du?</strong> Första siffran i många verkliga tal (priser, befolkning, räkenskaper) är <i>inte</i> jämnt fördelad: <b>1</b> är först i ca 30 %, <b>9</b> bara i ca 4,6 %: <b>P(d) = log₁₀(1 + 1/d)</b>. Tal som växer procentuellt (ränta, folkmängd) tillbringar lika lång tid per tiopotens, och det tar längre tid att växa från 1 till 2 än från 9 till 10. Vi slumpar tal från en tillväxt över ett antal tiopotenser. <strong>I verkligheten:</strong> revisorer och skattemyndigheter misstänker bokföring där siffrorna ser jämnt fördelade ut – påhittade tal brukar göra det.',
    sliders: [{ id: 'N', label: 'Antal tal', min: 100, max: 5000, step: 100, value: 1000 }, { id: 'span', label: 'Spännvidd i tiopotenser (1 = 1…10, 3 = 1…1000)', min: 1, max: 6, step: 1, value: 4 }],
    init(p) { p.cnt = new Float64Array(10); p.fake = false; genB(p); },
    onSlider(p) { genB(p); },
    actions: [{ label: '🎲 Slumpa om', run(p, r) { genB(p); r(); } }, { label: '🕵 Växla: naturliga / påhittade tal', run(p, r) { p.fake = !p.fake; genB(p); r(); } }],
    draw(c, p) {
      const gx = 50, gy = 25, gw = 540, gh = 190, bw = gw / 9; axes(c, gx, gy, gw, gh);
      const Y = v => gy + gh - v / 0.4 * gh;
      for (let v = 0; v <= 0.4; v += 0.1) txt(c, Math.round(v * 100) + ' %', gx - 6, Y(v) + 4, '#444', '12px sans-serif', 'right');
      for (let d = 1; d <= 9; d++) {
        const f = p.cnt[d] / p.N, x = gx + (d - 1) * bw;
        c.fillStyle = p.fake ? '#f0b0a0' : '#9bbcf0'; c.fillRect(x + 8, Y(f), bw - 16, gy + gh - Y(f));
        txt(c, String(d), x + bw / 2, gy + gh + 17, '#444', '13px sans-serif', 'center');
        txt(c, Math.round(f * 100) + '', x + bw / 2, Y(f) - 4, '#222', '11px sans-serif', 'center');
      }
      c.strokeStyle = RED; c.lineWidth = 3; c.beginPath(); for (let d = 1; d <= 9; d++) { const x = gx + (d - 0.5) * bw; d > 1 ? c.lineTo(x, Y(BEN[d])) : c.moveTo(x, Y(BEN[d])); } c.stroke();
      c.fillStyle = RED; for (let d = 1; d <= 9; d++) { c.beginPath(); c.arc(gx + (d - 0.5) * bw, Y(BEN[d]), 4, 0, 7); c.fill(); }
      txt(c, 'röd linje: log₁₀(1 + 1/d)', gx + gw, gy + 8, RED, 'bold 13px sans-serif', 'right');
      txt(c, p.fake ? 'Påhittade tal (jämn fördelning)' : 'Tal från tillväxtprocess', gx + gw, gy + 26, '#444', '13px sans-serif', 'right');
      const f1 = p.cnt[1] / p.N;
      return `Andel ettor: <strong>${pct(f1)}</strong> (Benford ${pct(BEN[1])}). ` + (p.fake ? '<span style="color:#d00">Misstänkt: nästan jämn fördelning – ser ut som påhittade tal.</span>' : p.span === 1 ? 'Spännvidd 1 täcker exakt en tiopotens och följer Benford bra. ' : 'Ju fler hela tiopotenser talen sträcker sig över, desto bättre stämmer Benford.');
    },
    quiz: [
      { q: 'Ungefär hur ofta är första siffran 1 i Benfords lag?', options: ['30 %', '11 %', '50 %'], answer: 0, why: 'log₁₀(1 + 1/1) = log₁₀ 2 ≈ 0,301. Jämnt fördelat vore det bara 1/9 ≈ 11 %.' },
      { q: 'Varför är ettor vanligast i tillväxtdata?', options: ['Det tar längre tid att växa från 1 till 2 än från 9 till 10 (procentuellt)', 'Människor gillar ettor', 'Ettor är kortare att skriva'], answer: 0, why: 'Vid 7 % tillväxt per år tar det ca 10 år att gå från 1 till 2 men bara ca 1,5 år från 9 till 10. Talet tillbringar mest tid med början på 1.' },
      { q: 'En revisor ser att första siffran är nästan lika vanlig (≈11 % var) i en bokföring. Vad är det?', options: ['En varningssignal – inte ett bevis', 'Ett bevis på bedrägeri', 'Helt normalt'], answer: 0, why: 'Det är en signal att titta närmare: människor som hittar på tal väljer siffror för jämnt. Men vissa data (t.ex. telefonnummer, nummerserier) följer aldrig Benford.' }]
  };

  // ---------- 6. 72-regeln ----------
  const rule72 = {
    id: 'regel72', name: '72-regeln och ränta på ränta', icon: '💰', blurb: 'Hur snabbt fördubblas pengarna?',
    intro: '<strong>Vad ser du?</strong> Pengar som växer med <b>r %</b> per år fördubblas efter ungefär <b>72 / r</b> år (exakt ln 2 / ln(1+r)). Den blå kurvan är <i>ränta på ränta</i>; den streckade linjen är enkel ränta utan ränta-på-ränta. Skillnaden växer explosivt med tiden. <strong>I verkligheten:</strong> sparande och pension, lån och skulder (kreditränta!), inflation (priser fördubblas med samma regel) och befolkningstillväxt.',
    sliders: [{ id: 'r', label: 'Ränta r (% per år)', min: 1, max: 20, step: 0.5, value: 6 }, { id: 'y', label: 'Antal år', min: 10, max: 60, step: 5, value: 40 }],
    draw(c, p) {
      const gx = 60, gy = 20, gw = 530, gh = 190, K = t => Math.pow(1 + p.r / 100, t), tmax = Math.max(p.y, 1), top = Math.max(K(tmax), 1 + p.r / 100 * tmax), X = t => gx + t / tmax * gw, Y = v => gy + gh - (v - 1) / (top - 1) * gh;
      axes(c, gx, gy, gw, gh);
      txt(c, 'x' + nf(top, 1) , gx - 6, gy + 4, '#444', '12px sans-serif', 'right'); txt(c, 'x1', gx - 6, gy + gh + 4, '#444', '12px sans-serif', 'right');
      for (let t = 0; t <= tmax; t += tmax / 5) txt(c, Math.round(t) + ' år', X(t), gy + gh + 17, '#444', '12px sans-serif', 'center');
      c.strokeStyle = '#999'; c.lineWidth = 2; c.setLineDash([6, 4]); c.beginPath(); c.moveTo(X(0), Y(1)); c.lineTo(X(tmax), Y(1 + p.r / 100 * tmax)); c.stroke(); c.setLineDash([]);
      c.strokeStyle = BLUE; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= 100; i++) { const t = tmax * i / 100; i ? c.lineTo(X(t), Y(K(t))) : c.moveTo(X(t), Y(K(t))); } c.stroke();
      const td = Math.log(2) / Math.log(1 + p.r / 100);
      if (td <= tmax) { c.strokeStyle = RED; c.lineWidth = 1.5; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(X(td), gy + gh); c.lineTo(X(td), Y(2)); c.lineTo(gx, Y(2)); c.stroke(); c.setLineDash([]); c.fillStyle = RED; c.beginPath(); c.arc(X(td), Y(2), 5, 0, 7); c.fill(); txt(c, 'x2 efter ' + nf(td, 1) + ' år', X(td) + 8, Y(2) - 8, RED, 'bold 13px sans-serif'); }
      txt(c, 'ränta på ränta', X(tmax) - 4, Y(K(tmax)) + 16, BLUE, 'bold 13px sans-serif', 'right'); txt(c, 'enkel ränta', X(tmax) - 4, Y(1 + p.r / 100 * tmax) - 6, '#777', '13px sans-serif', 'right');
      return `r = ${nf(p.r, 1)} %: 72-regeln ger 72/${nf(p.r, 1)} = <strong>${nf(72 / p.r, 1)} år</strong>, exakt ${nf(td, 1)} år. Efter ${p.y} år har 1 000 kr blivit <strong>${nf(1000 * K(p.y))} kr</strong> (enkel ränta: ${nf(1000 * (1 + p.r / 100 * p.y))} kr).`;
    },
    quiz: [
      { q: 'Ungefär hur lång tid tar det att fördubbla pengar med 8 % per år?', options: ['9 år', '8 år', '72 år'], answer: 0, why: '72 / 8 = 9 år. Exakt: ln 2 / ln 1,08 ≈ 9,01 år.' },
      { q: 'Inflationen är 3 % per år. Om hur många år har pengarna halverats i värde (ungefär)?', options: ['24 år', '3 år', '72 år'], answer: 0, why: '72 / 3 = 24 år – samma regel gäller åt andra hållet.' },
      { q: 'Vad skiljer ränta på ränta från enkel ränta?', options: ['Räntan läggs till kapitalet och ger själv ränta', 'Ingenting', 'Räntan är högre varje år'], answer: 0, why: 'Med ränta på ränta växer kapitalet med faktorn (1+r) varje år (exponentiellt). Enkel ränta ger samma tillägg varje år (linjärt).' }]
  };

  // ---------- 7. Stora talens lag ----------
  const NM = 10000;
  const flips = p => { p.cum = new Int32Array(NM + 1); for (let i = 1; i <= NM; i++) p.cum[i] = p.cum[i - 1] + (Math.random() < 0.5 ? 1 : 0); };
  const lln = {
    id: 'stortal', name: 'Stora talens lag och gamblerns felslut', icon: '🪙', blurb: 'Andelen jämnas ut – skillnaden växer',
    intro: '<strong>Vad ser du?</strong> Vi singlar slant upp till 10 000 gånger. <b>Vänster:</b> andelen krona närmar sig 50 % (<i>stora talens lag</i>). <b>Höger:</b> skillnaden mellan antal krona och förväntat antal (n/2) – den <i>utjämnas inte</i> utan brukar växa som √n. Slumpen "betalar inte tillbaka": efter fem kronor är nästa kast fortfarande 50/50. <strong>I verkligheten:</strong> kasinon och försäkringsbolag tjänar på stora tal (andelen blir förutsägbar), spelare faller för felslutet "nu är det dags för klave".',
    sliders: [{ id: 'n', label: 'Antal kast n', min: 10, max: 10000, step: 10, value: 1000 }],
    init(p) { flips(p); },
    actions: [{ label: '🪙 Ny serie kast', run(p, r) { flips(p); r(); } }],
    draw(c, p) {
      const n = p.n, cu = p.cum, L = Math.log10(n), gh = 170, gy = 30, w = 270;
      const panel = (gx, f, y0, y1, col, title, ticks) => {
        axes(c, gx, gy, w, gh); txt(c, title, gx, gy - 10, '#222', 'bold 13px sans-serif');
        const Y = v => gy + gh - (v - y0) / (y1 - y0) * gh; c.strokeStyle = '#ccc'; c.lineWidth = 1; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(gx, Y(ticks[1])); c.lineTo(gx + w, Y(ticks[1])); c.stroke(); c.setLineDash([]);
        txt(c, ticks[2], gx - 4, Y(ticks[1]) + 4, '#444', '11px sans-serif', 'right');
        c.strokeStyle = col; c.lineWidth = 2; c.beginPath(); let last = -1;
        for (let px = 0; px <= w; px += 1) { const i = Math.max(1, Math.round(Math.pow(10, L * px / w))); if (i === last) continue; last = i; const y = Math.max(gy, Math.min(gy + gh, Y(f(i)))); px ? c.lineTo(gx + px, y) : c.moveTo(gx + px, y); } c.stroke();
        txt(c, '1', gx, gy + gh + 15, '#444', '11px sans-serif', 'center'); txt(c, String(n), gx + w, gy + gh + 15, '#444', '11px sans-serif', 'center'); txt(c, 'antal kast (log-skala)', gx + w / 2, gy + gh + 31, '#888', '11px sans-serif', 'center');
      };
      panel(50, i => cu[i] / i, 0, 1, BLUE, 'Andel krona', [0, 0.5, '50 %']);
      const D = Math.max(10, Math.ceil(0.5 * Math.sqrt(n) * 3 / 10) * 10);
      panel(360, i => cu[i] - i / 2, -D, D, ORG, 'Krona minus n/2 (skillnad i antal)', [0, 0, '0']);
      txt(c, '±' + D, 358, gy + 10, '#444', '11px sans-serif', 'right');
      const h = cu[n], dd = h - n / 2;
      return `Efter ${n} kast: ${h} kronor, andel <strong>${pct(h / n)}</strong> (avvikelse ${nf(100 * Math.abs(h / n - 0.5), 2)} procentenheter), men skillnaden i antal är <strong>${dd > 0 ? '+' : ''}${nf(dd, 1)}</strong>. Typisk skillnad ≈ ½·√n = ${nf(0.5 * Math.sqrt(n), 1)}. Dra n uppåt: andelen blir stabilare men antalsskillnaden växer.`;
    },
    quiz: [
      { q: 'Du får krona fem gånger i rad. Vad är chansen för krona i nästa kast?', options: ['50 %', 'Under 50 %', 'Över 50 %'], answer: 0, why: 'Kasten är oberoende; myntet minns inget. Att tro på "nu är det klave på tur" är gamblerns felslut.' },
      { q: 'Vad säger stora talens lag?', options: ['Andelen krona närmar sig 50 % när antalet kast växer', 'Antalet krona och klave blir lika', 'Man vinner till slut om man spelar tillräckligt'], answer: 0, why: 'Det är <i>andelen</i> som konvergerar. Skillnaden i antal växer tvärtom som √n – slumpen jämnar ut sig genom utspädning, inte genom att kompensera.' },
      { q: 'Efter 100 kast är du 10 krona över förväntat. Efter ytterligare 10 000 kast är du i snitt…', options: ['fortfarande ca 10 över, andelen närmar sig ändå 50 %', 'exakt 0 över', 'mycket långt under'], answer: 0, why: 'Slumpen rättar inte till tidigare avvikelse. Den gamla överskottet kvarstår i snitt, men späds ut i andel av de 10 100 kasten.' }]
  };

  (window.TRACKS ||= []).push({ id: 'matlab', name: 'Mattetricks i verkligheten', icon: '🎲', type: 'lab', labs: [cap, tank, birthday, monty, benford, rule72, lln] });
})();
