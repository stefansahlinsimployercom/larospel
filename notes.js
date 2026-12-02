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
    b.onclick = () => {
      const page = (app.querySelector('h2')?.textContent || 'Startsidan').trim();
      const text = prompt(`Något skaver på "${page}"?\nSkriv en mening – den sparas under 📊 Resultat.`);
      if (!text || !text.trim()) return;
      Notes.save([...Notes.all(), { at: new Date().toISOString(), page, text: text.trim() }]);
      if (typeof gameToast === 'function') gameToast('📝 Antecknat!');
    };
    document.body.appendChild(b);
  }
  b.hidden = !notesOn();
}

// Resultatsidan: listan, kopiera allt, rensa
function notesHtml() {
  if (!notesOn()) return '';
  const n = Notes.all();
  return `<h3>📝 Något skaver? (${n.length})</h3>
    ${n.length ? `<ul class="misslist">${n.map(x => `<li><strong>${esc(x.page)}:</strong> ${esc(x.text)} <span class="small">(${new Date(x.at).toLocaleDateString('sv-SE')})</span></li>`).join('')}</ul>
      <p><button class="btn secondary" id="notescopy">📋 Kopiera alla</button> <button class="link" id="notesclear">Rensa listan</button></p>`
      : '<p class="small">Inga anteckningar än – tryck på 📝 nere till vänster när något skaver.</p>'}
    <p><button class="btn secondary" id="hidepage">🙈 Dölj innehåll för andra</button></p>`;
}
function wireNotes(root) {
  const c = root.querySelector('#notescopy');
  if (c) c.onclick = () => {
    const txt = Notes.all().map(x => `- [${x.page}] ${x.text} (${x.at.slice(0, 10)})`).join('\n');
    navigator.clipboard?.writeText(txt).then(() => { c.textContent = '✅ Kopierat'; }, () => prompt('Kopiera texten:', txt));
  };
  const h = root.querySelector('#hidepage'); if (h) h.onclick = () => showHidePage();
  const r = root.querySelector('#notesclear');
  if (r) r.onclick = () => { if (confirm('Rensa alla anteckningar? Kopiera dem först om du vill spara dem.')) { Notes.save([]); showResults(); } };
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
