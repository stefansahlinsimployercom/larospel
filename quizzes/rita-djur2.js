// Ritspelet: fler djur i tre nivåer (lätt / medel / svår). Mallar pushas till spåret 'rita'. Motor: draw.js.
(function () {
  var tr = (window.TRACKS || []).find(function (t) { return t.id === 'rita'; });
  if (!tr) return;
  var L = function (x1, y1, x2, y2) { return { t: 'line', p: [[x1, y1], [x2, y2]] }; };
  var P = function (pts, closed) { return { t: 'poly', p: pts, closed: closed !== false }; };
  var O = function (pts) { return P(pts, false); };
  var C = function (cx, cy, r) { return { t: 'circle', c: [cx, cy], r: r }; };
  var E = function (cx, cy, rx, ry) { return { t: 'ellipse', c: [cx, cy], rx: rx, ry: ry }; };
  var A = function (cx, cy, r, a0, a1) { return { t: 'arc', c: [cx, cy], r: r, a0: a0, a1: a1 }; };
  var EASY = 'Djur – lätt', MID = 'Djur – medel', HARD = 'Djur – svår';
  var spikes = [];
  for (var i = 0; i < 7; i++) { var x = 26 + i * 8; spikes.push(L(x, 48 + Math.abs(i - 3) * 2, x - 5, 36 + Math.abs(i - 3) * 3)); }
  var rays = [];
  for (var k = 0; k < 11; k++) { var a = (k / 10) * Math.PI - Math.PI; rays.push(L(Math.round(50 + 14 * Math.cos(a)), Math.round(50 + 14 * Math.sin(a)), Math.round(50 + 34 * Math.cos(a)), Math.round(50 + 34 * Math.sin(a)))); }
  var mane = [];
  for (var m = 0; m < 12; m++) { var b = m / 12 * 2 * Math.PI; mane.push(C(Math.round(46 + 30 * Math.cos(b)), Math.round(44 + 30 * Math.sin(b)), 7)); }
  var T = [
    // ---------- NIVÅ 1: lätt ----------
    { id: 'rd2-fisk', name: 'Fisk', icon: '🐟', cat: EASY, tip: 'En oval kropp och en triangel som stjärt. Ögat sitter nära nosen, och munnen är en liten båge.',
      shapes: [E(44, 50, 30, 18), P([[72, 50], [92, 32], [92, 68]]), C(28, 45, 3), A(18, 52, 6, 330, 60), A(46, 50, 10, 120, 240)] },
    { id: 'rd2-anka', name: 'Anka', icon: '🦆', cat: EASY, tip: 'Kroppen är en stor oval, huvudet en cirkel upp till höger. Näbben är en platt triangel.',
      shapes: [E(44, 68, 32, 18), C(70, 38, 12), P([[80, 36], [94, 41], [80, 45]]), C(73, 35, 2), A(40, 66, 14, 10, 170), L(12, 62, 6, 52)] },
    { id: 'rd2-mus', name: 'Mus', icon: '🐭', cat: EASY, tip: 'Stora runda öron, spetsig nos och en lång tunn svans. Kroppen är droppformad.',
      shapes: [E(48, 66, 28, 18), C(76, 58, 12), C(70, 42, 8), C(84, 44, 8), C(88, 60, 2), C(78, 55, 2), O([[20, 70], [10, 80], [16, 90], [6, 94]]), L(82, 62, 96, 58), L(82, 64, 96, 66)] },
    { id: 'rd2-groda', name: 'Groda', icon: '🐸', cat: EASY, tip: 'Ögonen sticker upp på toppen av huvudet. Munnen är en bred båge, bakbenen är vikta ovaler.',
      shapes: [E(50, 62, 32, 22), C(34, 38, 9), C(66, 38, 9), C(34, 38, 3), C(66, 38, 3), A(50, 58, 20, 20, 160), E(22, 84, 10, 6), E(78, 84, 10, 6)] },
    { id: 'rd2-fjaril', name: 'Fjäril', icon: '🦋', cat: EASY, tip: 'Spegelbild! Rita den ena vingen och spegla den. Övre vingarna är större än de nedre.',
      shapes: [E(50, 50, 3, 24), E(30, 36, 18, 14), E(70, 36, 18, 14), E(34, 66, 13, 11), E(66, 66, 13, 11), L(50, 26, 40, 12), L(50, 26, 60, 12)] },
    { id: 'rd2-snigel', name: 'Snigel', icon: '🐌', cat: EASY, tip: 'Huset är en cirkel med en spiral inuti. Kroppen är en lång avlång oval med två känselspröt.',
      shapes: [E(46, 78, 38, 8), C(58, 48, 22), C(58, 48, 12), C(58, 48, 4), O([[14, 76], [10, 56], [14, 52]]), L(14, 56, 8, 44), L(18, 56, 20, 44)] },
    { id: 'rd2-uggla', name: 'Uggla', icon: '🦉', cat: EASY, tip: 'Två stora runda ögon fram, en liten triangelnäbb mellan dem och två spetsiga öron.',
      shapes: [E(50, 58, 28, 34), C(38, 44, 10), C(62, 44, 10), C(38, 44, 4), C(62, 44, 4), P([[46, 54], [54, 54], [50, 64]]), P([[26, 30], [30, 14], [40, 24]]), P([[74, 30], [70, 14], [60, 24]])] },
    { id: 'rd2-igelkott', name: 'Igelkott', icon: '🦔', cat: EASY, tip: 'Kroppen är en halv oval, taggarna korta streck ovanpå. Nosen sticker ut som en spets.',
      shapes: [E(54, 62, 34, 24)].concat(spikes, [P([[22, 62], [6, 72], [22, 78]]), C(14, 70, 2), C(24, 70, 2)]) },
    // ---------- NIVÅ 2: medel ----------
    { id: 'rd2-hund', name: 'Hund', icon: '🐕', cat: MID, tip: 'Kroppen en lång oval, huvudet en cirkel med nosen som en mindre oval. Öronen hänger som droppar.',
      shapes: [E(46, 52, 28, 16), C(80, 36, 11), E(90, 42, 7, 5), E(74, 34, 5, 10), C(82, 33, 2), L(26, 62, 26, 88), L(34, 66, 34, 88), L(58, 66, 58, 88), L(66, 62, 66, 88), O([[18, 48], [8, 38], [6, 30]])] },
    { id: 'rd2-katt', name: 'Katt', icon: '🐈', cat: MID, tip: 'Rund skalle med två spetsiga trianglar som öron. Ögonen är mandelformade, nosen en liten triangel.',
      shapes: [C(50, 36, 18), P([[34, 24], [36, 8], [46, 18]]), P([[66, 24], [64, 8], [54, 18]]), E(43, 34, 4, 3), E(57, 34, 4, 3), P([[48, 42], [52, 42], [50, 45]]), L(26, 42, 40, 44), L(74, 42, 60, 44), E(50, 74, 22, 20), O([[72, 82], [90, 80], [94, 62]])] },
    { id: 'rd2-kanin', name: 'Kanin', icon: '🐇', cat: MID, tip: 'Långa smala öron, rund kropp och en liten svans. Bakbenen är stora ovaler.',
      shapes: [E(50, 70, 26, 20), C(70, 44, 12), E(64, 18, 4, 16), E(76, 18, 4, 16), C(75, 43, 2), C(80, 48, 2), E(32, 82, 12, 8), C(22, 66, 5), E(64, 88, 6, 4)] },
    { id: 'rd2-elefant', name: 'Elefant', icon: '🐘', cat: MID, tip: 'Enorm kropp, ett stort öra som en halvcirkel och en lång krökt snabel. Benen är raka pelare.',
      shapes: [E(56, 46, 30, 22), C(24, 44, 13), A(34, 48, 14, 90, 270), O([[14, 52], [10, 70], [14, 86], [20, 88]]), L(36, 66, 36, 92), L(46, 68, 46, 92), L(68, 68, 68, 92), L(78, 64, 78, 92), C(22, 40, 2), O([[86, 40], [94, 46]])] },
    { id: 'rd2-giraff', name: 'Giraff', icon: '🦒', cat: MID, tip: 'Halsen är nästan lika lång som kroppen och benen. Små horn och fläckar av olika storlek.',
      shapes: [E(56, 58, 22, 14), P([[28, 52], [38, 52], [42, 20], [34, 20]]), E(36, 14, 9, 6), L(32, 8, 32, 3), L(38, 8, 38, 3), L(40, 70, 40, 94), L(48, 72, 48, 94), L(64, 72, 64, 94), L(72, 68, 72, 94), C(52, 55, 4), C(64, 60, 4), C(60, 52, 3)] },
    { id: 'rd2-pingvin', name: 'Pingvin', icon: '🐧', cat: MID, tip: 'Kroppen är en stor äggform med en ljus mage. Vingarna hänger längs sidorna, fötterna är trianglar.',
      shapes: [E(50, 54, 24, 36), E(50, 60, 14, 24), C(50, 22, 11), P([[46, 24], [54, 24], [50, 30]]), C(46, 20, 2), C(54, 20, 2), P([[26, 46], [18, 66], [28, 66]]), P([[74, 46], [82, 66], [72, 66]]), P([[36, 90], [46, 90], [42, 96]]), P([[54, 90], [64, 90], [58, 96]])] },
    { id: 'rd2-haj', name: 'Haj', icon: '🦈', cat: MID, tip: 'Spolformad kropp, en hög triangulär ryggfena och en stjärt med två flikar. Gälarna är tre streck.',
      shapes: [E(48, 56, 40, 16), P([[44, 42], [54, 16], [62, 44]]), P([[84, 56], [96, 36], [92, 56], [96, 76]]), P([[40, 70], [34, 84], [52, 72]]), C(20, 52, 2), A(24, 58, 12, 20, 80), L(34, 48, 34, 58), L(38, 48, 38, 58), L(42, 48, 42, 58)] },
    { id: 'rd2-ekorre', name: 'Ekorre', icon: '🐿️', cat: MID, tip: 'Den yviga svansen är nästan lika stor som kroppen. Öronen har små tofsar och nosen är spetsig.',
      shapes: [E(50, 66, 14, 22), C(52, 36, 11), P([[44, 28], [42, 16], [50, 25]]), P([[58, 28], [62, 16], [60, 26]]), C(57, 35, 2), C(62, 40, 2), E(24, 48, 14, 30), A(24, 48, 20, 180, 270), C(60, 60, 5), E(56, 90, 12, 4)] },
    // ---------- NIVÅ 3: svår ----------
    { id: 'rd2-hast', name: 'Häst i profil', icon: '🐎', cat: HARD, tip: 'Tänk i block: kropp (oval), hals (kil), huvud (lång oval) och fyra ben i två knän. Manen följer halsens bakkant.',
      shapes: [E(46, 50, 26, 15), P([[62, 40], [74, 14], [84, 20], [74, 46]]), E(86, 22, 9, 6), C(84, 18, 1), P([[72, 14], [72, 6], [78, 14]]), O([[62, 36], [66, 22], [72, 12]]), L(30, 62, 28, 78), L(28, 78, 30, 94), L(38, 64, 38, 94), L(58, 64, 58, 94), L(66, 60, 70, 78), L(70, 78, 68, 94), O([[22, 44], [10, 52], [8, 72]])] },
    { id: 'rd2-orn', name: 'Örn med vingar', icon: '🦅', cat: HARD, tip: 'Vingarna är breda trianglar med fingrar av fjädrar. Näbben är krökt och huvudet litet i förhållande till kroppen.',
      shapes: [E(50, 50, 8, 22), C(50, 26, 6), O([[44, 24], [40, 30], [46, 30]]), P([[42, 40], [4, 24], [10, 44], [24, 50], [20, 60], [42, 54]]), P([[58, 40], [96, 24], [90, 44], [76, 50], [80, 60], [58, 54]]), L(10, 44, 16, 36), L(24, 50, 28, 40), L(90, 44, 84, 36), L(76, 50, 72, 40), P([[44, 70], [50, 90], [56, 70]]), L(46, 76, 54, 76), C(52, 25, 1)] },
    { id: 'rd2-krabba', name: 'Hummer / krabba', icon: '🦀', cat: HARD, tip: 'Bred skal, två klor med saxform, ögon på skaft och sex vikta ben. Symmetri hjälper: rita en sida och spegla.',
      shapes: [E(50, 58, 26, 16), L(44, 44, 42, 34), L(56, 44, 58, 34), C(42, 32, 3), C(58, 32, 3), C(16, 34, 10), P([[10, 28], [16, 12], [22, 26]]), L(24, 46, 18, 34), C(84, 34, 10), P([[78, 28], [84, 12], [90, 26]]), L(76, 46, 82, 34), O([[26, 62], [12, 66], [8, 80]]), O([[28, 68], [16, 78], [14, 90]]), O([[74, 62], [88, 66], [92, 80]]), O([[72, 68], [84, 78], [86, 90]]), L(40, 72, 36, 90), L(60, 72, 64, 90)] },
    { id: 'rd2-kameleont', name: 'Kameleont', icon: '🦎', cat: HARD, tip: 'Kroppen buktar uppåt, svansen rullas ihop som en spiral. Ögat är en stor cirkel som sticker ut, huvudet har en kam.',
      shapes: [E(50, 50, 28, 18), C(78, 40, 12), C(82, 36, 6), C(82, 36, 2), P([[70, 30], [78, 22], [84, 28]]), L(88, 46, 96, 48), C(18, 54, 12), C(18, 54, 6), O([[24, 62], [30, 66], [26, 68]]), L(36, 64, 32, 82), L(32, 82, 40, 84), L(62, 64, 66, 82), L(66, 82, 74, 82), L(58, 38, 64, 30), L(48, 36, 54, 28), A(50, 50, 24, 200, 330)] },
    { id: 'rd2-blackfisk', name: 'Bläckfisk', icon: '🐙', cat: HARD, tip: 'Stort kupolformat huvud, två ögon och åtta armar. Rita fyra på varje sida, som lugna svängar.',
      shapes: [E(50, 34, 26, 24), C(40, 36, 5), C(60, 36, 5), C(40, 36, 2), C(60, 36, 2), A(50, 44, 8, 30, 150), O([[28, 54], [16, 68], [20, 86], [10, 90]]), O([[36, 58], [30, 74], [36, 92]]), O([[44, 58], [42, 78], [46, 94]]), O([[48, 58], [50, 80], [54, 94]]), O([[56, 58], [58, 78], [54, 94]]), O([[64, 58], [70, 74], [64, 92]]), O([[72, 54], [84, 68], [80, 86], [90, 90]]), O([[52, 58], [60, 74], [62, 92]])] },
    { id: 'rd2-lejon', name: 'Lejon med man', icon: '🦁', cat: HARD, tip: 'Först ett litet ansikte, sedan en ring av oregelbundna lockar runt det. Näsan är en triangel, munnen en dubbelbåge.',
      shapes: mane.concat([C(46, 44, 20), C(38, 40, 3), C(54, 40, 3), P([[42, 48], [50, 48], [46, 54]]), A(41, 54, 5, 20, 160), A(51, 54, 5, 20, 160), C(30, 24, 5), C(62, 24, 5), E(46, 82, 14, 8)]) },
    { id: 'rd2-pafagel', name: 'Påfågel', icon: '🦚', cat: HARD, tip: 'Svansen är en stor solfjäder: en halvcirkel med ögonfläckar på rader. Kroppen är liten, med smal hals och tofs.',
      shapes: rays.concat([E(50, 76, 10, 16), L(50, 62, 50, 44), C(50, 40, 5), L(50, 35, 50, 28), C(50, 26, 2), L(46, 28, 46, 24), L(54, 28, 54, 24), A(50, 50, 34, 180, 360), A(50, 50, 22, 180, 360), L(46, 90, 44, 98), L(54, 90, 56, 98), C(30, 38, 3), C(50, 20, 3), C(70, 38, 3), C(38, 26, 3), C(62, 26, 3)]) },
    { id: 'rd2-krokodil', name: 'Krokodil', icon: '🐊', cat: HARD, tip: 'Lång kropp, brett långt gap med tänder som trianglar, och en tjock svans som smalnar av. Kortare ben som sticker ut åt sidan.',
      shapes: [P([[4, 44], [34, 38], [54, 40], [80, 46], [96, 54], [80, 56], [54, 54], [34, 56], [4, 54]]), L(4, 49, 34, 48), P([[8, 44], [10, 40], [12, 44]]), P([[16, 44], [18, 40], [20, 44]]), P([[24, 44], [26, 40], [28, 44]]), C(32, 36, 3), L(46, 40, 44, 32), L(54, 40, 56, 32), L(50, 54, 46, 66), L(46, 66, 54, 66), L(72, 52, 70, 66), L(70, 66, 78, 66), L(56, 40, 60, 34), L(66, 42, 70, 36), L(76, 46, 80, 40)] }
  ];
  T.forEach(function (m) { m.shapes = m.shapes.filter(function (s) { return s && s.t; }); });
  tr.templates = tr.templates || [];
  T.forEach(function (m) { if (!tr.templates.some(function (x) { return x.id === m.id; })) tr.templates.push(m); });
})();
