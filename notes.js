// "Något skaver?" – snabba anteckningar medan man spelar (bara för spelaren i privat.js, t.ex. stefan),
// och en påminnelse om att spara ner sin progress då och då (för alla).
// Använder Store, Profiles, esc, exportProfile, activeDays (gamify.js), privIsMe (privat.js).

const Notes = {
  KEY: 'larospel-notes',
  all() { try { const a = JSON.parse(localStorage.getItem(this.KEY)); if (Array.isArray(a)) return a; } catch {} return []; },
  save(a) { try { localStorage.setItem(this.KEY, JSON.stringify(a)); } catch {} },
};
const notesOn = () => typeof privIsMe === 'function' && privIsMe();

function updateNotesBtn() {
  let b = document.getElementById('notebtn');
  if (!b) {
    b = Object.assign(document.createElement('button'), { id: 'notebtn', textContent: '📝', title: 'Något skaver? Skriv en anteckning om den här sidan' });
    b.onclick = () => showNotesPanel();
    document.body.appendChild(b);
  }
  b.hidden = !notesOn();
  // Mobil: den flytande knappen göms (se style.css) och en 📝 finns i sidhuvudet i stället
  let h = document.getElementById('notehdr');
  if (!h) {
    const box = document.querySelector('header .hbtns');
    if (box) {
      h = Object.assign(document.createElement('button'), { id: 'notehdr', textContent: '📝', title: 'Något skaver? Skriv en anteckning om den här sidan' });
      h.onclick = () => showNotesPanel();
      box.prepend(h);
    }
  }
  if (h) h.hidden = !notesOn();
}

// 📝-rutan: skriv en ny anteckning + hela listan, där man bockar av det som är löst.
// Sidans namn räknas ut när man sparar (och uppdateras medan rutan är öppen), så det blir rätt även om man bytt sida.
const NOTES_PER_PAGE = 15;
function notesPageName() {
  const h = (app.querySelector('h2')?.textContent || '').replace(/\s*[⏸▶] (Paus|Pause|Fortsätt|Resume)\s*$/, '').replace(/\s+/g, ' ').trim();
  const tr = typeof crumbTrack === 'function' ? crumbTrack() : null;
  if (!h) return 'Startsidan';
  return tr && !h.includes(tr.name) ? `${tr.icon} ${tr.name} › ${h}` : h;
}
function showNotesPanel() {
  document.getElementById('notespanel')?.remove();
  const en = typeof uiLang === 'function' && uiLang() === 'en', T = (sv, e) => en ? e : sv;
  const p = Object.assign(document.createElement('div'), { id: 'notespanel', className: 'notespanel' });
  p.setAttribute('role', 'dialog');
  let pg = 0, draft = '';
  const line = x => `- [${x.page}] ${x.text} (${new Date(x.at).toLocaleString('sv-SE', { dateStyle: 'short', timeStyle: 'short' })})`;
  const copy = (txt, btn, ok) => navigator.clipboard?.writeText(txt).then(() => { btn.textContent = ok; }, () => prompt(T('Kopiera texten:', 'Copy the text:'), txt));
  const onKey = e => { if (e.key === 'Escape') close(); };
  const close = () => { p.remove(); obs.disconnect(); document.removeEventListener('keydown', onKey); };
  const render = () => {
    const all = Notes.all(), showDone = p.dataset.done === '1';
    const open = all.filter(x => !x.done).length, solved = all.length - open;
    const sort = p.dataset.sort || localStorage.getItem('notes-sort') || 'new';
    const area = x => String(x.page || '').split(' › ')[0].trim();
    let list = all.map((x, i) => ({ x, i })).filter(({ x }) => showDone || !x.done).reverse();   // nyast först
    if (sort === 'old') list.reverse();
    if (sort === 'area') list.sort((a, b) => area(a.x).localeCompare(area(b.x), 'sv') || String(b.x.at).localeCompare(String(a.x.at)));
    const pages = Math.max(1, Math.ceil(list.length / NOTES_PER_PAGE)); pg = Math.min(pg, pages - 1);
    const shown = list.slice(pg * NOTES_PER_PAGE, (pg + 1) * NOTES_PER_PAGE);
    draft = p.querySelector('#nptext')?.value ?? draft;
    p.innerHTML = `<div class="np-head"><strong>📝 ${T('Något skaver?', 'Something feels off?')}</strong>
        <button class="npclose" id="npclose" title="${T('Stäng (Esc)', 'Close (Esc)')}" aria-label="${T('Stäng', 'Close')}">✕</button></div>
      <p class="small">${T('Sidan', 'Page')}: <b id="nppage">${esc(notesPageName())}</b></p>
      <textarea id="nptext" rows="3" placeholder="${T('Vad gjorde du, vad hände, vad väntade du dig?', 'What did you do, what happened, what did you expect?')}">${esc(draft)}</textarea>
      <p><button class="btn" id="npsave">${T('Spara anteckningen', 'Save the note')}</button> <button class="btn secondary" id="npclose2">${T('Stäng', 'Close')}</button></p>
      <h3>${T('Listan', 'The list')} (${open} ${T('öppna', 'open')}${solved ? `, ${solved} ${T('lösta', 'solved')}` : ''})</h3>
      <p class="small">${T('Sortera', 'Sort')}: <select id="npsort"><option value="new">${T('Nyast först', 'Newest first')}</option><option value="old">${T('Äldst först', 'Oldest first')}</option><option value="area">${T('Efter område', 'By area')}</option></select></p>
      ${shown.length ? `<ul class="nplist">${shown.map(({ x, i }, k) => `${sort === 'area' && (k === 0 || area(shown[k - 1].x) !== area(x)) ? `<li class="nparea">${esc(area(x) || '–')}</li>` : ''}<li class="${x.done ? 'npdone' : ''}"><label><input type="checkbox" data-i="${i}" ${x.done ? 'checked' : ''} title="${T('Bocka av när det är löst', 'Tick when solved')}">
        <span><strong>${esc(x.page)}:</strong> ${esc(x.text)} <span class="small" title="${T('När du skrev den', 'When you wrote it')}">🕒 ${new Date(x.at).toLocaleString('sv-SE', { dateStyle: 'short', timeStyle: 'short' })}</span></span></label>
        <span class="npact"><button class="link" data-copy="${i}" title="${T('Kopiera den här punkten', 'Copy this item')}">📋</button><button class="link" data-del="${i}" title="${T('Ta bort', 'Delete')}">🗑</button></span></li>`).join('')}</ul>`
        : `<p class="small">${T('Inget här än.', 'Nothing here yet.')}</p>`}
      ${pages > 1 ? `<p class="nppager"><button class="link" id="npprev" ${pg ? '' : 'disabled'}>← ${T('Nyare', 'Newer')}</button> ${T('Sida', 'Page')} ${pg + 1} / ${pages} <button class="link" id="npnext" ${pg < pages - 1 ? '' : 'disabled'}>${T('Äldre', 'Older')} →</button></p>` : ''}
      <p class="small">${T('Bocka av en rad när den är löst. 📋 kopierar en enskild punkt, "Kopiera öppna" tar alla olösta – klistra in dem till Claude.', 'Tick a line when solved. 📋 copies one item, "Copy open" copies all unsolved – paste them to Claude.')}</p>
      <p><button class="btn secondary" id="npcopy">📋 ${T('Kopiera öppna', 'Copy open')} (${open})</button>
        ${solved ? `<button class="link" id="npshow">${showDone ? T('Dölj lösta', 'Hide solved') : T('Visa lösta', 'Show solved')}</button> <button class="link" id="npclear">${T('Ta bort lösta', 'Remove solved')}</button>` : ''}</p>`;
    p.querySelector('#npclose').onclick = close; p.querySelector('#npclose2').onclick = close;
    const so = p.querySelector('#npsort'); so.value = sort; so.onchange = () => { p.dataset.sort = so.value; try { localStorage.setItem('notes-sort', so.value); } catch {} pg = 0; render(); };
    // Enter sparar, Shift+Enter ger radbrytning (som i chattar)
    p.querySelector('#nptext').onkeydown = e => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); p.querySelector('#npsave').click(); }
    };
    p.querySelector('#npsave').onclick = () => {
      const t = p.querySelector('#nptext').value.trim(); if (!t) return;
      Notes.save([...Notes.all(), { at: new Date().toISOString(), page: notesPageName(), text: t }]);
      if (typeof gameToast === 'function') gameToast(T('📝 Antecknat!', '📝 Noted!'));
      draft = ''; p.querySelector('#nptext').value = ''; pg = 0; render();
    };
    p.querySelectorAll('input[data-i]').forEach(c => c.onchange = () => { const a = Notes.all(); a[+c.dataset.i].done = c.checked; Notes.save(a); render(); });
    p.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => copy(line(Notes.all()[+b.dataset.copy]), b, '✅'));
    p.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { if (confirm(T('Ta bort den här punkten?', 'Delete this item?'))) { const a = Notes.all(); a.splice(+b.dataset.del, 1); Notes.save(a); render(); } });
    p.querySelector('#npprev')?.addEventListener('click', () => { pg--; render(); });
    p.querySelector('#npnext')?.addEventListener('click', () => { pg++; render(); });
    p.querySelector('#npcopy').onclick = e => copy(Notes.all().filter(x => !x.done).map(line).join('\n'), e.target, T('✅ Kopierat', '✅ Copied'));
    const sh = p.querySelector('#npshow'); if (sh) sh.onclick = () => { p.dataset.done = showDone ? '' : '1'; render(); };
    const cl = p.querySelector('#npclear'); if (cl) cl.onclick = () => { if (confirm(T('Ta bort alla lösta anteckningar?', 'Remove all solved notes?'))) { Notes.save(Notes.all().filter(x => !x.done)); render(); } };
  };
  // Håll sidnamnet aktuellt om man byter sida medan rutan är öppen
  const obs = new MutationObserver(() => { const el = p.querySelector('#nppage'); if (el) el.textContent = notesPageName(); });
  obs.observe(app, { childList: true, subtree: true });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(p);
  render();
  setTimeout(() => p.querySelector('#nptext')?.focus(), 0);
}

// Resultatsidan: listan bor numera i 📝-rutan – här bara en knapp dit + "dölj innehåll"
function notesHtml() {
  if (!notesOn()) return '';
  const open = Notes.all().filter(x => !x.done).length;
  return `<h3>📝 Något skaver?</h3><p><button class="btn secondary" id="notesopen">📝 Öppna listan (${open} öppna)</button></p>
    <p><button class="btn secondary" id="hidepage">🙈 Dölj innehåll för andra</button></p>`;
}
function wireNotes(root) {
  const o = root.querySelector('#notesopen'); if (o) o.onclick = () => showNotesPanel();
  const h = root.querySelector('#hidepage'); if (h) h.onclick = () => showHidePage();
}

// Påminnelse om att spara ner: efter 3 spelade dagar sedan senaste nedsparning
function backupReminder() {
  const d = Store.load(), s = d.settings || {};
  if (typeof activeDays !== 'function') return;
  const since = s.lastExport || '', today = Store.dayKey();
  if (s.backupSnooze && s.backupSnooze > today) return;
  const days = [...activeDays(d)].filter(k => k > since.slice(0, 10)).length;
  if (days < 3) return;
  const box = document.createElement('div');
  box.className = 'reviewbox backupbox';
  box.innerHTML = `<strong>💾 Spara ner din progress?</strong>
    <span class="small">Du har spelat ${days} dagar sedan du ${since ? 'sparade senast' : 'började'}. Progressen finns bara i den här webbläsaren – en sparad fil är din säkerhetskopia.</span>
    <div class="rvlist"><button class="rvbtn" id="bkSave">💾 Spara ner nu</button> <button class="link" id="bkLater">Påminn mig senare</button></div>`;
  app.prepend(box);
  box.querySelector('#bkSave').onclick = () => { exportProfile(); box.remove(); };
  box.querySelector('#bkLater').onclick = () => { Store.setSetting('backupSnooze', Store.dayKey(Store.now() + 3 * 864e5)); box.remove(); };
}
