// Ritspelet: fler former i kategorierna Fordon, Vardagssaker och Natur och växter. Mallar pushas till spåret 'rita'. Motor: draw.js.
(function () {
  var tr = (window.TRACKS || []).find(function (t) { return t.id === 'rita'; });
  if (!tr) return;
  var L = function (x1, y1, x2, y2) { return { t: 'line', p: [[x1, y1], [x2, y2]] }; };
  var P = function (pts, closed) { return { t: 'poly', p: pts, closed: closed !== false }; };
  var O = function (pts) { return P(pts, false); };
  var R = function (x1, y1, x2, y2) { return P([[x1, y1], [x2, y1], [x2, y2], [x1, y2]]); };
  var C = function (cx, cy, r) { return { t: 'circle', c: [cx, cy], r: r }; };
  var E = function (cx, cy, rx, ry) { return { t: 'ellipse', c: [cx, cy], rx: rx, ry: ry }; };
  var A = function (cx, cy, r, a0, a1) { return { t: 'arc', c: [cx, cy], r: r, a0: a0, a1: a1 }; };
  var V = '🚗 Fordon', D = '🪑 Vardagssaker', N = '🌿 Natur och växter';
  var star = [];
  for (var i = 0; i < 10; i++) { var r = i % 2 ? 14 : 36, a = -Math.PI / 2 + i * Math.PI / 5; star.push([Math.round(50 + r * Math.cos(a)), Math.round(52 + r * Math.sin(a))]); }
  var rays = [];
  for (var k = 0; k < 12; k++) { var b = k * Math.PI / 6; rays.push(L(Math.round(50 + 22 * Math.cos(b)), Math.round(50 + 22 * Math.sin(b)), Math.round(50 + 40 * Math.cos(b)), Math.round(50 + 40 * Math.sin(b)))); }
  var T = [
    { id: 'rf2-cykel', name: 'Cykel', icon: '🚲', cat: V, tip: 'Två lika stora cirklar är hjul. Ramen är en triangel mellan hjulen, med styre framtill och sadel baktill.',
      shapes: [C(22, 66, 18), C(78, 66, 18), P([[22, 66], [44, 66], [36, 38]]), O([[44, 66], [66, 38], [36, 38]]), L(66, 38, 78, 66), L(66, 38, 62, 28), L(56, 28, 68, 28), L(30, 34, 42, 34)] },
    { id: 'rf2-personbil', name: 'Personbil', icon: '🚗', cat: V, tip: 'Karossen är en lång rektangel med en lägre kupé ovanpå. Hjulen är två cirklar som sticker ner under karossen.',
      shapes: [R(6, 50, 94, 72), P([[22, 50], [32, 30], [68, 30], [80, 50]]), L(50, 30, 50, 50), C(26, 74, 9), C(74, 74, 9), R(88, 54, 94, 60)] },
    { id: 'rf2-segelbat', name: 'Segelbåt', icon: '⛵', cat: V, tip: 'Skrovet är en trapets och masten en lodrät linje. Seglen är två trianglar, ett stort och ett litet.',
      shapes: [P([[10, 72], [90, 72], [76, 90], [24, 90]]), L(48, 72, 48, 10), P([[50, 12], [50, 66], [84, 66]]), P([[46, 20], [46, 66], [20, 66]]), L(48, 10, 60, 14)] },
    { id: 'rf2-flygplan', name: 'Flygplan', icon: '✈️', cat: V, tip: 'Kroppen är en lång ellips med spetsig nos. Vingarna är två trianglar åt sidorna och stjärtfenan en liten triangel bak.',
      shapes: [E(50, 50, 40, 8), P([[44, 48], [60, 48], [38, 12]]), P([[44, 52], [60, 52], [38, 88]]), P([[16, 48], [22, 48], [14, 32]]), P([[16, 52], [22, 52], [14, 60]])] },
    { id: 'rf2-tag', name: 'Tåg', icon: '🚆', cat: V, tip: 'Loket är en rektangel med ett lägre framparti. Rita fönster som små rutor, hjul som cirklar och räls under.',
      shapes: [R(8, 30, 60, 72), R(60, 44, 92, 72), R(14, 36, 30, 50), R(36, 36, 52, 50), C(22, 78, 6), C(46, 78, 6), C(76, 78, 6), L(4, 85, 96, 85)] },
    { id: 'rf2-traktor', name: 'Traktor', icon: '🚜', cat: V, tip: 'Ett stort bakhjul och ett litet framhjul. Hytten är en fyrkant bakom en motorhuv som är en lägre rektangel.',
      shapes: [C(30, 68, 20), C(78, 76, 12), R(52, 50, 90, 66), R(14, 26, 46, 52), L(30, 26, 30, 52), L(46, 36, 52, 50), L(84, 50, 84, 38), C(30, 68, 7)] },
    { id: 'rf2-raket', name: 'Raket', icon: '🚀', cat: V, tip: 'Kroppen är en lång ellips med spetsig topp. Två trianglar som fenor, ett runt fönster och en låga längst ner.',
      shapes: [E(50, 46, 14, 34), C(50, 38, 7), P([[37, 62], [22, 82], [38, 76]]), P([[63, 62], [78, 82], [62, 76]]), P([[42, 78], [50, 96], [58, 78]]), L(36, 52, 64, 52)] },
    { id: 'rf2-lampa', name: 'Bordslampa', icon: '💡', cat: D, tip: 'Skärmen är en trapets, foten en platt oval och mellan dem en smal stolpe. Lägg en lampsladd som en vågig linje.',
      shapes: [P([[28, 14], [72, 14], [84, 46], [16, 46]]), L(50, 46, 50, 80), E(50, 86, 20, 5), L(50, 60, 58, 60), O([[72, 90], [84, 80], [90, 90]])] },
    { id: 'rf2-stol', name: 'Stol', icon: '🪑', cat: D, tip: 'Sitsen är en liten parallellogram eller rektangel. Fyra raka ben och ett högt ryggstöd med ett par spjälor.',
      shapes: [R(28, 50, 72, 58), L(30, 58, 30, 90), L(70, 58, 70, 90), L(28, 58, 28, 90), L(72, 58, 72, 90), L(30, 50, 30, 10), L(70, 50, 70, 10), L(30, 10, 70, 10), L(30, 26, 70, 26), L(30, 40, 70, 40)] },
    { id: 'rf2-nyckel', name: 'Nyckel', icon: '🔑', cat: D, tip: 'Huvudet är en ring (två cirklar), skaftet en lång smal rektangel och i änden två små tänder.',
      shapes: [C(26, 40, 16), C(26, 40, 7), R(40, 37, 90, 43), R(74, 43, 80, 56), R(84, 43, 90, 52)] },
    { id: 'rf2-sax', name: 'Sax', icon: '✂️', cat: D, tip: 'Två långa, spetsiga blad korsas i en skruv. Handtagen är två ovala hål i andra änden.',
      shapes: [P([[44, 46], [90, 20], [92, 26], [50, 54]]), P([[44, 54], [90, 80], [92, 74], [50, 46]]), C(47, 50, 3), E(24, 32, 14, 9), E(24, 68, 14, 9), L(36, 36, 47, 50), L(36, 64, 47, 50)] },
    { id: 'rf2-kaffekopp', name: 'Kaffekopp', icon: '☕', cat: D, tip: 'Koppen är en rektangel med rundad botten (halvcirkel). Hanken är en båge på sidan och ångan tre vågiga streck.',
      shapes: [L(20, 40, 20, 62), L(68, 40, 68, 62), A(44, 62, 24, 0, 180), E(44, 40, 24, 5), A(72, 52, 12, 270, 450), E(44, 86, 36, 5), O([[34, 28], [30, 20], [36, 12]]), O([[46, 28], [42, 20], [48, 12]]), O([[58, 28], [54, 20], [60, 12]])] },
    { id: 'rf2-glasogon', name: 'Glasögon', icon: '👓', cat: D, tip: 'Två lika stora cirklar som glas, en liten båge som näsbrygga emellan och skalmar som raka linjer utåt.',
      shapes: [C(28, 52, 18), C(72, 52, 18), A(50, 48, 6, 200, 340), L(10, 48, 2, 36), L(90, 48, 98, 36)] },
    { id: 'rf2-paraply', name: 'Paraply', icon: '☂️', cat: D, tip: 'Tak: en stor halvcirkel med små böjar längs kanten. Skaftet är en rak linje och handtaget en krok nederst.',
      shapes: [A(50, 50, 40, 180, 360), L(10, 50, 90, 50), A(30, 50, 10, 0, 180), A(50, 50, 10, 0, 180), A(70, 50, 10, 0, 180), L(50, 50, 50, 84), A(58, 84, 8, 90, 270), L(50, 10, 50, 6)] },
    { id: 'rf2-hus', name: 'Hus med skorsten', icon: '🏠', cat: D, tip: 'En fyrkant med en triangel som tak. Skorstenen är en smal rektangel på taket, med rök som en vågig linje.',
      shapes: [R(18, 48, 82, 88), P([[10, 48], [50, 16], [90, 48]]), R(68, 14, 78, 34), R(42, 62, 58, 88), R(24, 56, 36, 68), O([[72, 10], [76, 4], [72, 0]]), L(30, 56, 30, 68)] },
    { id: 'rf2-flagga', name: 'Flagga på stång', icon: '🚩', cat: D, tip: 'En lång lodrät stång med en liten cirkel överst. Flaggan är en rektangel med ett kors av två streck.',
      shapes: [L(24, 92, 24, 8), C(24, 8, 3), R(24, 14, 84, 60), L(24, 38, 84, 38), L(46, 14, 46, 60), L(14, 92, 34, 92)] },
    { id: 'rf2-hjarta', name: 'Hjärta', icon: '❤️', cat: D, tip: 'Två halvcirklar bredvid varandra överst som möts i en dal, och två raka sidor som löper ner till en spets.',
      shapes: [A(32, 36, 18, 135, 360), A(68, 36, 18, 180, 405), L(16, 49, 50, 88), L(84, 49, 50, 88)] },
    { id: 'rf2-krona', name: 'Krona', icon: '👑', cat: D, tip: 'Under: en rektangel som band. Ovanpå en sicksack med tre höga spetsar, och en liten cirkel på varje spets.',
      shapes: [R(14, 68, 86, 82), O([[14, 68], [10, 30], [32, 50], [50, 22], [68, 50], [90, 30], [86, 68]]), C(10, 28, 4), C(50, 20, 4), C(90, 28, 4)] },
    { id: 'rf2-ankare', name: 'Ankare', icon: '⚓', cat: D, tip: 'En lodrät stång med en ring överst, tvärslå nära toppen och en stor halvmåne nertill som blir två hullingar.',
      shapes: [L(50, 20, 50, 88), C(50, 12, 7), L(36, 32, 64, 32), A(50, 62, 30, 20, 160), L(20, 66, 24, 56), L(80, 66, 76, 56)] },
    { id: 'rf2-robot', name: 'Robot', icon: '🤖', cat: D, tip: 'Rektangulärt huvud och kropp, två fyrkantsögon, ett streck som mun och en antenn med kula. Armar och ben av raka former.',
      shapes: [R(30, 18, 70, 42), R(26, 46, 74, 80), R(36, 24, 44, 32), R(56, 24, 64, 32), L(38, 37, 62, 37), L(50, 18, 50, 8), C(50, 6, 3), R(10, 48, 24, 70), R(76, 48, 90, 70), R(32, 80, 44, 94), R(56, 80, 68, 94)] },
    { id: 'rf2-snogubbe', name: 'Snögubbe', icon: '⛄', cat: D, tip: 'Tre cirklar ovanpå varandra, minst överst. Hatt av två rektanglar, morotsnäsa som triangel och pinnar till armar.',
      shapes: [C(50, 82, 16), C(50, 56, 12), C(50, 34, 9), R(42, 14, 58, 24), R(38, 24, 62, 26), P([[50, 34], [60, 36], [50, 38]]), L(38, 56, 16, 44), L(62, 56, 84, 44), C(47, 31, 1), C(53, 31, 1)] },
    { id: 'rf2-talt', name: 'Tält', icon: '⛺', cat: D, tip: 'En stor triangel med en mindre inre triangel som ingång. Spänn ut med linor från toppen och markera pinnar.',
      shapes: [P([[10, 84], [50, 20], [90, 84]]), P([[40, 84], [50, 52], [60, 84]]), L(50, 20, 50, 12), L(10, 84, 90, 84), L(50, 20, 4, 90), L(50, 20, 96, 90)] },
    { id: 'rf2-blomma', name: 'Blomma', icon: '🌼', cat: N, tip: 'En liten cirkel i mitten omgiven av fem–sex runda kronblad (ellipser). Stjälken är en rak linje med två blad.',
      shapes: [C(50, 28, 7), E(50, 12, 6, 8), E(50, 44, 6, 8), E(34, 28, 8, 6), E(66, 28, 8, 6), L(50, 52, 50, 92), E(36, 72, 10, 5), E(64, 66, 10, 5)] },
    { id: 'rf2-trad', name: 'Lövträd', icon: '🌳', cat: N, tip: 'Stammen är en rektangel som blir bredare nederst. Kronan är tre överlappande cirklar, den mellersta högst.',
      shapes: [P([[44, 92], [56, 92], [54, 56], [46, 56]]), C(50, 30, 20), C(32, 46, 16), C(68, 46, 16), L(50, 66, 62, 52), L(50, 72, 38, 58)] },
    { id: 'rf2-svamp', name: 'Svamp', icon: '🍄', cat: N, tip: 'Hatten är en halvcirkel med små prickar och foten en kort rektangel som är bredare nertill.',
      shapes: [A(50, 54, 38, 180, 360), L(12, 54, 88, 54), P([[40, 54], [60, 54], [64, 88], [36, 88]]), C(34, 38, 5), C(54, 30, 6), C(68, 44, 4), A(50, 54, 12, 0, 180)] },
    { id: 'rf2-sol', name: 'Sol med strålar', icon: '☀️', cat: N, tip: 'En cirkel i mitten och tolv strålar likt en urtavla runt om. Lägg gärna ett leende i cirkeln.',
      shapes: [C(50, 50, 18)].concat(rays, [A(50, 52, 9, 20, 160), C(44, 45, 2), C(56, 45, 2)]) },
    { id: 'rf2-mane', name: 'Måne och stjärna', icon: '🌙', cat: N, tip: 'En halvmåne bildas av två bågar med olika radie som möts i spetsarna. Lägg en liten stjärna bredvid.',
      shapes: [A(46, 50, 36, 300, 420), A(58, 50, 30, 130, 230), A(46, 50, 36, 130, 230), P([[80, 14], [82, 20], [88, 20], [83, 24], [85, 30], [80, 26], [75, 30], [77, 24], [72, 20], [78, 20]])] },
    { id: 'rf2-stjarna', name: 'Femuddig stjärna', icon: '⭐', cat: N, tip: 'Tio hörn växelvis långt ut och nära mitten ger fem spetsar. Starta med en spets rakt uppåt och rita medsols.',
      shapes: [P(star)] },
    { id: 'rf2-moln', name: 'Regnmoln', icon: '🌧️', cat: N, tip: 'Molnet är tre halvcirklar ovanpå en platt botten. Under faller regndroppar som korta sneda streck.',
      shapes: [A(34, 50, 16, 180, 360), A(54, 42, 20, 180, 360), A(74, 52, 14, 180, 360), L(20, 50, 88, 50), L(30, 62, 26, 74), L(48, 62, 44, 74), L(66, 62, 62, 74), L(80, 62, 76, 74), L(38, 80, 34, 92)] },
    { id: 'rf2-regnbage', name: 'Regnbåge', icon: '🌈', cat: N, tip: 'Flera halvcirklar med samma mittpunkt och minskande radie, som ringar i ringar. Lägg ett litet moln i varje ände.',
      shapes: [A(50, 74, 42, 180, 360), A(50, 74, 34, 180, 360), A(50, 74, 26, 180, 360), A(50, 74, 18, 180, 360), A(14, 78, 8, 180, 360), A(86, 78, 8, 180, 360)] }
  ];
  T.forEach(function (m) { m.shapes = m.shapes.filter(function (s) { return s && s.t; }); });
  tr.templates = tr.templates || [];
  T.forEach(function (m) { if (!tr.templates.some(function (x) { return x.id === m.id; })) tr.templates.push(m); });
})();
