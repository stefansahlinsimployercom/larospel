// Fysiklabbet: ljus, ljud och värme – 5 interaktiva labb (motor: lab.js)
(function () {
  const stopT = () => clearInterval(window.__fyT);
  // Statiskt labb: rensar ev. gammal timer från ett animerat labb.
  const still = lab => (lab.init = stopT, lab);
  // Animerat labb: lab.step(p) flyttar tiden, därefter ritas om (bara ett labb åt gången).
  const anim = lab => {
    lab.init = p => {
      stopT(); p.ph = 0; if (lab.reset) lab.reset(p);
      window.__fyT = setInterval(() => {
        const cv = document.querySelector('canvas'); if (!cv) { stopT(); return; }
        const c = cv.getContext('2d'); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 640, 260);
        if (lab.step) lab.step(p);
        const t = lab.draw(c, p, 640, 260), i = document.querySelector('.info'); if (i && typeof t === 'string' && i.dataset.s !== t) { i.innerHTML = t; i.dataset.s = t; }
      }, 40);
    };
    return lab;
  };
  const txt = (c, s, x, y, col, f, al) => { c.fillStyle = col || '#222'; c.font = f || '13px sans-serif'; c.textAlign = al || 'left'; c.fillText(s, x, y); };
  const line = (c, x0, y0, x1, y1) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
  const D = Math.PI / 180, C = 343;

  // ---------- 1. Ljusbrytning ----------
  const refr = still({
    id: 'brytning', name: 'Ljusbrytning och totalreflektion', icon: '🌊', blurb: 'Snells lag i gränsytan',
    intro: 'Ljus går långsammare i vatten och glas än i luft, och därför <strong>knäcks strålen</strong> i gränsytan. <strong>Snells lag:</strong> n₁ · sin θ₁ = n₂ · sin θ₂. Vinklarna mäts mot den streckade normalen. Från luft in i ett tätare ämne bryts ljuset <em>mot</em> normalen. Tryck på knappen och låt ljuset gå <em>ut</em> ur materialet: då bryts det bort från normalen, och över den kritiska vinkeln försvinner den brutna strålen – <strong>all ljus reflekteras</strong>.',
    sliders: [{ id: 'a', label: 'Infallsvinkel θ₁ (°)', min: 0, max: 89, step: 1, value: 40 }, { id: 'n', label: 'Materialets brytningsindex n (1,33 vatten, 1,5 glas, 2,42 diamant)', min: 1.1, max: 2.5, step: 0.01, value: 1.33 }],
    reset: 0,
    actions: [{ label: '🔁 Byt håll: luft→material / material→luft', run(p, r) { p.out = !p.out; r(); } }],
    draw(c, p, W, H) {
      const cx = 320, cy = 130, L = 112, n1 = p.out ? p.n : 1, n2 = p.out ? 1 : p.n, t1 = p.a * D, s2 = n1 * Math.sin(t1) / n2, tir = s2 > 1;
      c.fillStyle = 'rgba(255,255,255,0.0)'; c.fillRect(0, 0, W, cy);
      c.fillStyle = 'rgba(80,160,230,' + (0.08 + 0.3 * (n2 - 1) / 1.5) + ')'; c.fillRect(0, cy, W, H - cy);
      c.fillStyle = 'rgba(80,160,230,' + (0.08 + 0.3 * (n1 - 1) / 1.5) + ')'; c.fillRect(0, 0, W, cy);
      c.lineWidth = 2; c.strokeStyle = '#444'; line(c, 0, cy, W, cy);
      c.lineWidth = 1; c.strokeStyle = '#888'; c.setLineDash([5, 4]); line(c, cx, 10, cx, 250); c.setLineDash([]);
      txt(c, (p.out ? 'Material' : 'Luft') + '  n₁ = ' + n1.toFixed(2), 10, 20, '#235', 'bold 13px sans-serif'); txt(c, (p.out ? 'Luft' : 'Material') + '  n₂ = ' + n2.toFixed(2), 10, 250, '#235', 'bold 13px sans-serif');
      // infallande stråle
      c.lineWidth = 3; c.strokeStyle = '#e03030'; line(c, cx - L * Math.sin(t1), cy - L * Math.cos(t1), cx, cy);
      // reflekterad (svag, eller full)
      c.strokeStyle = tir ? '#e03030' : 'rgba(224,48,48,0.28)'; line(c, cx, cy, cx + L * Math.sin(t1), cy - L * Math.cos(t1));
      let t2 = 0;
      if (!tir) { t2 = Math.asin(s2); c.strokeStyle = '#e03030'; line(c, cx, cy, cx + L * Math.sin(t2), cy + L * Math.cos(t2)); }
      c.lineWidth = 1.5; c.strokeStyle = '#e03030';
      c.beginPath(); c.arc(cx, cy, 34, -Math.PI / 2 - t1, -Math.PI / 2); c.stroke(); txt(c, 'θ₁', cx - 34 * Math.sin(t1) / 2 - 22, cy - 40, '#e03030', 'bold 13px sans-serif');
      if (!tir) { c.beginPath(); c.arc(cx, cy, 44, Math.PI / 2 - t2, Math.PI / 2); c.stroke(); txt(c, 'θ₂', cx + 50 * Math.sin(t2 / 2) + 4, cy + 48, '#e03030', 'bold 13px sans-serif'); }
      else txt(c, 'TOTALREFLEKTION', cx + 120, cy + 40, '#d00', 'bold 14px sans-serif');
      const crit = n1 > n2 ? Math.asin(n2 / n1) / D : 0;
      return tir ? `${n1.toFixed(2)} · sin ${p.a}° = ${(n1 * Math.sin(t1)).toFixed(2)} är större än n₂ = ${n2.toFixed(2)} – ingen vinkel θ₂ finns. <strong>Totalreflektion!</strong> Kritiska vinkeln är ${crit.toFixed(1)}° (sin θk = n₂/n₁). Så fungerar optisk fiber.`
        : `sin θ₂ = ${n1.toFixed(2)} · sin ${p.a}° / ${n2.toFixed(2)} = ${s2.toFixed(3)} → <strong>θ₂ = ${(t2 / D).toFixed(1)}°</strong>. ${n2 > n1 ? 'Ljuset går in i ett tätare ämne och bryts mot normalen (θ₂ < θ₁).' : 'Ljuset går ut i ett tunnare ämne och bryts bort från normalen (θ₂ > θ₁).'}${crit ? ' Totalreflektion från ' + crit.toFixed(1) + '°.' : ''} Ljusets fart i materialet: c/n = ${(3 / p.n).toFixed(2)}·10⁸ m/s.`;
    },
    quiz: [
      { q: 'Ljus går från luft in i vatten (n = 1,33). Hur bryts strålen?', options: ['Mot normalen', 'Bort från normalen', 'Den bryts inte'], answer: 0, why: 'Vatten har högre n än luft, så sin θ₂ = sin θ₁ / 1,33 är mindre än sin θ₁: θ₂ < θ₁, alltså mot normalen.' },
      { q: 'När sker totalreflektion?', options: ['När ljuset går från tunnare till tätare ämne', 'När ljuset går från tätare till tunnare ämne med vinkel över den kritiska', 'Alltid vid 45°'], answer: 1, why: 'Bara från högre till lägre n kan sin θ₂ = (n₁/n₂)·sin θ₁ bli större än 1. Då finns ingen bruten stråle och allt ljus reflekteras.' },
      { q: 'Ljus faller vinkelrätt (θ₁ = 0°) mot en glasyta. Vad händer?', options: ['Det bryts 30°', 'Det går rakt igenom utan att knäckas', 'Det reflekteras helt'], answer: 1, why: 'sin 0° = 0 ger sin θ₂ = 0. Längs normalen sker ingen vinkeländring (ljuset byter bara fart).' }]
  });

  // ---------- 2. Lins och fokus ----------
  const lens = still({
    id: 'lins', name: 'Lins, brännvidd och bild', icon: '🔍', blurb: 'Var hamnar bilden?',
    intro: 'En <strong>konvex lins</strong> samlar ljus. Två lätta strålar visar var bilden hamnar: en stråle parallell med axeln går genom brännpunkten F efter linsen, och en stråle genom linsens mitt går rakt. Där de möts sitter bildens topp. <strong>Linsformeln:</strong> 1/f = 1/o + 1/i, och förstoringen är M = −i/o. Dra föremålet från långt håll in mot linsen: bilden växer – och när du kommer innanför brännvidden blir bilden <em>upprätt och virtuell</em> (förstoringsglas).',
    sliders: [{ id: 'f', label: 'Brännvidd f (cm)', min: 4, max: 12, step: 0.5, value: 8 }, { id: 'o', label: 'Föremålets avstånd o från linsen (cm)', min: 3, max: 30, step: 0.5, value: 20 }],
    draw(c, p, W, H) {
      const s = 10, cx = 320, cy = 130, h = 30, f = p.f, o = p.o, xo = cx - o * s, no = Math.abs(o - f) < 1e-6;
      c.lineWidth = 1; c.strokeStyle = '#999'; line(c, 10, cy, 630, cy);
      c.strokeStyle = '#2060d0'; c.fillStyle = 'rgba(120,180,255,0.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx, 25); c.quadraticCurveTo(cx + 18, cy, cx, 235); c.quadraticCurveTo(cx - 18, cy, cx, 25); c.fill(); c.stroke();
      for (const sg of [-1, 1]) { const x = cx + sg * f * s; c.fillStyle = '#444'; c.beginPath(); c.arc(x, cy, 3, 0, 7); c.fill(); txt(c, 'F', x, cy + 16, '#444', '12px sans-serif', 'center'); }
      // föremål
      c.strokeStyle = '#2a9d3f'; c.lineWidth = 3; line(c, xo, cy, xo, cy - h); c.fillStyle = '#2a9d3f'; c.beginPath(); c.moveTo(xo - 5, cy - h + 8); c.lineTo(xo, cy - h - 2); c.lineTo(xo + 5, cy - h + 8); c.fill();
      // strålar
      const s1 = h / (f * s), s2 = h / (o * s), xe = 630; // lutningar (px y per px x)
      c.lineWidth = 1.6; c.strokeStyle = '#e03030'; line(c, xo, cy - h, cx, cy - h); line(c, cx, cy - h, xe, cy - h + s1 * (xe - cx));
      c.strokeStyle = '#e07020'; line(c, xo, cy - h, cx, cy - h + s2 * (cx - xo)); line(c, cx, cy - h + s2 * (cx - xo), xe, cy - h + s2 * (cx - xo) + s2 * (xe - cx));
      let info;
      if (no) info = `o = f = ${f} cm: strålarna går parallellt efter linsen – bilden ligger oändligt långt bort (så här gör en projektor och en lampa med lins).`;
      else {
        const i = o * f / (o - f), M = -i / o, xi = cx + i * s, yi = cy - M * h, virt = i < 0;
        c.lineWidth = 3; if (virt) { c.setLineDash([5, 4]); c.strokeStyle = '#a0a'; line(c, cx, cy - h, xi, yi); line(c, cx, cy - h + s2 * (cx - xo), xi, yi); c.setLineDash([]); }
        if (xi > 12 && xi < 628 && Math.abs(yi - cy) < 125) { c.strokeStyle = virt ? '#a0a' : '#2a9d3f'; if (virt) c.setLineDash([4, 3]); line(c, xi, cy, xi, yi); c.setLineDash([]); c.fillStyle = c.strokeStyle; c.beginPath(); c.arc(xi, yi, 4, 0, 7); c.fill(); }
        info = `1/i = 1/${f} − 1/${o} → <strong>i = ${i.toFixed(1)} cm</strong>${virt ? ' (negativt: virtuell bild på samma sida som föremålet)' : ''}. Förstoring M = −i/o = <strong>${M.toFixed(2)}</strong> → bilden är ${virt ? 'upprätt' : 'upp och ned'} och ${Math.abs(M) > 1.02 ? 'förstorad' : Math.abs(M) < 0.98 ? 'förminskad' : 'lika stor'}. ${virt ? 'Detta är ett förstoringsglas – bilden går inte att fånga på en skärm.' : o > 2 * f ? 'Så fungerar en kamera.' : o > f ? 'Så fungerar en projektor.' : ''}`;
      }
      txt(c, 'o = ' + o + ' cm', xo, 250, '#2a9d3f', 'bold 13px sans-serif', 'center'); txt(c, 'f = ' + f + ' cm', cx, 18, '#2060d0', 'bold 13px sans-serif', 'center');
      return info;
    },
    quiz: [
      { q: 'Föremålet står på avståndet 2f från linsen. Var hamnar bilden och hur stor är den?', options: ['På 2f, lika stor och upp och ned', 'På f, förminskad', 'Oändligt långt bort'], answer: 0, why: '1/i = 1/f − 1/(2f) = 1/(2f), så i = 2f och M = −i/o = −1: lika stor, upp och ned.' },
      { q: 'f = 10 cm och o = 30 cm. Hur långt från linsen ligger bilden?', options: ['7,5 cm', '15 cm', '20 cm'], answer: 1, why: '1/i = 1/10 − 1/30 = 2/30, alltså i = 15 cm. M = −15/30 = −0,5 (förminskad).' },
      { q: 'Vad krävs för att en lins ska fungera som förstoringsglas?', options: ['Föremålet utanför 2f', 'Föremålet innanför brännvidden', 'Föremålet exakt i F'], answer: 1, why: 'Är o < f blir i negativt: strålarna diverger efter linsen och ögat ser en upprätt, förstorad virtuell bild.' }]
  });

  // ---------- 3. Ljudvågor ----------
  let ac;
  const sound = anim({
    id: 'ljud', name: 'Ljudvågor, tonhöjd och svävning', icon: '🔊', blurb: 'Frekvens, våglängd och två toner',
    intro: 'Ljud är tryckvågor i luft. <strong>Frekvensen f</strong> (svängningar per sekund, Hz) bestämmer tonhöjden – högre frekvens, ljusare ton. <strong>Våglängden</strong> är λ = v / f med ljudhastigheten v ≈ 343 m/s. Spelar två nästan lika toner samtidigt <strong>svävar</strong> ljudet: styrkan pulserar |f₂ − f₁| gånger per sekund. Övre diagrammet visar några millisekunder (de två tonerna blå och orange, summan svart); det undre visar en hel sekund där <strong>envelopen</strong> är svävningen. Tryck på knappen för att höra tonerna.',
    sliders: [{ id: 'f', label: 'Ton 1: frekvens f₁ (Hz)', min: 100, max: 1000, step: 10, value: 440 }, { id: 'd', label: 'Ton 2 ligger Δf över ton 1 (Hz)', min: 0, max: 20, step: 1, value: 4 }],
    actions: [{ label: '▶ Spela tonerna (2 s)', run(p, r) {
      try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const g = ac.createGain(); g.gain.value = 0.12; g.connect(ac.destination); const t = ac.currentTime;
        [p.f, p.f + p.d].forEach(fr => { const o = ac.createOscillator(); o.frequency.value = fr; o.connect(g); o.start(t); o.stop(t + 2); }); g.gain.setValueAtTime(0.12, t + 1.9); g.gain.linearRampToValueAtTime(0, t + 2); } catch (e) { }
      r(); } }],
    step(p) { p.ph += 0.00025; },
    draw(c, p, W, H) {
      const f1 = p.f, f2 = p.f + p.d, gx = 20, gw = 600, win = 0.012;
      const wave = (my, A, fn, col, lw) => { c.strokeStyle = col; c.lineWidth = lw; c.beginPath(); for (let i = 0; i <= 150; i++) { const t = p.ph + win * i / 150, y = my - A * fn(t); i ? c.lineTo(gx + gw * i / 150, y) : c.moveTo(gx, y); } c.stroke(); };
      const s1 = t => Math.sin(2 * Math.PI * f1 * t), s2 = t => Math.sin(2 * Math.PI * f2 * t);
      c.strokeStyle = '#ddd'; c.lineWidth = 1; line(c, gx, 55, gx + gw, 55);
      wave(55, 18, s1, '#2060d0', 1.5); wave(55, 18, s2, '#e07020', 1.5); wave(55, 9, t => s1(t) + s2(t), '#111', 2.5);
      txt(c, 'Några ms:  ton 1 (blå), ton 2 (orange), summa (svart)', gx, 14, '#555', '12px sans-serif');
      const my = 175, A = 50; c.strokeStyle = '#ddd'; line(c, gx, my, gx + gw, my);
      c.fillStyle = 'rgba(40,150,70,0.18)'; c.strokeStyle = '#2a9d3f'; c.lineWidth = 2; c.beginPath();
      for (let i = 0; i <= 200; i++) { const t = i / 200, e = Math.abs(Math.cos(Math.PI * p.d * t)); i ? c.lineTo(gx + gw * t, my - A * e) : c.moveTo(gx, my - A * e); }
      for (let i = 200; i >= 0; i--) { const t = i / 200, e = Math.abs(Math.cos(Math.PI * p.d * t)); c.lineTo(gx + gw * t, my + A * e); } c.closePath(); c.fill(); c.stroke();
      txt(c, 'En sekund av summan: omslutningen visar hur ljudstyrkan pulserar', gx, 118, '#555', '12px sans-serif');
      for (let k = 0; k <= 4; k++) txt(c, (k * 0.25).toFixed(2) + ' s', gx + gw * k / 4, 250, '#888', '11px sans-serif', k ? (k === 4 ? 'right' : 'center') : 'left');
      return `Ton 1: f = ${f1} Hz → λ = 343 / ${f1} = <strong>${(C / f1 * 100).toFixed(0)} cm</strong> (period ${(1000 / f1).toFixed(2)} ms). Ton 2: ${f2} Hz → λ = ${(C / f2 * 100).toFixed(0)} cm. ${p.d ? `Svävningsfrekvens |f₂ − f₁| = <strong>${p.d} Hz</strong>: ljudet blir starkare och svagare ${p.d} gånger per sekund.` : 'Lika frekvens: ingen svävning, tonen bara förstärks (konstruktiv interferens).'} (Stämgaffel A = 440 Hz, mellan-C ≈ 262 Hz.)`;
    },
    quiz: [
      { q: 'En ton har frekvensen 686 Hz. Vilken våglängd har ljudet i luft (v = 343 m/s)?', options: ['0,5 m', '2 m', '235 m'], answer: 0, why: 'λ = v / f = 343 / 686 = 0,5 m.' },
      { q: 'Två gitarrsträngar ger 440 Hz och 444 Hz samtidigt. Hur många svävningar hör du per sekund?', options: ['4', '442', '884'], answer: 0, why: 'Svävningsfrekvensen är skillnaden: |444 − 440| = 4 Hz. Det är så man stämmer instrument efter gehör.' },
      { q: 'Du dubblar frekvensen på en ton. Vad händer med tonhöjd och våglängd?', options: ['Tonen blir en oktav högre och våglängden halveras', 'Tonen blir lägre och våglängden dubblas', 'Bara volymen ändras'], answer: 0, why: 'Dubbel frekvens är en oktav upp. Ljudhastigheten är samma, så λ = v/f halveras.' }]
  });

  // ---------- 4. Dopplereffekten ----------
  const dop = anim({
    id: 'doppler', name: 'Dopplereffekten', icon: '🚑', blurb: 'Rörlig ljudkälla, högre ton framför',
    intro: 'Källan skickar ut en vågfront i taget – varje front expanderar som en cirkel från platsen där den skickades. Eftersom källan hinner före sin egen våg <strong>trycks fronterna ihop framför</strong> (kortare våglängd, högre ton) och <strong>glesas ut bakom</strong> (längre våglängd, lägre ton). Du hör: <strong>f′ = f · v<sub>ljud</sub> / (v<sub>ljud</sub> ∓ v<sub>källa</sub>)</strong>, minus framför och plus bakom. (Animationen går i förenklad takt.)',
    sliders: [{ id: 'v', label: 'Källans hastighet (m/s; 30 m/s = 108 km/h)', min: 0, max: 300, step: 5, value: 120 }, { id: 'f', label: 'Källans frekvens f (Hz)', min: 100, max: 1000, step: 10, value: 500 }],
    reset(p) { p.x = 130; p.t = 0; p.e = []; p.n = 0; },
    step(p) { const sp = 3, vs = p.v / C * sp; p.t++; p.x += vs; if (p.t % 12 === 1) p.e.push(p.x, p.t); while (p.e.length && (p.t - p.e[1]) * sp > 560) p.e.splice(0, 2); if (p.x > 380) { p.x = 130; p.e.length = 0; } },
    draw(c, p, W, H) {
      const sp = 3, cy = 130, ff = p.f * C / (C - p.v), fb = p.f * C / (C + p.v);
      c.lineWidth = 1.6;
      for (let k = 0; k < p.e.length; k += 2) { const r = (p.t - p.e[k + 1]) * sp, a = Math.max(0.15, 1 - r / 560); c.strokeStyle = `rgba(32,96,208,${a})`; c.beginPath(); c.arc(p.e[k], cy, r, 0, 7); c.stroke(); }
      c.fillStyle = '#e03030'; c.beginPath(); c.arc(p.x, cy, 7, 0, 7); c.fill();
      c.strokeStyle = '#e03030'; c.lineWidth = 2; line(c, p.x + 12, cy, p.x + 12 + 40 * p.v / 300, cy); if (p.v) { line(c, p.x + 12 + 40 * p.v / 300, cy, p.x + 6 + 40 * p.v / 300, cy - 4); line(c, p.x + 12 + 40 * p.v / 300, cy, p.x + 6 + 40 * p.v / 300, cy + 4); }
      c.fillStyle = '#fff'; c.fillRect(0, 205, W, 55); c.fillRect(0, 0, W, 22);
      txt(c, 'Lyssnare bakom: ' + fb.toFixed(0) + ' Hz', 10, 232, '#c04010', 'bold 14px sans-serif'); txt(c, 'Lyssnare framför: ' + ff.toFixed(0) + ' Hz', 630, 232, '#2060d0', 'bold 14px sans-serif', 'right');
      txt(c, 'Källan sänder ' + p.f + ' Hz', 320, 250, '#555', '12px sans-serif', 'center'); txt(c, p.v ? 'Mach ' + (p.v / C).toFixed(2) : 'Står stilla: fronterna är koncentriska cirklar', 320, 16, '#555', '12px sans-serif', 'center');
      return `Framför: f′ = ${p.f} · 343 / (343 − ${p.v}) = <strong>${ff.toFixed(0)} Hz</strong> (${p.v ? '+' + (100 * (ff / p.f - 1)).toFixed(0) + ' %' : 'ingen skillnad'}). Bakom: f′ = ${p.f} · 343 / (343 + ${p.v}) = <strong>${fb.toFixed(0)} Hz</strong> (${p.v ? (100 * (fb / p.f - 1)).toFixed(0) + ' %' : 'ingen skillnad'}). Källan <em>sänder</em> hela tiden ${p.f} Hz – det är lyssnaren som uppfattar olika frekvens.`;
    },
    quiz: [
      { q: 'En ambulans kommer mot dig. Hur låter sirenen jämfört med när den står still?', options: ['Högre ton', 'Lägre ton', 'Samma ton'], answer: 0, why: 'Vågfronterna trycks ihop framför källan: kortare våglängd och därmed högre frekvens, f′ = f · v/(v − vk).' },
      { q: 'En källa på 440 Hz kommer mot dig med halva ljudhastigheten (171,5 m/s). Vilken frekvens hör du?', options: ['660 Hz', '880 Hz', '220 Hz'], answer: 1, why: 'f′ = 440 · 343 / (343 − 171,5) = 440 · 2 = 880 Hz – en hel oktav högre.' },
      { q: 'Ambulansen passerar och åker bort. Vad händer med tonen du hör?', options: ['Den hoppar till en lägre ton', 'Den blir högre', 'Den ändras inte'], answer: 0, why: 'Bakom källan glesas fronterna ut: f′ = f · v/(v + vk) är lägre än f. Därför "dyker" tonen när bilen passerar.' }]
  });

  // ---------- 5. Värmetransport ----------
  const heat = still({
    id: 'varme', name: 'Värmetransport och avsvalning', icon: '☕', blurb: 'Ledning, konvektion, strålning och Newtons lag',
    intro: 'Värme flyttar sig på tre sätt: <strong>ledning</strong> (energi vandrar från atom till atom i fast material), <strong>konvektion</strong> (varm vätska eller gas strömmar iväg) och <strong>strålning</strong> (infraröd strålning – kräver ingen materia). Newtons avsvalningslag: ju större temperaturskillnad mot omgivningen, desto snabbare svalnar kroppen, <strong>T(t) = T<sub>om</sub> + (T₀ − T<sub>om</sub>) · e<sup>−t/τ</sup></strong>. Isolering gör τ längre. Kurvan visar en kopp (den grå streckade kurvan är samma kopp utan isolering).',
    sliders: [{ id: 'T0', label: 'Starttemperatur T₀ (°C)', min: 40, max: 100, step: 5, value: 90 }, { id: 'ins', label: 'Isolering (1 = ingen, 5 = termos)', min: 1, max: 5, step: 0.5, value: 1 }, { id: 'Tm', label: 'Omgivningens temperatur (°C)', min: -10, max: 25, step: 1, value: 20 }],
    draw(c, p, W, H) {
      const gx = 55, gy = 15, gw = 380, gh = 200, tmax = 120, lo = -10, hi = 100, tau = 10 * p.ins;
      const X = t => gx + t / tmax * gw, Y = T => gy + gh - (T - lo) / (hi - lo) * gh, T = (t, tt) => p.Tm + (p.T0 - p.Tm) * Math.exp(-t / tt);
      c.strokeStyle = '#444'; c.lineWidth = 2; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx, gy + gh); c.lineTo(gx + gw, gy + gh); c.stroke();
      c.lineWidth = 1; c.strokeStyle = '#eee'; for (let v = 0; v <= 100; v += 20) { line(c, gx, Y(v), gx + gw, Y(v)); txt(c, v + '°', gx - 6, Y(v) + 4, '#444', '11px sans-serif', 'right'); }
      for (let t = 0; t <= tmax; t += 30) txt(c, t + ' min', X(t), gy + gh + 17, '#444', '11px sans-serif', 'center');
      c.strokeStyle = '#2a9d3f'; c.setLineDash([6, 4]); c.lineWidth = 1.5; line(c, gx, Y(p.Tm), gx + gw, Y(p.Tm)); c.setLineDash([]); txt(c, 'rumstemp', gx + gw - 2, Y(p.Tm) - 5, '#2a9d3f', '11px sans-serif', 'right');
      const curve = (tt, col, lw, dash) => { c.strokeStyle = col; c.lineWidth = lw; c.setLineDash(dash); c.beginPath(); for (let i = 0; i <= 60; i++) { const t = tmax * i / 60; i ? c.lineTo(X(t), Y(T(t, tt))) : c.moveTo(X(t), Y(T(t, tt))); } c.stroke(); c.setLineDash([]); };
      if (p.ins > 1) curve(10, '#aaa', 1.5, [5, 4]); curve(tau, '#e03030', 3, []);
      const t60 = p.T0 > 60 ? tau * Math.log((p.T0 - p.Tm) / (60 - p.Tm)) : 0;
      if (t60 > 0 && t60 < tmax) { c.fillStyle = '#e03030'; c.beginPath(); c.arc(X(t60), Y(60), 5, 0, 7); c.fill(); txt(c, '60° efter ' + t60.toFixed(0) + ' min', X(t60) + 8, Y(60) - 8, '#e03030', 'bold 12px sans-serif'); }
      // tre transportsätt
      const bx = 470; c.strokeStyle = '#c04010'; c.lineWidth = 2;
      txt(c, 'Ledning', bx, 40, '#222', 'bold 13px sans-serif'); c.beginPath(); c.moveTo(bx, 62); for (let i = 1; i <= 8; i++) c.lineTo(bx + i * 8, 62 + (i % 2 ? -8 : 8)); c.stroke(); txt(c, 'fast material', bx + 80, 66, '#666', '11px sans-serif');
      txt(c, 'Konvektion', bx, 105, '#222', 'bold 13px sans-serif'); c.beginPath(); c.arc(bx + 22, 128, 14, 0.5 * Math.PI, 2.2 * Math.PI); c.stroke(); c.beginPath(); c.moveTo(bx + 36, 124); c.lineTo(bx + 36, 114); c.lineTo(bx + 42, 122); c.stroke(); txt(c, 'vätska / gas strömmar', bx + 52, 132, '#666', '11px sans-serif');
      txt(c, 'Strålning', bx, 175, '#222', 'bold 13px sans-serif'); c.beginPath(); for (let i = 0; i <= 48; i++) { const x = bx + i, y = 195 + 7 * Math.sin(i * 0.5); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); txt(c, 'IR, kräver ingen materia', bx + 56, 199, '#666', '11px sans-serif');
      const half = tau * Math.LN2;
      return `τ = 10 min · ${p.ins} = <strong>${tau.toFixed(0)} min</strong>. Temperaturskillnaden mot omgivningen halveras var <strong>${half.toFixed(1)} min</strong> (τ · ln 2). Efter 30 min: <strong>${T(30, tau).toFixed(0)} °C</strong>${p.ins > 1 ? ` (utan isolering ${T(30, 10).toFixed(0)} °C)` : ''}. ${t60 > 0 ? 'Når 60° efter ' + t60.toFixed(0) + ' min.' : 'Startar redan under 60°.'} Kurvan planar ut mot ${p.Tm} °C – kroppen kan aldrig bli kallare än omgivningen.`;
    },
    quiz: [
      { q: 'Hur når solens värme oss genom rymden?', options: ['Ledning', 'Konvektion', 'Strålning'], answer: 2, why: 'Rymden är nästan tom, så varken ledning eller konvektion (kräver materia) fungerar. Solen sänder ut elektromagnetisk strålning som värmer jorden.' },
      { q: 'Varm kaffe svalnar. När sker avsvalningen som snabbast?', options: ['I början, när skillnaden mot rummet är störst', 'Likformigt hela tiden', 'I slutet'], answer: 0, why: 'Newtons lag: värmeförlusten är proportionell mot temperaturskillnaden. Skillnaden är störst först, så kurvan är brantast där.' },
      { q: 'Du dubblar isoleringen så att τ dubbleras. Vad händer?', options: ['Koppen kan bli kallare än rummet', 'Koppen svalnar långsammare men går ändå mot rumstemperatur', 'Koppen slutar svalna'], answer: 1, why: 'Isolering ändrar bara hastigheten (längre τ). Slutläget är alltid omgivningens temperatur.' }]
  });

  (window.TRACKS ||= []).push({ id: 'fylab', name: 'Fysiklabbet', icon: '🔭', type: 'lab', labs: [refr, lens, sound, dop, heat] });
})();
