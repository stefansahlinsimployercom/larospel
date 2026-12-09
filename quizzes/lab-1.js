(window.TRACKS ||= []).push({
  id: 'algolab', name: 'Algoritmlabbet', icon: '🔬', type: 'lab',
  labs: [
    { id: 'fourier', name: 'Fourier – bygg en ton av vågor', icon: '🌊', blurb: 'Sinusvågor blir en fyrkantsvåg',
      intro: 'Den <strong>grå</strong> linjen är en fyrkantsvåg. Den <strong style="color:#e07020">orange</strong> kurvan är en summa av de första sinusvågorna (bara udda övertoner). Öka antalet och se hur summan närmar sig fyrkanten.',
      sliders: [{ id: 'n', label: 'Antal övertoner', min: 1, max: 15, step: 1, value: 1 }],
      draw(c, p, W, H) {
        const my = H / 2, A = 80, X = x => 20 + x / (4 * Math.PI) * (W - 40);
        c.strokeStyle = '#888'; c.lineWidth = 2; c.beginPath();
        for (let i = 0; i <= 400; i++) { const x = i / 400 * 4 * Math.PI, y = Math.sin(x) >= 0 ? 1 : -1; i ? c.lineTo(X(x), my - A * y) : c.moveTo(X(x), my - A * y); }
        c.stroke(); c.strokeStyle = '#e07020'; c.lineWidth = 3; c.beginPath();
        for (let i = 0; i <= 400; i++) { const x = i / 400 * 4 * Math.PI; let s = 0; for (let k = 1; k <= p.n; k++) s += Math.sin((2 * k - 1) * x) / (2 * k - 1); s *= 4 / Math.PI; i ? c.lineTo(X(x), my - A * s) : c.moveTo(X(x), my - A * s); }
        c.stroke(); return `Summerar ${p.n} sinusvåg${p.n > 1 ? 'or' : ''}.`;
      },
      quiz: [
        { q: 'Vad händer med summan när du lägger till fler övertoner?', options: ['Den liknar fyrkanten allt mer', 'Den blir plattare', 'Den ändras inte'], answer: 0, why: 'Varje ny våg rättar till felet lite till, så kanterna blir brantare och topparna plattare.' },
        { q: 'Kan en rak, hård kant byggas av mjuka sinusvågor?', options: ['Nej, aldrig', 'Ja, i gränsen med oändligt många', 'Bara med tre vågor'], answer: 1, why: 'Med oändligt många övertoner blir summan fyrkantsvågen (med litet "ringande" vid kanterna kvar för varje ändligt antal).' },
        { q: 'Varför behövs höga frekvenser?', options: ['För att göra tonen starkare', 'För att forma de skarpa hörnen', 'För att göra den långsammare'], answer: 1, why: 'Snabba svängningar behövs för snabba förändringar, som de lodräta kanterna.' }] },
    { id: 'gradient', name: 'Gradientnedstigning – kulan i dalen', icon: '⛰️', blurb: 'Kulan rullar mot en dal',
      intro: 'Kurvan har två dalar. Kulan tar steg nedåt: nytt x = x − steglängd · lutning. Välj start och steglängd och tryck på knapparna. Den <strong>djupaste</strong> dalen är den globala.',
      sliders: [{ id: 'x0', label: 'Startposition', min: -2.2, max: 2.2, step: 0.1, value: 1.8 }, { id: 'lr', label: 'Steglängd (learning rate)', min: 0.01, max: 1.2, step: 0.01, value: 0.1 }],
      onSlider(p, id) { if (id === 'x0') p.x = p.x0; },
      init(p) { p.x = p.x0; p.n = 0; },
      actions: [
        { label: 'Ta 1 steg', run(p, r) { p.x -= p.lr * (p.x ** 3 - 2 * p.x + 0.3); p.x = Math.max(-3, Math.min(3, p.x)); p.n++; r(); } },
        { label: 'Kör 20 steg', run(p, r) { let k = 0; const t = setInterval(() => { p.x -= p.lr * (p.x ** 3 - 2 * p.x + 0.3); p.x = Math.max(-3, Math.min(3, p.x)); p.n++; r(); if (++k >= 20 || !document.body.contains(document.querySelector('canvas'))) clearInterval(t); }, 150); } },
        { label: 'Börja om', run(p, r) { p.x = p.x0; p.n = 0; r(); } }],
      draw(c, p, W, H) {
        const f = x => x ** 4 / 4 - x * x + 0.3 * x, X = x => W / 2 + x * 120, Y = y => H - 40 - (y + 1.2) * 70;
        c.strokeStyle = '#3366cc'; c.lineWidth = 3; c.beginPath();
        for (let i = 0; i <= 300; i++) { const x = -2.5 + i / 300 * 5; i ? c.lineTo(X(x), Y(f(x))) : c.moveTo(X(x), Y(f(x))); }
        c.stroke(); const x = p.x, y = Math.max(-1.5, Math.min(3, f(x)));
        c.fillStyle = '#e03030'; c.beginPath(); c.arc(X(x), Y(y) - 9, 9, 0, 7); c.fill();
        const dead = Math.abs(x) >= 3, side = x < -0.1 ? 'den globala (djupaste) dalen' : x > 0.1 ? 'den lokala (grunda) dalen' : 'toppen mellan dalarna';
        return `Steg: ${p.n} · x = ${x.toFixed(2)} · f(x) = ${f(x).toFixed(2)} · ${dead ? 'kulan har flugit iväg!' : 'nära ' + side}`;
      },
      quiz: [
        { q: 'Vad händer om steglängden är för stor (t.ex. 1.0)?', options: ['Kulan hittar dalen snabbare', 'Kulan studsar förbi och kan fara iväg', 'Ingenting'], answer: 1, why: 'Stora steg hoppar över dalbotten och kan landa högre upp på andra sidan.' },
        { q: 'Vad händer med en mycket liten steglängd (0.01)?', options: ['Den hittar aldrig dalen', 'Den kommer dit men väldigt långsamt', 'Den hittar globala dalen alltid'], answer: 1, why: 'Små steg är säkra men kräver många steg.' },
        { q: 'Startar du till höger (x = 1.8) – vilken dal hamnar du i?', options: ['Den lokala, grunda dalen', 'Den globala, djupaste dalen', 'Ingen'], answer: 0, why: 'Gradientnedstigning går bara nedåt från där man står, så startpunkten avgör vilken dal man fastnar i.' }] },
    { id: 'montecarlo', name: 'Monte Carlo – hitta π med slump', icon: '🎯', blurb: 'Slumppunkter skattar π',
      intro: 'Vi slumpar punkter i en kvadrat med en inskriven cirkel. Andelen som hamnar <span style="color:#2a9d3f">inne</span> i cirkeln är π/4, så π ≈ 4 · inne / alla.',
      sliders: [{ id: 'n', label: 'Antal punkter', min: 10, max: 5000, step: 10, value: 100 }],
      actions: [{ label: 'Slumpa om', run(p, r) { p.pts = null; r(); } }],
      draw(c, p, W, H) {
        const S = H - 10, ox = (W - S) / 2, oy = 5;
        if (!p.pts) p.pts = [];
        while (p.pts.length < p.n) p.pts.push([Math.random(), Math.random()]);
        if (p.pts.length > p.n) p.pts.length = p.n;
        c.strokeStyle = '#333'; c.lineWidth = 2; c.strokeRect(ox, oy, S, S); c.beginPath(); c.arc(ox + S / 2, oy + S / 2, S / 2, 0, 7); c.stroke();
        let ins = 0; p.pts.forEach(([a, b]) => { const i = (a - .5) ** 2 + (b - .5) ** 2 <= .25; if (i) ins++; c.fillStyle = i ? '#2a9d3f' : '#d33'; c.fillRect(ox + a * S - 1, oy + b * S - 1, 2.5, 2.5); });
        const e = 4 * ins / p.n; return `Inne: ${ins} av ${p.n} → π ≈ <strong>${e.toFixed(4)}</strong> (fel ${Math.abs(e - Math.PI).toFixed(4)})`;
      },
      quiz: [
        { q: 'Vilken andel av punkterna förväntas hamna inne i cirkeln?', options: ['π/4 ≈ 78,5 %', '50 %', 'π/2 ≈ 157 %'], answer: 0, why: 'Cirkelns area πr² delat med kvadratens (2r)² = π/4.' },
        { q: 'Vad händer med skattningen när du ökar antalet punkter?', options: ['Den blir i regel mer exakt', 'Den blir alltid sämre', 'Den ändras aldrig'], answer: 0, why: 'Slumpens fel krymper ungefär med 1/√N, så fler punkter ger säkrare svar.' },
        { q: 'Trycker du Slumpa om med samma antal punkter – får du samma π?', options: ['Ja, exakt samma', 'Nej, lite olika varje gång', 'Alltid 3,14'], answer: 1, why: 'Det är slump – varje körning ger en något annorlunda skattning.' }] }
  ]
});
