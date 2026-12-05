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
}

// 📝-rutan: skriv en ny anteckning + hela listan, där man bockar av det som är löst
function showNotesPanel() {
  document.getElementById('notespanel')?.remove();
  const en = typeof uiLang === 'function' && uiLang() === 'en', T = (sv, e) => en ? e : sv;
  const page = (app.querySelector('h2')?.textContent || T('Startsidan', 'Start page')).trim();
  const p = Object.assign(document.createElement('div'), { id: 'notespanel', className: 'notespanel' });
  const render = () => {
    const all = Notes.all(), showDone = p.dataset.done === '1';
    const open = all.filter(x => !x.done).length, solved = all.length - open;
    const list = all.map((x, i) => ({ x, i })).filter(({ x }) => showDone || !x.done);
    p.innerHTML = `<div class="np-head"><strong>📝 ${T('Något skaver?', 'Something feels off?')}</strong><button class="link" id="npclose">✕ ${T('Stäng', 'Close')}</button></div>
      <p class="small">${T('Sidan', 'Page')}: <b>${esc(page)}</b></p>
      <textarea id="nptext" rows="3" placeholder="${T('Vad gjorde du, vad hände, vad väntade du dig?', 'What did you do, what happened, what did you expect?')}"></textarea>
      <p><button class="btn" id="npsave">${T('Spara anteckningen', 'Save the note')}</button></p>
      <h3>${T('Listan', 'The list')} (${open} ${T('öppna', 'open')}${solved ? `, ${solved} ${T('lösta', 'solved')}` : ''})</h3>
      ${list.length ? `<ul class="nplist">${list.map(({ x, i }) => `<li class="${x.done ? 'npdone' : ''}"><label><input type="checkbox" data-i="${i}" ${x.done ? 'checked' : ''} title="${T('Bocka av när det är löst', 'Tick when solved')}">
        <span><strong>${esc(x.page)}:</strong> ${esc(x.text)} <span class="small">(${new Date(x.at).toLocaleDateString('sv-SE')})</span></span></label></li>`).join('')}</ul>`
        : `<p class="small">${T('Inget här än.', 'Nothing here yet.')}</p>`}
      <p class="small">${T('Bocka av en rad när den är löst. "Kopiera öppna" tar bara med de olösta – klistra in dem till Claude.', 'Tick a line when it is solved. "Copy open" only includes unsolved ones – paste them to Claude.')}</p>
      <p><button class="btn secondary" id="npcopy">📋 ${T('Kopiera öppna', 'Copy open')} (${open})</button>
        ${solved ? `<button class="link" id="npshow">${showDone ? T('Dölj lösta', 'Hide solved') : T('Visa lösta', 'Show solved')}</button> <button class="link" id="npclear">${T('Ta bort lösta', 'Remove solved')}</button>` : ''}</p>`;
    p.querySelector('#npclose').onclick = () => p.remove();
    p.querySelector('#npsave').onclick = () => {
      const t = p.querySelector('#nptext').value.trim(); if (!t) return;
      Notes.save([...Notes.all(), { at: new Date().toISOString(), page, text: t }]);
      if (typeof gameToast === 'function') gameToast(T('📝 Antecknat!', '📝 Noted!'));
      render();
    };
    p.querySelectorAll('input[data-i]').forEach(c => c.onchange = () => { const a = Notes.all(); a[+c.dataset.i].done = c.checked; Notes.save(a); render(); });
    p.querySelector('#npcopy').onclick = e => {
      const txt = Notes.all().filter(x => !x.done).map(x => `- [${x.page}] ${x.text} (${x.at.slice(0, 10)})`).join('\n');
      navigator.clipboard?.writeText(txt).then(() => { e.target.textContent = T('✅ Kopierat', '✅ Copied'); }, () => prompt(T('Kopiera texten:', 'Copy the text:'), txt));
    };
    const sh = p.querySelector('#npshow'); if (sh) sh.onclick = () => { p.dataset.done = showDone ? '' : '1'; render(); };
    const cl = p.querySelector('#npclear'); if (cl) cl.onclick = () => { if (confirm(T('Ta bort alla lösta anteckningar?', 'Remove all solved notes?'))) { Notes.save(Notes.all().filter(x => !x.done)); render(); } };
    setTimeout(() => p.querySelector('#nptext')?.focus(), 0);
  };
  document.body.appendChild(p);
  render();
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
