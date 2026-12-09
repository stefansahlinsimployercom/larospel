// Elektroniklabbet: 5 interaktiva labb (motor: lab.js)
(function () {
  // Gemensam animationsklocka: lab.step(p) flyttar tiden, därefter ritas om (bara ett labb åt gången).
  const anim = lab => {
    lab.init = p => {
      clearInterval(window.__elT); p.ph = 0; if (lab.reset) lab.reset(p);
      window.__elT = setInterval(() => {
        const cv = document.querySelector('canvas'); if (!cv) { clearInterval(window.__elT); return; }
        const c = cv.getContext('2d'); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 640, 260);
        if (lab.step) lab.step(p);
        const t = lab.draw(c, p, 640, 260), i = document.querySelector('.info'); if (i && typeof t === 'string') i.innerHTML = t;
      }, 40);
    };
    return lab;
  };
  const fI = I => I < 1 ? (I * 1000).toFixed(1) + ' mA' : I.toFixed(2) + ' A';
  const fT = s => s < 1 ? (s * 1000).toPrecision(3) + ' ms' : s.toPrecision(3) + ' s';
  const txt = (c, s, x, y, col, f, al) => { c.fillStyle = col || '#222'; c.font = f || '14px sans-serif'; c.textAlign = al || 'left'; c.fillText(s, x, y); };

  const ohm = anim({
    id: 'ohm', name: 'Ohms lag: ström i en krets', icon: '💡', blurb: 'U, R och I hänger ihop',
    intro: 'Batteriet pressar runt laddning genom motståndet och lampan. <strong>Ohms lag:</strong> I = U / R. Prickarna visar strömmen – ju fler och snabbare, desto större ström. Effekten (värmen) är P = U · I.',
    sliders: [{ id: 'U', label: 'Spänning U (V)', min: 1, max: 12, step: 1, value: 6 }, { id: 'R', label: 'Resistans R (Ω)', min: 10, max: 1000, step: 10, value: 200 }],
    step(p) { p.ph = (p.ph + 0.003 + 0.02 * Math.sqrt(p.U / p.R)) % 1; },
    draw(c, p, W, H) {
      const I = p.U / p.R, P = p.U * I, x0 = 90, y0 = 50, x1 = 550, y1 = 210, w = x1 - x0, h = y1 - y0, per = 2 * (w + h);
      c.lineWidth = 2; c.strokeStyle = '#444'; c.strokeRect(x0, y0, w, h);
      c.fillStyle = '#fff'; c.fillRect(x0 - 16, 105, 32, 50); c.fillRect(270, y0 - 12, 100, 24); c.fillRect(x1 - 30, 100, 60, 60);
      c.strokeStyle = '#444'; c.beginPath(); c.moveTo(x0 - 16, 118); c.lineTo(x0 + 16, 118); c.moveTo(x0 - 8, 134); c.lineTo(x0 + 8, 134); c.stroke();
      c.lineWidth = 4; c.beginPath(); c.moveTo(x0 - 8, 134); c.lineTo(x0 + 8, 134); c.stroke(); c.lineWidth = 2;
      txt(c, '+', x0 + 22, 122); txt(c, 'Batteri ' + p.U + ' V', x0 - 80, 100);
      c.strokeRect(270, y0 - 10, 100, 20); txt(c, 'R = ' + p.R + ' Ω', 320, y0 - 16, '#222', '13px sans-serif', 'center');
      const a = Math.min(1, Math.sqrt(P / 14) * 1.1 + 0.03);
      c.beginPath(); c.arc(x1, 130, 24, 0, 7); c.fillStyle = `rgba(255,210,40,${a})`; c.fill(); c.stroke();
      c.beginPath(); c.moveTo(x1 - 17, 113); c.lineTo(x1 + 17, 147); c.moveTo(x1 + 17, 113); c.lineTo(x1 - 17, 147); c.stroke();
      txt(c, 'Lampa', x1, 175, '#222', '13px sans-serif', 'center');
      const n = 24; c.fillStyle = '#2060d0';
      for (let i = 0; i < n; i++) { let d = ((i / n + p.ph) % 1) * per, x, y; if (d < w) { x = x0 + d; y = y0; } else if (d < w + h) { x = x1; y = y0 + d - w; } else if (d < 2 * w + h) { x = x1 - (d - w - h); y = y1; } else { x = x0; y = y1 - (d - 2 * w - h); } c.beginPath(); c.arc(x, y, 3.5, 0, 7); c.fill(); }
      txt(c, 'I = U / R = ' + fI(I), 320, 120, '#2060d0', 'bold 16px sans-serif', 'center'); txt(c, 'P = U · I = ' + P.toFixed(P < 1 ? 3 : 1) + ' W', 320, 145, '#c04010', 'bold 16px sans-serif', 'center');
      return `I = ${p.U} V / ${p.R} Ω = <strong>${fI(I)}</strong> · P = ${p.U} V · ${fI(I)} = <strong>${P.toFixed(2)} W</strong>. Dubblar du R halveras strömmen; dubblar du U dubblas strömmen (och effekten blir 4 gånger så stor).`;
    },
    quiz: [
      { q: 'Du dubblar resistansen men behåller spänningen. Vad händer med strömmen?', options: ['Den dubblas', 'Den halveras', 'Den är oförändrad'], answer: 1, why: 'I = U / R: större R ger proportionellt mindre ström.' },
      { q: 'Du dubblar spänningen vid samma resistans. Hur mycket större blir effekten P = U · I?', options: ['2 gånger', '4 gånger', '8 gånger'], answer: 1, why: 'Både U och I (= U/R) dubblas, så P = U²/R blir 4 gånger så stor.' },
      { q: 'En lampa på 12 V drar 0,5 A. Vilken effekt har den?', options: ['6 W', '24 W', '0,04 W'], answer: 0, why: 'P = U · I = 12 V · 0,5 A = 6 W.' }]
  });

  const stop = lab => (lab.init = () => clearInterval(window.__elT), lab);
  const sd = stop({
    id: 'spanningsdelare', name: 'Spänningsdelare', icon: '🎚️', blurb: 'Två motstånd delar spänningen',
    intro: 'Två motstånd i serie delar upp spänningen: <strong>Uut = Uin · R2 / (R1 + R2)</strong>. Samma ström går genom båda, så det större motståndet får största spänningsfallet. En <strong>potentiometer</strong> är precis detta: glidkontakten flyttar delningspunkten. Byter du R2 mot en <strong>ljussensor (LDR)</strong> – vars motstånd sjunker i ljus – ändras Uut med ljuset.',
    sliders: [{ id: 'U', label: 'Inspänning Uin (V)', min: 1, max: 12, step: 0.5, value: 9 }, { id: 'R1', label: 'R1 (kΩ)', min: 1, max: 100, step: 1, value: 10 }, { id: 'R2', label: 'R2 (kΩ) – tänk: ljussensor eller potentiometer', min: 1, max: 100, step: 1, value: 30 }],
    draw(c, p, W, H) {
      const t = p.R1 + p.R2, uo = p.U * p.R2 / t, top = 40, bot = 220, hh = bot - top, h1 = hh * p.R1 / t, mid = top + h1, x = 140;
      c.lineWidth = 2; c.strokeStyle = '#444'; c.fillStyle = '#fde8c8';
      c.beginPath(); c.moveTo(x, 20); c.lineTo(x, top); c.stroke(); c.beginPath(); c.moveTo(x, bot); c.lineTo(x, 245); c.stroke();
      c.fillRect(x - 22, top, 44, h1); c.strokeRect(x - 22, top, 44, h1); c.fillStyle = '#d4ecd0'; c.fillRect(x - 22, mid, 44, bot - mid); c.strokeRect(x - 22, mid, 44, bot - mid);
      txt(c, 'R1 ' + p.R1 + ' kΩ', x + 30, top + h1 / 2 + 5); txt(c, 'R2 ' + p.R2 + ' kΩ', x + 30, mid + (bot - mid) / 2 + 5);
      txt(c, 'Uin = ' + p.U + ' V', x - 28, 18, '#222', '14px sans-serif', 'right'); txt(c, '0 V (jord)', x - 28, 250, '#222', '14px sans-serif', 'right');
      c.strokeStyle = '#2a9d3f'; c.beginPath(); c.moveTo(x, mid); c.lineTo(x - 70, mid); c.stroke(); c.beginPath(); c.arc(x - 70, mid, 4, 0, 7); c.fillStyle = '#2a9d3f'; c.fill();
      txt(c, 'Uut = ' + uo.toFixed(2) + ' V', x - 78, mid - 6, '#2a9d3f', 'bold 14px sans-serif', 'right');
      const bx = 430, bw = 60; c.fillStyle = '#e4e4e4'; c.fillRect(bx, top, bw, hh); c.fillStyle = '#2a9d3f'; c.fillRect(bx, bot - hh * uo / p.U, bw, hh * uo / p.U); c.strokeStyle = '#444'; c.strokeRect(bx, top, bw, hh);
      txt(c, 'Uin', bx + bw + 8, top + 10); txt(c, 'Uut = ' + (100 * uo / p.U).toFixed(0) + ' % av Uin', bx + bw / 2, 250, '#222', '13px sans-serif', 'center');
      return `Uut = ${p.U} · ${p.R2} / (${p.R1} + ${p.R2}) = <strong>${uo.toFixed(2)} V</strong> · ström I = ${p.U} V / ${t} kΩ = ${(p.U / t).toFixed(3)} mA. ${p.R1 === p.R2 ? 'Lika motstånd ger exakt halva spänningen.' : p.R2 > p.R1 ? 'R2 är störst och tar största delen av spänningen.' : 'R1 är störst och tar största delen – Uut blir låg.'}`;
    },
    quiz: [
      { q: 'R1 = R2 och Uin = 10 V. Vad blir Uut?', options: ['10 V', '5 V', '2 V'], answer: 1, why: 'Uut = 10 · R / (R + R) = 5 V – exakt hälften.' },
      { q: 'Du gör R2 mycket större än R1. Vad händer med Uut?', options: ['Den närmar sig Uin', 'Den närmar sig 0 V', 'Den blir negativ'], answer: 0, why: 'Nästan hela spänningen faller över det största motståndet, och Uut mäts över R2.' },
      { q: 'En ljussensors motstånd sjunker i ljus. Den sitter som R2. Vad händer med Uut när det blir ljust?', options: ['Den sjunker', 'Den stiger', 'Den är oförändrad'], answer: 0, why: 'Mindre R2 ger mindre andel av spänningen, så Uut sjunker. Byter du plats på R1 och sensorn blir det tvärtom.' }]
  });

  const led = stop({
    id: 'led', name: 'Varför behöver en LED ett motstånd?', icon: '🔴', blurb: 'Strömbegränsning och brända lysdioder',
    intro: 'En LED har nästan konstant spänningsfall (här en röd: <strong>2,0 V</strong>) och kan inte själv begränsa strömmen. Utan motstånd skenar strömmen. Motståndet tar resten: <strong>R = (Ucc − Uled) / I</strong>. Vanlig LED tål ca <strong>20 mA</strong>.',
    sliders: [{ id: 'U', label: 'Matningsspänning Ucc (V)', min: 3, max: 12, step: 0.5, value: 5 }, { id: 'R', label: 'Motstånd R (Ω)', min: 10, max: 1000, step: 10, value: 220 }],
    draw(c, p, W, H) {
      const UL = 2, I = (p.U - UL) / p.R, mA = I * 1000, burnt = mA > 40, over = mA > 20, rmin = (p.U - UL) / 0.02;
      c.lineWidth = 2; c.strokeStyle = '#444'; c.strokeRect(40, 50, 240, 150); c.fillStyle = '#fff'; c.fillRect(120, 38, 80, 24); c.fillRect(24, 100, 32, 50); c.fillRect(264, 90, 32, 70);
      c.strokeRect(120, 40, 80, 20); txt(c, 'R = ' + p.R + ' Ω', 160, 32, '#222', '13px sans-serif', 'center');
      c.beginPath(); c.moveTo(24, 112); c.lineTo(56, 112); c.moveTo(32, 128); c.lineTo(48, 128); c.stroke(); txt(c, p.U + ' V', 70, 125);
      c.beginPath(); c.moveTo(264, 95); c.lineTo(296, 95); c.lineTo(280, 125); c.closePath(); c.stroke(); c.beginPath(); c.moveTo(264, 128); c.lineTo(296, 128); c.stroke();
      txt(c, 'LED', 280, 150, '#222', '13px sans-serif', 'center');
      const cx = 450, cy = 90, r = 42, k = Math.min(1, mA / 20);
      if (!burnt) { const g = c.createRadialGradient(cx, cy, 4, cx, cy, r * (1 + k * 0.8)); g.addColorStop(0, `rgba(255,${over ? 160 : 70},${over ? 80 : 70},${0.15 + 0.85 * k})`); g.addColorStop(1, 'rgba(255,60,60,0)'); c.fillStyle = g; c.beginPath(); c.arc(cx, cy, r * (1 + k * 0.8), 0, 7); c.fill(); }
      c.beginPath(); c.arc(cx, cy, r * 0.6, 0, 7); c.fillStyle = burnt ? '#222' : `rgba(${over ? '255,200,120' : '230,40,40'},${0.35 + 0.65 * k})`; c.fill(); c.strokeStyle = over ? '#d00' : '#444'; c.stroke();
      if (burnt) txt(c, '✕', cx, cy + 8, '#f66', 'bold 22px sans-serif', 'center');
      const bx = 340, bw = 260, by = 200, sc = bw / 60; c.fillStyle = '#e4e4e4'; c.fillRect(bx, by, bw, 18); c.fillStyle = burnt ? '#222' : over ? '#e03030' : '#2a9d3f'; c.fillRect(bx, by, Math.min(bw, mA * sc), 18);
      c.strokeStyle = '#d00'; c.setLineDash([4, 3]); c.beginPath(); c.moveTo(bx + 20 * sc, by - 6); c.lineTo(bx + 20 * sc, by + 24); c.stroke(); c.setLineDash([]);
      txt(c, '20 mA', bx + 20 * sc, by + 38, '#d00', '12px sans-serif', 'center'); txt(c, 'I = ' + mA.toFixed(1) + ' mA', bx, by - 12, '#222', 'bold 14px sans-serif');
      txt(c, burnt ? 'LED:n brinner!' : over ? 'För hög ström – kort livslängd' : 'Säker ström', cx, 160, burnt || over ? '#d00' : '#2a9d3f', 'bold 14px sans-serif', 'center');
      return `I = (${p.U} V − ${UL} V) / ${p.R} Ω = <strong>${mA.toFixed(1)} mA</strong>. För max 20 mA krävs R ≥ (${p.U} − ${UL}) / 0,020 = <strong>${rmin.toFixed(0)} Ω</strong>. ${burnt ? '<span style="color:#d00"><strong>LED:n har brunnit!</strong> Över ca 40 mA förstörs den på sekunder.</span>' : over ? '<span style="color:#d00">Över 20 mA – ökar du R igen blir det säkert.</span>' : 'Under 20 mA – LED:n lever länge.'}`;
    },
    quiz: [
      { q: 'Ucc = 5 V, LED 2 V, vi vill ha 20 mA. Vilket motstånd behövs?', options: ['150 Ω', '15 Ω', '1500 Ω'], answer: 0, why: 'R = (5 − 2) V / 0,020 A = 150 Ω (i praktiken väljs t.ex. 180 eller 220 Ω).' },
      { q: 'Varför går en LED sönder utan motstånd?', options: ['Den får för låg spänning', 'Strömmen blir inte begränsad och skenar', 'Motståndet behövs för att få ljus'], answer: 1, why: 'När LED:n väl leder sjunker dess motstånd och strömmen styrs bara av matningen – inget bromsar. Motståndet sätter strömmen.' },
      { q: 'Du höjer Ucc från 5 V till 9 V men behåller motståndet. Vad händer med strömmen?', options: ['Den blir större', 'Den blir mindre', 'Den ändras inte'], answer: 0, why: 'Mer spänning över motståndet ((Ucc − 2 V)/R) ger större ström – du kan behöva ett större motstånd.' }]
  });

  const cap = anim({
    id: 'kondensator', name: 'Kondensatorn: laddar och laddar ur', icon: '🔋', blurb: 'RC-krets och tidskonstant',
    intro: 'En kondensator lagrar laddning. Genom ett motstånd går laddningen inte på ögonblicket: tidskonstanten är <strong>τ = R · C</strong>. Vid laddning följer spänningen <strong>U(t) = U0 · (1 − e<sup>−t/τ</sup>)</strong>. Efter en τ har den nått <strong>63 %</strong>, efter 5τ nästan fulladdad. (Animationen går i fast takt oavsett τ – läs tiderna nedan.)',
    sliders: [{ id: 'R', label: 'Motstånd R (kΩ)', min: 1, max: 100, step: 1, value: 10 }, { id: 'C', label: 'Kapacitans C (µF)', min: 1, max: 1000, step: 1, value: 100 }],
    reset(p) { p.v0 = 0; p.tg = 0; p.tt = 9; p.run = false; },
    actions: [
      { label: '⚡ Ladda', run(p, r) { p.v0 = p.cur || 0; p.tg = 5; p.tt = 0; p.run = true; r(); } },
      { label: '↯ Ladda ur', run(p, r) { p.v0 = p.cur || 0; p.tg = 0; p.tt = 0; p.run = true; r(); } }],
    step(p) { if (p.run) { p.tt += 0.04; if (p.tt >= 5.5) p.run = false; } },
    draw(c, p, W, H) {
      const tau = p.R * 1e3 * p.C * 1e-6, U0 = 5, f = t => p.tg + (p.v0 - p.tg) * Math.exp(-t), tt = Math.min(p.tt, 6), cur = f(tt);
      p.cur = cur; const gx = 60, gy = 20, gw = 540, gh = 190, X = t => gx + t / 6 * gw, Y = v => gy + gh - v / U0 * gh;
      c.strokeStyle = '#444'; c.lineWidth = 2; c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx, gy + gh); c.lineTo(gx + gw, gy + gh); c.stroke();
      for (let i = 1; i <= 6; i++) { c.beginPath(); c.moveTo(X(i), gy + gh); c.lineTo(X(i), gy + gh + 5); c.stroke(); txt(c, i + 'τ', X(i), gy + gh + 20, '#444', '12px sans-serif', 'center'); }
      txt(c, '5 V', gx - 6, Y(5) + 4, '#444', '12px sans-serif', 'right'); txt(c, '0', gx - 6, Y(0) + 4, '#444', '12px sans-serif', 'right');
      const lv = p.v0 + (p.tg - p.v0) * 0.632; c.strokeStyle = '#bbb'; c.setLineDash([5, 4]); c.lineWidth = 1; c.beginPath(); c.moveTo(gx, Y(lv)); c.lineTo(X(1), Y(lv)); c.lineTo(X(1), gy + gh); c.stroke(); c.setLineDash([]);
      txt(c, '63 % av vägen vid τ', X(1) + 6, Y(lv) - 6, '#888', '12px sans-serif');
      c.strokeStyle = '#2060d0'; c.lineWidth = 3; c.beginPath(); for (let i = 0; i <= 120; i++) { const t = tt * i / 120; i ? c.lineTo(X(t), Y(f(t))) : c.moveTo(X(t), Y(f(t))); } c.stroke();
      c.fillStyle = '#e03030'; c.beginPath(); c.arc(X(tt), Y(cur), 6, 0, 7); c.fill();
      txt(c, 'U = ' + cur.toFixed(2) + ' V', X(tt) + 10, Y(cur) - 8, '#e03030', 'bold 14px sans-serif');
      return `τ = R · C = ${p.R} kΩ · ${p.C} µF = <strong>${fT(tau)}</strong> · tid sedan start ${fT(tt * tau)} (${tt.toFixed(1)}τ) · U = ${cur.toFixed(2)} V (${(100 * cur / U0).toFixed(0)} % av 5 V). ${tt < 0.5 && p.run ? '' : p.tt >= 9 ? 'Tryck <strong>Ladda</strong> för att starta.' : ''}`;
    },
    quiz: [
      { q: 'R = 10 kΩ och C = 100 µF. Hur stor är tidskonstanten τ?', options: ['1 s', '10 ms', '1000 s'], answer: 0, why: 'τ = R · C = 10 000 Ω · 0,0001 F = 1 s. Efter 1 s har kondensatorn laddats till 63 %.' },
      { q: 'Du dubblar C. Vad händer med laddningstiden?', options: ['Den halveras', 'Den dubblas', 'Den är oförändrad'], answer: 1, why: 'Större C ska fyllas med mer laddning genom samma motstånd; τ = RC dubblas.' },
      { q: 'Hur mycket av slutspänningen har kondensatorn efter 5τ?', options: ['63 %', '90 %', 'Över 99 %'], answer: 2, why: '1 − e⁻⁵ ≈ 99,3 %. Efter 5τ räknar man kondensatorn som fulladdad.' }]
  });

  const ac = anim({
    id: 'vaxelstrom', name: 'Växelström och transformator', icon: '🔌', blurb: 'Sinusspänning och varvtal',
    intro: 'Vägguttaget ger <strong>växelspänning</strong>: spänningen svänger som en sinus (verkligen 50 Hz, här skalad till 1–10 Hz så att du hinner se den). En <strong>transformator</strong> kopplar ihop två spolar via ett magnetfält: <strong>Uut = Uin · N2 / N1</strong>. Fler varv på sekundären ger högre spänning, färre ger lägre – en mobilladdare använder cirka 46 gånger färre varv.',
    sliders: [{ id: 'f', label: 'Frekvens (Hz, skalad)', min: 1, max: 10, step: 1, value: 3 }, { id: 'A', label: 'Toppspänning in Û (V) – 325 V ≈ 230 V i uttaget', min: 10, max: 325, step: 5, value: 325 }, { id: 'N1', label: 'Varv primär N1', min: 100, max: 2000, step: 50, value: 1150 }, { id: 'N2', label: 'Varv sekundär N2', min: 5, max: 200, step: 5, value: 25 }],
    step(p) { p.ph += 0.04; },
    draw(c, p, W, H) {
      const k = p.N2 / p.N1, Ao = p.A * k, rms = p.A / Math.SQRT2, rmso = rms * k, gx = 20, gw = 380, S = 50 / 325;
      const wave = (my, A, col, lab) => { c.strokeStyle = '#ddd'; c.lineWidth = 1; c.beginPath(); c.moveTo(gx, my); c.lineTo(gx + gw, my); c.stroke(); c.strokeStyle = col; c.lineWidth = 3; c.beginPath();
        for (let i = 0; i <= 200; i++) { const t = i / 200, y = my - A * S * Math.sin(2 * Math.PI * (p.f * t - p.ph * p.f / 6)); i ? c.lineTo(gx + t * gw, y) : c.moveTo(gx + t * gw, y); } c.stroke(); txt(c, lab, gx + 2, my - 52, col, 'bold 13px sans-serif'); };
      wave(70, p.A, '#2060d0', 'Primär: Û = ' + p.A + ' V'); wave(190, Ao, '#e07020', 'Sekundär: Û = ' + Ao.toFixed(1) + ' V');
      txt(c, '1 sekund →  ' + p.f + ' svängning' + (p.f > 1 ? 'ar' : ''), gx + gw, 253, '#888', '12px sans-serif', 'right');
      const tx = 430; c.lineWidth = 2; c.strokeStyle = '#555'; c.strokeRect(tx + 60, 50, 24, 150); c.fillStyle = '#ccc'; c.fillRect(tx + 60, 50, 24, 150);
      const coil = (x, n, col) => { c.strokeStyle = col; c.lineWidth = 3; const m = Math.max(2, Math.min(12, Math.round(n / 100 + 2))); for (let i = 0; i < m; i++) { const y = 62 + i * (126 / m); c.beginPath(); c.arc(x, y + 63 / m, 63 / m, -Math.PI / 2, Math.PI / 2, x < tx + 70); c.stroke(); } };
      coil(tx + 52, p.N1, '#2060d0'); coil(tx + 92, p.N2 * 8, '#e07020');
      txt(c, 'N1 = ' + p.N1, tx + 20, 215, '#2060d0', '13px sans-serif', 'center'); txt(c, 'N2 = ' + p.N2, tx + 120, 215, '#e07020', '13px sans-serif', 'center');
      txt(c, 'Järnkärna', tx + 72, 40, '#666', '12px sans-serif', 'center');
      return `Effektivvärde in: ${p.A} V / √2 = <strong>${rms.toFixed(0)} V</strong> → ut: ${rms.toFixed(0)} · ${p.N2} / ${p.N1} = <strong>${rmso.toFixed(2)} V</strong> (varvtal ${p.N2}:${p.N1} = 1:${(1 / k).toFixed(1)}). ${Math.abs(rmso - 5) < 0.4 ? 'Perfekt för en 5 V USB-laddare!' : rmso > rms ? 'Uppvarvande transformator – högre spänning ut.' : 'Nedvarvande transformator.'} Frekvensen ändras inte.`;
    },
    quiz: [
      { q: 'Primär 230 V, N1 = 1150 varv, N2 = 25 varv. Vad blir spänningen ut?', options: ['5 V', '50 V', '10 600 V'], answer: 0, why: 'Uut = 230 · 25/1150 = 5 V – precis vad en mobilladdare behöver (sedan likriktas den till likspänning).' },
      { q: 'Vad händer med utspänningens frekvens när transformatorn varvar ned spänningen?', options: ['Den sjunker lika mycket', 'Den är oförändrad', 'Den blir 0'], answer: 1, why: 'Transformatorn ändrar bara amplituden; frekvensen bestäms av källan (50 Hz i Sverige).' },
      { q: 'Fungerar en transformator med batteri (likspänning)?', options: ['Ja, lika bra', 'Nej, den kräver att strömmen ändras', 'Bara vid hög spänning'], answer: 1, why: 'Det är det föränderliga magnetfältet som inducerar spänning i sekundären. Konstant likström ger konstant fält och ingen utspänning.' }]
  });

  (window.TRACKS ||= []).push({ id: 'elab', name: 'Elektroniklabbet', icon: '⚡', type: 'lab', labs: [ohm, sd, led, cap, ac] });
})();
