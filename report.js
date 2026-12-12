// ⚑ Rapportera fel – för alla spelare, utan server: en knapp i sidhuvudet öppnar en ruta som fyller i sida, adress, version och markerad text.
// Rapporten kan kopieras (och skickas hur man vill) eller öppnas som ett förifyllt GitHub-ärende (kräver GitHub-konto hos den som skickar).
// Inget personligt skickas: ingen spelare, inga resultat. Återanvänder notesPageName() (notes.js) och stilen .notespanel.
(() => {
  const REPO = 'stefansahlinsimployercom/larospel';
  const en = () => typeof uiLang === 'function' && uiLang() === 'en';
  const T = (sv, e) => en() ? e : sv;
  const ver = () => 'v' + (window.LAROSPEL_VERSION?.n ?? '?');
  let lastSel = '';
  // Markeringen försvinner när man klickar på knappen, så den sparas medan man markerar
  document.addEventListener('selectionchange', () => { const s = String(getSelection() || '').trim(); if (s) lastSel = s.slice(0, 400); });

  function open() {
    document.getElementById('reportpanel')?.remove();
    const page = typeof notesPageName === 'function' ? notesPageName() : (app.querySelector('h2')?.textContent || 'Startsidan');
    const sel = lastSel;
    const p = Object.assign(document.createElement('div'), { id: 'reportpanel', className: 'notespanel reportpanel' });
    p.setAttribute('role', 'dialog');
    p.innerHTML = `<div class="np-head"><strong>⚑ ${T('Rapportera fel', 'Report a mistake')}</strong><button class="npclose" id="rpclose" aria-label="${T('Stäng', 'Close')}">✕</button></div>
      <p class="small">${T('Sida', 'Page')}: <b>${esc(page)}</b>${sel ? `<br>${T('Markerad text', 'Selected text')}: <i>“${esc(sel.slice(0, 140))}”</i>` : `<br><span class="muted">${T('Tips: markera texten som är fel innan du trycker på ⚑.', 'Tip: select the wrong text before pressing ⚑.')}</span>`}</p>
      <textarea id="rptext" rows="4" placeholder="${T('Vad är fel och vad tror du är rätt? Gärna med källa.', 'What is wrong, and what do you think is correct? A source helps.')}"></textarea>
      <p><button class="btn" id="rpcopy">${T('Kopiera rapport', 'Copy report')}</button> <button class="btn secondary" id="rpgh">${T('Öppna på GitHub', 'Open on GitHub')}</button></p>
      <p class="small muted">${T('Rapporten innehåller bara sidans namn, adress, version, markerad text och det du skriver – inget om dig. GitHub kräver konto.', 'The report only contains the page name, address, version, selected text and what you write – nothing about you. GitHub needs an account.')}</p>`;
    document.body.appendChild(p);
    const body = () => `Sida: ${page}\nAdress: ${location.hash || '#/'}\nVersion: ${ver()}${sel ? `\nMarkerad text: “${sel}”` : ''}\n\nVad är fel: ${p.querySelector('#rptext').value.trim() || '(skriv här)'}`;
    const close = () => { p.remove(); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    p.querySelector('#rpclose').onclick = close;
    p.querySelector('#rpcopy').onclick = e => { const t = body(), b = e.currentTarget;
      navigator.clipboard?.writeText(t).then(() => { b.textContent = T('✅ Kopierad!', '✅ Copied!'); }, () => prompt(T('Kopiera texten:', 'Copy the text:'), t)) || prompt(T('Kopiera texten:', 'Copy the text:'), t); };
    p.querySelector('#rpgh').onclick = () => {
      const url = `https://github.com/${REPO}/issues/new?title=${encodeURIComponent('Fel: ' + page.slice(0, 80))}&labels=${encodeURIComponent('faktafel')}&body=${encodeURIComponent(body().slice(0, 4000))}`;
      window.open(url, '_blank', 'noopener');
    };
    setTimeout(() => p.querySelector('#rptext')?.focus(), 0);
  }

  function ensure() {
    if (document.getElementById('reporthdr')) return;
    const box = document.querySelector('header .hbtns'); if (!box) return;
    const b = Object.assign(document.createElement('button'), { id: 'reporthdr', textContent: '⚑', title: 'Rapportera fel på den här sidan' });
    b.setAttribute('aria-label', 'Rapportera fel');
    b.onmousedown = e => e.preventDefault();   // behåll markeringen
    b.onclick = open;
    box.prepend(b);
  }
  ensure(); setTimeout(ensure, 0); document.addEventListener('DOMContentLoaded', ensure);
})();
