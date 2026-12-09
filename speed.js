// ⏩ Speltempo för hela portalen: ett reglage i sidhuvudet (sparas per spelare).
// gameSpeed() = faktor (0,5–2). Fallande kort går fortare/långsammare, och tidsgränser blir kortare/längre (speedTime).
// ♾️ gameInfinite() = evighetsläge: ingen tidsgräns i något spel (klockan räknar uppåt, korten faller inte). Samma reglage.
const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];
function gameSpeed() { const v = +Store.getSetting('gameSpeed'); return SPEEDS.includes(v) ? v : 1; }
function gameInfinite() { return !!Store.getSetting('infinite'); }
function speedTime(secs) { return Math.max(10, Math.round(secs / gameSpeed())); }
(() => {
  const sel = Object.assign(document.createElement('select'), { id: 'speedsel', title: 'Speltempo: hur fort korten faller och hur lång tid du får' });
  sel.innerHTML = SPEEDS.map(v => `<option value="${v}">${v < 1 ? '🐢' : v > 1 ? '🐇' : '⏩'} ${String(v).replace('.', ',')}×</option>`).join('') + '<option value="inf">♾️ Ingen tid</option>';
  const paint = () => { try { sel.value = gameInfinite() ? 'inf' : String(gameSpeed()); } catch { sel.value = '1'; } sel.classList.toggle('inf', gameInfinite()); };
  window.paintSpeed = paint;
  sel.onchange = () => {
    const inf = sel.value === 'inf';
    Store.setSetting('infinite', inf);
    if (!inf) Store.setSetting('gameSpeed', +sel.value);
    sel.classList.toggle('inf', inf);
    if (typeof gameToast === 'function') gameToast(inf ? '♾️ Ingen tidsgräns i något spel – kort faller inte, klockan räknar uppåt (från nästa omgång)' : `Speltempo ${sel.value.replace('.', ',')}× – gäller från nästa omgång`);
  };
  sel.onfocus = paint; sel.onpointerenter = paint;   // byter man spelare kan tempot vara ett annat
  paint();
  document.querySelector('header .hbtns')?.prepend(sel);
})();
