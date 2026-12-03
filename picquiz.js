// Känn igen bilden: en bild från Wikimedia Commons + fyra alternativ. Bilden hämtas från Wikipedia-artikelns
// sammanfattning (bara om den ligger på Commons, dvs. är fritt licensierad) och upphovsperson + licens visas.
// Inget lagras här – bilderna visas direkt från Wikimedia. Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer.

const PIC_ROUND = 8;
const picCache = new Map();
async function picFor(item) {
  if (picCache.has(item.w)) return picCache.get(item.w);
  const p = (async () => {
    try {
      const [lang, title] = item.w.split(/:(.+)/);
      const j = await (await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`)).json();
      const src = j.thumbnail && j.thumbnail.source;
      if (!src || !src.includes('/wikipedia/commons/')) return null;        // bara fria bilder från Commons
      const file = decodeURIComponent(src.split('/commons/thumb/')[1]?.split('/')[2] || src.split('/').pop());
      return { src, file, page: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}` };
    } catch { return null; }
  })();
  picCache.set(item.w, p);
  return p;
}
async function picCredit(pic) {
  try {
    const j = await (await fetch(`https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&prop=imageinfo&iiprop=extmetadata&titles=File:${encodeURIComponent(pic.file)}`)).json();
    const md = Object.values(j.query.pages)[0].imageinfo[0].extmetadata;
    const strip = h => new DOMParser().parseFromString(h || '', 'text/html').body.textContent.trim();
    const all = strip(md.Artist?.value) || 'okänd', lines = all.split(/\n+/);   // collage: många rader → första + "m.fl."
    let who = lines[0].trim();
    if (who.length > 60) who = who.slice(0, 57) + '…'; else if (lines.length > 1) who += ' m.fl.';
    return `Bild: ${esc(who)} · ${esc(md.LicenseShortName?.value || 'fri licens')}`;
  } catch { return 'Bild: Wikimedia Commons'; }
}

function showPicTrack(track) {
  stopTimer();
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
    <p class="legend">Fria bilder från Wikimedia Commons – visas direkt därifrån, med fotograf eller konstnär och licens. Vad är det på bilden?</p><div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  const m = k => Store.known(`bilder/${k}`);
  track.sets.forEach(s => {
    const kn = s.items.filter(it => (m(s.id)[it.n] || 0) >= KNOWN_AT).length;
    app.querySelector('.quizzes').appendChild(card(`<strong>${s.icon} ${s.name}</strong><small>${s.items.length} bilder · ${kn} kan du</small>
      <div class="progress"><div style="width:${Math.round(100 * kn / s.items.length)}%"></div></div>`, () => playPic(track, s, () => showPicTrack(track))));
  });
}

async function playPic(track, set, onBack) {
  stopTimer();
  app.innerHTML = `<button class="back">← ${track.name}</button><h2>${set.icon} ${set.name} <small class="lvl" id="pscore"></small></h2>
    ${set.warn ? `<p class="rnote bad small">⚠️ ${esc(set.warn)}</p>` : ''}<div class="dots" id="dots"></div><div id="pstage"><p>Hämtar bilder från Wikimedia Commons …</p></div>`;
  app.querySelector('.back').onclick = onBack;
  const m = Store.known(`bilder/${set.id}`);
  const cand = shuffle([...set.items]).sort((a, b) => ((m[a.n] || 0) >= KNOWN_AT) - ((m[b.n] || 0) >= KNOWN_AT));
  const pics = await Promise.all(cand.map(picFor));
  const round = cand.map((it, k) => ({ it, pic: pics[k] })).filter(x => x.pic).slice(0, PIC_ROUND);
  const stage = app.querySelector('#pstage');
  if (!stage) return;
  if (!round.length) { stage.innerHTML = '<p>Kunde inte hämta bilderna just nu (kräver internet).</p>'; return; }
  const results = [];
  let i = 0;
  const dots = () => app.querySelector('#dots').innerHTML = round.map((_, k) => `<span class="fdot ${k < results.length ? (results[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  function show() {
    dots();
    const { it, pic } = round[i];
    const opts = shuffle([it.n, ...shuffle(set.items.filter(x => x.n !== it.n)).slice(0, 3).map(x => x.n)]);
    stage.innerHTML = `<div class="picbox"><img src="${pic.src}" alt="Vad är det här?"><div class="small picc" id="picc">…</div></div>
      <div class="vopts col picopts">${opts.map(o => `<button class="vopt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="pmsg"></div>`;
    picCredit(pic).then(c => { const el = stage.querySelector('#picc'); if (el) el.innerHTML = `${c} · <a href="${pic.page}" target="_blank" rel="noopener">Wikimedia Commons ↗</a>`; });
    stage.querySelectorAll('.vopt').forEach(b => b.onclick = () => {
      const ok = b.dataset.o === it.n;
      results.push(ok);
      stage.querySelectorAll('.vopt').forEach(x => { x.disabled = true; if (x.dataset.o === it.n) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
      app.querySelector('#pscore').textContent = `${results.filter(Boolean).length}/${round.length}`;
      stage.querySelector('#pmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Rätt!' : `❌ Det är ${esc(it.n)}.`}</strong>
        ${typeof kgHtml === 'function' ? kgHtml(`bild:${set.id}:${it.n}`) : ''}<br><button class="btn" id="pnext">${i + 1 < round.length ? 'Nästa bild →' : 'Se resultatet →'}</button></div>`;
      const nb = stage.querySelector('#pnext'); nb.focus();
      nb.onclick = () => { i++; i < round.length ? show() : finish(); };
    });
  }
  function finish() {
    dots();
    const score = results.filter(Boolean).length;
    Store.updateWords(`bilder/${set.id}`, round.map((r, k) => ({ key: r.it.n, ok: results[k] })));
    Store.addAttempt({ quiz: `bilder/${set.id}`, title: `${set.icon} ${set.name}`, at: new Date().toISOString(), score, total: round.length, secs: 0, missed: [] });
    stage.innerHTML = `<div class="result"><strong>${score === round.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${round.length} rätt
      <br><button class="btn" id="again">Kör igen</button></div>`;
    stage.querySelector('#again').onclick = () => playPic(track, set, onBack);
  }
  show();
}
