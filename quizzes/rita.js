// Spår: Rita med former – lär dig rita med regler i stället för inre bilder (funkar även med afantasi).
// En mall = grundformer i koordinater 0–100: circle {c:[x,y], r} · ellipse {c, rx, ry} · line {p:[[x,y],[x,y]]}
//   · poly {p:[...], closed} · arc {c, r, a0, a1} (grader, 0 = höger, medurs). tip = proportionsregeln. Motor: draw.js.
(window.TRACKS ||= []).push({
  id: 'rita', name: 'Rita med former', icon: '✏️', type: 'draw',
  templates: [
    { id: 'hus', name: 'Hus', icon: '🏠', tip: 'En kvadrat och en triangel. Taket är ungefär hälften så högt som väggarna.', shapes: [
      { t: 'poly', p: [[20, 45], [80, 45], [80, 90], [20, 90]], closed: true }, { t: 'poly', p: [[15, 45], [50, 15], [85, 45]] },
      { t: 'poly', p: [[44, 90], [44, 66], [56, 66], [56, 90]] }, { t: 'poly', p: [[26, 55], [38, 55], [38, 66], [26, 66]], closed: true } ] },
    { id: 'ansikte', name: 'Glatt ansikte', icon: '🙂', tip: 'Ögonen sitter mitt på huvudet (inte högt upp!) och munnen ungefär halvvägs mellan ögonen och hakan.', shapes: [
      { t: 'circle', c: [50, 50], r: 38 }, { t: 'circle', c: [36, 48], r: 4 }, { t: 'circle', c: [64, 48], r: 4 }, { t: 'arc', c: [50, 58], r: 16, a0: 20, a1: 160 } ] },
    { id: 'gubbe', name: 'Streckgubbe', icon: '🧍', tip: 'Huvudet är ungefär 1/7 av kroppens längd. Armarna når ner till mitten av låren.', shapes: [
      { t: 'circle', c: [50, 16], r: 8 }, { t: 'line', p: [[50, 24], [50, 60]] }, { t: 'line', p: [[50, 32], [30, 55]] }, { t: 'line', p: [[50, 32], [70, 55]] },
      { t: 'line', p: [[50, 60], [36, 92]] }, { t: 'line', p: [[50, 60], [64, 92]] } ] },
    { id: 'katt', name: 'Katt', icon: '🐈', tip: 'Ett runt huvud på en äggformad kropp. Öronen är små trianglar på toppen, svansen en lång båge.', shapes: [
      { t: 'circle', c: [42, 34], r: 15 }, { t: 'poly', p: [[30, 26], [31, 10], [40, 20]] }, { t: 'poly', p: [[44, 20], [53, 10], [54, 26]] },
      { t: 'ellipse', c: [48, 68], rx: 20, ry: 22 }, { t: 'arc', c: [76, 66], r: 14, a0: 180, a1: 400 } ] },
    { id: 'fisk', name: 'Fisk', icon: '🐟', tip: 'En liggande ellips och en triangel som stjärt. Ögat sitter långt fram.', shapes: [
      { t: 'ellipse', c: [45, 50], rx: 30, ry: 17 }, { t: 'poly', p: [[74, 50], [92, 34], [92, 66]], closed: true }, { t: 'circle', c: [27, 46], r: 3 } ] },
    { id: 'bil', name: 'Bil', icon: '🚗', tip: 'En lång rektangel med en mindre ovanpå. Hjulen sticker ner under karossen.', shapes: [
      { t: 'poly', p: [[10, 50], [90, 50], [90, 72], [10, 72]], closed: true }, { t: 'poly', p: [[28, 50], [36, 32], [66, 32], [74, 50]] },
      { t: 'circle', c: [28, 74], r: 9 }, { t: 'circle', c: [72, 74], r: 9 } ] },
  ],
});
