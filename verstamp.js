// Visar versionen diskret längst ner till höger (version.js) och kollar om en nyare version finns ute.
// Webbläsaren kan ha sparat gamla filer: då visas "🔄 Ny version vN – ladda om".
(() => {
  const V = window.LAROSPEL_VERSION || { n: 0, at: '' };
  const el = Object.assign(document.createElement('div'), { className: 'verstamp', title: 'Lärospels version – den senaste ändringen som din webbläsare har laddat' });
  el.textContent = `v${V.n}${V.at ? ' · ' + V.at : ''}`;
  document.body.appendChild(el);
  const check = () => fetch('version.js?nocache=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.text() : '').then(t => {
    const m = /n:\s*(\d+)/.exec(t || ''); if (!m || +m[1] <= V.n) return;
    el.innerHTML = `<button class="link" title="Ladda om sidan för att få den nya versionen">🔄 Ny version v${m[1]} – ladda om</button>`;
    el.classList.add('newver');
    el.querySelector('button').onclick = () => location.reload();
  }).catch(() => {});
  setTimeout(check, 3000);
  setInterval(check, 10 * 60 * 1000);
})();
