// 🎯 Nivåmätaren (prototyp, typ 'levelmeter'): vad du kan i Lärospel, mätt mot roliga måttstockar – med glimten i ögat.
// Räknar saker du KAN (kunskapskartans 'known' + 'due') per område. Allt här är skattningar för skojs skull, inte officiella nivåer.
// Läroplans- och skolnivåer (Skolverket) finns bara som idé i projektplanen (PRIORITERAD_LISTA.md) – de visas inte på sidan.
// Domänerna följer hometools-områdena (window.TRACK_AREAS). Justera siffrorna i BENCH / TITLES nedan.
(() => {
  const DOMAINS = { samhalle: 'Historia, samhälle, geografi', natur: 'Natur och vetenskap', sprak: 'Språk', matte: 'Matte och logik', kultur: 'Kultur' };
  const KEYS = Object.keys(DOMAINS);
  const g = (samhalle, natur, sprak, matte, kultur) => ({ samhalle, natur, sprak, matte, kultur });

  // 🪜 Titlar efter hur mycket du kan totalt
  const TITLES = [
    [0, '🌱', 'Nyfiken nybörjare', 'Alla stora kunskapsimperier började med ett enda rätt svar.'],
    [50, '🔍', 'Frågvis', 'Du har börjat ställa frågor även när ingen frågat dig.'],
    [150, '☕', 'Fikarummets favorit', 'Folk vänder sig till dig när diskussionen kör fast.'],
    [400, '🚶', 'Tipspromenadens talang', 'Du tippar rätt – och har åsikter om hur frågorna formulerats.'],
    [800, '🍻', 'Pubquizens hemliga vapen', 'Laget vill ha dig på sin sida. Bordet bredvid vill ha dig diskvalificerad.'],
    [1500, '🍷', 'Middagsbordets stjärna', 'Du tar nästa fråga med "Faktiskt …" och människor lyssnar.'],
    [2500, '📚', 'Levande uppslagsverk', 'Wikipedia har börjat se dig som konkurrent.'],
    [4000, '🧙', 'Besserwisser av nådens år', 'Du har rätt så ofta att det börjar bli irriterande. Kärleksfullt irriterande.'],
    [6000, '🏛️', 'Stadsbibliotekets hemliga ägare', 'Bibliotekarien nickar åt dig. Du nickar tillbaka.'],
    [9000, '🌌', 'Den som svarar "det beror på" – och har rätt', 'Här uppe är luften tunn och fotnoterna många.'],
  ];

  // 📏 Måttstockar: mål per område. Täckning = summan av dina saker (högst målet per område) / summan av målen.
  const BENCH = [
    { id: 'fika', icon: '☕', name: 'Fikarummets orakel', goal: g(60, 30, 30, 10, 30), yes: 'Du håller en hel fikarast utan att prata om vädret.', no: 'Fikarasten är fortfarande farlig terräng.' },
    { id: 'tips', icon: '🚶', name: 'Tipspromenadens skräck', goal: g(150, 80, 40, 20, 100), yes: 'Du tippar 10 av 12 – och förklarar varför de två andra var dåliga frågor.', no: 'Du tippar nog 7 av 12 och gissar på resten med rak rygg.' },
    { id: 'kors', icon: '🧩', name: 'Korsordslösaren', goal: g(150, 80, 200, 20, 100), yes: 'Du fyller i "huvudstad i Peru" utan att blinka.', no: 'Du lämnar fortfarande tomma rutor – och lite av stoltheten.' },
    { id: 'pub', icon: '🍻', name: 'Pubquizens hemliga vapen', goal: g(450, 200, 150, 60, 200), yes: 'Ditt lag har aldrig kommit sist. Det är din förtjänst, och de vet om det.', no: 'Laget vill ha dig kvar – men helst vid baren.' },
    { id: 'res', icon: '🌍', name: 'Den vana resenären', goal: g(300, 80, 600, 10, 150), yes: 'Du klarar flygplatsen, taxin och lunchen – på flera språk.', no: 'Du klarar flygplatsen. Mest. Med hjälp av gester.' },
    { id: 'siff', icon: '🧮', name: 'Siffertrollet', goal: g(80, 150, 40, 250, 20), yes: 'Du ser procenten på rea-skylten innan den är uppsatt.', no: 'Du frågar fortfarande kassören vad 30 % av 799 blir.' },
    { id: 'lab', icon: '🧪', name: 'Laboratoriets hjärna', goal: g(150, 500, 100, 200, 50), yes: 'Du förklarar fotosyntes för en femåring – och femåringen förstår.', no: 'Du vet att det är "något med klorofyll" och det räcker långt.' },
    { id: 'kult', icon: '🎭', name: 'Kulturkonsumenten', goal: g(300, 100, 200, 20, 400), yes: 'Du hänger med på vernissagen och i teaterfoajén.', no: 'Du nickar allvarsamt åt konst du inte riktigt greppar.' },
    { id: 'midd', icon: '🍷', name: 'Middagsgästen utan mobil', goal: g(600, 250, 200, 80, 250), yes: 'Du följer samtalet från förrätt till kaffe – utan att googla under bordet.', no: 'Mobilen ligger kvar i fickan, men tummarna kliar.' },
    { id: 'tv', icon: '📺', name: 'Tv-frågesportens kvartsfinal', goal: g(1200, 500, 350, 120, 500), yes: 'Du svarar före programledaren hunnit läsa klart frågan.', no: 'Du ropar rätt svar åt tv:n – men det räknas inte ännu.' },
    { id: 'wiki', icon: '🗂️', name: 'Den levande Wikipedia-fliken', goal: g(2500, 1000, 800, 250, 1000), yes: 'Du har färre annonser, men samma ton: "Enligt vissa källor …".', no: 'Fliken laddar fortfarande.' },
    { id: 'ren', icon: '🦸', name: 'Renässansmänniskan', goal: g(1000, 600, 500, 250, 600), yes: 'Leonardo hade nickat. Kanske ställt en följdfråga.', no: 'Ett par områden hänger efter de andra.' },
  ];

  const AGE = t => Math.round(6 + 14 * Math.sqrt(t / 3000));
  const PERSONA = {
    samhalle: ['📜', 'Historiebuffen', 'Du ser mönstren i tidens gång – och vet vilket år det hände.'],
    natur: ['🔬', 'Naturnörden', 'Du vet vad som händer när ett lövträd andas.'],
    sprak: ['🗣️', 'Språkkameleonten', 'Du byter ord, accent och ibland personlighet efter landet.'],
    matte: ['🧮', 'Siffertrollet', 'Du upptäcker rabattfällor innan kassören gör det.'],
    kultur: ['🎭', 'Kulturräven', 'Du kan namnet på verket, konstnären och kritikerns sura recension.'],
  };

  function mine() {
    const areas = window.TRACK_AREAS || [], out = {}, tracks = [];
    KEYS.forEach(k => out[k] = 0);
    (knowledgeInventory() || []).forEach(i => {
      const a = areas.find(x => x[2].includes(i.track.id)), n = (i.known || 0) + (i.due || 0);
      if (a && a[0] in out) out[a[0]] += n;
      if (n >= 15) tracks.push(i.track);
    });
    return { m: out, tracks };
  }
  const coverage = (b, m) => KEYS.reduce((s, k) => s + Math.min(m[k], b.goal[k]), 0) / KEYS.reduce((s, k) => s + b.goal[k], 0);
  const bar = p => `<span style="display:inline-block;width:140px;height:10px;background:#0002;border-radius:6px;vertical-align:middle"><span style="display:block;height:100%;width:${Math.min(100, p)}%;background:${p >= 100 ? '#3bb273' : '#e0a030'};border-radius:6px"></span></span>`;

  function show(track) {
    stopTimer();
    const { m, tracks } = mine(), total = KEYS.reduce((s, k) => s + m[k], 0);
    let ti = 0; TITLES.forEach((t, i) => { if (total >= t[0]) ti = i; });
    const T = TITLES[ti], nextT = TITLES[ti + 1], toNext = nextT ? nextT[0] - total : 0;
    // typ: störst andel av tv-nivån; jämn fördelning = allroundugglan
    const ref = BENCH.find(b => b.id === 'tv').goal, share = KEYS.map(k => ({ k, p: m[k] / ref[k] })).sort((a, b) => b.p - a.p);
    const balanced = share[0].p > 0 && share[share.length - 1].p / share[0].p > 0.55 && total > 200;
    const P = balanced ? ['🦉', 'Allroundugglan', 'Ingen skamvrå – du är bra på det mesta och nyfiken på resten.'] : total < 30 ? ['🥚', 'Ännu oskriven', 'Din typ visar sig när du kan lite mer.'] : PERSONA[share[0].k];
    const weak = share[share.length - 1];
    const rows = BENCH.map(b => ({ b, p: Math.round(100 * coverage(b, m)) })).sort((a, b) => b.p - a.p);
    const done = rows.filter(r => r.p >= 100), nextBench = rows.find(r => r.p < 100);
    const miss = nextBench ? KEYS.map(k => ({ k, d: Math.max(0, nextBench.b.goal[k] - m[k]) })).sort((a, b) => b.d - a.d)[0] : null;
    app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${esc(track.name)}</h2>
      <div class="result" style="text-align:center"><div style="font-size:2.4em">${T[1]}</div><h3 style="margin:.2em 0">${esc(T[2])}</h3><small>${esc(T[3])}</small>
        <p>${nextT ? `Nästa titel: <strong>${nextT[1]} ${esc(nextT[2])}</strong> – ${toNext} saker kvar${toNext > 20 ? ` (ca ${Math.ceil(toNext / 15)} omgångar)` : ', nästan där!'}` : 'Du har nått toppen av stegen. Utsikten är bra.'}</p></div>
      <p><strong>${P[0]} Din typ: ${esc(P[1])}</strong><br><small>${esc(P[2])}</small></p>
      <p>🎂 <strong>Din kunskapsålder: ${AGE(total)} år</strong> <small>– oavsett vad personnumret säger.</small><br>
         ${total >= 30 ? `🕳️ <strong>Din skamvrå:</strong> ${esc(DOMAINS[weak.k])} (${m[weak.k]} saker). <small>Här ger varje omgång mest.</small><br>` : ''}
         🤖 <strong>Promptpotential:</strong> du kan briefa en AI i <strong>${tracks.length}</strong> ämnen – med termer och namn som en nybörjare inte ens vet finns.
         ${tracks.length ? '' : '<small>(Träna ett ämne till 15 saker så börjar den räknas.)</small>'} <button class="btn secondary" id="nmprompt">🧪 Till Promptlabbet</button></p>
      <h3>📏 Du mot måttstockarna <small>(${done.length} av ${BENCH.length} klarade)</small></h3>
      ${rows.map(({ b, p }) => `<details ${nextBench && b === nextBench.b ? 'open' : ''}><summary>${b.icon} <strong>${esc(b.name)}</strong> – ${p >= 100 ? '✅' : p + ' %'} ${bar(p)}</summary>
        <p>${esc(p >= 100 ? b.yes : b.no)}</p>
        <small>${KEYS.map(k => `${esc(DOMAINS[k])}: ${Math.min(m[k], b.goal[k])}/${b.goal[k]}`).join(' · ')}</small></details>`).join('')}
      ${nextBench ? `<p>🎯 <strong>Närmast att klara:</strong> ${nextBench.b.icon} ${esc(nextBench.b.name)} – mest saknas i <em>${esc(DOMAINS[miss.k])}</em> (${miss.d} saker).</p>` : '<p>🏆 Du har klarat alla måttstockar. Dags att hitta på nya!</p>'}
      <p class="small">Allt här är grova och glada skattningar, inte vetenskap. Siffrorna är lätta att justera i <code>nivamatare.js</code>.</p>`;
    app.querySelector('.back').onclick = showHome;
    app.querySelector('#nmprompt').onclick = () => { const t = TRACKS.find(x => x.id === 'promptlab'); if (t) showTrack(t); };
  }
  const orig = window.showTrackPage; if (typeof orig !== 'function') return;
  window.showTrackPage = function (track) { if (track && track.type === 'levelmeter') { stopTimer(); return show(track); } return orig.apply(this, arguments); };
})();
(window.TRACKS ||= []).push({ id: 'nivamatare', name: 'Nivåmätaren', icon: '🎯', type: 'levelmeter', home: 'Vilken titel har din kunskap? Mät dig mot roliga måttstockar' });
