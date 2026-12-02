// 🕸️ Kunskapsgrafen i spelet: samma Q-nummer (Wikidata) = samma sak i olika ämnen.
// kgHtml(nyckel) ger rutan "Samma sak på andra ställen i spelet" + länkar till Wikipedia och Wikidata.
// Kopplas in i ⓘ-rutorna (via crossLinksHtml), i Högre eller lägre? och i Känn igen bilden.
const KG = (() => {
  const byQ = {};
  Object.entries(window.KG_IDS || {}).forEach(([k, [q]]) => (byQ[q] ||= []).push(k));
  const T = id => TRACKS.find(t => t.id === id);
  // Var i spelet finns en nyckel? → "🗺️ Geografi · Berg & bergskedjor"
  function where(k) {
    const [p, a] = k.split(':'), n = k.slice(k.lastIndexOf(':') + 1);
    if (p === 'geo') { const t = T('geografi'), c = t && t.categories.find(c => c.places.some(x => x.n === n)); return t && `${t.icon} ${t.name}${c ? ' · ' + c.name : ''}`; }
    const map = { zoo: ['zoologi', 'sets'], hl: ['hogrelagre', 'categories'], bild: ['bilder', 'sets'] }[p];
    if (!map) return null;
    const t = T(map[0]), s = t && (t[map[1]] || []).find(x => x.id === a);
    return t && `${t.icon} ${t.name}${s ? ' · ' + s.name : ''}`;
  }
  return { qid: k => (window.KG_IDS[k] || [])[0], others: k => { const q = KG.qid(k); return q ? byQ[q].filter(x => x !== k) : []; }, where, size: () => Object.keys(byQ).length };
})();

function kgHtml(key) {
  const id = window.KG_IDS && window.KG_IDS[key];
  if (!id) return '';
  const [q, sv] = id, others = [...new Set(KG.others(key).map(k => KG.where(k)).filter(Boolean))];
  return `<div class="kgbox">${others.length ? `<strong>🕸️ Finns också i spelet:</strong> ${others.map(esc).join(' · ')}<br>` : ''}
    <span class="small">📖 <a href="https://sv.wikipedia.org/wiki/${encodeURIComponent(sv.replace(/ /g, '_'))}" target="_blank" rel="noopener">Wikipedia</a> ·
    <a href="https://www.wikidata.org/wiki/${q}" target="_blank" rel="noopener">Wikidata ${q}</a></span></div>`;
}
// ⓘ-rutor i geografi och zoologi går via crossLinksHtml(ref) – lägg till grafen där
(() => {
  const f = window.crossLinksHtml;
  if (typeof f === 'function') window.crossLinksHtml = function (ref) { return f.apply(this, arguments) + kgHtml(refKey(ref)); };
})();
