// Ritspelet: fler grimaser och minspel (kategori Minspel och grimaser). Mallar pushas till spåret 'rita'. Motor: draw.js.
(function () {
  var tr = (window.TRACKS || []).find(function (t) { return t.id === 'rita'; });
  if (!tr) return;
  var CAT = 'Minspel och grimaser';
  var L = function (x1, y1, x2, y2) { return { t: 'line', p: [[x1, y1], [x2, y2]] }; };
  var P = function (pts, closed) { return { t: 'poly', p: pts, closed: closed !== false }; };
  var A = function (cx, cy, r, a0, a1) { return { t: 'arc', c: [cx, cy], r: r, a0: a0, a1: a1 }; };
  var C = function (cx, cy, r) { return { t: 'circle', c: [cx, cy], r: r }; };
  var E = function (cx, cy, rx, ry) { return { t: 'ellipse', c: [cx, cy], rx: rx, ry: ry }; };
  var HEAD = C(50, 50, 40);
  var EYES = [C(34, 42, 7), C(66, 42, 7)];
  var PUP = [C(34, 43, 3), C(66, 43, 3)];
  var HEART = function (cx, cy, s) {
    return [A(cx - s * .5, cy, s * .5, 180, 360), A(cx + s * .5, cy, s * .5, 180, 360), P([[cx - s, cy], [cx, cy + s * 1.3], [cx + s, cy]], false)];
  };
  var cc = function (a) { return [].concat.apply([], a); };
  var T = [
    { id: 'rg2-kyss', name: 'Kyssmun', icon: '😗', tip: 'Kyssmun är en liten rund mun som skjuts framåt: rita en liten ellips. Ögonen kan vara slutna bågar och ett litet hjärta svävar bredvid.',
      shapes: cc([[HEAD, A(34, 42, 8, 200, 340), A(66, 42, 8, 200, 340), E(50, 70, 6, 8)], HEART(86, 20, 5)]) },
    { id: 'rg2-skrattgrat', name: 'Skrattgråt', icon: '😂', tip: 'Skrattgråt är kisande ögon uppåt, en vid öppen mun och tårar som sprutar ut åt sidorna. Rita tårarna som små droppar.',
      shapes: cc([[HEAD, A(34, 44, 8, 200, 340), A(66, 44, 8, 200, 340), L(26, 62, 74, 62), A(50, 62, 24, 0, 180), A(50, 82, 9, 180, 360)], [E(14, 44, 3, 6), E(86, 44, 3, 6), E(10, 56, 3, 5), E(90, 56, 3, 5)]]) },
    { id: 'rg2-surmulen', name: 'Surmulen', icon: '😒', tip: 'Surmulen: halvslutna ögon som tittar åt sidan, en nedåtvänd mun och kanske utstående underläpp. Ögonbrynen är raka och låga.',
      shapes: cc([[HEAD, A(34, 44, 8, 180, 360), A(66, 44, 8, 180, 360), L(26, 44, 42, 44), L(58, 44, 74, 44), C(30, 46, 3), C(62, 46, 3), L(24, 34, 42, 34), L(58, 34, 76, 34), A(50, 88, 18, 220, 320)]]) },
    { id: 'rg2-illamaende', name: 'Illamående', icon: '🤢', tip: 'Illamående: ögonen är hopknipna, munnen vågig och ansiktet ser grönt ut. Rita en droppe vid munnen och sneda bryn.',
      shapes: cc([[HEAD, L(26, 42, 42, 44), L(74, 42, 58, 44), L(24, 30, 42, 34), L(76, 30, 58, 34), P([[32, 72], [40, 66], [48, 74], [56, 66], [64, 74], [70, 68]], false), E(70, 80, 3, 6), E(24, 60, 3, 5)]]) },
    { id: 'rg2-gap', name: 'Gäspning', icon: '🥱', tip: 'En gäspning är en jättestor oval mun, ögon som är hårt hopknipna och en hand framför munnen. Rita ögonen som korta streck.',
      shapes: cc([[HEAD, L(26, 40, 42, 42), L(58, 42, 74, 40), E(50, 72, 14, 18), E(50, 80, 8, 6), L(28, 28, 42, 24), L(72, 28, 58, 24)]]) },
    { id: 'rg2-fnissa', name: 'Fnissa', icon: '🤭', tip: 'Fnissa: glada kisande ögon och en hand som täcker munnen. Rita handen som en rundad form med fyra små streck för fingrarna.',
      shapes: cc([[HEAD, A(34, 42, 8, 200, 340), A(66, 42, 8, 200, 340), E(60, 70, 18, 12), L(52, 62, 52, 70), L(58, 60, 58, 68), L(64, 60, 64, 68), L(70, 62, 70, 70)]]) },
    { id: 'rg2-nyfiken', name: 'Nyfiken', icon: '🧐', tip: 'Nyfiken: ena ögat lite större och ett högt ögonbryn. Rita ett förstoringsglas framför det stora ögat, en ring med ett skaft.',
      shapes: cc([[HEAD, C(34, 42, 6), C(34, 42, 2), C(66, 42, 10), C(66, 42, 3), L(24, 28, 42, 30), A(66, 24, 12, 200, 340), L(40, 72, 60, 72)], [L(74, 52, 92, 70)]]) },
    { id: 'rg2-sjalvgod', name: 'Självgod', icon: '😏', tip: 'Självgod är ett sned leende som bara går upp på ena sidan, halvslutna ögon och ett lätt höjt bryn. Rita munnen som en kort sned båge.',
      shapes: cc([[HEAD, A(34, 44, 8, 180, 360), A(66, 44, 8, 180, 360), L(26, 44, 42, 44), L(58, 44, 74, 44), L(24, 32, 42, 34), A(66, 28, 10, 200, 340), A(58, 64, 14, 20, 120), L(46, 66, 50, 70)]]) },
    { id: 'rg2-skeptisk', name: 'Skeptisk', icon: '🤨', tip: 'Skeptisk: ena ögonbrynet högt och bågformat, det andra lågt. Munnen är en rak linje som vinklar lite åt ena sidan.',
      shapes: cc([[HEAD], EYES, PUP, [A(34, 22, 12, 200, 340), L(58, 32, 78, 30), L(38, 72, 62, 68)]]) },
    { id: 'rg2-skelar', name: 'Skelande', icon: '😵', tip: 'Skelande: båda pupillerna tittar in mot näsan. Rita ögonen som cirklar och sätt pupillerna nära mitten.',
      shapes: cc([[HEAD, C(34, 42, 9), C(66, 42, 9), C(41, 44, 3), C(59, 44, 3), L(24, 28, 42, 30), L(76, 28, 58, 30), A(50, 60, 14, 30, 150), L(48, 50, 52, 50)]]) },
    { id: 'rg2-flinar', name: 'Flinande', icon: '😁', tip: 'Flinet är ett brett leende med tänder: rita en stor halvcirkel för munnen och några lodräta streck som tänder.',
      shapes: cc([[HEAD], EYES, PUP, [L(24, 62, 76, 62), A(50, 62, 26, 0, 180), L(36, 62, 36, 85), L(44, 62, 44, 88), L(50, 62, 50, 88), L(56, 62, 56, 88), L(64, 62, 64, 85)]]) },
    { id: 'rg2-bebisgrat', name: 'Bebisgråt', icon: '👶', tip: 'Bebisgråt: hårt hopknipna ögon, en stor öppen mun med en liten tunga och en hårtott uppe på huvudet. Tårar sprutar.',
      shapes: cc([[HEAD, L(26, 40, 42, 44), L(74, 40, 58, 44), E(50, 72, 14, 12), E(50, 78, 7, 4), A(50, 8, 8, 180, 360), A(42, 10, 6, 180, 360)], [E(22, 54, 3, 7), E(78, 54, 3, 7)]]) },
    { id: 'rg2-mustasch', name: 'Mustasch', icon: '👨', tip: 'Mustaschen är två böljande former under näsan: rita en kurva åt varje håll med uppvridna spetsar. Lägg gärna en liten näsa över.',
      shapes: cc([[HEAD], EYES, PUP, [E(50, 52, 4, 5), A(40, 62, 10, 180, 360), A(60, 62, 10, 180, 360), L(30, 62, 26, 54), L(70, 62, 74, 54), A(50, 78, 10, 30, 150)]]) },
    { id: 'rg2-glasogon', name: 'Glasögon', icon: '🤓', tip: 'Glasögon är två cirklar runt ögonen med en liten bro mellan, och skalmar åt sidorna. Rita pupillerna inuti ringarna.',
      shapes: cc([[HEAD, C(34, 42, 12), C(66, 42, 12), L(46, 42, 54, 42), L(22, 42, 12, 38), L(78, 42, 88, 38), C(34, 43, 3), C(66, 43, 3), A(50, 62, 16, 30, 150), P([[40, 78], [44, 90], [48, 78]], true)]]) },
    { id: 'rg2-mossa', name: 'Mössa', icon: '🧢', tip: 'Mössan är en halvcirkel ovanpå huvudet med en bred kant nedanför och en tofs på toppen. Lägg ett glatt ansikte under.',
      shapes: cc([[HEAD, EYES[0], EYES[1], A(50, 58, 18, 30, 150), A(50, 38, 38, 190, 350), L(12, 38, 88, 38), C(50, 2, 5)]]) },
    { id: 'rg2-forvanad-stor', name: 'Chockad', icon: '😱', tip: 'Chockad: ögonen är så stora att de nästan rör huvudets kant, och munnen gapar i en lång oval. Händerna på kinderna.',
      shapes: cc([[HEAD, C(34, 40, 12), C(66, 40, 12), C(34, 40, 3), C(66, 40, 3), E(50, 74, 10, 14), A(34, 22, 10, 200, 340), A(66, 22, 10, 200, 340)], [E(10, 62, 5, 9), E(90, 62, 5, 9)]]) },
    { id: 'rg2-kraks', name: 'Kräks-grimas', icon: '🤮', tip: 'Rita en uppspärrad mun, hopknipna ögon och några droppar eller en stråle som kommer ut ur munnen. Bryn nedåt mot näsan.',
      shapes: cc([[HEAD, L(26, 40, 42, 44), L(74, 40, 58, 44), L(24, 28, 42, 34), L(76, 28, 58, 34), E(50, 68, 12, 8)], [E(50, 88, 4, 6), E(40, 92, 3, 5), E(60, 94, 3, 5)]]) },
    { id: 'rg2-pussel', name: 'Tummen upp-leende', icon: '👍', tip: 'Ett nöjt ansikte med blinkning och en tumme upp bredvid. Tummen är en avlång rundad form med en liten knytnäve under.',
      shapes: cc([[C(40, 50, 32), C(30, 44, 5), A(52, 42, 6, 20, 160), A(40, 56, 14, 30, 150)], [E(82, 48, 5, 12), P([[72, 58], [94, 58], [94, 82], [72, 82]], true)]]) },
    { id: 'rg2-tunga-ut', name: 'Retas med tungan', icon: '🤪', tip: 'Retas: ett öga stort och ett litet, tungan ut åt sidan och sneda bryn. Rita tungan som en rundad form med en linje i mitten.',
      shapes: cc([[HEAD, C(34, 40, 10), C(34, 40, 3), C(66, 44, 5), C(66, 44, 2), L(24, 26, 42, 30), L(58, 28, 76, 24), A(50, 62, 20, 20, 140), E(62, 80, 8, 12), L(62, 72, 62, 88)]]) }
  ];
  T.forEach(function (m) { m.cat = CAT; m.shapes = m.shapes.filter(function (s) { return s && s.t; }); });
  tr.templates = tr.templates || [];
  T.forEach(function (m) { if (!tr.templates.some(function (x) { return x.id === m.id; })) tr.templates.push(m); });
})();
