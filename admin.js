// Fuskläge: låser upp alla steg i färdighetsträden (matte, fysik), t.ex. om man tappat sin sparade fil
// och inte vill börja om. Öppet för alla via 🔒-knappen i sidhuvudet; sparas per spelare tills det slås av.
// (Riktiga admin-funktioner, som "Något skaver?", visas för spelaren i privat.js – se notes.js.)

const isAdmin = () => Store.getSetting('admin') === true;   // namnet kvar av historiska skäl = fuskläge

function renderAdminState() {
  const on = isAdmin();
  document.body.classList.toggle('admin', on);
  const b = document.getElementById('admin');
  b.textContent = on ? '🔓 Fuskläge' : '🔒';
  b.title = on ? 'Fuskläge är på – alla steg är upplåsta. Klicka för att stänga av.' : 'Fuskläge: lås upp alla steg i matte och fysik';
  // Rita om trädet om det visas, så att låsen uppdateras direkt
  const back = document.querySelector('.tree') && app.querySelector('h2')?.textContent;
  if (back) { const t = TRACKS.find(x => back.includes(x.name) && x.type === 'tree'); if (t) showMathTree(t); }
}

function toggleAdmin() {
  if (isAdmin()) { Store.setSetting('admin', false); renderAdminState(); return; }
  if (!confirm('Slå på fuskläge?\n\nAlla steg i matte och fysik låses upp, så att du kan hoppa fritt – t.ex. om du har tappat din sparade fil. Din progress påverkas inte, och du kan stänga av det när du vill.')) return;
  Store.setSetting('admin', true);
  renderAdminState();
}

document.getElementById('admin').onclick = toggleAdmin;
renderAdminState();
