// 🎯 Nivåmätaren (prototyp, typ 'levelmeter'): vad du kan i Lärospel jämfört med en grov referensnivå – skola eller frågesport.
// Räknar saker du KAN (kunskapskartans 'known' + 'due') per område och jämför med ett mål per nivå.
// OBS: målen är en första grov skattning, inte officiella. De ska kalibreras mot Skolverkets centrala innehåll och riktiga frågebanker;
// justera siffrorna i LEVELS nedan. Domänerna följer hometools-områdena (window.TRACK_AREAS).
(() => {
  // mål = antal saker man "kan" i området för att ha nivån. Siffrorna är medvetet enkla att ändra.
  const DOMAINS = { samhalle: 'Historia, samhälle, geografi', natur: 'Natur och vetenskap', sprak: 'Språk', matte: 'Matte och logik', kultur: 'Kultur' };
  const LEVELS = [
    { id: 'as6', icon: '🎒', name: 'Grundskola åk 6 (grov)', kind: 'skola', goal: { samhalle: 150, natur: 60, sprak: 150, matte: 40, kultur: 20 } },
    { id: 'as9', icon: '📘', name: 'Grundskola åk 9 (grov)', kind: 'skola', goal: { samhalle: 350, natur: 150, sprak: 300, matte: 100, kultur: 60 } },
    { id: 'gy', icon: '🎓', name: 'Gymnasiet – allmänbildning (grov)', kind: 'skola', goal: { samhalle: 700, natur: 300, sprak: 500, matte: 180, kultur: 150 } },
    { id: 'pub', icon: '🍻', name: 'Frågesport: pubquiz', kind: 'trivia', goal: { samhalle: 450, natur: 200, sprak: 150, matte: 60, kultur: 200 } },
    { id: 'tv', icon: '📺', name: 'Frågesport: tv-kvartsfinal', kind: 'trivia', goal: { samhalle: 1200, natur: 500, sprak: 350, matte: 120, kultur: 500 } },
  ];
  function mine() {
    const areas = window.TRACK_AREAS || [], out = {}; Object.keys(DOMAINS).forEach(k => out[k] = 0);
    (knowledgeInventory() || []).forEach(i => { const a = areas.find(x => x[2].includes(i.track.id)); if (a && a[0] in out) out[a[0]] += (i.known || 0) + (i.due || 0); });
    return out;
  }
  const bar = p => `<span style="display:inline-block;width:140px;height:10px;background:#0002;border-radius:6px;vertical-align:middle"><span style="display:block;height:100%;width:${Math.min(100, p)}%;background:${p >= 100 ? '#3bb273' : '#f2c14e'};border-radius:6px"></span></span>`;
  function show(track) {
    stopTimer(); const m = mine();
    const rows = LEVELS.map(l => { const per = Object.keys(DOMAINS).map(k => ({ k, have: m[k], goal: l.goal[k], p: Math.round(100 * Math.min(1, m[k] / l.goal[k])) })); const total = Math.round(per.reduce((s, x) => s + x.p, 0) / per.length); const weak = per.slice().sort((a, b) => a.p - b.p)[0]; return { l, per, total, weak }; });
    const best = rows.filter(r => r.per.every(x => x.p >= 100)).pop();
    app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
      <p class="legend">Hur ligger din kunskap till jämfört med en nivå? Mätaren räknar vad du <strong>kan</strong> i varje område och jämför med ett mål per nivå. <em>Prototyp:</em> målen är en grov skattning och ska kalibreras mot läroplaner och riktiga frågebanker.</p>
      <p><strong>${best ? `Du når nivån ${best.l.icon} ${best.l.name}!` : 'Du har inte nått någon hel nivå än – här är vägen dit.'}</strong> <small>(Dina kunskaper: ${Object.entries(DOMAINS).map(([k, n]) => `${n} ${m[k]}`).join(' · ')})</small></p>
      ${rows.map(r => `<details ${r === rows[0] ? 'open' : ''}><summary>${r.l.icon} <strong>${esc(r.l.name)}</strong> – ${r.total} % ${bar(r.total)}</summary>
        <ul>${r.per.map(x => `<li>${esc(DOMAINS[x.k])}: ${x.have} av ${x.goal} ${bar(x.p)}</li>`).join('')}</ul>
        <small>Svagaste området: <strong>${esc(DOMAINS[r.weak.k])}</strong> – ${r.weak.goal - r.weak.have > 0 ? `${r.weak.goal - r.weak.have} saker kvar` : 'klart'}.</small></details>`).join('')}`;
    app.querySelector('.back').onclick = showHome;
  }
  const orig = window.showTrackPage; if (typeof orig !== 'function') return;
  window.showTrackPage = function (track) { if (track && track.type === 'levelmeter') { stopTimer(); return show(track); } return orig.apply(this, arguments); };
})();
(window.TRACKS ||= []).push({ id: 'nivamatare', name: 'Nivåmätaren', icon: '🎯', type: 'levelmeter', home: 'Din kunskap mot skolnivåer och frågesport' });
