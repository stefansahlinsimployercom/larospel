// 🌱 Ordets ursprung: ⓘ-rutan för ett ord hämtar etymologin från engelska Wiktionary först när den öppnas.
// Inget följer med spelet – bara ordet skickas till Wiktionary (ingen persondata). Saknas etymologi visas en länk.
// ⓘ-rutans html innehåller <div class="etym" data-w='[["sv","hus"],["es","casa"]]'> (se buildVocabQuiz i game.js).

const ETYM_LANG = { da: 'Danish', nb: 'Norwegian Bokmål', sv: 'Swedish', en: 'English', es: 'Spanish', pt: 'Portuguese', ru: 'Russian', zh: 'Chinese', de: 'German', fr: 'French', it: 'Italian', nl: 'Dutch', pl: 'Polish', la: 'Latin', grc: 'Ancient Greek' };
const ETYM_SV = { da: 'danska', nb: 'norska', sv: 'svenska', en: 'engelska', es: 'spanska', pt: 'portugisiska', ru: 'ryska', zh: 'kinesiska', de: 'tyska', fr: 'franska', it: 'italienska', nl: 'holländska', pl: 'polska', la: 'latin', grc: 'grekiska' };
const etymCache = new Map();

// Språkkoder som ofta förekommer i etymologier → namn (engelska, som Wiktionary)
const ETYM_CODES = { non: 'Old Norse', 'gmq-osw': 'Old Swedish', 'gmq-oda': 'Old Danish', 'gmq-pro': 'Proto-Norse', 'gem-pro': 'Proto-Germanic', 'gmw-pro': 'Proto-West Germanic',
  'ine-pro': 'Proto-Indo-European', la: 'Latin', 'la-lat': 'Late Latin', 'la-med': 'Medieval Latin', 'la-vul': 'Vulgar Latin', 'itc-pro': 'Proto-Italic', grc: 'Ancient Greek', el: 'Greek',
  enm: 'Middle English', ang: 'Old English', en: 'English', fro: 'Old French', frm: 'Middle French', fr: 'French', de: 'German', gmh: 'Middle High German', goh: 'Old High German',
  gml: 'Middle Low German', nds: 'Low German', osx: 'Old Saxon', nl: 'Dutch', dum: 'Middle Dutch', sv: 'Swedish', da: 'Danish', no: 'Norwegian', is: 'Icelandic',
  it: 'Italian', es: 'Spanish', osp: 'Old Spanish', pt: 'Portuguese', 'roa-opt': 'Old Galician-Portuguese', ca: 'Catalan', pro: 'Old Occitan', frk: 'Frankish',
  ru: 'Russian', orv: 'Old East Slavic', cu: 'Old Church Slavonic', 'sla-pro': 'Proto-Slavic', 'ine-bsl-pro': 'Proto-Balto-Slavic', pl: 'Polish', uk: 'Ukrainian',
  zh: 'Chinese', ltc: 'Middle Chinese', och: 'Old Chinese', 'sit-pro': 'Proto-Sino-Tibetan', ja: 'Japanese', ar: 'Arabic', fa: 'Persian', sa: 'Sanskrit', tr: 'Turkish',
  ota: 'Ottoman Turkish', he: 'Hebrew', hi: 'Hindi', fi: 'Finnish', 'urj-fin-pro': 'Proto-Finnic', 'cel-pro': 'Proto-Celtic', ga: 'Irish', xno: 'Anglo-Norman' };
const etymLang = c => ETYM_CODES[c] || c || '';
// Gör om Wiktionarys vanligaste etymologimallar ({{inh|sv|non|hús}} → "Old Norse hús") – andra mallar tas bort
function etymRender(wt) {
  const word = (w, alt) => (alt || w || '').replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1');
  const gloss = g => (g ? ` (“${g}”)` : '');
  let t = wt.replace(/<ref[\s\S]*?(<\/ref>|\/>)/g, '').replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\[\[(File|Image|Fil|Bild):[^\]]*\]\]/gi, '').replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1')
    .replace(/\{\{(unk|unknown)[^{}]*\}\}/g, 'unknown').replace(/\{\{(onom|onomatopoeic)[^{}]*\}\}/g, 'onomatopoeic');
  for (let k = 0; k < 3; k++) t = t.replace(/\{\{([^{}]*)\}\}/g, (_, body) => {
    const a = body.split('|').map(x => x.trim()), named = {}, pos = [];
    a.forEach(x => { const m = x.match(/^([a-z0-9]+)=(.*)$/i); if (m) named[m[1]] = m[2]; else pos.push(x); });
    const name = pos[0];
    if (/^(inh\+?|der\+?|bor\+?|lbor|slbor|obor|ubor|uder|learned borrowing|borrowed|inherited|derived|calque|cal|semantic loan|sl)$/.test(name))
      return `${etymLang(pos[2])} ${word(pos[3], pos[4] || named.alt)}${gloss(pos[5] || named.t || named.gloss)}`.trim();
    if (/^(cog|cognate|noncog|nc|ncog)$/.test(name)) return `${etymLang(pos[1])} ${word(pos[2], pos[3])}${gloss(pos[4] || named.t)}`.trim();
    if (/^(m|l|mention|link|ll)$/.test(name)) return `${word(pos[2], pos[3])}${gloss(pos[4] || named.t)}`;
    if (/^(af|affix|compound|com|suffix|suf|prefix|pre|confix|blend)$/.test(name)) return pos.slice(2).filter(Boolean).map(x => word(x)).join(' + ');
    if (/^(gloss|gl)$/.test(name)) return `(“${pos[1] || ''}”)`;
    if (/^(lang|w|q|qualifier|i)$/.test(name)) return pos[2] || pos[1] || '';
    return '';
  });
  return t.replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1').replace(/'''?/g, '').replace(/<[^>]+>/g, '')
    .split('\n').filter(l => l.trim() && !/^[=*#:]/.test(l.trim())).join(' ')
    .replace(/\(\s*[;,]?\s*\)/g, '').replace(/\s+([,.;])/g, '$1').replace(/,\s*,/g, ',').replace(/\.{2,}/g, '.').replace(/\s+/g, ' ').trim();
}

async function etymFor(lang, word) {
  const key = lang + ':' + word;
  if (etymCache.has(key)) return etymCache.get(key);
  const api = `https://en.wiktionary.org/w/api.php?format=json&origin=*&action=parse&redirects=1&page=${encodeURIComponent(word)}`;
  let out = null;
  try {
    // 1) Hitta språkets avsnitt  2) hämta dess wikitext och plocka ut etymologin
    // 3) rendera den tillsammans med språkrubriken (annars ger Wiktionarys mallar fel)
    const sections = (await (await fetch(api + '&prop=sections')).json()).parse?.sections || [];
    const l2 = sections.find(s => s.level === '2' && s.line === ETYM_LANG[lang]);
    if (l2) {
      const wt = (await (await fetch(`${api}&prop=wikitext&section=${l2.index}`)).json()).parse?.wikitext?.['*'] || '';
      const m = wt.match(/\n(={3,4}\s*Etymology[^=\n]*={3,4}[ \t]*\n[\s\S]*?)(?=\n={3,4}[^=]|$)/);
      if (m) {
        // Wiktionarys mallar kan inte renderas utanför sin sida – gör om de vanligaste till text själva
        const txt = etymRender(m[1].replace(/^=+[^\n]*\n/, ''));
        out = txt ? (txt.length > 420 ? txt.slice(0, 420).replace(/\s\S*$/, '') + ' …' : txt) : null;
      }
    }
  } catch { out = null; }
  etymCache.set(key, out);
  return out;
}

async function fillEtym(box) {
  box.dataset.done = '1';
  let words; try { words = JSON.parse(box.dataset.w); } catch { return; }
  box.innerHTML = '<h4>🌱 Ordets ursprung</h4><p class="small">Hämtar från Wiktionary …</p>';
  const parts = await Promise.all(words.map(async ([lang, w]) => {
    const t = await etymFor(lang, w), link = `https://en.wiktionary.org/wiki/${encodeURIComponent(w)}#${ETYM_LANG[lang]}`;
    return `<p><strong>${esc(w)}</strong> <span class="small">(${ETYM_SV[lang]})</span>: ${t ? esc(t) : '<span class="small">ingen etymologi hittades</span>'}
      <a class="small" href="${link}" target="_blank" rel="noopener">Wiktionary ↗</a></p>`;
  }));
  box.innerHTML = `<h4>🌱 Ordets ursprung</h4>${parts.join('')}<p class="small">Från engelska Wiktionary (CC BY-SA), därför på engelska.</p>`;
}

new MutationObserver(() => {
  document.querySelectorAll('.info-overlay .etym:not([data-done])').forEach(fillEtym);
}).observe(document.body, { childList: true });
