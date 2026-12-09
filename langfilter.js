// Språkfilter i Språk och Grammatik: välj vilka språk som ska synas. Svenska är alltid med; engelska är förvalt.
// Valet sparas i webbläsaren (gäller alla spelare här) – "Återställ" går tillbaka till svenska + engelska, "Alla" visar allt.
const LF_KEY = 'larospel-langfilter', LF_DEFAULT = ['sv', 'en'];
const LF_NAMES = { sv: 'Svenska', en: 'Engelska', es: 'Spanska', pt: 'Portugisiska', de: 'Tyska', fr: 'Franska', it: 'Italienska', ru: 'Ryska', zh: 'Kinesiska', nl: 'Holländska', pl: 'Polska', la: 'Latin', grc: 'Vetenskapsgrekiska' };
function lfGet() { try { const a = JSON.parse(localStorage.getItem(LF_KEY)); if (Array.isArray(a) && a.length) return [...new Set(['sv', ...a])]; } catch {} return LF_DEFAULT.slice(); }
function lfSet(a) { try { localStorage.setItem(LF_KEY, JSON.stringify([...new Set(['sv', ...a])])); } catch {} }
// Chipsrad. codes = språken som finns på sidan; rerender() ritar om sidan när valet ändras.
function lfBar(codes, rerender) {
  const on = lfGet(), bar = document.createElement('div');
  bar.className = 'lfbar';
  bar.innerHTML = `<span class="small">Visa språk:</span> ${codes.map(c => `<button class="lfchip ${on.includes(c) ? 'on' : ''}" data-lf="${c}" ${c === 'sv' ? 'disabled title="Svenska är alltid med"' : ''}>${on.includes(c) ? '✓ ' : ''}${LF_NAMES[c] || c}</button>`).join('')}
    <button class="link" data-lfall>Alla</button> · <button class="link" data-lfreset>Återställ</button>`;
  bar.querySelectorAll('[data-lf]').forEach(b => b.onclick = () => {
    const c = b.dataset.lf, cur = lfGet(), next = cur.includes(c) ? cur.filter(x => x !== c) : [...cur, c];
    if (next.filter(x => x !== 'sv').length === 0) return;   // minst ett språk utöver svenska
    lfSet(next); rerender();
  });
  bar.querySelector('[data-lfall]').onclick = () => { lfSet(codes); rerender(); };
  bar.querySelector('[data-lfreset]').onclick = () => { lfSet(LF_DEFAULT); rerender(); };
  return bar;
}
// Grammatikens sorteringar hör till ett språk via id-prefixet (sv-genus, de-genus …)
const lfSetLang = set => set.id.split('-')[0];
