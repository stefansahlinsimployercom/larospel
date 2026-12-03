// ⚙️ Din progress i det här ämnet – tillval längst ner på varje ämnessida (stängd ruta, aldrig i vägen).
// Statistik per spel (antal omgångar, senast spelat, hur mycket du kan) och två verktyg:
//   🔁 Kör igen: allt du kan i spelet blir "dags att repetera" – ett rätt svar till krävs. Inget raderas.
//   🗑️ Töm: tar bort vad du kan i spelet (omgångshistoriken finns kvar). Kräver att man skriver TÖM, och kan ångras.
// Använder Store, KNOWN_AT, esc, showTrack, gameToast.

function ptoolsPks(track) {
  const d = Store.load(), pks = new Set();
  [d.known, d.review, d.stats || {}].forEach(o => Object.keys(o || {}).forEach(pk => { if (pk === track.id || pk.startsWith(track.id + '/')) pks.add(pk); }));
  return [...pks].sort();
}
function ptoolsLabel(track, pk) {
  const rest = pk.slice(track.id.length + 1), first = rest.split(/[/:|]/)[0];
  const L = track.languages, lp = L && rest.match(/^(\w+)-(\w+)$/);
  if (lp && L[lp[1]] && L[lp[2]]) return `🌍 ${L[lp[1]]} → ${L[lp[2]]}`;
  const sub = (track.sets || track.categories || []).find(s => s.id === first || s.id === rest);
  return sub ? `${sub.icon || ''} ${sub.name}${rest !== sub.id ? ` <span class="small">(${esc(rest.slice(sub.id.length + 1))})</span>` : ''}` : esc(rest || track.name);
}
function ptoolsAgo(iso) {
  if (!iso) return 'aldrig';
  const min = (Date.now() - new Date(iso)) / 6e4;
  return min < 2 ? 'nyss' : min < 60 ? `${Math.round(min)} min sedan` : min < 1440 ? `${Math.round(min / 60)} tim sedan` : `${Math.round(min / 1440)} dagar sedan`;
}
function ptoolsHtml(track) {
  const pks = ptoolsPks(track), d = Store.load(), now = Store.now();
  const undo = Store.getSetting('progressUndo');
  if (!pks.length && !(undo && undo.track === track.id)) return '';
  const rows = pks.map(pk => {
    const k = d.known[pk] || {}, r = d.review[pk] || {};
    const known = Object.values(k).filter(v => v >= KNOWN_AT).length;
    const due = Object.entries(r).filter(([key, s]) => s.due <= now && (k[key] || 0) >= KNOWN_AT).length;
    const att = (d.attempts || []).filter(a => a.quiz === pk || String(a.quiz).startsWith(pk + '/'));
    const last = att.length ? att[att.length - 1].at : null, recent = last && Date.now() - new Date(last) < 36e5;
    return `<tr><td>${ptoolsLabel(track, pk)}</td><td>${known}${due ? ` <span class="small">(${due} att repetera)</span>` : ''}</td><td>${att.length}</td>
      <td>${ptoolsAgo(last)}${recent && known ? ' ⏱️' : ''}</td>
      <td class="ptbtns"><button class="link" data-again="${esc(pk)}" ${known - due > 0 ? '' : 'disabled'}>🔁 Kör igen</button> <button class="link" data-clear="${esc(pk)}">🗑️ Töm…</button></td></tr>`;
  }).join('');
  return `<details class="ptools"><summary>⚙️ Din progress i det här ämnet</summary>
    <p class="small">⏱️ = spelat den senaste timmen. Om du bara testade eller körde för tätt inpå: <strong>🔁 Kör igen</strong> gör att allt du kan i spelet räknas som "dags att repetera" – du måste klara det en gång till, gärna lite senare. Ingenting raderas.</p>
    <table class="pttable"><tr><th>Spel</th><th>Kan</th><th>Omgångar</th><th>Senast</th><th></th></tr>${rows}</table>
    <div id="ptconfirm"></div>
    ${undo && undo.track === track.id ? `<p><button class="btn secondary" id="ptundo">↩️ Ångra: ${undo.kind === 'clear' ? 'tömning' : '"kör igen"'} av ${esc(undo.label)}</button></p>` : ''}
  </details>`;
}
function ptoolsSnapshot(track, pk, kind) {
  const d = Store.load();
  Store.setSetting('progressUndo', { track: track.id, pk, kind, label: ptoolsLabel(track, pk).replace(/<[^>]+>/g, '').trim(),
    known: d.known[pk] || null, review: d.review[pk] || null, stats: (d.stats || {})[pk] || null });
}
function ptoolsWire(track, box) {
  const reopen = () => { showTrack(track); const det = app.querySelector('.ptools'); if (det) { det.open = true; det.scrollIntoView({ block: 'nearest' }); } };
  box.querySelectorAll('[data-again]').forEach(b => b.onclick = () => {
    const pk = b.dataset.again; ptoolsSnapshot(track, pk, 'again');
    const d = Store.load(), k = d.known[pk] || {}, r = d.review[pk] ||= {}, t = Store.now();
    Object.entries(k).forEach(([key, v]) => { if (v >= KNOWN_AT) r[key] = { step: (r[key] && r[key].step) || 0, due: t - 1000 }; });
    Store.save(d);
    if (typeof gameToast === 'function') gameToast('🔁 Kör det en gång till när du vill – gärna lite senare');
    reopen();
  });
  box.querySelectorAll('[data-clear]').forEach(b => b.onclick = () => {
    const pk = b.dataset.clear, c = box.querySelector('#ptconfirm');
    c.innerHTML = `<div class="rnote bad">Töm vad du kan i <strong>${ptoolsLabel(track, pk)}</strong>? Omgångshistoriken finns kvar, och du kan ångra direkt efteråt.
      <br>Skriv <strong>TÖM</strong> för att bekräfta: <input id="ptword" autocomplete="off" size="6"> <button class="btn" id="ptdo" disabled>Töm</button> <button class="btn secondary" id="ptno">Avbryt</button></div>`;
    const inp = c.querySelector('#ptword'), go = c.querySelector('#ptdo');
    inp.focus();
    inp.oninput = () => { go.disabled = inp.value.trim().toUpperCase() !== 'TÖM'; };
    c.querySelector('#ptno').onclick = () => { c.innerHTML = ''; };
    go.onclick = () => {
      ptoolsSnapshot(track, pk, 'clear');
      const d = Store.load(); delete d.known[pk]; delete d.review[pk]; if (d.stats) delete d.stats[pk];
      Store.save(d);
      if (typeof gameToast === 'function') gameToast('🗑️ Tömt – du kan ångra längst ner');
      reopen();
    };
  });
  const u = box.querySelector('#ptundo');
  if (u) u.onclick = () => {
    const s = Store.getSetting('progressUndo'), d = Store.load();
    [['known', d.known], ['review', d.review], ['stats', d.stats ||= {}]].forEach(([f, o]) => { if (s[f]) o[s.pk] = s[f]; else delete o[s.pk]; });
    Store.save(d); Store.setSetting('progressUndo', null);
    if (typeof gameToast === 'function') gameToast('↩️ Ångrat');
    reopen();
  };
}
// Läggs till efter att ämnessidan ritats (anropas från showTrack i game.js)
function addProgressTools(track) {
  if (!app.querySelector('.back') || app.querySelector('.ptools')) return;
  const html = ptoolsHtml(track); if (!html) return;
  const box = document.createElement('div'); box.innerHTML = html;
  app.appendChild(box);
  ptoolsWire(track, box);
}
