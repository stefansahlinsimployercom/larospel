// Ritspelet: kategorin 🏛️ Byggnader (avancerade former). Mallar pushas till spåret 'rita'. Motor: draw.js.
(function () {
  var tr = (window.TRACKS || []).find(function (t) { return t.id === 'rita'; });
  if (!tr) return;
  var CAT = '🏛️ Byggnader';
  var L = function (x1, y1, x2, y2) { return { t: 'line', p: [[x1, y1], [x2, y2]] }; };
  var P = function (pts, closed) { return { t: 'poly', p: pts, closed: closed !== false }; };
  var R = function (x1, y1, x2, y2) { return P([[x1, y1], [x2, y1], [x2, y2], [x1, y2]]); };
  var A = function (cx, cy, r, a0, a1) { return { t: 'arc', c: [cx, cy], r: r, a0: a0, a1: a1 }; };
  var T = [
    { id: 'rb-pyramid', name: 'Pyramid', icon: '🔺', tip: 'Pyramidens sidor lutar ca 51 grader, så höjden är nästan lika med basens halva bredd gånger 1,27. Rita ett ingångsspår och tydliga stenlager.',
      shapes: [P([[8, 85], [50, 14], [92, 85]]), L(50, 14, 50, 85), L(29, 50, 71, 50), L(18, 68, 82, 68), L(37, 32, 63, 32), L(8, 85, 92, 85)] },
    { id: 'rb-eiffel', name: 'Eiffeltornet', icon: '🗼', tip: 'Eiffeltornet smalnar av som en kurva: bred bas med en stor valvbåge, två plattformar och en smal spets.',
      shapes: [P([[50, 6], [43, 40], [34, 70], [20, 92], [80, 92], [66, 70], [57, 40]]), L(43, 40, 57, 40), L(34, 70, 66, 70), L(47, 22, 53, 22), A(50, 92, 14, 180, 360), L(20, 92, 80, 92)] },
    { id: 'rb-kolosseum', name: 'Kolosseum', icon: '🏟️', tip: 'Kolosseums fasad har tre våningar av valv och en kompakt övervåning. Valven är halvcirklar i jämna rader.',
      shapes: [R(6, 20, 94, 88), L(6, 38, 94, 38), L(6, 56, 94, 56), L(6, 72, 94, 72),
        A(20, 56, 6, 180, 360), A(35, 56, 6, 180, 360), A(50, 56, 6, 180, 360), A(65, 56, 6, 180, 360), A(80, 56, 6, 180, 360),
        A(20, 72, 6, 180, 360), A(35, 72, 6, 180, 360), A(50, 72, 6, 180, 360), A(65, 72, 6, 180, 360), A(80, 72, 6, 180, 360),
        A(20, 88, 6, 180, 360), A(35, 88, 6, 180, 360), A(50, 88, 6, 180, 360), A(65, 88, 6, 180, 360), A(80, 88, 6, 180, 360)] },
    { id: 'rb-parthenon', name: 'Parthenon', icon: '🏛️', tip: 'Parthenon har en låg triangulär fronton ovanpå en rad lika höga pelare. Pelarna står jämnt, lika långt från varandra.',
      shapes: [P([[8, 34], [50, 12], [92, 34]]), L(8, 34, 92, 34), R(10, 36, 90, 42), L(16, 42, 16, 80), L(30, 42, 30, 80), L(44, 42, 44, 80), L(56, 42, 56, 80), L(70, 42, 70, 80), L(84, 42, 84, 80), R(8, 80, 92, 86), R(4, 86, 96, 92)] },
    { id: 'rb-tajmahal', name: 'Taj Mahal', icon: '🕌', tip: 'Taj Mahal har en stor lökkupol i mitten, fyra smala minareter och en hög portalbåge. Allt är exakt symmetriskt.',
      shapes: [R(28, 52, 72, 88), A(50, 46, 16, 180, 360), A(50, 52, 6, 180, 360), L(50, 24, 50, 30), L(10, 90, 90, 90), R(10, 36, 16, 88), R(84, 36, 90, 88), A(13, 36, 4, 180, 360), A(87, 36, 4, 180, 360), L(50, 88, 50, 70), L(44, 88, 44, 70), L(56, 88, 56, 70)] },
    { id: 'rb-opera', name: 'Sydney Opera House', icon: '🎭', tip: 'Operahusets tak är segel: stora bågar som lutar mot varandra, i storleksordning från höger till vänster, på en bred sockel.',
      shapes: [R(6, 82, 94, 90), A(30, 82, 26, 180, 300), A(52, 82, 22, 190, 310), A(72, 82, 18, 200, 320), A(24, 82, 14, 200, 340), L(8, 82, 8, 80), L(92, 82, 92, 80), A(84, 82, 10, 200, 340)] },
    { id: 'rb-bigben', name: 'Big Ben', icon: '🕰️', tip: 'Big Ben är ett högt, smalt torn: klockan är en cirkel på övre fjärdedelen och toppen är en spetsig pyramid.',
      shapes: [R(34, 38, 66, 94), P([[34, 38], [50, 6], [66, 38]]), { t: 'circle', c: [50, 52], r: 11 }, L(50, 52, 50, 44), L(50, 52, 56, 52), L(34, 24, 66, 24), L(40, 70, 60, 70), L(40, 82, 60, 82)] },
    { id: 'rb-lokkupol', name: 'Kyrka med lökkupoler', icon: '⛪', tip: 'Lökkupoler är runda längst ner och smalnar av till en spets. Mittkupolen är störst, sidokupolerna mindre och lika stora.',
      shapes: [R(14, 62, 86, 90), R(38, 42, 62, 62), A(50, 36, 12, 140, 400), A(22, 56, 9, 140, 400), A(78, 56, 9, 140, 400), L(50, 8, 50, 16), L(22, 38, 22, 42), L(78, 38, 78, 42), A(50, 90, 8, 180, 360), L(50, 80, 50, 82)] },
    { id: 'rb-pagod', name: 'Pagod', icon: '🏯', tip: 'En pagod har staplade tak där varje våning är smalare än den under. Takens ändar svänger uppåt.',
      shapes: [P([[8, 86], [92, 86], [86, 78], [14, 78]]), R(24, 62, 76, 78), P([[12, 62], [88, 62], [80, 54], [20, 54]]), R(32, 42, 68, 54), P([[20, 42], [80, 42], [72, 34], [28, 34]]), R(40, 24, 60, 34), P([[30, 24], [70, 24], [50, 10]]), L(50, 10, 50, 4)] },
    { id: 'rb-katedral', name: 'Gotisk katedral', icon: '⛪', tip: 'Gotikens spetsbåge bildas av två cirkelbågar som möts i en spets. Katedralen har två lika höga torn och ett rosfönster i mitten.',
      shapes: [R(16, 46, 84, 90), R(16, 18, 36, 46), R(64, 18, 84, 46), P([[16, 18], [26, 4], [36, 18]]), P([[64, 18], [74, 4], [84, 18]]), { t: 'circle', c: [50, 52], r: 9 },
        A(60, 90, 10, 180, 240), A(40, 90, 10, 300, 360), L(40, 90, 40, 78), L(60, 90, 60, 78), L(50, 66, 50, 62)] },
    { id: 'rb-vindkraft', name: 'Vindkraftverk', icon: '🌬️', tip: 'Tre blad sitter 120 grader ifrån varandra. Tornet är smalare uppåt och bladen är nästan lika långa som halva tornet.',
      shapes: [P([[47, 92], [53, 92], [51, 42], [49, 42]]), { t: 'circle', c: [50, 38], r: 4 }, L(50, 34, 50, 8), L(53, 40, 76, 53), L(47, 40, 24, 53), L(30, 92, 70, 92)] },
    { id: 'rb-goldengate', name: 'Golden Gate', icon: '🌉', tip: 'Hängbrons kablar hänger i en mjuk båge mellan två höga torn och bärs av lodräta vajrar. Vägbanan är rak.',
      shapes: [R(24, 14, 30, 82), R(70, 14, 76, 82), L(4, 62, 96, 62), L(4, 70, 96, 70), A(50, 15, 23, 0, 180), L(27, 16, 4, 62), L(73, 16, 96, 62),
        L(40, 36, 40, 62), L(50, 38, 50, 62), L(60, 36, 60, 62), L(36, 82, 36, 94), L(64, 82, 64, 94)] },
    { id: 'rb-fyr', name: 'Fyr', icon: '🚨', tip: 'En fyr är ett avsmalnande torn med en lanternhytt överst och en liten kupol. Den har ofta ränder.',
      shapes: [P([[36, 92], [64, 92], [58, 30], [42, 30]]), R(40, 20, 60, 30), A(50, 20, 10, 180, 360), L(50, 10, 50, 6), L(38, 62, 62, 62), L(40, 46, 60, 46), L(32, 92, 68, 92), L(32, 30, 68, 30)] },
    { id: 'rb-slott', name: 'Slott med tinnar', icon: '🏰', tip: 'Slottets murar har tinnar: växelvis höga och låga block. Tornen är högre än muren och porten är en halvcirkel.',
      shapes: [R(8, 24, 28, 90), R(72, 24, 92, 90), R(28, 50, 72, 90), L(8, 24, 8, 16), L(18, 24, 18, 16), L(28, 24, 28, 16), L(8, 16, 28, 16), L(72, 24, 72, 16), L(82, 24, 82, 16), L(92, 24, 92, 16), L(72, 16, 92, 16), L(28, 50, 28, 44), L(50, 50, 50, 44), L(72, 50, 72, 44), A(50, 90, 12, 180, 360)] },
    { id: 'rb-igloo', name: 'Igloo', icon: '🧊', tip: 'En igloo är en halvsfär: kupolen är en halvcirkel och ingången en liten tunnel. Snöblocken ligger i böjda rader.',
      shapes: [A(50, 82, 40, 180, 360), L(10, 82, 90, 82), A(50, 82, 26, 195, 345), A(50, 82, 12, 210, 330), R(66, 66, 94, 82), A(80, 82, 8, 180, 360)] },
    { id: 'rb-pisa', name: 'Pisa-tornet', icon: '🗼', tip: 'Pisa-tornet är en rak cylinder av vita våningar med pelargångar, men det lutar ca 4 grader. Rita varje våning lika hög.',
      shapes: [P([[30, 90], [52, 90], [68, 14], [48, 14]]), L(33, 74, 55, 74), L(36, 58, 58, 58), L(40, 42, 62, 42), L(44, 26, 65, 26), L(26, 90, 56, 90), L(20, 92, 80, 92)] }
  ];
  // Säkra mot oavsiktliga hjälplösa former (rensa ev. platshållare) och sätt kategori.
  T.forEach(function (m) { m.cat = CAT; m.shapes = m.shapes.filter(function (s) { return s && s.t; }); });
  tr.templates = tr.templates || [];
  T.forEach(function (m) { if (!tr.templates.some(function (x) { return x.id === m.id; })) tr.templates.push(m); });
})();
