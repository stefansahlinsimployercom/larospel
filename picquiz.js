// Känn igen bilden: en bild från Wikimedia Commons + fyra alternativ. Bilden hämtas från Wikipedia-artikelns
// sammanfattning (bara om den ligger på Commons, dvs. är fritt licensierad) och upphovsperson + licens visas.
// Inget lagras här – bilderna visas direkt från Wikimedia. Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer.

const PIC_ROUND = 8;
const picKey = it => it.k || it.n;   // k = egen nyckel när flera bilder har samma svar (t.ex. konststil)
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

// Engelskt gränssnitt: alternativen visas på engelska – it.en om det finns, annars engelska Wikipedia-titeln
// (en:-titlar direkt, andra via Wikipedias språklänkar). Nyckeln för progress är fortfarande it.n.
const picEnCache = new Map();
async function picEnNames(items) {
  if (typeof uiLang !== 'function' || uiLang() !== 'en') return;
  const need = items.filter(it => !it.en && !picEnCache.has(it.w));
  need.filter(it => it.w.startsWith('en:')).forEach(it => picEnCache.set(it.w, it.w.slice(3).replace(/_/g, ' ')));
  const byLang = {};
  need.filter(it => !it.w.startsWith('en:')).forEach(it => { const [l, t] = it.w.split(/:(.+)/); (byLang[l] ||= []).push([it.w, t.replace(/_/g, ' ')]); });
  for (const [lang, list] of Object.entries(byLang)) for (let k = 0; k < list.length; k += 50) {
    const part = list.slice(k, k + 50);
    try {
      const j = await (await fetch(`https://${lang}.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=langlinks&lllang=en&lllimit=500&titles=${encodeURIComponent(part.map(x => x[1]).join('|'))}`)).json();
      const q = j.query || {}, fwd = {};
      [...(q.normalized || []), ...(q.redirects || [])].forEach(r => fwd[r.from] = r.to);
      const en = {}; Object.values(q.pages || {}).forEach(pg => { if (pg.langlinks?.[0]) en[pg.title] = pg.langlinks[0]['*']; });
      part.forEach(([w, t]) => { let x = t; for (let n = 0; n < 3 && fwd[x]; n++) x = fwd[x]; if (en[x]) picEnCache.set(w, en[x]); });
    } catch {}
  }
}
function picName(it) {
  if (typeof uiLang !== 'function' || uiLang() !== 'en') return it.n;
  if (it.en) return it.en;
  const t = picEnCache.get(it.w); if (!t) return it.n;
  const base = t.replace(/\s*\([^)]*\)\s*$/, ''), par = (it.n.match(/\(([^)]+)\)\s*$/) || [])[1];   // "The Scream" + "(Munch)"
  return par && !base.includes(par) ? `${base} (${par})` : base;
}

function showPicTrack(track) {
  stopTimer();
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
    <p class="legend">Fria bilder från Wikimedia Commons – visas direkt därifrån, med fotograf eller konstnär och licens. Vad är det på bilden?</p>
    <p class="small"><label class="check"><input type="checkbox" id="only" ${Store.getSetting('onlyUnknown') !== false ? 'checked' : ''}> Träna bara det jag inte kan</label></p><div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  app.querySelector('#only').onchange = e => Store.setSetting('onlyUnknown', e.target.checked);
  const m = k => Store.known(`${track.id}/${k}`);
  track.sets.forEach(s => {
    const kn = s.items.filter(it => (m(s.id)[picKey(it)] || 0) >= KNOWN_AT).length;
    app.querySelector('.quizzes').appendChild(card(`<strong>${s.icon} ${s.name}</strong><small>${s.items.length} bilder · ${kn} kan du</small>
      <div class="progress"><div style="width:${Math.round(100 * kn / s.items.length)}%"></div></div>`, () => playPic(track, s, () => showPicTrack(track))));
  });
}

async function playPic(track, set, onBack) {
  stopTimer();
  app.innerHTML = `<button class="back">← ${track.name}</button><h2>${set.icon} ${set.name} <small class="lvl" id="pscore"></small></h2>
    ${set.warn ? `<p class="rnote bad small">⚠️ ${esc(set.warn)}</p>` : ''}<div class="dots" id="dots"></div><div id="pstage"><p>Hämtar bilder från Wikimedia Commons …</p></div>`;
  app.querySelector('.back').onclick = onBack;
  const m = Store.known(`${track.id}/${set.id}`);
  let cand = shuffle([...set.items]).sort((a, b) => ((m[picKey(a)] || 0) >= KNOWN_AT) - ((m[picKey(b)] || 0) >= KNOWN_AT));
  // "Träna bara det jag inte kan": kända bilder tas bara med när allt i serien redan är känt
  if (Store.getSetting('onlyUnknown') !== false) { const unk = cand.filter(it => (m[picKey(it)] || 0) < KNOWN_AT); if (unk.length) cand = unk; }
  const [pics] = await Promise.all([Promise.all(cand.map(picFor)), picEnNames(set.items)]);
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
    // set.groups: bara flaggor som ser likadana ut (samma grupp g) blir felaktiga alternativ
    const uniq = [...new Map(set.items.map(x => [x.n, x])).values()].filter(x => x.n !== it.n && (!set.groups || x.g === it.g));
    const opts = set.opts === 'all' ? [it, ...uniq].sort((a, b) => a.n.localeCompare(b.n, 'sv')) : shuffle([it, ...shuffle(uniq).slice(0, 3)]);
    stage.innerHTML = `<div class="picbox"><img src="${pic.src}" alt="Vad är det här?"><div class="small picc"><button type="button" class="linkbtn" id="piccbtn" title="Bildkällan kan avslöja svaret, därför visas den efter att du svarat">ⓘ Bildkälla</button><span id="picc" hidden>…</span></div></div>${it.t ? `<p class="pict"><strong>${esc(it.t)}</strong></p>` : ''}
      <div class="vopts col picopts${set.opts === 'all' ? ' picall' : ''}">${opts.map(o => `<button class="vopt" data-o="${esc(o.n)}">${esc(picName(o))}</button>`).join('')}</div><div id="pmsg"></div>`;
    picCredit(pic).then(c => { const el = stage.querySelector('#picc'); if (el) el.innerHTML = `${c} · <a href="${pic.page}" target="_blank" rel="noopener">Wikimedia Commons ↗</a>`; });
    // Bildkällan (upphovsperson) kan avslöja svaret – den visas efter svaret eller när man klickar på knappen.
    const showCredit = () => { const el = stage.querySelector('#picc'), bt = stage.querySelector('#piccbtn'); if (el) el.hidden = false; if (bt) bt.remove(); };
    stage.querySelector('#piccbtn').onclick = showCredit;
    stage.querySelectorAll('.vopt').forEach(b => b.onclick = () => {
      const ok = b.dataset.o === it.n;
      results.push(ok); showCredit();
      stage.querySelectorAll('.vopt').forEach(x => { x.disabled = true; if (x.dataset.o === it.n) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
      app.querySelector('#pscore').textContent = `${results.filter(Boolean).length}/${round.length}`;
      stage.querySelector('#pmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Rätt!' : `❌ ${uiLang?.() === 'en' ? 'It is' : 'Det är'} ${esc(picName(it))}.`}</strong>
        ${it.info ? `<br><span class="small">${esc(it.info)}</span>` : ''}${typeof kgHtml === 'function' ? kgHtml(`bild:${set.id}:${it.n}`) : ''}<br><button class="btn" id="pnext">${i + 1 < round.length ? 'Nästa bild →' : 'Se resultatet →'}</button></div>`;
      const nb = stage.querySelector('#pnext'); nb.focus();
      nb.onclick = () => { i++; i < round.length ? show() : finish(); };
    });
  }
  function finish() {
    dots();
    const score = results.filter(Boolean).length;
    Store.updateWords(`${track.id}/${set.id}`, round.map((r, k) => ({ key: picKey(r.it), ok: results[k] })));
    Store.addAttempt({ quiz: `${track.id}/${set.id}`, title: `${set.icon} ${set.name}`, at: new Date().toISOString(), score, total: round.length, secs: 0, missed: [] });
    stage.innerHTML = `<div class="result"><strong>${score === round.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${round.length} rätt
      <br><button class="btn" id="again">Kör igen</button></div>`;
    stage.querySelector('#again').onclick = () => playPic(track, set, onBack);
  }
  show();
}
