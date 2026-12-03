// 📲 Flytta progress till en annan enhet – via länk eller QR-kod, utan server och utan konto.
// Progressen packas (deflate + base64url) i länkens #-del, som webbläsaren aldrig skickar till någon server.
// Mottagaren får samma dialog som vid filuppladdning (ny spelare eller slå ihop). QR-biblioteket hämtas först när det behövs.
// Använder Store, Profiles, showInfo, esc, packData/unpackData (contrib.js), importDialog (profiles.js).
const QR_LIB = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
const QR_MAX = 2300; // tecken i länken som ryms säkert i en QR-kod som går att skanna

// Det som behövs för att fortsätta spela: vad du kan, mattesteg, inställningar, dagbok – och de senaste omgångarna.
function moveData() {
  const d = Store.load(), p = Profiles.active();
  return { version: 1, known: d.known || {}, math: d.math || {}, settings: d.settings || {}, log: d.log || {}, xpBase: d.xpBase || 0,
    attempts: (d.attempts || []).slice(-10).map(({ quiz, title, at, score, total, secs }) => ({ quiz, title, at, score, total, secs })), profile: { name: p.name, emoji: p.emoji }, exportedAt: new Date().toISOString() };
}
function loadQrLib() {
  if (window.qrcode) return Promise.resolve(true);
  return new Promise(res => { const s = document.createElement('script'); s.src = QR_LIB; s.onload = () => res(!!window.qrcode); s.onerror = () => res(false); document.head.appendChild(s); });
}
async function showMove() {
  const p = Profiles.active(); if (!p) return;
  const url = `${location.origin}${location.pathname}#flytta=${await packData(moveData())}`;
  showInfo('Flytta till en annan enhet',`<p>Öppna länken på den andra enheten – mobilen, surfplattan eller en annan dator. Där väljer du om den ska bli en ny spelare eller slås ihop med en som finns.</p>
    <div id="mvqr" class="center"></div>
    <p><input id="mvurl" class="mvurl" readonly value="${esc(url)}"> <button class="btn" id="mvcopy">📋 Kopiera länken</button></p>
    <p class="small">🔒 Länken innehåller din progress (${esc(p.emoji)} ${esc(p.name)} och vad du kan) – den skickas aldrig till någon server, men den som får länken kan läsa in den. Skicka den bara till dig själv, t.ex. via mejl eller en chatt med dig själv. Länken är ${url.length.toLocaleString('sv-SE')} tecken. Allt du kan och de 10 senaste omgångarna följer med; hela historiken flyttar du med 💾-filen.</p>`);
  const box = document.querySelector('.info-box') || document;
  box.querySelector('#mvcopy').onclick = () => { const i = box.querySelector('#mvurl'); i.select(); (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => typeof gameToast === 'function' && gameToast('📋 Länken är kopierad'), () => document.execCommand('copy')); };
  const qr = box.querySelector('#mvqr');
  if (url.length > QR_MAX) { qr.innerHTML = `<p class="small">Din progress är för stor för en QR-kod – kopiera länken och skicka den till dig själv i stället.</p>`; return; }
  qr.innerHTML = '<p class="small">Ritar QR-kod …</p>';
  if (!(await loadQrLib())) { qr.innerHTML = '<p class="small">QR-koden kunde inte hämtas (ingen kontakt med nätet?) – använd länken.</p>'; return; }
  const q = window.qrcode(0, 'L'); q.addData(url); q.make();
  qr.innerHTML = `${q.createSvgTag({ cellSize: 3, margin: 2, scalable: true })}<p class="small">Skanna med den andra enhetens kamera.</p>`;
  const svg = qr.querySelector('svg'); if (svg) { svg.style.width = '240px'; svg.style.height = '240px'; svg.style.background = '#fff'; }
}
async function openMoveLink() {
  const m = location.hash.match(/^#flytta=([A-Za-z0-9_-]+)$/);
  if (!m) return;
  history.replaceState(null, '', location.pathname + location.search);
  let d; try { d = await unpackData(m[1]); } catch { d = null; }
  if (!d || d.version !== 1 || !Array.isArray(d.attempts)) return showInfo('Trasig länk', '<p>Länken gick inte att läsa – den kan ha klippts av. Prova att kopiera hela länken igen, eller använd 💾-filen.</p>');
  importDialog(d, 'länk från en annan enhet');
}
window.addEventListener('load', () => setTimeout(openMoveLink, 300));
window.addEventListener('hashchange', openMoveLink);
