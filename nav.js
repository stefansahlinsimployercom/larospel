// Webbläsarens bakåtknapp inne i spelet. Spelet är en enda sida, så utan det här lämnar bakåtknappen sajten.
// Varje ny sida (en vy med en "← Tillbaka"-knapp) läggs i webbläsarens historik; bakåt = klicka på sidans egen tillbaka-knapp.
// På startsidan gör bakåt ingenting förrän historiken är slut – då lämnar man sajten som vanligt.
(() => {
  let busy = false, last = '';
  const key = () => (app.querySelector('h2')?.textContent || '').trim();
  try { history.replaceState({ lp: 'start' }, ''); } catch {}
  new MutationObserver(() => {
    if (busy) return;
    const k = key();
    if (k === last) return;
    last = k;
    if (app.querySelector('.back')) { try { history.pushState({ lp: k }, ''); } catch {} }
  }).observe(app, { childList: true });
  window.addEventListener('popstate', () => {
    const ov = document.querySelector('.info-overlay');
    if (ov) { ov.remove(); return; }                       // öppen inforuta: stäng den först
    const b = app.querySelector('.back');
    if (!b) return;
    busy = true;
    b.click();
    last = key();
    busy = false;
  });
})();
