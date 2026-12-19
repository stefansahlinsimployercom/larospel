// Ritspelet: serieteckningens ansiktsuttryck (kategori "Uttryck – serieteckning"). Bara ögon, bryn, näsa och mun – ingen ansiktskontur,
// som på ett uttrycksblad för serietecknare – samt några grottmänniskor med stor haka och näsa. Egna förenklade former, ritade för hand i koordinater.
// Mallar pushas till spåret 'rita'. Motor: draw.js.
(function () {
  var tr = (window.TRACKS || []).find(function (t) { return t.id === 'rita'; });
  if (!tr) return;
  var CAT = 'Uttryck – serieteckning';
  var L = function (x1, y1, x2, y2) { return { t: 'line', p: [[x1, y1], [x2, y2]] }; };
  var P = function (pts, closed) { return { t: 'poly', p: pts, closed: closed !== false }; };
  var A = function (cx, cy, r, a0, a1) { return { t: 'arc', c: [cx, cy], r: r, a0: a0, a1: a1 }; };
  var C = function (cx, cy, r) { return { t: 'circle', c: [cx, cy], r: r }; };
  var E = function (cx, cy, rx, ry) { return { t: 'ellipse', c: [cx, cy], rx: rx, ry: ry }; };
  var cc = function (a) { return [].concat.apply([], a); };
  var NOSE = A(50, 58, 3, 20, 160);                                    // litet näsvingstreck
  var EYE = function (x, y) { return E(x, y, 9, 11); };                // öppet ögonvitt
  var PUPIL = function (x, y, dx, dy, r) { return C(x + dx, y + dy, r || 3); };
  var BROW = function (x, y, a0, a1) { return A(x, y, 11, a0 || 200, a1 || 340); };   // bågformat bryn
  var T = [
    { id: 'ut-glad', name: 'Glad', icon: '😀', tip: 'Glad: stora runda ögon med små pupiller, högt bågformade bryn och ett brett leende som är en stor båge nedåt med en tunn linje under.',
      shapes: cc([[EYE(32, 42), EYE(68, 42), C(32, 43, 3), C(68, 43, 3), BROW(32, 24), BROW(68, 24), NOSE, A(50, 68, 24, 20, 160), L(30, 76, 70, 76)]]) },
    { id: 'ut-skratt', name: 'Skratt', icon: '😆', tip: 'Skratt: ögonen är hopknipna uppåtvända bågar (som ^ ^), små streck sprutar ut åt sidorna och munnen är vidöppen med en rad tänder.',
      shapes: cc([[A(32, 46, 10, 200, 340), A(68, 46, 10, 200, 340), L(8, 40, 18, 44), L(92, 40, 82, 44), NOSE, L(24, 66, 76, 66), A(50, 66, 26, 0, 180), L(30, 72, 70, 72)]]) },
    { id: 'ut-forvanad', name: 'Förvånad', icon: '😮', tip: 'Förvånad: ögonen är helt runda med små pupiller i mitten, ögonbrynen högt uppe och munnen en liten rund ring.',
      shapes: cc([[E(32, 44, 10, 13), E(68, 44, 10, 13), C(32, 44, 3), C(68, 44, 3), BROW(32, 20), BROW(68, 20), NOSE, E(50, 80, 5, 8)]]) },
    { id: 'ut-ledsen', name: 'Ledsen', icon: '😢', tip: 'Ledsen: ögonbrynen sluttar ner mot ytterkanterna (höga inåt, låga utåt), ögonen tittar nedåt och munnen är en omvänd båge.',
      shapes: cc([[EYE(32, 46), EYE(68, 46), C(33, 51, 3), C(67, 51, 3), L(20, 36, 42, 28), L(80, 36, 58, 28), NOSE, A(50, 92, 14, 200, 340)]]) },
    { id: 'ut-gratande', name: 'Gråtande', icon: '😭', tip: 'Gråtande: hopknipna ögon, bryn som sluttar, en darrande mun och två långa tårar som rinner nedåt vid sidorna.',
      shapes: cc([[A(32, 44, 9, 20, 160), A(68, 44, 9, 20, 160), L(22, 30, 42, 24), L(78, 30, 58, 24), NOSE, A(50, 86, 16, 200, 340), L(18, 52, 16, 82), L(82, 52, 84, 82)]]) },
    { id: 'ut-arg', name: 'Arg', icon: '😠', tip: 'Arg: ögonbrynen är kraftiga och pekar nedåt mot näsan (som ett V), ögonen halvslutna och munnen en rak linje med tänder.',
      shapes: cc([[A(32, 48, 9, 180, 360), A(68, 48, 9, 180, 360), L(23, 48, 41, 48), L(59, 48, 77, 48), C(32, 52, 3), C(68, 52, 3), L(18, 28, 44, 40), L(82, 28, 56, 40), NOSE, P([[30, 76], [70, 76], [66, 88], [34, 88]])]]) },
    { id: 'ut-misstankt', name: 'Misstänksam', icon: '🤨', tip: 'Misstänksam: ena ögonbrynet högt i en båge, det andra lågt och rakt, ögonen halvslutna och blicken åt sidan. Munnen är en rak linje.',
      shapes: cc([[A(32, 48, 9, 180, 360), A(68, 48, 9, 180, 360), L(23, 48, 41, 48), L(59, 48, 77, 48), C(36, 51, 3), C(72, 51, 3), A(32, 26, 11, 200, 340), L(58, 36, 80, 32), NOSE, L(34, 78, 66, 78)]]) },
    { id: 'ut-uttrakad', name: 'Uttråkad', icon: '😑', tip: 'Uttråkad: ögonlocken hänger halvvägs ner över ögonen (en rak linje över varje öga), pupillerna uppåt och munnen en slapp rak linje.',
      shapes: cc([[A(32, 46, 9, 180, 360), A(68, 46, 9, 180, 360), L(23, 44, 41, 44), L(59, 44, 77, 44), C(32, 41, 3), C(68, 41, 3), L(22, 32, 42, 32), L(58, 32, 78, 32), NOSE, L(36, 80, 64, 80)]]) },
    { id: 'ut-trott', name: 'Trött', icon: '🥱', tip: 'Trött: tunga ögonlock, mörka påsar under ögonen (korta bågar) och en gäspande, avlång mun.',
      shapes: cc([[L(23, 44, 41, 44), L(59, 44, 77, 44), A(32, 44, 9, 0, 180), A(68, 44, 9, 0, 180), A(32, 62, 8, 20, 160), A(68, 62, 8, 20, 160), NOSE, E(50, 82, 9, 11)]]) },
    { id: 'ut-forvirrad', name: 'Förvirrad', icon: '😕', tip: 'Förvirrad: pupillerna tittar åt olika håll, ena ögonbrynet högre än det andra och munnen en vågig, sned linje.',
      shapes: cc([[EYE(32, 44), EYE(68, 44), C(26, 40, 3), C(74, 48, 3), A(32, 24, 11, 200, 340), L(58, 32, 80, 28), NOSE, P([[30, 80], [40, 76], [50, 82], [60, 76], [70, 80]], false)]]) },
    { id: 'ut-illmarig', name: 'Illmarig', icon: '😈', tip: 'Illmarig: ena ögonbrynet sänkt i en sned linje, det andra högt, blicken åt sidan och ett sned flin som går högre upp på ena sidan.',
      shapes: cc([[A(32, 46, 9, 180, 360), A(68, 46, 9, 180, 360), L(23, 46, 41, 46), L(59, 46, 77, 46), C(38, 50, 3), C(74, 50, 3), L(20, 30, 44, 38), A(68, 26, 11, 200, 340), NOSE, A(58, 72, 20, 20, 130), L(36, 76, 40, 80)]]) },
    { id: 'ut-blinkning', name: 'Blinkning', icon: '😉', tip: 'Blinkning: ena ögat är en sluten båge, det andra öppet. Båda bryn lätt uppåt och ett snett leende.',
      shapes: cc([[A(32, 44, 10, 200, 340), EYE(68, 44), C(68, 45, 3), BROW(32, 26), BROW(68, 24), NOSE, A(52, 70, 22, 20, 150)]]) },
    { id: 'ut-radd', name: 'Rädd', icon: '😨', tip: 'Rädd: jättestora ögon med pyttesmå pupiller, bryn som är högt uppdragna och sluttande, och en darrig, zigzagformad mun.',
      shapes: cc([[E(32, 46, 11, 14), E(68, 46, 11, 14), C(32, 46, 2), C(68, 46, 2), L(18, 24, 42, 16), L(82, 24, 58, 16), NOSE, P([[30, 82], [38, 76], [46, 84], [54, 76], [62, 84], [70, 78]], false)]]) },
    { id: 'ut-acklad', name: 'Äcklad', icon: '🤢', tip: 'Äcklad: ögonen kisar, näsan rynkas (rita ett litet streck över den), överläppen dras upp och tungan hänger ut.',
      shapes: cc([[A(32, 44, 9, 180, 360), A(68, 44, 9, 180, 360), L(23, 44, 41, 44), L(59, 44, 77, 44), L(20, 30, 42, 36), L(80, 30, 58, 36), A(50, 56, 4, 200, 340), P([[30, 74], [40, 70], [50, 76], [60, 70], [70, 74]], false), E(50, 86, 7, 9)]]) },
    { id: 'ut-generad', name: 'Pinsam', icon: '😬', tip: 'Pinsam: ögonen tittar åt sidan, ögonbrynen är höga och sneda och munnen visar sammanbitna tänder i en bred, platt linje.',
      shapes: cc([[EYE(32, 44), EYE(68, 44), C(38, 46, 3), C(74, 46, 3), L(20, 26, 42, 22), L(80, 26, 58, 22), NOSE, P([[26, 74], [74, 74], [74, 88], [26, 88]]), L(38, 74, 38, 88), L(50, 74, 50, 88), L(62, 74, 62, 88)]]) },
    { id: 'ut-kar', name: 'Förälskad', icon: '😍', tip: 'Förälskad: ögonen är hjärtan (rita varje hjärta av två små bågar och en spets), brynen höga och en stor lycklig mun.',
      shapes: cc([[A(26, 42, 6, 180, 360), A(38, 42, 6, 180, 360), P([[20, 42], [32, 58], [44, 42]], false), A(62, 42, 6, 180, 360), A(74, 42, 6, 180, 360), P([[56, 42], [68, 58], [80, 42]], false), BROW(32, 22), BROW(68, 22), NOSE, A(50, 70, 20, 20, 160)]]) },
    { id: 'ut-chockad', name: 'Chockad', icon: '😱', tip: 'Chockad: ögonen så stora att de nästan går in i varandra, små pupiller, bryn högst upp och en jättestor öppen mun som hakan hänger efter.',
      shapes: cc([[E(30, 42, 13, 16), E(70, 42, 13, 16), C(30, 42, 2), C(70, 42, 2), L(14, 16, 40, 12), L(86, 16, 60, 12), NOSE, E(50, 78, 14, 16)]]) },
    { id: 'ut-smyg', name: 'Smygande', icon: '🫣', tip: 'Smygande: ögonen tittar åt ett håll, halva ögonlock nedåt, ena brynet lätt uppåt och ett litet sidoleende.',
      shapes: cc([[A(32, 46, 9, 180, 360), A(68, 46, 9, 180, 360), L(23, 46, 41, 46), L(59, 46, 77, 46), C(38, 50, 3), C(74, 50, 3), L(22, 34, 42, 34), A(68, 30, 11, 200, 340), NOSE, A(56, 74, 16, 30, 140)]]) },
    { id: 'ut-sover', name: 'Sovande', icon: '😴', tip: 'Sovande: ögonen är slutna nedåtvända bågar (som U), brynen slappa och munnen en liten öppen ring.',
      shapes: cc([[A(32, 44, 10, 20, 160), A(68, 44, 10, 20, 160), L(22, 30, 42, 30), L(58, 30, 78, 30), NOSE, E(50, 80, 5, 7)]]) },
    { id: 'ut-besviken', name: 'Besviken', icon: '😞', tip: 'Besviken: blicken sänkt, bryn som lutar mot mitten och en liten, nedåtböjd mun med ena mungipan lite högre.',
      shapes: cc([[EYE(32, 46), EYE(68, 46), C(32, 52, 3), C(68, 52, 3), L(20, 34, 42, 30), L(80, 34, 58, 30), NOSE, A(50, 88, 12, 210, 330)]]) },
    { id: 'ut-wow', name: 'Wow', icon: '🤩', tip: 'Wow: ögonen är stora med glittrande stjärnor eller prickar i pupillerna, brynen högt upp och en vid öppen mun.',
      shapes: cc([[E(32, 42, 10, 12), E(68, 42, 10, 12), C(29, 39, 3), C(65, 39, 3), C(36, 46, 2), C(72, 46, 2), BROW(32, 20), BROW(68, 20), NOSE, A(50, 66, 22, 0, 180), L(28, 66, 72, 66)]]) },
    { id: 'ut-panik', name: 'Panik', icon: '😰', tip: 'Panik: enorma ögon med minimala pupiller, kraftigt uppdragna bryn, en skrikande mun med zigzagtänder och svettdroppar vid tinningarna.',
      shapes: cc([[E(30, 46, 12, 15), E(70, 46, 12, 15), C(30, 46, 2), C(70, 46, 2), L(14, 22, 40, 14), L(86, 22, 60, 14), NOSE, P([[26, 72], [74, 72], [70, 92], [30, 92]]), P([[30, 72], [36, 80], [42, 72], [48, 80], [54, 72], [60, 80], [66, 72]], false), E(8, 34, 3, 5), E(92, 34, 3, 5)]]) },
    { id: 'ut-tveksam', name: 'Tveksam', icon: '🫤', tip: 'Tveksam: brynen är sneda åt olika håll, ögonen tittar åt sidan och munnen är en sned linje som lutar åt ena hållet.',
      shapes: cc([[EYE(32, 44), EYE(68, 44), C(40, 48, 3), C(76, 48, 3), L(20, 32, 42, 26), L(58, 30, 80, 34), NOSE, L(36, 80, 64, 74)]]) },
    { id: 'ut-stolt', name: 'Stolt', icon: '😌', tip: 'Stolt: ögonen är hopsjunkna bågar nedåt, ett lugnt leende och brynen vilande och höga. Hakan lyfts lite.',
      shapes: cc([[A(32, 44, 10, 20, 160), A(68, 44, 10, 20, 160), BROW(32, 26), BROW(68, 26), NOSE, A(50, 72, 18, 30, 150)]]) },
    // Grottmänniskor: stor haka, stor näsa, jättestora ögon – huvudet är en bred oval med en tung haka
    { id: 'ut-grott-glad', name: 'Grottman: glad', icon: '🦣', tip: 'Grottman: ett stort, tungt ansikte med enorm näsa, stora runda ögon och en bred haka. Börja med huvudet som en bred oval, sätt näsan i mitten och ögonen högt upp.',
      shapes: cc([[E(50, 46, 40, 36), E(50, 62, 14, 11), C(36, 38, 9), C(64, 38, 9), C(37, 38, 2), C(65, 38, 2), L(24, 24, 42, 26), L(76, 24, 58, 26), A(50, 82, 20, 20, 160), P([[24, 74], [32, 90], [68, 90], [76, 74]], false)]]) },
    { id: 'ut-grott-forvanad', name: 'Grottman: förvånad', icon: '🦣', tip: 'Förvånad grottman: pupillerna små i mitten av de stora ögonen, munnen en stor ring och hakan långt ned. Håll proportionerna: näsan större än munnen.',
      shapes: cc([[E(50, 44, 40, 36), E(50, 60, 14, 11), C(36, 36, 10), C(64, 36, 10), C(36, 37, 2), C(64, 37, 2), L(22, 18, 44, 20), L(78, 18, 56, 20), E(50, 82, 10, 9), P([[24, 72], [30, 92], [70, 92], [76, 72]], false)]]) },
    { id: 'ut-grott-arg', name: 'Grottman: arg', icon: '🦣', tip: 'Arg grottman: kraftiga bryn i V, ögonen smala, näsan bred och munnen en stor nedåtvänd bana med hög haka.',
      shapes: cc([[E(50, 46, 40, 36), E(50, 62, 14, 11), A(36, 40, 8, 180, 360), A(64, 40, 8, 180, 360), L(22, 24, 46, 34), L(78, 24, 54, 34), C(37, 42, 2), C(63, 42, 2), A(50, 92, 18, 200, 340), P([[24, 74], [30, 92], [70, 92], [76, 74]], false)]]) },
    { id: 'ut-grott-ledsen', name: 'Grottman: ledsen', icon: '🦣', tip: 'Ledsen grottman: bryn som sluttar nedåt, stora blöta ögon och en nedåtvänd mun. Hakan är fortfarande stor.',
      shapes: cc([[E(50, 46, 40, 36), E(50, 62, 14, 11), C(36, 40, 9), C(64, 40, 9), C(36, 44, 2), C(64, 44, 2), L(22, 30, 44, 22), L(78, 30, 56, 22), A(50, 92, 16, 200, 340), P([[24, 74], [30, 92], [70, 92], [76, 74]], false)]]) },
    { id: 'ut-grott-fundersam', name: 'Grottman: fundersam', icon: '🦣', tip: 'Fundersam grottman: ena ögonbrynet högt, blicken uppåt åt sidan, munnen en kort sned linje och en hand mot hakan.',
      shapes: cc([[E(50, 46, 40, 36), E(50, 62, 14, 11), C(36, 38, 9), C(64, 38, 9), C(40, 33, 2), C(68, 33, 2), A(36, 22, 11, 200, 340), L(54, 26, 78, 24), L(40, 82, 64, 78), P([[24, 74], [30, 92], [70, 92], [76, 74]], false)]]) },
    { id: 'ut-grott-skrackslagen', name: 'Grottman: skräckslagen', icon: '🦣', tip: 'Skräckslagen grottman: de enorma ögonen med små pupiller, bryn högt uppe och en mun öppen med darrande tänder.',
      shapes: cc([[E(50, 44, 40, 36), E(50, 60, 14, 11), C(36, 36, 11), C(64, 36, 11), C(36, 36, 2), C(64, 36, 2), L(20, 14, 46, 18), L(80, 14, 54, 18), P([[32, 78], [68, 78], [64, 92], [36, 92]]), L(44, 78, 44, 92), L(56, 78, 56, 92)]]) }
  ];
  T.forEach(function (t) { t.cat = CAT; if (!tr.templates.some(function (x) { return x.id === t.id; })) tr.templates.push(t); });
})();
