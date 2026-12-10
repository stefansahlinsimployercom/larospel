// Ritspelet: kategorin Minspel och grimaser (grundformer, ansikten steg för steg). Mallar pushas till spåret 'rita'. Motor: draw.js.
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
  // Ögon på (34,42) och (66,42); mun runt (50,70).
  var EYES = [C(34, 42, 7), C(66, 42, 7)];
  var PUP = [C(34, 43, 3), C(66, 43, 3)];
  var SMILE = A(50, 56, 20, 30, 150);
  var SAD = A(50, 90, 18, 215, 325);
  var HEART = function (cx, cy, s) { // litet hjärta av två bågar och en spets
    return [A(cx - s * .5, cy, s * .5, 180, 360), A(cx + s * .5, cy, s * .5, 180, 360), P([[cx - s, cy], [cx, cy + s * 1.3], [cx + s, cy]], false)];
  };
  var cc = function (a) { return [].concat.apply([], a); };
  var T = [
    { id: 'rm-glad', name: 'Glad smiley', icon: '😀', tip: 'Börja med ett runt huvud. Två små cirklar blir ögon och en båge som böjer uppåt blir ett leende.',
      shapes: cc([[HEAD], EYES, PUP, [SMILE]]) },
    { id: 'rm-ledsen', name: 'Ledsen', icon: '😢', tip: 'Ledsen mun är samma båge som ett leende fast upp och ner. Sneda ögonbryn som lutar uppåt mot mitten visar sorg.',
      shapes: cc([[HEAD], EYES, PUP, [SAD, L(24, 28, 40, 32), L(76, 28, 60, 32)]]) },
    { id: 'rm-arg', name: 'Arg', icon: '😠', tip: 'Arga ögonbryn lutar nedåt mot näsan och bildar ett V. Munnen är en rak eller nedåtböjd linje.',
      shapes: cc([[HEAD], EYES, PUP, [L(24, 26, 42, 34), L(76, 26, 58, 34), A(50, 84, 18, 220, 320)]]) },
    { id: 'rm-forvanad', name: 'Förvånad', icon: '😮', tip: 'Förvåning är stora runda ögon, höga bågformade ögonbryn och en liten rund mun som ett O.',
      shapes: cc([[HEAD, C(34, 44, 9), C(66, 44, 9), C(34, 44, 3), C(66, 44, 3)], [A(34, 32, 10, 200, 340), A(66, 32, 10, 200, 340), E(50, 74, 7, 10)]]) },
    { id: 'rm-radd', name: 'Rädd', icon: '😨', tip: 'Rädda ögon är stora med små pupiller. Ögonbrynen lyfts och lutar uppåt mot mitten, och munnen är en vågig linje.',
      shapes: cc([[HEAD, C(34, 44, 9), C(66, 44, 9), C(34, 44, 2), C(66, 44, 2)], [L(22, 28, 40, 22), L(78, 28, 60, 22), P([[34, 76], [42, 70], [50, 76], [58, 70], [66, 76]], false)]]) },
    { id: 'rm-somnig', name: 'Sömnig', icon: '😪', tip: 'Sömniga ögon är halvslutna: rita bara de nedre hälfterna av ögonen som bågar, och en liten bubbla vid näsan.',
      shapes: cc([[HEAD, A(34, 42, 8, 0, 180), A(66, 42, 8, 0, 180), L(26, 42, 42, 42), L(58, 42, 74, 42), E(50, 72, 6, 5), C(60, 62, 5)]]) },
    { id: 'rm-blinkar', name: 'Blinkande', icon: '😉', tip: 'Ett öga är öppet och det andra är en liten båge som ett slutet streck. Leendet kan vara lite sned.',
      shapes: cc([[HEAD, C(34, 42, 7), C(34, 43, 3), A(66, 40, 8, 20, 160), A(50, 56, 20, 20, 140)]]) },
    { id: 'rm-tunga', name: 'Tungan ute', icon: '😛', tip: 'Rita ett leende och låt en avrundad tunga hänga ut under det. Ett hopknipet öga gör det extra busigt.',
      shapes: cc([[HEAD, C(34, 42, 7), C(34, 43, 3), A(66, 40, 8, 20, 160), SMILE, P([[44, 74], [44, 86], [56, 86], [56, 74]], false), L(50, 76, 50, 84)]]) },
    { id: 'rm-skratt', name: 'Skrattande', icon: '😆', tip: 'Skratt är ögon som kisar (uppåtvända bågar) och en stor öppen mun. Rita munnen som en halvcirkel med tunga i botten.',
      shapes: cc([[HEAD, A(34, 46, 8, 200, 340), A(66, 46, 8, 200, 340), L(26, 62, 74, 62), A(50, 62, 24, 0, 180), A(50, 82, 10, 180, 360)]]) },
    { id: 'rm-grat', name: 'Gråtande', icon: '😭', tip: 'Gråt är slutna ögon, en nedåtböjd öppen mun och tårar som rinner i strömmar från ögonen. Tårar är droppformer.',
      shapes: cc([[HEAD, A(34, 40, 8, 20, 160), A(66, 40, 8, 20, 160), E(50, 76, 14, 9), L(22, 28, 40, 24), L(78, 28, 60, 24)], [E(26, 62, 3, 8), E(74, 62, 3, 8), L(28, 52, 26, 54), L(72, 52, 74, 54)]]) },
    { id: 'rm-kar', name: 'Kär', icon: '😍', tip: 'Kär är hjärtan i ögonen! Ett hjärta är två bågar uppe och en spets nere. Lägg till ett stort leende.',
      shapes: cc([[HEAD], HEART(34, 40, 8), HEART(66, 40, 8), [A(50, 58, 20, 30, 150), C(20, 66, 5), C(80, 66, 5)]]) },
    { id: 'rm-forvirrad', name: 'Förvirrad', icon: '😵‍💫', tip: 'Förvirrade ögon är olika stora och pupillerna tittar åt olika håll. Munnen är en vågig linje och en svirvel snurrar vid huvudet.',
      shapes: cc([[HEAD, C(34, 42, 9), C(66, 42, 5), C(31, 40, 3), C(68, 44, 2), P([[34, 74], [42, 68], [50, 76], [58, 68], [66, 74]], false), L(24, 28, 42, 28), L(58, 24, 76, 30)], [A(88, 12, 4, 0, 270), A(88, 12, 8, 0, 270)]]) },
    { id: 'rm-tankande', name: 'Tänkande', icon: '🤔', tip: 'Tänkande: blicken går uppåt åt sidan, ena ögonbrynet är högre och munnen är sned. Tankebubblor växer i storlek.',
      shapes: cc([[HEAD, C(34, 42, 7), C(66, 42, 7), C(37, 40, 3), C(69, 40, 3), L(24, 26, 42, 24), A(66, 24, 10, 200, 340), L(40, 72, 62, 68)], [C(86, 14, 2), C(92, 8, 3), C(97, 3, 2)]]) },
    { id: 'rm-cool', name: 'Cool med solglasögon', icon: '😎', tip: 'Solglasögon är två rundade rektanglar eller cirklar som sitter ihop med ett streck. Ett litet sneda leende gör det coolt.',
      shapes: cc([[HEAD, E(34, 42, 12, 9), E(66, 42, 12, 9), L(46, 42, 54, 42), L(22, 42, 12, 38), L(78, 42, 88, 38), A(50, 58, 16, 30, 120)]]) },
    { id: 'rm-sjuk', name: 'Sjuk', icon: '🤒', tip: 'Sjuk: hängande ögonlock, en vågig mun och en termometer i munnen. Ett par svettdroppar visar feber.',
      shapes: cc([[HEAD, A(34, 44, 8, 0, 180), A(66, 44, 8, 0, 180), L(26, 44, 42, 44), L(58, 44, 74, 44), P([[34, 74], [42, 70], [50, 76], [58, 70], [66, 74]], false), L(58, 78, 90, 64), C(92, 63, 3)], [E(14, 30, 3, 5), E(86, 28, 3, 5)]]) },
    { id: 'rm-misstank', name: 'Misstänksam', icon: '🤨', tip: 'Misstänksam: ett ögonbryn högt uppe i en båge och det andra lågt och rakt. Ögonen kisar åt sidan.',
      shapes: cc([[HEAD, A(34, 44, 8, 180, 360), A(66, 44, 8, 180, 360), L(26, 44, 42, 44), L(58, 44, 74, 44), C(38, 45, 3), C(70, 45, 3)], [A(34, 28, 10, 200, 340), L(58, 32, 78, 34), L(40, 72, 62, 72)]]) },
    { id: 'rm-stolt', name: 'Stolt', icon: '😌', tip: 'Stolt: slutna ögon som uppåtvända bågar, höjd haka och ett nöjt leende. Lyft huvudet en aning.',
      shapes: cc([[HEAD, A(34, 46, 8, 200, 340), A(66, 46, 8, 200, 340), A(50, 58, 18, 40, 140), L(26, 30, 42, 28), L(74, 30, 58, 28), L(46, 52, 54, 52)]]) },
    { id: 'rm-blyg', name: 'Blyg med rodnad', icon: '😊', tip: 'Blyg: blicken ser nedåt, en liten mun och kinder som rodnar. Rodnad ritas som en ellips eller några korta streck.',
      shapes: cc([[HEAD, C(34, 44, 7), C(66, 44, 7), C(35, 47, 3), C(67, 47, 3), A(50, 66, 8, 30, 150), E(22, 62, 8, 5), E(78, 62, 8, 5), L(16, 60, 20, 66), L(22, 60, 26, 66), L(74, 60, 78, 66), L(80, 60, 84, 66)]]) },
    { id: 'rm-overlycklig', name: 'Överlycklig', icon: '🤩', tip: 'Överlycklig: stjärnögon, ett jättebrett öppet leende och små gnistor runt huvudet. Stjärnor är fem spetsar.',
      shapes: cc([[HEAD, L(34, 33, 34, 51), L(25, 42, 43, 42), L(28, 36, 40, 48), L(40, 36, 28, 48), L(66, 33, 66, 51), L(57, 42, 75, 42), L(60, 36, 72, 48), L(72, 36, 60, 48)], [L(26, 60, 74, 60), A(50, 60, 24, 0, 180), A(50, 82, 8, 180, 360), L(6, 8, 10, 14), L(94, 8, 90, 14), L(4, 22, 12, 22)]]) },
    { id: 'rm-trott', name: 'Trött', icon: '🥱', tip: 'Trött: påsar under ögonen, halvslutna ögon och en stor gäspande mun. Hållen hand för munnen är valfri.',
      shapes: cc([[HEAD, A(34, 42, 8, 0, 180), A(66, 42, 8, 0, 180), L(26, 42, 42, 42), L(58, 42, 74, 42), A(34, 52, 6, 20, 160), A(66, 52, 6, 20, 160), E(50, 74, 11, 13), L(24, 30, 42, 34), L(76, 30, 58, 34)]]) },
    { id: 'rm-egen', name: 'Skapa en egen rolig cartoon', icon: '🎨', tip: 'Fritt! Börja med ett huvud, välj ögon (stora, små, ihop?), bryn (höga, sneda) och mun (bred, liten, sned). Lägg till öron, hår eller en hatt och ge karaktären ett namn.',
      shapes: [C(50, 56, 34), C(16, 56, 8), C(84, 56, 8), C(38, 48, 9), C(66, 48, 6), C(40, 49, 3), C(67, 50, 2), A(38, 34, 8, 200, 340), L(58, 36, 76, 32), E(50, 72, 12, 7), P([[28, 28], [50, 4], [72, 28]], false), L(22, 28, 78, 28)] },
    // Karaktärer: minspel + pinnkropp
    { id: 'rm-pinn-glad', name: 'Glad pinnfigur', icon: '🕺', tip: 'Huvud med leende ovanpå en kropp av streck: en lodrät kropp, armar uppåt i glädje och två ben.',
      shapes: [C(50, 22, 14), C(45, 20, 2), C(55, 20, 2), A(50, 24, 7, 30, 150), L(50, 36, 50, 66), L(50, 44, 28, 26), L(50, 44, 72, 26), L(50, 66, 34, 94), L(50, 66, 66, 94)] },
    { id: 'rm-pinn-arg', name: 'Arg pinnfigur', icon: '💢', tip: 'Arg figur: V-formade bryn, nedåtböjd mun, hårt knutna nävar (små cirklar) och benen brett isär.',
      shapes: [C(50, 22, 14), C(45, 22, 2), C(55, 22, 2), L(40, 14, 48, 18), L(60, 14, 52, 18), A(50, 32, 6, 220, 320), L(50, 36, 50, 66), L(50, 46, 28, 54), L(50, 46, 72, 54), C(26, 54, 3), C(74, 54, 3), L(50, 66, 30, 94), L(50, 66, 70, 94)] },
    { id: 'rm-pinn-radd', name: 'Rädd pinnfigur', icon: '😱', tip: 'Rädd figur: stora ögon, öppen mun, armar uppe vid huvudet och knäna lite in mot varandra. Några svettdroppar runt huvudet.',
      shapes: [C(50, 22, 14), C(45, 20, 3), C(55, 20, 3), E(50, 29, 4, 5), L(50, 36, 50, 66), L(50, 44, 34, 30), L(50, 44, 66, 30), L(50, 66, 42, 94), L(50, 66, 58, 94), E(30, 12, 2, 4), E(70, 12, 2, 4)] },
    { id: 'rm-pinn-tank', name: 'Tänkande pinnfigur', icon: '🧍', tip: 'Tänkande figur: ena handen mot hakan, blicken uppåt åt sidan och en tankebubbla med frågetecken ovanför.',
      shapes: [C(46, 26, 13), C(42, 24, 2), C(52, 24, 2), L(42, 33, 52, 33), L(46, 39, 46, 68), L(46, 48, 58, 44), L(58, 44, 50, 36), L(46, 48, 30, 60), L(46, 68, 34, 94), L(46, 68, 60, 94), C(78, 16, 3), C(84, 10, 4), E(88, 4, 8, 4)] }
  ];
  T.forEach(function (m) { m.cat = CAT; m.shapes = m.shapes.filter(function (s) { return s && s.t; }); });
  tr.templates = tr.templates || [];
  T.forEach(function (m) { if (!tr.templates.some(function (x) { return x.id === m.id; })) tr.templates.push(m); });
})();
