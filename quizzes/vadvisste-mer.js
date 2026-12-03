// Fler tidpunkter i Vad visste man då? – och fler mallar i Rita med former.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const v = TR('vadvisste');
  const set = (id, name, icon, desc, kind, rows) => v && v.sets.push({ id, speed: 0.6, name, icon, desc,
    baskets: kind === 'fanns' ? [{ id: 'ja', name: 'Fanns då', icon: '✅' }, { id: 'nej', name: 'Fanns inte än', icon: '❓' }] : [{ id: 'ja', name: 'Känt då', icon: '✅' }, { id: 'nej', name: 'Inte känt än', icon: '❓' }],
    items: rows.map(([n, e, b, why]) => ({ n, e, b, why })) });
  set('vasa', 'Vasaskeppet sjunker, 1628', '⛵', 'Vasaskeppet kantrar på jungfruresan i Stockholm. Vad fanns och vad visste man när det byggdes?', 'fanns', [
    ['Kompassen', '🧭', 'ja', 'Magnetkompassen användes i Europa redan på 1200-talet.'],
    ['Kikaren', '🔭', 'ja', 'Uppfanns i Nederländerna 1608 – tjugo år tidigare.'],
    ['Tryckta böcker', '📖', 'ja', 'Boktryckarkonsten fanns sedan omkring 1450.'],
    ['Logaritmer för att räkna snabbare', '🧮', 'ja', 'John Napier gav ut logaritmerna 1614.'],
    ['Krut och kanoner', '💣', 'ja', 'Vasa hade 64 kanoner – det var en del av problemet: mycket tyngd högt upp.'],
    ['Ett sätt att räkna ut om ett skepp är stabilt', '📐', 'nej', 'Teorin om skeppsstabilitet (metacentrum) kom först på 1700-talet. Man byggde efter erfarenhet – och Vasa var för smal och topptung.'],
    ['Newtons gravitationslag', '🍎', 'nej', 'Kom 1687 – nästan 60 år senare.'],
    ['Pendeluret', '🕰️', 'nej', 'Christiaan Huygens byggde det första pendeluret 1656.'],
    ['Ångmaskinen', '🚂', 'nej', 'Den första användbara ångmaskinen kom 1712.'],
  ]);
  set('bastiljen', 'Franska revolutionen, 1789', '🇫🇷', 'Bastiljen stormas i Paris. Vad fanns och vad visste man då?', 'fanns', [
    ['Watts förbättrade ångmaskin', '⚙️', 'ja', 'Patenterades 1769.'],
    ['Varmluftsballongen', '🎈', 'ja', 'Bröderna Montgolfier flög med människor 1783.'],
    ['Åskledaren', '⚡', 'ja', 'Benjamin Franklin uppfann den på 1750-talet.'],
    ['Syre som grundämne', '🫧', 'ja', 'Upptäcktes på 1770-talet; Lavoisier gav det namn.'],
    ['Planeten Uranus', '🪐', 'ja', 'Upptäcktes av William Herschel 1781.'],
    ['Metersystemet', '📏', 'nej', 'Infördes av revolutionen själv några år senare, på 1790-talet.'],
    ['Vaccin mot smittkoppor', '💉', 'nej', 'Edward Jenner gjorde det första vaccinet 1796.'],
    ['Det elektriska batteriet', '🔋', 'nej', 'Alessandro Volta byggde det första batteriet år 1800.'],
    ['Fotografiet', '📷', 'nej', 'De första fotografierna togs på 1820-talet.'],
  ]);
  set('wright', 'Första motorflygningen, 1903', '✈️', 'Bröderna Wright flyger för första gången. Vad fanns redan – och vad låg i framtiden?', 'fanns', [
    ['Telefonen', '☎️', 'ja', 'Bell patenterade telefonen 1876.'],
    ['Glödlampan', '💡', 'ja', 'Edison och andra gjorde den praktisk omkring 1879.'],
    ['Bilen', '🚗', 'ja', 'Carl Benz byggde sin motorbil 1886.'],
    ['Röntgenstrålar', '🩻', 'ja', 'Upptäcktes av Wilhelm Röntgen 1895.'],
    ['Nobelpriset', '🏅', 'ja', 'Delades ut första gången 1901.'],
    ['Relativitetsteorin', '🧠', 'nej', 'Einstein publicerade den speciella relativitetsteorin 1905.'],
    ['Titanic', '🚢', 'nej', 'Sjösattes 1911 och sjönk 1912.'],
    ['Tv:n', '📺', 'nej', 'De första tv-sändningarna kom på 1920- och 30-talen.'],
    ['Penicillinet', '💊', 'nej', 'Upptäcktes av Alexander Fleming 1928.'],
  ]);
  const r = TR('rita');
  if (r) r.templates.push(
    { id: 'sol', name: 'Sol', icon: '☀️', tip: 'En cirkel och raka strålar runt om – lika långa och jämnt fördelade, som ekrar i ett hjul.', shapes: [
      { t: 'circle', c: [50, 50], r: 18 },
      ...[0, 45, 90, 135, 180, 225, 270, 315].map(a => { const r1 = 26, r2 = 40, x = Math.cos(a * Math.PI / 180), y = Math.sin(a * Math.PI / 180);
        return { t: 'line', p: [[Math.round(50 + r1 * x), Math.round(50 + r1 * y)], [Math.round(50 + r2 * x), Math.round(50 + r2 * y)]] }; }) ] },
    { id: 'trad', name: 'Träd', icon: '🌳', tip: 'Stammen är en smal rektangel. Kronan är en stor cirkel som är ungefär dubbelt så bred som stammen är hög.', shapes: [
      { t: 'poly', p: [[44, 92], [44, 58], [56, 58], [56, 92]] }, { t: 'circle', c: [50, 38], r: 28 } ] },
    { id: 'blomma', name: 'Blomma', icon: '🌼', tip: 'En liten cirkel i mitten och fem kronblad runt om. Stjälken är rak, och ett blad sitter halvvägs ner.', shapes: [
      { t: 'circle', c: [50, 30], r: 7 },
      ...[270, 342, 54, 126, 198].map(a => ({ t: 'circle', c: [Math.round(50 + 14 * Math.cos(a * Math.PI / 180)), Math.round(30 + 14 * Math.sin(a * Math.PI / 180))], r: 7 })),
      { t: 'line', p: [[50, 44], [50, 92]] }, { t: 'ellipse', c: [60, 70], rx: 9, ry: 4 } ] },
    { id: 'bat', name: 'Segelbåt', icon: '⛵', tip: 'Skrovet är en bred trapets. Masten står mitt på, och seglet är en rätvinklig triangel.', shapes: [
      { t: 'poly', p: [[15, 70], [85, 70], [72, 85], [28, 85]], closed: true }, { t: 'line', p: [[50, 70], [50, 15]] },
      { t: 'poly', p: [[52, 18], [52, 64], [80, 64]], closed: true } ] },
    { id: 'raket', name: 'Raket', icon: '🚀', tip: 'En hög rektangel med en spetsig triangel överst. Fenorna är små trianglar längst ner.', shapes: [
      { t: 'poly', p: [[40, 30], [60, 30], [60, 80], [40, 80]], closed: true }, { t: 'poly', p: [[40, 30], [50, 8], [60, 30]] },
      { t: 'poly', p: [[40, 66], [28, 86], [40, 80]] }, { t: 'poly', p: [[60, 66], [72, 86], [60, 80]] }, { t: 'circle', c: [50, 46], r: 6 } ] },
    { id: 'glass', name: 'Glasstrut', icon: '🍦', tip: 'En upp-och-ner-triangel och en cirkel ovanpå. Kulan är lika bred som strutens öppning.', shapes: [
      { t: 'poly', p: [[32, 45], [68, 45], [50, 92]], closed: true }, { t: 'circle', c: [50, 34], r: 18 } ] },
    { id: 'snogubbe', name: 'Snögubbe', icon: '⛄', tip: 'Tre cirklar på varandra – varje cirkel är ungefär två tredjedelar så stor som den under.', shapes: [
      { t: 'circle', c: [50, 74], r: 18 }, { t: 'circle', c: [50, 44], r: 12 }, { t: 'circle', c: [50, 24], r: 8 } ] },
    { id: 'stjarna', name: 'Stjärna', icon: '⭐', tip: 'Fem spetsar. Rita den i ett enda drag genom att hoppa över ett hörn varje gång.', shapes: [
      { t: 'poly', p: [0, 1, 2, 3, 4].map(k => { const a = (-90 + k * 144) * Math.PI / 180; return [Math.round(50 + 38 * Math.cos(a)), Math.round(52 + 38 * Math.sin(a))]; }), closed: true } ] },
  );
})();
