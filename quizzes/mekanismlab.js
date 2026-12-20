// Mekanismlabbet: sju klassiska mekanismer som animerade modeller (kam, Genève, spärrhake, Oldham, fyrledslänk, skotskt ok, bladfjäder).
// Principerna kommer från en genomgång av "de enklaste mekanismer som nästan alla produkter bygger på"; texter och siffror är skrivna från minnet/ur fysiken.
// Motor: lab.js (canvas + reglage + förutsäg-frågor). Rörelsen drivs av en egen timer som stoppas när man lämnar labbet.
(function () {
  const D = Math.PI / 180, TAU = Math.PI * 2;
  const stopT = () => clearInterval(window.__mkT);
  const still = lab => (lab.init = stopT, lab);
  // Animerat labb: lab.step(p) flyttar tiden, därefter ritas om.
  const anim = lab => {
    lab.init = p => {
      stopT(); p.ph = 0; if (lab.reset) lab.reset(p);
      window.__mkT = setInterval(() => {
        const cv = document.querySelector('canvas'); if (!cv) { stopT(); return; }
        const c = cv.getContext('2d'); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, 640, 260);
        if (!p.pause && lab.step) lab.step(p);
        const t = lab.draw(c, p, 640, 260), i = document.querySelector('.info'); if (i && typeof t === 'string' && i.dataset.s !== t) { i.innerHTML = t; i.dataset.s = t; }
      }, 40);
    };
    return lab;
  };
  const txt = (c, s, x, y, col, f, al) => { c.fillStyle = col || '#222'; c.font = f || '12px sans-serif'; c.textAlign = al || 'left'; c.fillText(s, x, y); };
  const line = (c, x0, y0, x1, y1) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
  const dot = (c, x, y, r, fill, stroke) => { c.beginPath(); c.arc(x, y, r, 0, TAU); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.stroke(); } };
  const pause = { label: '⏯ Paus / fortsätt', run(p, r) { p.pause = !p.pause; r(); } };
  const fmt = (x, d = 1) => (+x).toLocaleString('sv-SE', { maximumFractionDigits: d, minimumFractionDigits: 0 });
  const mod = (x, m) => ((x % m) + m) % m;

  // ---------- 1. Kam ----------
  const PROF = [
    { n: 'Mjuk (harmonisk) – utan vila', f: a => (1 - Math.cos(a * D)) / 2 },
    { n: 'Med vila (dwell) uppe och nere', f: a => { a = mod(a, 360); if (a < 120) return (1 - Math.cos(Math.PI * a / 120)) / 2; if (a < 180) return 1; if (a < 300) return (1 + Math.cos(Math.PI * (a - 180) / 120)) / 2; return 0; } },
    { n: 'Ryckig (sågtand) – hoppar tillbaka', f: a => mod(a, 360) / 360, jump: true },
  ];
  const accMax = pr => { let m = 0; for (let a = 2; a < 358; a++) m = Math.max(m, Math.abs(pr.f(a + 1) - 2 * pr.f(a) + pr.f(a - 1)) / (D * D)); return m; };
  const ACC = PROF.map(accMax);
  const cam = anim({
    id: 'kam', name: 'Kam – rörelse som är "programmerad" i formen', icon: '🥚', blurb: 'Rund skiva som styr en följare',
    intro: 'En <strong>kam</strong> är en roterande kropp med en särskild form. Följaren som vilar mot den lyfts och sänks precis så som formen föreskriver – jämn rotation blir <strong>ojämn rörelse</strong>. Så styr kamaxeln ventilerna i bilmotorn, och förr styrde kammar textilmaskiner och tryckpressar innan elektroniken fanns. Prova de tre profilerna och titta på kurvan: <span style="color:#2a6fd1">blå = läge</span>, <span style="color:#d33">röd = acceleration</span>.',
    sliders: [{ id: 'h', label: 'Lyfthöjd h (mm)', min: 5, max: 30, step: 1, value: 15 }, { id: 'rpm', label: 'Varvtal (varv/min)', min: 30, max: 1200, step: 10, value: 120 }],
    actions: [{ label: '🔁 Byt kamprofil', run(p, r) { p.pi = (p.pi + 1) % PROF.length; r(); } }, pause],
    reset: p => { p.pi = 0; p.pause = false; },
    step: p => { p.ph = mod(p.ph + Math.min(8, p.rpm / 60), 360); },
    draw(c, p) {
      const pr = PROF[p.pi], cx = 150, cy = 150, r0 = 34, hp = p.h * 1.6, s = pr.f(p.ph);
      c.lineWidth = 2;
      // kamskivan
      c.save(); c.translate(cx, cy); c.rotate(p.ph * D);
      c.beginPath();
      for (let a = 0; a < 360; a += 2) { const phi = mod(-90 - a, 360), r = r0 + hp * pr.f(phi), x = r * Math.cos(a * D), y = r * Math.sin(a * D); a ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.closePath(); c.fillStyle = '#e9d7b8'; c.fill(); c.strokeStyle = '#7a5a2a'; c.stroke();
      line(c, 0, 0, 0, -r0 + 6); c.restore();
      dot(c, cx, cy, 4, '#7a5a2a');
      // följare
      const yt = cy - (r0 + hp * s);
      c.strokeStyle = '#444'; c.lineWidth = 3; line(c, cx, yt - 4, cx, 22); dot(c, cx, yt - 4, 5, '#fff', '#444');
      c.lineWidth = 1.5; c.strokeStyle = '#999'; c.strokeRect(cx - 9, 22, 18, 26); line(c, cx - 14, 22, cx + 14, 22);
      txt(c, 'följare', cx + 14, 38, '#555');
      txt(c, pr.n, 10, 252, '#235', 'bold 12px sans-serif');
      // kurvor
      const x0 = 345, w = 270, yb = 205, hh = 120;
      c.strokeStyle = '#bbb'; c.lineWidth = 1; line(c, x0, yb, x0 + w, yb); line(c, x0, yb - hh, x0, yb);
      txt(c, '0°', x0 - 4, yb + 14, '#666', '11px sans-serif'); txt(c, '360°', x0 + w - 12, yb + 14, '#666', '11px sans-serif'); txt(c, 'kamvinkel', x0 + w / 2 - 22, yb + 14, '#666', '11px sans-serif');
      c.beginPath(); for (let a = 0; a <= 360; a += 2) { const x = x0 + w * a / 360, y = yb - hh * pr.f(a); a ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.strokeStyle = '#2a6fd1'; c.lineWidth = 2; c.stroke();
      const ym = yb - hh / 2 - 10; c.beginPath();
      for (let a = 1; a < 360; a++) { const ac = (pr.f(a + 1) - 2 * pr.f(a) + pr.f(a - 1)) / 6e-4; const y = ym - Math.max(-55, Math.min(55, 50 * ac)); const x = x0 + w * a / 360; a > 1 ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.strokeStyle = '#d33'; c.lineWidth = 1.5; c.stroke();
      const mx = x0 + w * mod(p.ph, 360) / 360; c.strokeStyle = '#888'; c.setLineDash([3, 3]); line(c, mx, yb - hh - 8, mx, yb); c.setLineDash([]); dot(c, mx, yb - hh * s, 5, '#2a6fd1');
      txt(c, 'läge', x0 + 4, yb - hh - 2, '#2a6fd1', 'bold 11px sans-serif'); txt(c, 'acceleration', x0 + 44, yb - hh - 2, '#d33', 'bold 11px sans-serif');
      const w2 = p.rpm * TAU / 60, a = ACC[p.pi] * (p.h / 1000) * w2 * w2;
      return `Lyfthöjd ${p.h} mm vid ${p.rpm} varv/min. ` + (pr.jump ? '<strong>Följaren ramlar tillbaka i ett ögonblick – accelerationen blir i teorin oändlig: en stöt (ryck) varje varv.</strong> I verkligheten slits kam och följare snabbt.' : `Högsta acceleration ≈ <strong>${fmt(a, 0)} m/s²</strong> (≈ ${fmt(a / 9.81, 1)} g). Den växer med <em>varvtalet i kvadrat</em>.`);
    },
    quiz: [
      { q: 'Vad gör en kam?', options: ['Förstärker en kraft med en lång arm', 'Gör jämn rotation till en föreskriven, ojämn rörelse hos en följare', 'Överför vridmoment mellan två axlar som sitter snett', 'Fjädrar ett fordon'], answer: 1, why: 'Kamprofilen "programmerar" följarens rörelse – en av de äldsta formerna av rörelseprogrammering, helt utan elektronik.' },
      { q: 'Vilken profil är sämst för slitaget (växla profil och titta på den röda kurvan)?', options: ['Den mjuka harmoniska', 'Den med vila (dwell)', 'Sågtanden som hoppar tillbaka', 'De är lika'], answer: 2, why: 'Ett hopp i läge betyder oändlig acceleration och en stöt. Konstruktörer vill minimera ryck (accelerationens förändring) för att slippa stötlaster och slitage.' },
      { q: 'Du dubblar kamaxelns varvtal. Hur mycket större blir de dynamiska krafterna ungefär?', options: ['Lika stora', '2 gånger', '4 gånger', '8 gånger'], answer: 2, why: 'Accelerationen är proportionell mot ω², så dubbelt varvtal ger ungefär fyra gånger större acceleration och kraft.' },
      { q: 'Varför ritar man en kam med vila (dwell)?', options: ['För att den ska se snyggare ut', 'Så att följaren står stilla uppe eller nere medan något annat hinner hända – t.ex. att en ventil hålls öppen', 'För att minska vikten', 'För att öka varvtalet'], answer: 1, why: 'Vilan ger deterministisk sekvensering: i textilmaskiner och motorer kan flera rörelser tajmas mot varandra enbart med hjälp av kammarnas former.' },
    ],
  });

  // ---------- 2. Genève ----------
  const geneva = anim({
    id: 'geneve', name: 'Genèvemekanism – stegvis rörelse med vila', icon: '🎞️', blurb: 'Stift och spår: rotation → ryck framåt + stillastående',
    intro: 'Ett <strong>drivhjul med en stift</strong> går runt jämnt. Varje varv hakar stiftet i ett spår i det <strong>drivna hjulet</strong> och vrider det ett fast steg – sedan släpper det och hjulet <strong>står stilla</strong> (vila, "dwell") tills nästa varv. Så rycktes filmen fram en bildruta i taget i gamla filmprojektorer, och så indexeras bord i förpacknings- och monteringsmaskiner, mekaniska klockor och vissa verktygsväxlare. Ändra antalet spår!',
    sliders: [{ id: 'N', label: 'Antal spår N i det drivna hjulet', min: 3, max: 8, step: 1, value: 4 }, { id: 'sp', label: 'Fart', min: 1, max: 6, step: 1, value: 2 }],
    actions: [pause],
    reset: p => { p.pause = false; },
    step: p => { p.ph += p.sp * 0.025; },
    draw(c, p) {
      const N = p.N, r = Math.min(80, 95 * Math.tan(Math.PI / N)), C = r / Math.sin(Math.PI / N), Ro = r / Math.tan(Math.PI / N), ox = 28 + r, oy = 132, px = ox + C;
      const th = mod(p.ph + Math.PI, TAU) - Math.PI, k = Math.floor((p.ph + Math.PI) / TAU), te = Math.PI / 2 - Math.PI / N, stp = TAU / N;
      const psiE = t => Math.atan2(r * Math.sin(t), r * Math.cos(t) - C) - Math.PI;
      let psi, eng = Math.abs(th) < te;
      if (eng) psi = psiE(th) - k * stp; else psi = (th > 0 ? -Math.PI / N : Math.PI / N) - k * stp;
      // drivet hjul
      c.save(); c.translate(px, oy);
      c.beginPath(); c.arc(0, 0, Ro, 0, TAU); c.fillStyle = '#e8eef7'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#4a6fa5'; c.stroke();
      c.lineCap = 'round';
      for (let j = 0; j < N; j++) { const a = Math.PI + psi + j * stp; c.strokeStyle = '#fff'; c.lineWidth = 11; line(c, (C - r) * Math.cos(a), (C - r) * Math.sin(a), (Ro + 2) * Math.cos(a), (Ro + 2) * Math.sin(a)); }
      c.lineCap = 'butt'; dot(c, 0, 0, 6, '#4a6fa5'); c.restore();
      // drivhjul
      c.save(); c.translate(ox, oy); c.rotate(p.ph);
      dot(c, 0, 0, r * 0.5, '#f3e2c4', '#a2762b'); c.lineWidth = 3; c.strokeStyle = '#a2762b'; line(c, 0, 0, r, 0); dot(c, r, 0, 5.5, '#d33', '#900'); c.restore();
      txt(c, 'stift', ox + r * Math.cos(p.ph) + 8, oy + r * Math.sin(p.ph) - 6, '#900');
      txt(c, 'drivhjul (jämn fart)', ox - 50, oy + r + 20, '#a2762b'); txt(c, 'drivet hjul', px - 24, oy + Ro + 16, '#4a6fa5');
      // vinkelmätare
      const deg = mod(-psi / D, 360); txt(c, 'Drivet hjul: ' + fmt(deg, 0) + '°', 430, 80, '#235', 'bold 15px sans-serif');
      txt(c, eng ? '🔄 stiftet är i ingrepp – hjulet vrids' : '⏸ vila (dwell) – hjulet står stilla', 430, 106, eng ? '#2a9d3f' : '#c0392b', 'bold 13px sans-serif');
      c.strokeStyle = '#ccc'; c.lineWidth = 1; c.strokeRect(430, 130, 190, 14); c.fillStyle = eng ? '#2a9d3f' : '#e0a030'; c.fillRect(430, 130, 190 * (eng ? (th + te) / (2 * te) : 0), 14);
      txt(c, 'stegets förlopp', 430, 162, '#666', '11px sans-serif');
      const eF = (N - 2) / (2 * N);
      return `Med <strong>${N}</strong> spår vrids det drivna hjulet <strong>${fmt(360 / N, 1)}°</strong> per varv på drivhjulet (indexering 1/${N}). Stiftet är i ingrepp bara ${fmt(100 * eF, 0)} % av varvet – de övriga <strong>${fmt(100 * (1 - eF), 0)} %</strong> är vila. Ju fler spår, desto mindre steg och desto mer vila.`;
    },
    quiz: [
      { q: 'Ett Genèvehjul har 6 spår. Hur många grader vrids det drivna hjulet för varje varv drivhjulet går?', options: ['30°', '60°', '90°', '180°'], answer: 1, why: '360° / 6 = 60°. Antalet spår bestämmer det fasta steget – "indexeringen".' },
      { q: 'Med 4 spår: hur stor del av varvet står det drivna hjulet stilla?', options: ['25 %', '50 %', '75 %', '90 %'], answer: 2, why: 'Stiftet är i ingrepp bara under 90° av 360° (= 25 %). Resten, 75 %, är vila – (N+2)/(2N) för N spår.' },
      { q: 'Varför passade mekanismen så bra i en filmprojektor?', options: ['Den är tyst', 'Bildrutan måste stå helt stilla när den lyses upp och sedan rycka snabbt fram till nästa', 'Den ger jämn rotation åt filmrullen', 'Den kan växla filmformat'], answer: 1, why: 'Stegvis rörelse med stillastående mellan stegen, synkroniserat med slutaren – en bedrift i tidtagning utan elektronik.' },
      { q: 'Var uppstår de största påkänningarna i en Genèvedrift?', options: ['I axlarna', 'Vid stiftets ingrepp och i spårens hörn (stötar, plötslig acceleration)', 'I det stillastående läget', 'I lagren i kuggar'], answer: 1, why: 'Det drivna hjulet accelereras och bromsas snabbt – cykliska spänningar och spänningskoncentrationer måste hanteras med rätt material, värmebehandling och exakt centrumavstånd.' },
    ],
  });

  // ---------- 3. Spärrhake ----------
  const rat = anim({
    id: 'sparr', name: 'Spärrhake – rörelse åt bara ett håll', icon: '🔒', blurb: 'Asymmetriska tänder + haken som faller i',
    intro: 'Hjulet har <strong>sågtandade tänder</strong>: en lång, svag ramp åt ena hållet och en rak vägg åt det andra. <strong>Haken</strong> glider upp på rampen när hjulet roterar framåt (klick!) och faller in bakom väggen – försöker du backa tar den emot. Så fungerar skramlande hylsnycklar, cykelns frihjul, spännband och vinschar som hindrar lasten från att rasa baklänges. Lyft på haken och se vad som händer.',
    sliders: [{ id: 'N', label: 'Antal tänder', min: 6, max: 24, step: 1, value: 12 }],
    actions: [{ label: '▶ Vrid framåt', run(p, r) { p.cmd = 1; r(); } }, { label: '◀ Försök vrida bakåt', run(p, r) { p.cmd = -1; r(); } }, { label: '⏹ Släpp', run(p, r) { p.cmd = 0; r(); } }, { label: '🔓 Lyft / sänk haken', run(p, r) { p.lift = !p.lift; r(); } }],
    reset: p => { p.cmd = 0; p.lift = false; p.pause = false; p.ang = 0; },
    step: p => {
      const pitch = TAU / p.N, stop = -Math.PI / 2 - Math.ceil((-Math.PI / 2 - p.ang) / pitch - 1e-9) * pitch;
      if (p.cmd === 1) p.ang += 0.045; else if (p.cmd === -1) { p.ang -= 0.045; if (!p.lift) p.ang = Math.max(p.ang, stop); }
    },
    draw(c, p) {
      const N = p.N, pitch = TAU / N, cx = 230, cy = 150, rout = 90, rin = rout - Math.min(26, 520 / N);
      const rad = u => u < 0.1 ? rin + (rout - rin) * u / 0.1 : rout - (rout - rin) * (u - 0.1) / 0.9;
      const u = mod((-Math.PI / 2 - p.ang) / pitch, 1);
      c.save(); c.translate(cx, cy); c.rotate(p.ang);
      c.beginPath(); for (let a = 0; a < TAU - 1e-6; a += pitch / 14) { const rr = rad(mod(a / pitch, 1)), x = rr * Math.cos(a), y = rr * Math.sin(a); a ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.closePath(); c.fillStyle = '#dfe6ee'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#46607f'; c.stroke(); dot(c, 0, 0, 10, '#46607f'); c.restore();
      const ride = p.lift ? rout + 14 : rad(u), tx = cx, ty = cy - ride, pvx = cx + 78, pvy = cy - rout - 22;
      c.lineWidth = 5; c.strokeStyle = '#a2491f'; line(c, pvx, pvy, tx, ty); dot(c, pvx, pvy, 6, '#fff', '#a2491f'); dot(c, tx, ty, 3, '#a2491f');
      c.lineWidth = 1.5; c.strokeStyle = '#888'; c.beginPath(); c.moveTo(pvx + 8, pvy - 18); c.lineTo(pvx + 3, pvy - 28); c.lineTo(pvx + 13, pvy - 36); c.lineTo(pvx + 3, pvy - 44); c.stroke();
      txt(c, 'hake (pawl)', pvx + 14, pvy + 22, '#a2491f'); txt(c, 'fjäder', pvx + 20, pvy - 30, '#888'); txt(c, 'spärrhjul (ratchet)', cx - 60, cy + rout + 18, '#46607f');
      const blocked = p.cmd === -1 && !p.lift && Math.abs(p.ang - (-Math.PI / 2 - Math.ceil((-Math.PI / 2 - p.ang) / pitch - 1e-9) * pitch)) < 1e-6;
      txt(c, p.lift ? '🔓 Haken är lyft – hjulet går fritt åt båda håll' : blocked ? '🛑 Spärrad! Väggen i tanden tar emot haken' : p.cmd === 1 ? '▶ Haken klickar över tänderna' : p.cmd === -1 ? '◀ Backar tills haken tar emot…' : 'Tryck på en knapp', 380, 60, blocked ? '#c0392b' : '#235', 'bold 13px sans-serif');
      // pilar
      c.lineWidth = 4; c.strokeStyle = '#2a9d3f'; c.beginPath(); c.arc(cx, cy, rout + 28, -0.5, 0.5); c.stroke(); txt(c, 'fritt', cx + rout + 34, cy + 4, '#2a9d3f', 'bold 11px sans-serif');
      return `${N} tänder: haken klickar ${N} gånger per varv (${fmt(360 / N, 1)}° per klick). När du släpper och belastningen drar bakåt kan hjulet glida högst <strong>ett tandsteg (${fmt(360 / N, 1)}°)</strong> innan haken tar emot – det kallas <em>glapp (backlash)</em>. Fler, finare tänder ger mindre glapp men svagare tänder.`;
    },
    quiz: [
      { q: 'Varför är tänderna asymmetriska (ramp på ena sidan, rak vägg på den andra)?', options: ['Det är bara tillverkningsmetoden', 'Rampen låter haken glida över åt ena hållet, väggen blockerar det andra hållet', 'Det minskar vikten', 'För att hjulet ska tåla högre varvtal'], answer: 1, why: 'Det asymmetriska tandprofilen tillåter rörelse åt ett håll och spärrar det andra – därför kan en vinsch hålla lasten utan att någon behöver hålla i vevarmen.' },
      { q: 'Hur ska tandvinkeln vara designad?', options: ['Så att lasten drar ut haken ur tanden', 'Så att lasten trycker haken djupare in i ingrepp', 'Helt plan – vinkeln spelar ingen roll', 'Så brant som möjligt åt båda hållen'], answer: 1, why: 'Rätt design gör att den pålagda lasten drar in haken i tanden i stället för att pressa ut den – annars kan lasten slå upp haken och driva mekanismen baklänges.' },
      { q: 'Hur stort glapp (backlash) kan ett ratchethjul med 20 tänder ha, som mest?', options: ['1°', '18°', '90°', '360°'], answer: 1, why: 'Ett tandsteg: 360° / 20 = 18°. Fler tänder → mindre glapp.' },
      { q: 'Vad händer om hakfjäderns förspänning är för stor?', options: ['Inget', 'Onödigt hög friktion och slitage vid varje klick', 'Hjulet kan inte spärras', 'Haken fastnar för alltid'], answer: 1, why: 'Fjädern ska hålla haken i ingrepp – men inte pressa så hårt att friktionen och slitaget ökar i onödan.' },
    ],
  });

  // ---------- 4. Oldham ----------
  const oldham = anim({
    id: 'oldham', name: 'Oldham-koppling – parallella men förskjutna axlar', icon: '🔗', blurb: 'Två nav + en mittskiva med vinkelräta spår',
    intro: 'Verkliga axlar är nästan aldrig perfekt linjerade. Oldham-kopplingen har <strong>två nav</strong> och en <strong>mittskiva</strong>. Varje nav greppar skivan med en tunga-i-spår, och spåren sitter <strong>vinkelrätt</strong> mot varandra. När axlarna vrids glider skivan fram och tillbaka i sidled och tar upp förskjutningen – och vridmomentet går vidare <strong>1:1</strong>. Används i CNC-maskiner, pumpar, transportband och robotar. Öka förskjutningen och följ skivans centrum (den svarta cirkeln).',
    sliders: [{ id: 'e', label: 'Axelförskjutning e (mm)', min: 0, max: 8, step: 0.5, value: 4 }, { id: 'rpm', label: 'Varvtal (varv/min)', min: 100, max: 3000, step: 100, value: 1500 }],
    actions: [pause],
    reset: p => { p.pause = false; p.tr = []; },
    step: p => { p.ph += 0.05; },
    draw(c, p) {
      const k = 6, e = p.e * k, ax = 215 - e / 2, ay = 135, bx = ax + e, by = ay, ph = p.ph, ux = Math.cos(ph), uy = Math.sin(ph);
      const mx = ax + e * Math.cos(ph) * ux, my = ay + e * Math.cos(ph) * uy;
      p.tr.push([mx, my]); if (p.tr.length > 90) p.tr.shift();
      // nav 1 (blått) och nav 2 (grönt)
      const hub = (x, y, a, col, fill) => { dot(c, x, y, 54, fill, col); c.lineWidth = 4; c.strokeStyle = col; c.lineCap = 'round'; line(c, x - 54 * Math.cos(a) * 0.92, y - 54 * Math.sin(a) * 0.92, x + 54 * Math.cos(a) * 0.92, y + 54 * Math.sin(a) * 0.92); c.lineCap = 'butt'; };
      c.lineWidth = 2; hub(ax, ay, ph, '#2a6fd1', 'rgba(42,111,209,.10)'); hub(bx, by, ph + Math.PI / 2, '#2a9d3f', 'rgba(42,157,63,.10)');
      // mittskiva
      c.lineWidth = 2; dot(c, mx, my, 34, 'rgba(150,150,150,.5)', '#555');
      c.lineWidth = 7; c.strokeStyle = '#1a4a99'; line(c, mx - 33 * Math.cos(ph), my - 33 * Math.sin(ph), mx + 33 * Math.cos(ph), my + 33 * Math.sin(ph));
      c.strokeStyle = '#18702a'; line(c, mx - 33 * Math.cos(ph + Math.PI / 2), my - 33 * Math.sin(ph + Math.PI / 2), mx + 33 * Math.cos(ph + Math.PI / 2), my + 33 * Math.sin(ph + Math.PI / 2));
      // axelmitt
      c.lineWidth = 1.5; for (const [x, y, col] of [[ax, ay, '#2a6fd1'], [bx, by, '#2a9d3f']]) { c.strokeStyle = col; line(c, x - 6, y, x + 6, y); line(c, x, y - 6, x, y + 6); }
      c.strokeStyle = '#999'; c.setLineDash([3, 3]); c.beginPath(); c.arc(ax + e / 2, ay, Math.max(e / 2, 0.5), 0, TAU); c.stroke(); c.setLineDash([]);
      c.fillStyle = '#000'; c.beginPath(); p.tr.forEach((t, i) => { i ? c.lineTo(t[0], t[1]) : c.moveTo(t[0], t[1]); }); c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 1.5; c.stroke(); dot(c, mx, my, 3.5, '#000');
      txt(c, 'ingående axel', ax - 100, ay - 62, '#2a6fd1', 'bold 12px sans-serif'); txt(c, 'utgående axel', bx + 36, ay + 72, '#2a9d3f', 'bold 12px sans-serif'); txt(c, 'mittskiva (grå)', ax - 100, ay + 72, '#555');
      // högerpanel
      txt(c, 'e = ' + fmt(p.e) + ' mm', 420, 70, '#235', 'bold 15px sans-serif');
      txt(c, 'Skivans centrum varvar 2 gånger', 420, 100, '#444'); txt(c, 'per axelvarv (cirkel med diameter e)', 420, 116, '#444');
      txt(c, 'Utgående axel: samma vinkelhastighet', 420, 150, '#2a9d3f'); txt(c, 'som ingående (1 : 1)', 420, 166, '#2a9d3f');
      const w = p.rpm * TAU / 60, v = p.e / 1000 * w;
      return `Vid ${p.rpm} varv/min glider skivan i spåren med upp till <strong>${fmt(v, 2)} m/s</strong> (e·ω). Skivans sidoförskjutning är sinusformad och sker <strong>två gånger per varv</strong> – därför växlar skjuvspänningen i skivan. Metallskivor ger högt vridmoment, skivor av plast dämpar vibrationer och ger lägre friktion.`;
    },
    quiz: [
      { q: 'Vilken sorts felinriktning klarar en Oldham-koppling?', options: ['Axlarna är parallella men sidoförskjutna', 'Axlarna har stor vinkel mot varandra', 'Axlarna har olika varvtal', 'Axlarna är för långt isär i längdled'], answer: 0, why: 'Oldham tar upp parallell förskjutning. För stora vinkelfel används i stället t.ex. kardanleder.' },
      { q: 'Hur ofta pendlar mittskivan i sidled?', options: ['En gång per varv', 'Två gånger per varv', 'Fyra gånger per varv', 'Inte alls – den står still'], answer: 1, why: 'Skivans centrum rör sig i en cirkel med diametern e och varvar två gånger per axelvarv. Det ger växlande skjuvspänning i skivan.' },
      { q: 'Vilken utväxling får du i kopplingen?', options: ['1 : 2', '2 : 1', '1 : 1 – hastigheten överförs utan variation', 'Den varierar med e'], answer: 2, why: 'De vinkelräta spåren gör att båda axlarna alltid har samma vinkel – ingen hastighetsvariation som i ett enkelt kardanled.' },
      { q: 'Varför väljer man ibland en mittskiva av plast?', options: ['Den tål högst moment', 'Den dämpar vibrationer och ger lägre friktion', 'Den är mer magnetisk', 'Den går inte sönder'], answer: 1, why: 'Metall ger högt vridmoment; konstruktionsplaster ger mjukare gång och lägre friktion – ett typiskt materialval i konstruktörsarbete.' },
    ],
  });

  // ---------- 5. Fyrledslänk ----------
  // Lösningen sker i enhetskoordinater: A = (0,0), D = (d,0), y uppåt. Ritningen skalas och vänds.
  const solve = (p, th) => {
    const bx = p.a * Math.cos(th), by = p.a * Math.sin(th), dx = p.d - bx, dy = -by, d = Math.hypot(dx, dy);
    if (d > p.b + p.c || d < Math.abs(p.b - p.c) || d < 1e-6) return null;
    const aa = (p.b * p.b - p.c * p.c + d * d) / (2 * d), h = Math.sqrt(Math.max(0, p.b * p.b - aa * aa)), ux = dx / d, uy = dy / d;
    const P1 = [bx + aa * ux - h * uy, by + aa * uy + h * ux], P2 = [bx + aa * ux + h * uy, by + aa * uy - h * ux], up = P1[1] >= P2[1] ? P1 : P2, dn = up === P1 ? P2 : P1, q = p.flip ? dn : up;
    return { bx, by, cx: q[0], cy: q[1], d };
  };
  const four = anim({
    id: 'fyrled', name: 'Fyrledslänk – fyra stänger och fyra stift', icon: '📐', blurb: 'Grashofs lag och transmissionsvinkel',
    intro: '<strong>Fyrledslänken</strong> är kanske den mest grundläggande plana mekanismen: fyra styva stänger (stativet, vevarmen, kopplingen och vipparmen) förenade med stift. Den förvandlar rotation till svängning, ungefärlig rätlinjig rörelse och mycket annat – i hjulupphängningar, landningsställ, robotarmar, pumpjackar, dörrgångjärn och pressar. Allt är ren geometri. Ändra längderna: kan veven gå runt hela varv? <strong>Grashofs lag</strong> säger ja om <em>kortaste + längsta ≤ summan av de två andra</em> (och kortaste är vevarmen eller stativet).',
    sliders: [{ id: 'd', label: 'Stativ d (avstånd mellan fästpunkterna)', min: 60, max: 140, step: 5, value: 100 }, { id: 'a', label: 'Vevarm a (driven)', min: 15, max: 70, step: 1, value: 30 }, { id: 'b', label: 'Koppling b', min: 40, max: 140, step: 1, value: 90 }, { id: 'c', label: 'Vipparm c', min: 40, max: 120, step: 1, value: 70 }],
    actions: [{ label: '🔁 Byt armbåge (andra lösningen)', run(p, r) { p.flip = !p.flip; p.tr = []; r(); } }, { label: '🧹 Rensa spår', run(p, r) { p.tr = []; r(); } }, pause],
    reset: p => { p.flip = false; p.pause = false; p.tr = []; p.th = 0.6; p.dir = 1; p.hit = 0; },
    step: p => {
      const n = p.th + p.dir * 0.035;
      if (solve(p, n)) { p.th = n; p.hit = 0; } else { p.dir = -p.dir; p.hit = 12; }
    },
    draw(c, p) {
      const k = 1.3, X = x => 70 + k * x, Y = y => 165 - k * y;
      let s = solve(p, p.th); if (!s) { p.th = 0.6; s = solve(p, p.th); }
      const L = [['d', p.d], ['a', p.a], ['b', p.b], ['c', p.c]].sort((x, y) => x[1] - y[1]), sm = L[0], lg = L[3], mid = L[1][1] + L[2][1];
      const gras = sm[1] + lg[1] <= mid, full = gras && (sm[0] === 'a' || sm[0] === 'd');
      c.lineCap = 'round';
      if (s) {
        const mx = (s.bx + s.cx) / 2, my = (s.by + s.cy) / 2, nl = Math.hypot(s.cx - s.bx, s.cy - s.by), q = p.flip ? -1 : 1, tx = mx + q * (-(s.cy - s.by)) / nl * 22, ty = my + q * (s.cx - s.bx) / nl * 22;
        if (!p.pause) { p.tr.push([tx, ty]); if (p.tr.length > 220) p.tr.shift(); }
        c.strokeStyle = '#e0a030'; c.lineWidth = 1.5; c.beginPath(); p.tr.forEach((t, i) => i ? c.lineTo(X(t[0]), Y(t[1])) : c.moveTo(X(t[0]), Y(t[1]))); c.stroke();
        c.fillStyle = 'rgba(224,160,48,.25)'; c.beginPath(); c.moveTo(X(s.bx), Y(s.by)); c.lineTo(X(s.cx), Y(s.cy)); c.lineTo(X(tx), Y(ty)); c.closePath(); c.fill();
        c.lineWidth = 7; c.strokeStyle = '#555'; line(c, X(0), Y(0), X(p.d), Y(0));
        c.strokeStyle = '#c0392b'; line(c, X(0), Y(0), X(s.bx), Y(s.by)); c.strokeStyle = '#2a6fd1'; line(c, X(s.bx), Y(s.by), X(s.cx), Y(s.cy)); c.strokeStyle = '#2a9d3f'; line(c, X(s.cx), Y(s.cy), X(p.d), Y(0));
        for (const [x, y] of [[0, 0], [s.bx, s.by], [s.cx, s.cy], [p.d, 0]]) dot(c, X(x), Y(y), 6, '#fff', '#333');
        dot(c, X(tx), Y(ty), 4, '#e0a030');
        txt(c, 'stativ', X(p.d / 2) - 14, Y(0) + 20, '#555'); txt(c, 'vevarm (a)', X(0) - 20, Y(0) + 36, '#c0392b'); txt(c, 'koppling', X(mx) + 8, Y(my) - 8, '#2a6fd1'); txt(c, 'vipparm', X((s.cx + p.d) / 2) + 10, Y(s.cy / 2), '#2a9d3f');
        const cm = (p.b * p.b + p.c * p.c - s.d * s.d) / (2 * p.b * p.c), mu = Math.acos(Math.max(-1, Math.min(1, cm))) / D, bad = mu < 40 || mu > 140;
        txt(c, 'Transmissionsvinkel μ = ' + fmt(mu, 0) + '°', 400, 40, bad ? '#c0392b' : '#235', 'bold 13px sans-serif');
        txt(c, bad ? '⚠ Nära låsning – mest tryck i leden' : '✔ Bra kraftöverföring (90° är bäst)', 400, 58, bad ? '#c0392b' : '#2a9d3f', '12px sans-serif');
      }
      c.lineCap = 'butt';
      if (p.hit > 0) { txt(c, '⛔ Veven kan inte gå längre – den vänder', 400, 90, '#c0392b', 'bold 12px sans-serif'); p.hit--; }
      return `Kortaste ${sm[0]} = ${sm[1]}, längsta ${lg[0]} = ${lg[1]}: ${sm[1]} + ${lg[1]} = <strong>${sm[1] + lg[1]}</strong> ${gras ? '≤' : '>'} ${L[1][1]} + ${L[2][1]} = <strong>${mid}</strong>. ` + (full ? '✅ <strong>Grashof</strong> – kortaste länken är vevarm/stativ, så veven kan gå <em>hela varv</em> (vev–vippa).' : gras ? '⚠ Grashof gäller, men kortaste länken är inte vevarmen eller stativet – veven går inte runt.' : '❌ Inte Grashof – veven kan bara svänga fram och tillbaka.');
    },
    quiz: [
      { q: 'Vad säger Grashofs lag?', options: ['Kortaste + längsta länk ≤ summan av de två andra → minst en länk kan rotera helt', 'Alla länkar måste vara lika långa', 'Stativet måste vara längst', 'Vevarmen måste vara längst'], answer: 0, why: 'Grashofs lag avgör om en fyrledslänk kan ha en vevarm som roterar fullt (vev–vippa) eller bara pendlar. Testa genom att dra i reglagen.' },
      { q: 'Vad beskriver transmissionsvinkeln?', options: ['Hur snabbt veven snurrar', 'Vinkeln mellan kopplingen och vipparmen – den visar hur bra kraften överförs', 'Vinkeln på stativet', 'Hur mycket spel det är i lederna'], answer: 1, why: 'Nära 90° går nästan hela kraften till rörelse; nära 0° eller 180° nästan bara till att pressa i leden (låsning/stor friktion). Därför undviker man små transmissionsvinklar.' },
      { q: 'Vilken typ av beräkningar beskriver läge, hastighet och acceleration i länken?', options: ['Slutna kretsekvationer (loop closure)', 'Navier–Stokes', 'Bara experiment', 'Spänning–töjning-kurvor'], answer: 0, why: 'Fyrledslänken är ren geometri: de fyra länkarna bildar en sluten krets vars ekvationer ger positioner och, när man deriverar, hastigheter och accelerationer.' },
      { q: 'Vilken är INTE en typisk fyrledslänk?', options: ['Pumpjack som pumpar olja', 'Fordonets hjulupphängning', 'Skruvtving som skruvas ihop', 'Landningsställ på flygplan'], answer: 2, why: 'Skruvtvingen är en skruv (lutande plan). De andra byggs av stänger och stift.' },
    ],
  });

  // ---------- 6. Skotskt ok ----------
  const scotch = anim({
    id: 'skotskt', name: 'Skotskt ok – vev → sinusrörelse', icon: '↔️', blurb: 'Stift i spår ger ren harmonisk svängning',
    intro: 'I <strong>skotska oket</strong> sitter en stift på en vev och glider i ett <strong>vertikalt spår</strong> i oket. När veven vrids tvingas oket att röra sig rakt fram och tillbaka. Förskjutningen blir <strong>rent sinusformad</strong>: x = r·cos θ. I en vanlig vevstake (som i en bilmotor) blir rörelsen lite skev – jämför dem med den orange kurvan. Skotska oket finns i Stirlingmotorer, ventilaktuatorer, tryckluftsverktyg och linjära kompressorer. Acceleration och stötar är störst i <strong>ändlägena</strong>.',
    sliders: [{ id: 'r', label: 'Vevradie r (mm)', min: 10, max: 60, step: 1, value: 40 }, { id: 'LR', label: 'Vevstake / vevradie (jämförelse)', min: 1.5, max: 6, step: 0.1, value: 3 }, { id: 'rpm', label: 'Varvtal (varv/min)', min: 60, max: 3000, step: 60, value: 600 }],
    actions: [{ label: '👁 Visa/dölj vevstake-jämförelse', run(p, r) { p.cmp = !p.cmp; r(); } }, pause],
    reset: p => { p.cmp = true; p.pause = false; },
    step: p => { p.ph = mod(p.ph + Math.min(7, p.rpm / 80), 360); },
    draw(c, p) {
      const k = 1.35, R = p.r * k, ox = 110, oy = 135, th = p.ph * D, px = ox + R * Math.cos(th), py = oy - R * Math.sin(th);
      c.lineCap = 'round';
      c.strokeStyle = '#bbb'; c.lineWidth = 1; c.beginPath(); c.arc(ox, oy, R, 0, TAU); c.stroke();
      // ok
      c.lineWidth = 3; c.strokeStyle = '#555'; c.fillStyle = '#f3ead8';
      c.fillRect(px - 12, oy - 74, 24, 148); c.strokeRect(px - 12, oy - 74, 24, 148);
      c.fillStyle = '#fff'; c.fillRect(px - 4, oy - 66, 8, 132); c.strokeStyle = '#999'; c.lineWidth = 1; c.strokeRect(px - 4, oy - 66, 8, 132);
      c.strokeStyle = '#555'; c.lineWidth = 7; line(c, px + 12, oy, 330, oy); c.fillStyle = '#9cc3e6'; c.fillRect(312, oy - 20, 24, 40); c.strokeStyle = '#555'; c.lineWidth = 1.5; c.strokeRect(312, oy - 20, 24, 40);
      c.lineWidth = 6; c.strokeStyle = '#c0392b'; line(c, ox, oy, px, py); dot(c, ox, oy, 6, '#fff', '#333'); dot(c, px, py, 6, '#e0a030', '#7a5a00');
      c.lineCap = 'butt';
      txt(c, 'vev', ox - 22, oy + 14, '#c0392b'); txt(c, 'ok med spår', px - 28, oy - 80, '#555'); txt(c, 'kolv', 314, oy + 34, '#555');
      // kurvor
      const x0 = 380, w = 235, yb = 135, hh = 95, sc = hh / p.r; c.lineWidth = 1; c.strokeStyle = '#ccc'; line(c, x0, yb, x0 + w, yb); line(c, x0, yb - hh - 4, x0, yb + hh + 4);
      txt(c, 'läge', x0 + 4, yb - hh - 8, '#2a6fd1', 'bold 11px sans-serif'); txt(c, 'vevstake', x0 + 38, yb - hh - 8, '#e07b00', 'bold 11px sans-serif'); txt(c, 'sinus (ok)', x0 + 94, yb - hh - 8, '#2a6fd1', '11px sans-serif');
      const csd = a => { const t = a * D; return p.r * Math.cos(t) + Math.sqrt((p.LR * p.r) ** 2 - (p.r * Math.sin(t)) ** 2) - p.LR * p.r; };
      c.beginPath(); for (let a = 0; a <= 360; a += 3) { const x = x0 + w * a / 360, y = yb - hh * Math.cos(a * D); a ? c.lineTo(x, y) : c.moveTo(x, y); } c.strokeStyle = '#2a6fd1'; c.lineWidth = 2; c.stroke();
      if (p.cmp) { c.beginPath(); for (let a = 0; a <= 360; a += 3) { const x = x0 + w * a / 360, y = yb - sc * csd(a); a ? c.lineTo(x, y) : c.moveTo(x, y); } c.strokeStyle = '#e07b00'; c.setLineDash([5, 3]); c.stroke(); c.setLineDash([]); }
      const mx = x0 + w * p.ph / 360; c.strokeStyle = '#888'; c.setLineDash([3, 3]); line(c, mx, yb - hh - 4, mx, yb + hh + 4); c.setLineDash([]); dot(c, mx, yb - hh * Math.cos(th), 5, '#2a6fd1');
      txt(c, '0°', x0 - 2, yb + hh + 16, '#666', '11px sans-serif'); txt(c, '360°', x0 + w - 18, yb + hh + 16, '#666', '11px sans-serif');
      const w2 = p.rpm * TAU / 60, rr = p.r / 1000, v = -rr * w2 * Math.sin(th), a = -rr * w2 * w2 * Math.cos(th), amax = rr * w2 * w2;
      return `Oket: läge ${fmt(p.r * Math.cos(th), 0)} mm · fart ${fmt(v, 1)} m/s · acceleration <strong>${fmt(a, 0)} m/s²</strong>. Högst är accelerationen i ändlägena: <strong>r·ω² = ${fmt(amax, 0)} m/s² (≈ ${fmt(amax / 9.81, 0)} g)</strong> – därför blir kontakttrycken (stift/spår) höga där och smörjning och material är viktiga. Rörelsen är rent harmonisk; vevstaken ger en lätt asymmetrisk kurva.`;
    },
    quiz: [
      { q: 'Hur ser okets förskjutning ut som funktion av vevvinkeln θ?', options: ['x = r · cos θ (ren sinus)', 'Linjär – rak lutning', 'Kvadratisk', 'Konstant'], answer: 0, why: 'Stiftet rör sig i en cirkel, och oket följer dess horisontella projektion: ren harmonisk rörelse.' },
      { q: 'Var är accelerationen störst?', options: ['Mitt i slaget', 'I ändlägena', 'Den är konstant', 'När farten är störst'], answer: 1, why: 'a = −r·ω²·cos θ: störst i ändlägena där farten vänder. Där uppstår höga kontaktspänningar mellan stift och spår.' },
      { q: 'Du dubblar varvtalet. Hur påverkas maxaccelerationen?', options: ['Dubbleras', 'Blir 4 gånger större', 'Halveras', 'Oförändrad'], answer: 1, why: 'a ∝ ω² – därför begränsas varvtalet kraftigt i den här sortens mekanism.' },
      { q: 'Vad är den stora fördelen med skotska oket jämfört med vevstake/kolv?', options: ['Det finns inget glidande kontakt', 'Färre delar och enkel, ren sinusrörelse (rak kinematik)', 'Ingen friktion', 'Högre varvtal'], answer: 1, why: 'Få delar och enkel kinematik – därav användningen i Stirlingmotorer, kompressorer och aktuatorer. Priset är glidfriktion och slitage mellan stift och spår.' },
    ],
  });

  // ---------- 7. Bladfjäder ----------
  const leaf = still({
    id: 'bladfjader', name: 'Bladfjäder – balkteori i fordon', icon: '🛻', blurb: 'Nedböjning, styvhet och spänning',
    intro: 'En <strong>bladfjäder</strong> är en smal balk – eller en stapel av balkar – som arbetar genom <strong>böjning</strong>. Den har burit fordon i över hundra år och finns kvar i pickuper som Ford F-150, terrängbilar, tågvagnar och släpvagnar för att den tål tunga laster. Flera blad delar lasten och <em>gnider mot varandra</em>, vilket ger friktion och hysteres. Här räknas en fritt upplagd balk med lasten i mitten: δ = F·L³ / (48·E·I). Kolla spänningen: stålet flyter vid ungefär 1 000 MPa.',
    sliders: [{ id: 'n', label: 'Antal blad', min: 1, max: 8, step: 1, value: 3 }, { id: 'h', label: 'Bladtjocklek h (mm)', min: 3, max: 14, step: 0.5, value: 8 }, { id: 'F', label: 'Last F (kN)', min: 0, max: 12, step: 0.1, value: 4 }, { id: 'L', label: 'Spännvidd L (mm)', min: 600, max: 1400, step: 50, value: 1000 }],
    draw(c, p) {
      const E = 206000, b = 60, F = p.F * 1000, I = p.n * b * p.h ** 3 / 12, dl = F * p.L ** 3 / (48 * E * I), sig = 3 * F * p.L / (2 * p.n * b * p.h * p.h), kst = F > 0 ? F / dl : 48 * E * I / p.L ** 3;
      const x0 = 70, x1 = 570, xm = (x0 + x1) / 2, y0 = 90, dpx = Math.min(100, dl * 1.0);
      // balkens deformation: y = d·(3s − 4s³), s = avstånd från stödet / L (0…1/2) normerad så att mitten ger d
      const defl = (x, span, d) => { const s = (x - (xm - span / 2)) / span, ss = Math.min(s, 1 - s); return d * (3 * ss - 4 * ss ** 3); };
      c.fillStyle = '#e8e8e8'; c.fillRect(0, 214, 640, 46); c.strokeStyle = '#bbb'; line(c, 0, 214, 640, 214);
      c.lineCap = 'round';
      for (let j = 0; j < p.n; j++) {
        const span = (x1 - x0) * (1 - 0.1 * j), off = j * Math.max(3, p.h * 1.4);
        c.beginPath(); for (let i = 0; i <= 80; i++) { const x = xm - span / 2 + span * i / 80, y = y0 + 40 + defl(x, span, dpx) + off; i ? c.lineTo(x, y) : c.moveTo(x, y); }
        c.lineWidth = Math.max(2, p.h * 1.1); c.strokeStyle = j ? '#5a7090' : '#2b3a55'; c.stroke();
      }
      c.lineCap = 'butt';
      for (const x of [x0, x1]) { c.beginPath(); c.moveTo(x - 12, 160); c.lineTo(x + 12, 160); c.lineTo(x, 130); c.closePath(); c.fillStyle = '#aaa'; c.fill(); }
      const yTop = y0 + 40 + defl(xm, x1 - x0, dpx) - 4;
      if (F > 0) { const len = 14 + 8 * p.F; c.strokeStyle = '#c0392b'; c.lineWidth = 4; line(c, xm, yTop - len, xm, yTop - 4); c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(xm - 8, yTop - 12); c.lineTo(xm + 8, yTop - 12); c.lineTo(xm, yTop); c.fill(); txt(c, 'F = ' + fmt(p.F, 1) + ' kN', xm + 14, yTop - len + 8, '#c0392b', 'bold 13px sans-serif'); }
      c.setLineDash([4, 4]); c.strokeStyle = '#888'; c.lineWidth = 1; line(c, xm - 90, y0 + 40, xm + 90, y0 + 40); c.setLineDash([]);
      if (dl > 1) { c.strokeStyle = '#2a6fd1'; c.lineWidth = 2; line(c, xm + 70, y0 + 40, xm + 70, y0 + 40 + dpx); txt(c, 'δ = ' + fmt(dl, 0) + ' mm', xm + 76, y0 + 40 + dpx / 2 + 4, '#2a6fd1', 'bold 12px sans-serif'); }
      txt(c, p.n + ' blad × ' + fmt(p.h, 1) + ' mm', 20, 20, '#235', 'bold 13px sans-serif'); txt(c, 'Spännvidd ' + p.L + ' mm · bredd 60 mm · E = 206 GPa', 20, 38, '#555', '12px sans-serif');
      const col = sig > 1000 ? '#c0392b' : sig > 700 ? '#e07b00' : '#2a9d3f'; c.fillStyle = '#eee'; c.fillRect(20, 232, 300, 12); c.fillStyle = col; c.fillRect(20, 232, 300 * Math.min(1, sig / 1200), 12); c.strokeStyle = '#999'; c.strokeRect(20, 232, 300, 12);
      txt(c, 'spänning ' + fmt(sig, 0) + ' MPa' + (sig > 1000 ? '  ⚠ över flytgränsen' : ''), 330, 243, col, 'bold 12px sans-serif');
      return `Nedböjning <strong>${fmt(dl, 1)} mm</strong> · styvhet ${fmt(kst, 0)} N/mm · maxspänning ${fmt(sig, 0)} MPa. Styvheten växer med <em>tjockleken i kubik</em> (h³) och minskar med spännvidden i kubik (L³); bladen delar lasten (n gånger så stor styvhet utan friktion). Friktion mellan bladen ger <em>hysteres</em> – en inbyggd dämpning.`;
    },
    quiz: [
      { q: 'Du dubblar bladets tjocklek (samma last och längd). Hur ändras styvheten?', options: ['2 gånger större', '4 gånger större', '8 gånger större', 'Oförändrad'], answer: 2, why: 'I = b·h³/12, så styvheten växer med h³: dubbel tjocklek → 8 gånger styvare. Därför är tjocklek det kraftfullaste vredet i fjäderdesign.' },
      { q: 'Du gör fjädern dubbelt så lång (spännvidd). Vad händer med nedböjningen?', options: ['Dubbleras', 'Fördubblas inte – den blir 8 gånger så stor', 'Halveras', 'Oförändrad'], answer: 1, why: 'δ ∝ L³: dubbel spännvidd → 8 gånger större nedböjning – långa fjädrar är mjuka.' },
      { q: 'Vad händer ungefär om du dubblar antalet (lika) blad och låter dem dela lasten?', options: ['Nedböjningen halveras', 'Nedböjningen dubbleras', 'Den ändras inte', 'Spänningen dubbleras'], answer: 0, why: 'Bladen delar lasten: n gånger så många blad → n gånger så hög styvhet (och spänningen i varje blad sjunker i samma mån).' },
      { q: 'Vad ger friktionen mellan bladen?', options: ['Ingenting', 'Icke-linjärt beteende och hysteres – fjädern dämpar rörelsen men slits, korroderar och kräver omsorg', 'Högre styvhet utan nackdelar', 'Mindre nedböjning utan slitage'], answer: 1, why: 'Interblad-friktionen ger hysteres (en slags inbyggd dämpning), men leder också till utmattning och korrosion – klämkrafter och blad-mellanlägg påverkar spänningsfördelningen.' },
    ],
  });

  (window.TRACKS ||= []).push({ id: 'mekanismlab', name: 'Mekanismlabbet: kam, Genève, spärrhake, Oldham, fyrledslänk, skotskt ok, bladfjäder', icon: '⚙️', type: 'lab', labs: [cam, geneva, rat, oldham, four, scotch, leaf] });
})();
