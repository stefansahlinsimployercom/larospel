// 🧭 Högre eller lägre – extra kategorier som byggs av data som redan finns i spelet (ingen ny data):
// alla platser i geografi (läge norr/söder, öst/väst, avstånd från Stockholm) och grundämnenas atomnummer.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'hogrelagre'); if (!t) return;
  const geo = (window.TRACKS || []).find(x => x.id === 'geografi');
  const mk = (id, name, icon, unit, more, less, items) => {
    if (t.categories.some(c => c.id === id)) return;
    const seenN = new Set(), seenV = new Set();
    const u = items.filter(x => x.n && Number.isFinite(x.v) && !seenN.has(x.n) && !seenV.has(x.v) && seenN.add(x.n) && seenV.add(x.v));
    if (u.length >= 8) t.categories.push({ id, name, icon, unit, more, less, items: u });
  };
  if (geo) {
    const P = geo.categories.flatMap(c => (c.places || []).filter(p => typeof p.lat === 'number' && typeof p.lon === 'number'));
    const R = Math.PI / 180, km = p => { const a = Math.sin((p.lat - 59.33) * R / 2) ** 2 + Math.cos(59.33 * R) * Math.cos(p.lat * R) * Math.sin((p.lon - 18.07) * R / 2) ** 2; return Math.round(12742 * Math.asin(Math.sqrt(a))); };
    mk('geo-norr', 'Längre norrut? (alla platser i geografi)', '🧭', '° breddgrad (minus = söder)', 'Längre norrut', 'Längre söderut', P.map(p => ({ n: p.n, v: Math.round(p.lat * 10) / 10, e: '📍' })));
    mk('geo-ost', 'Längre österut? (alla platser i geografi)', '🧭', '° längdgrad (minus = väster, Greenwich = 0°)', 'Längre österut', 'Längre västerut', P.map(p => ({ n: p.n, v: Math.round(p.lon * 10) / 10, e: '📍' })));
    mk('geo-sthlm', 'Längre från Stockholm? (alla platser i geografi)', '📏', 'km från Stockholm (fågelvägen)', 'Längre bort', 'Närmare', P.map(p => ({ n: p.n, v: km(p), e: '📍', note: 'Avståndet räknas från centrala Stockholm till platsens mittpunkt.' })));
  }
  if (window.ELEMENTS) mk('atomnummer', 'Grundämnen: högre eller lägre atomnummer?', '🧪', '(atomnummer)', 'Högre atomnummer', 'Lägre atomnummer', window.ELEMENTS.map(e => ({ n: `${e.sv} (${e.sym})`, v: e.z, e: '🧪' })));
})();
