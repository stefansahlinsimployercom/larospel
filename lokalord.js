// 🔒 Lokala ordlistor – stora ordlistor (t.ex. 10 000 ord per språk) som BARA finns på den egna datorn och aldrig publiceras.
// Hur: allt som laddas härifrån ligger i mappen _lokalt/ (utesluten från git via .git/info/exclude, kopieras inte av tools/bundle.js).
// Den här filen gör ingenting på nätet: den körs bara när sidan öppnas från localhost/127.0.0.1, och då försöker den läsa _lokalt/lokal.js.
// Finns inte den filen händer ingenting. Format och instruktion: _lokalt/ord/LÄS-MIG.md.
// Laddas före privat.js.
(() => {
  const h = location.hostname;
  if (h !== 'localhost' && h !== '127.0.0.1') return;
  // Läs en lokal fil direkt (synkront, så att spåren finns innan startsidan byggs). Misslyckas tyst.
  const load = url => {
    try {
      const x = new XMLHttpRequest(); x.open('GET', url, false); x.send();
      if (x.status !== 200 || !x.responseText) return false;
      const s = document.createElement('script'); s.text = x.responseText + '\n//# sourceURL=' + url; document.head.appendChild(s);
      return true;
    } catch { return false; }
  };
  const LANGS = { sv: 'Svenska', en: 'Engelska', es: 'Spanska', pt: 'Portugisiska', fr: 'Franska', it: 'Italienska', ru: 'Ryska', de: 'Tyska', nl: 'Holländska', pl: 'Polska', ro: 'Rumänska', ca: 'Katalanska', la: 'Latin' };
  const CHUNK = 100;
  let track = null;
  const ensure = () => {
    if (!track) { track = { id: 'lokalord', name: 'Ordförråd – lokala listor', icon: '📚', languages: { sv: 'Svenska' }, categories: [], home: 'Stora ordlistor som bara finns på din egen dator (vanligast först)' }; (window.TRACKS ||= []).push(track); }
    return track;
  };
  // LokalOrd.add('es', text) – text: en rad per ord, "svenska = spanska", vanligast först. Delas i kategorier om 100 ord.
  // Alternativ med snedstreck ("bil = coche/carro"). Kan anropas flera gånger för samma språk (fortsätter numreringen).
  const counts = {};
  const add = (lang, text, startAt) => {
    const t = ensure();
    if (!t.languages[lang]) t.languages[lang] = LANGS[lang] || lang;
    const rows = String(text).trim().split('\n').map(r => r.split('=').map(s => s.trim())).filter(r => r.length >= 2 && r[0] && r[1]);
    let n = startAt != null ? startAt : (counts[lang] || 0);
    rows.forEach(([sv, fx]) => {
      const k = Math.floor(n / CHUNK), id = `lo-${lang}-${String(k).padStart(3, '0')}`;
      let cat = t.categories.find(c => c.id === id);
      if (!cat) t.categories.push(cat = { id, name: `${LANGS[lang] || lang}: ord ${k * CHUNK + 1}–${k * CHUNK + CHUNK}`, icon: '📚', words: [] });
      cat.words.push({ sv, [lang]: fx });
      n++;
    });
    counts[lang] = n;
    return rows.length;
  };
  // LokalOrd.setEn(karta): engelska som ursprungsspråk. karta = { sv: {svenskt ord: engelskt}, es: {spanskt ord: engelskt}, … } (_lokalt/ord/en-map.js).
  // Orden får fältet "en" när de hittas via det svenska eller det främmande ordet; ord utan engelsk motsvarighet hoppas över i par med engelska.
  const normW = x => String(x).trim().toLowerCase().replace(/ё/g, 'е');
  const setEn = map => {
    const t = ensure(); let n = 0;
    t.categories.forEach(c => c.words.forEach(w => {
      const lang = Object.keys(w).find(k => k !== 'sv' && k !== 'en');
      const en = (map.sv || {})[normW(w.sv)] || String(w[lang] || '').split('/').map(x => (map[lang] || {})[normW(x)]).find(Boolean);
      if (en) { w.en = en; n++; }
    }));
    if (n) { t.languages.en = 'Engelska'; t.partialWords = true; }
    return n;
  };
  window.LokalOrd = { add, load, setEn };
  load('_lokalt/lokal.js');
})();
