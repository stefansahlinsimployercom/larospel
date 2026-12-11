// Binärlabbet: 6 interaktiva labb (motor: lab.js). Ingen animationstimer – allt ritas om vid reglage/knapp.
(function () {
  const txt = (c, s, x, y, col, f, al) => { c.fillStyle = col || '#222'; c.font = f || '13px sans-serif'; c.textAlign = al || 'left'; c.fillText(s, x, y); };
  const BLUE = '#2060d0', ORG = '#e07020', GRN = '#2a9d3f', RED = '#d03030', GRY = '#999';
  const b8 = v => (v & 255).toString(2).padStart(8, '0');
  const hex2 = v => (v & 255).toString(16).toUpperCase().padStart(2, '0');
  const oct3 = v => (v & 255).toString(8).padStart(3, '0');
  const PV = [128, 64, 32, 16, 8, 4, 2, 1];
  const sumText = v => { const t = PV.filter(x => v & x); return (t.length ? t.join('+') : '0') + ' = ' + v; };
  // Ritar en rad med 8 bitrutor (vänster = bit 7). Tvåkomplement kan ge rubrikfärg på bit 7.
  const X0 = 150, CW = 52;
  const bitRow = (c, y, s, col, label, hi) => {
    if (label) txt(c, label, X0 - 10, y + 19, '#222', 'bold 13px sans-serif', 'right');
    for (let i = 0; i < 8; i++) {
      const on = s[i] === '1', x = X0 + i * CW;
      c.fillStyle = on ? (i === 0 && hi ? RED : col) : '#eef1f5'; c.fillRect(x, y, CW - 4, 28);
      c.strokeStyle = '#888'; c.lineWidth = 1; c.strokeRect(x, y, CW - 4, 28);
      txt(c, s[i], x + (CW - 4) / 2, y + 20, on ? '#fff' : '#555', 'bold 16px monospace', 'center');
    }
  };
  const pvRow = (c, y) => { for (let i = 0; i < 8; i++) txt(c, String(PV[i]), X0 + i * CW + (CW - 4) / 2, y, '#555', '12px sans-serif', 'center'); };
  const colHdr = (c, y, a) => { for (let i = 0; i < 8; i++) txt(c, a ? a[i] : 'bit ' + (7 - i), X0 + i * CW + (CW - 4) / 2, y, '#888', '11px sans-serif', 'center'); };

  // ---------- 1. Binärt, decimalt, hex ----------
  const l1 = {
    id: 'bin-dec', name: 'Binärt, decimalt, hex och oktalt', icon: '🔢', blurb: 'Samma tal i fyra talsystem',
    intro: '<strong>Vad ser du?</strong> Ett tal 0–255 som <b>8 bitar</b>. Varje bit har ett platsvärde (128, 64, 32, 16, 8, 4, 2, 1); de bitar som är <b>1</b> adderas ihop. Fyra bitar bildar exakt en <b>hex</b>-siffra (0–F), tre bitar en <b>oktal</b> siffra. Reglaget väljer startvärde; knapparna arbetar sedan på talet. <strong>I verkligheten:</strong> färgkoder (#FF8800), minnesadresser, MAC-adresser och filrättigheter skrivs i hex eller oktalt eftersom det är en kompakt skrivning av bitar.',
    sliders: [{ id: 'v', label: 'Startvärde (0–255)', min: 0, max: 255, step: 1, value: 170 }],
    init(p) { p.w = p.v; p.lost = ''; },
    onSlider(p) { p.w = p.v; p.lost = ''; },
    actions: [
      { label: 'Nästa tal ×2 (skifta vänster)', run(p, r) { p.lost = (p.w & 128) ? '1' : '0'; p.w = (p.w << 1) & 255; r(); } },
      { label: 'Dela med 2 (skifta höger)', run(p, r) { p.lost = String(p.w & 1); p.w = p.w >> 1; r(); } },
      { label: 'Tillbaka till startvärdet', run(p, r) { p.w = p.v; p.lost = ''; r(); } }],
    draw(c, p) {
      const v = p.w, s = b8(v);
      colHdr(c, 22); txt(c, 'platsvärde', X0 - 10, 46, '#555', '12px sans-serif', 'right'); pvRow(c, 46);
      bitRow(c, 58, s, BLUE, 'bitar');
      txt(c, 'Summa: ' + sumText(v), 320, 118, '#222', 'bold 17px sans-serif', 'center');
      const hx = hex2(v), o = oct3(v);
      txt(c, 'Decimalt ' + v, 110, 160, BLUE, 'bold 15px sans-serif', 'center');
      txt(c, 'Binärt ' + s.slice(0, 4) + ' ' + s.slice(4), 290, 160, '#222', 'bold 15px monospace', 'center');
      txt(c, 'Hex 0x' + hx, 470, 160, ORG, 'bold 15px sans-serif', 'center');
      txt(c, 'Oktalt 0' + o.replace(/^0+(?=.)/, ''), 585, 160, GRN, 'bold 15px sans-serif', 'center');
      txt(c, 'Hex: ' + s.slice(0, 4) + ' = ' + hx[0] + ',  ' + s.slice(4) + ' = ' + hx[1] + '      Oktalt: ' + s.slice(0, 2) + ' ' + s.slice(2, 5) + ' ' + s.slice(5) + ' = ' + o, 320, 200, '#444', '13px monospace', 'center');
      if (p.lost !== '') txt(c, 'Biten som föll ur: ' + p.lost, 320, 235, p.lost === '1' ? RED : '#888', 'bold 13px sans-serif', 'center');
      return `Talet <strong>${v}</strong> = ${sumText(v)}. Binärt ${s}, hex <strong>0x${hx}</strong>, oktalt <strong>${oct3(v)}</strong>. ` + (p.lost !== '' ? `Skift åt vänster = ×2 och skift åt höger = heltalsdelning med 2 (resten ${p.lost} faller ur). Vid ×2 kan den vänstra biten falla ur om den var 1 – då "rinner" talet över 8 bitar.` : 'Tryck på <b>×2</b> eller <b>Dela med 2</b> och se hur alla bitar flyttas ett steg.');
    },
    quiz: [
      { q: 'Vilket decimalt tal är 0b00101101?', options: ['45', '37', '53'], answer: 0, why: '32 + 8 + 4 + 1 = 45. Bitarna 1 står på platserna 32, 8, 4 och 1.' },
      { q: 'Talet 0xC8 (hex) är vilket decimalt tal?', options: ['200', '188', '208'], answer: 0, why: 'C = 12 och 8 = 8: 12·16 + 8 = 200. Binärt är det 1100 1000 = 128 + 64 + 8.' },
      { q: 'Vad händer med talet 0b00010110 (22) om alla bitar skiftas ett steg åt vänster?', options: ['Det blir 44 (dubbelt så stort)', 'Det blir 11', 'Det blir 23'], answer: 0, why: 'Varje bit får dubbelt platsvärde, 00101100 = 32 + 8 + 4 = 44. Skift höger är motsvarande halvering.' }]
  };

  // ---------- 2. Tvåkomplement ----------
  const l2 = {
    id: 'tvakomp', name: 'Tvåkomplement: negativa tal', icon: '➖', blurb: 'Så lagrar datorn minustecken',
    intro: '<strong>Vad ser du?</strong> Samma 8 bitar, men vänstra biten (<b>teckenbiten</b>) har platsvärdet <b>−128</b> i stället för +128. Talområdet blir −128…127. Ett negativt tal bildas genom att <b>invertera alla bitar och lägga till 1</b>. Fördelen: addition fungerar likadant för positiva och negativa tal, så processorn behöver ingen särskild subtraktionskrets. <strong>I verkligheten:</strong> alla heltal i C, Java och Python-bibliotek bygger på tvåkomplement; överflöd har orsakat riktiga buggar (t.ex. Ariane 5-raketen 1996 och spelräknare som slår runt).',
    sliders: [{ id: 'x', label: 'Startvärde (−128 till 127)', min: -128, max: 127, step: 1, value: -42 }],
    init(p) { p.w = p.x; p.ov = false; },
    onSlider(p) { p.w = p.x; p.ov = false; },
    actions: [
      { label: '+1', run(p, r) { p.ov = p.w === 127; p.w = p.w === 127 ? -128 : p.w + 1; r(); } },
      { label: '−1', run(p, r) { p.ov = p.w === -128; p.w = p.w === -128 ? 127 : p.w - 1; r(); } },
      { label: 'Tillbaka till startvärdet', run(p, r) { p.w = p.x; p.ov = false; r(); } }],
    draw(c, p) {
      const w = p.w, s = b8(w), mag = Math.abs(w), ms = b8(mag), inv = b8(~mag), neg = w < 0;
      colHdr(c, 20, ['−128', '64', '32', '16', '8', '4', '2', '1']);
      bitRow(c, 28, s, neg ? RED : BLUE, 'bitar', true);
      txt(c, 'teckenbit ' + s[0] + (neg ? ' = negativt' : ' = noll eller positivt'), 320, 78, neg ? RED : BLUE, 'bold 14px sans-serif', 'center');
      if (neg && mag < 128) {
        txt(c, 'Bilda ' + w + ':  1) ' + mag + ' = ' + ms + '   2) invertera = ' + inv + '   3) +1 = ' + s, 320, 112, '#222', '13px monospace', 'center');
      } else if (neg) {
        txt(c, '−128: 10000000 är det mest negativa talet (−128 har ingen positiv motsvarighet)', 320, 112, '#222', '13px sans-serif', 'center');
      } else txt(c, 'Positivt tal: bitarna är bara vanlig binär (' + sumText(w) + ')', 320, 112, '#222', '13px sans-serif', 'center');
      const tv = PV.map((q, i) => s[i] === '1' ? (i === 0 ? -128 : q) : null).filter(x => x !== null);
      txt(c, 'Värde = ' + (tv.length ? tv.join(' + ').replace(/\+ -/g, '− ') : '0') + ' = ' + w, 320, 150, BLUE, 'bold 15px sans-serif', 'center');
      txt(c, 'Talområde: −128 … 127 (256 olika värden)', 320, 185, '#666', '13px sans-serif', 'center');
      if (p.ov) txt(c, w === -128 ? 'ÖVERFLÖD: 127 + 1 = −128' : 'UNDERFLÖD: −128 − 1 = 127', 320, 230, RED, 'bold 18px sans-serif', 'center');
      return `Talet <strong>${w}</strong> lagras som ${s}. ` + (neg ? (mag < 128 ? `Inversen av ${ms} (${mag}) är ${inv}; plus 1 ger ${s} = ${w}.` : 'Teckenbiten väger −128 och inga andra bitar är satta.') : 'Teckenbiten är 0 så värdet är vanlig binär.') + (p.ov ? ' <strong>Talet har "slagit runt":</strong> 8 bitar rymmer inte mer, så 127 + 1 ger −128.' : ' Tryck <b>+1</b> upprepat från 127 och se talet hoppa till −128.');
    },
    quiz: [
      { q: 'Hur lagras −1 i 8 bitar tvåkomplement?', options: ['11111111', '10000001', '10000000'], answer: 0, why: '1 = 00000001, invertera = 11111110, lägg till 1 = 11111111. Alla bitar 1 betyder alltid −1 (−128 + 127).' },
      { q: 'Vad blir 127 + 1 i ett 8-bitars tvåkomplement-heltal?', options: ['−128', '128', '0'], answer: 0, why: '01111111 + 1 = 10000000. Teckenbiten blir 1 och värdet −128: överflöd. Datorn varnar inte om programmet inte kollar.' },
      { q: 'Varför används tvåkomplement i stället för "teckenbit + storlek"?', options: ['Addition och subtraktion fungerar med samma krets, och det finns bara en nolla', 'Det rymmer fler tal i 8 bitar', 'Det är lättare för människor att läsa'], answer: 0, why: 'Med teckenbit + storlek finns både +0 och −0, och additionen kräver särfall. I tvåkomplement fungerar vanlig binär addition rakt av.' }]
  };

  // ---------- 3. Bitoperatorer ----------
  const OPS = {
    and: { n: 'AND  &', s: '&', two: true, f: (a, b) => a & b, how: 'AND: 1 bara där BÅDA är 1 – används för att maska bort bitar (nolla dem) eller testa dem.' },
    or: { n: 'OR  |', s: '|', two: true, f: (a, b) => a | b, how: 'OR: 1 där minst EN är 1 – används för att sätta på bitar (flaggor).' },
    xor: { n: 'XOR  ^', s: '^', two: true, f: (a, b) => a ^ b, how: 'XOR: 1 där bitarna är OLIKA – används för att växla bitar, för checksummor och enkel kryptering.' },
    not: { n: 'NOT  ~a', s: '~', two: false, f: a => ~a & 255, how: 'NOT: vänder varje bit (0 blir 1, 1 blir 0) – ger inversen, och är första steget i tvåkomplement.' },
    shl: { n: 'a << 1', s: '<<', two: false, f: a => (a << 1) & 255, how: 'Skift vänster: alla bitar flyttas ett steg åt vänster och en 0 kommer in – samma som ×2 (om ingen etta faller ur).' },
    shr: { n: 'a >> 1', s: '>>', two: false, f: a => a >> 1, how: 'Skift höger: alla bitar flyttas ett steg åt höger, en 0 kommer in – samma som heltalsdelning med 2.' }
  };
  const l3 = {
    id: 'bitop', name: 'Bitoperatorer: AND, OR, XOR, NOT och skift', icon: '⚙️', blurb: 'Räkna bit för bit',
    intro: '<strong>Vad ser du?</strong> Två 8-bitarstal <b>a</b> och <b>b</b> under varandra. Välj en operator med knapparna så räknas resultatet fram <i>kolumn för kolumn</i>: varje bitposition behandlas för sig. Knapparna ändrar bara operatorn – reglagen står kvar. <strong>I verkligheten:</strong> bitoperatorer används i nätverk (IP-adress & nätmask ger nätet), grafik (färgkanaler), kryptering (XOR) och när man packar många på/av-värden i ett enda tal.',
    sliders: [{ id: 'a', label: 'a (0–255)', min: 0, max: 255, step: 1, value: 170 }, { id: 'b', label: 'b (0–255)', min: 0, max: 255, step: 1, value: 204 }],
    init(p) { p.op = 'and'; },
    actions: Object.keys(OPS).map(k => ({ label: OPS[k].n, run(p, r) { p.op = k; r(); } })),
    draw(c, p) {
      const o = OPS[p.op], a = p.a, b = p.b, res = o.f(a, b), sa = b8(a), sb = b8(b), sr = b8(res);
      colHdr(c, 16);
      bitRow(c, 22, sa, BLUE, 'a = ' + a);
      if (o.two) bitRow(c, 54, sb, ORG, 'b = ' + b);
      txt(c, o.two ? o.s : o.s, X0 - 28, 98, '#222', 'bold 18px monospace', 'right');
      c.strokeStyle = '#222'; c.lineWidth = 2; c.beginPath(); c.moveTo(X0, 86); c.lineTo(X0 + 8 * CW - 4, 86); c.stroke();
      bitRow(c, 92, sr, GRN, 'resultat = ' + res);
      txt(c, o.n, 320, 142, RED, 'bold 15px sans-serif', 'center');
      txt(c, 'C / Python / JavaScript:', 12, 175, '#555', 'bold 12px sans-serif');
      const code = p.op === 'not' ? '~a & 0xFF' : p.op === 'shl' ? '(a << 1) & 0xFF' : p.op === 'shr' ? 'a >> 1' : 'a ' + o.s + ' b';
      txt(c, code + '    // ' + (o.two ? a + ' ' + o.s + ' ' + b : p.op === 'not' ? '~' + a : a + ' ' + o.s + ' 1') + ' = ' + res, 12, 197, '#222', '14px monospace');
      txt(c, 'binärt: ' + sa + (o.two ? ' ' + o.s + ' ' + sb : ' ' + o.s) + ' = ' + sr, 12, 222, '#555', '13px monospace');
      return o.how + ' Kolumn för kolumn (från vänster): ' + (o.two ? Array.from(sa, (x, i) => x + o.s + sb[i] + '=' + sr[i]).join(', ') : Array.from(sa, (x, i) => x + '→' + sr[i]).join(', ')) + `. Resultat ${sr} = <strong>${res}</strong>.`;
    },
    quiz: [
      { q: 'Vad ger 0b11001100 & 0b00001111?', options: ['00001100', '11001111', '11000011'], answer: 0, why: 'AND med masken 00001111 behåller bara de fyra lägsta bitarna och nollar resten: 1100 0000-delen försvinner.' },
      { q: 'Du vill slå på bit 3 i ett tal utan att ändra de andra bitarna. Vilken operation?', options: ['a | 0b00001000', 'a & 0b00001000', 'a ^ 0b11111111'], answer: 0, why: 'OR med en etta på bit 3 sätter den biten till 1 och låter alla andra vara kvar (x | 0 = x).' },
      { q: 'Vad blir a ^ a, för vilket a som helst?', options: ['0', 'a', '255'], answer: 0, why: 'XOR ger 1 bara där bitarna är olika, och a är lika med sig själv i alla kolumner. Därför kan XOR med samma nyckel två gånger ge tillbaka originalet: (a ^ k) ^ k = a.' }]
  };

  // ---------- 4. Bitmasker och flaggor ----------
  const FL = ['kör (x)', 'skriv (w)', 'läs (r)', 'dold', 'system', 'arkiv', 'delad', 'krypterad'];
  const rwx = v => ((v & 4) ? 'r' : '-') + ((v & 2) ? 'w' : '-') + ((v & 1) ? 'x' : '-');
  const l4 = {
    id: 'bitmask', name: 'Bitmasker och flaggor', icon: '🚩', blurb: 'Åtta på/av-värden i ett tal',
    intro: '<strong>Vad ser du?</strong> Ett <b>flaggregister</b>: åtta bitar där varje bit är en på/av-flagga. De tre lägsta bitarna är Unix-rättigheterna <b>r=4, w=2, x=1</b> – <code>chmod 755</code> betyder rwx för ägaren (7), r-x för gruppen (5) och r-x för alla andra (5). Med <b>masker</b> ändrar du en enda bit: sätt med <code>|</code>, nolla med <code>&amp; ~</code>, växla med <code>^</code>, testa med <code>&amp;</code>. Reglaget väljer startvärde, och knapparna arbetar på det. <strong>I verkligheten:</strong> filrättigheter, hårdvaruregister, spelinställningar och funktionsflaggor.',
    sliders: [{ id: 'r', label: 'Startvärde på registret (0–255)', min: 0, max: 255, step: 1, value: 5 }, { id: 'n', label: 'Bit n (0–7)', min: 0, max: 7, step: 1, value: 1 }],
    init(p) { p.w = p.r; p.msg = ''; },
    onSlider(p, id) { if (id === 'r') { p.w = p.r; p.msg = ''; } },
    actions: [
      { label: 'Sätt bit n  ( | )', run(p, r) { p.w = p.w | (1 << p.n); p.msg = `Satte bit ${p.n}: reg | ${1 << p.n}`; r(); } },
      { label: 'Nolla bit n  ( & ~ )', run(p, r) { p.w = p.w & ~(1 << p.n) & 255; p.msg = `Nollade bit ${p.n}: reg & ~${1 << p.n}`; r(); } },
      { label: 'Växla bit n  ( ^ )', run(p, r) { p.w = p.w ^ (1 << p.n); p.msg = `Växlade bit ${p.n}: reg ^ ${1 << p.n}`; r(); } },
      { label: 'Testa bit n  ( & )', run(p, r) { const t = p.w & (1 << p.n); p.msg = `Testade bit ${p.n}: reg & ${1 << p.n} = ${t} → ${t ? 'SATT (sant)' : 'INTE satt (falskt)'}`; r(); } },
      { label: 'Tillbaka till startvärdet', run(p, r) { p.w = p.r; p.msg = ''; r(); } }],
    draw(c, p) {
      const v = p.w, s = b8(v), m = 1 << p.n, mi = 7 - p.n;
      colHdr(c, 16, FL.slice().reverse().map((f, i) => 'bit ' + (7 - i)));
      bitRow(c, 22, s, BLUE, 'register');
      for (let i = 0; i < 8; i++) txt(c, FL[7 - i], X0 + i * CW + (CW - 4) / 2, 70, s[i] === '1' ? BLUE : '#aaa', (s[i] === '1' ? 'bold ' : '') + '10px sans-serif', 'center');
      c.strokeStyle = ORG; c.lineWidth = 3; c.strokeRect(X0 + mi * CW - 2, 20, CW, 32);
      txt(c, 'mask för bit ' + p.n + ' = ' + b8(m) + ' (' + m + ')', 320, 98, ORG, 'bold 14px monospace', 'center');
      txt(c, 'Registret = ' + v + '   (0x' + hex2(v) + ')', 320, 128, '#222', 'bold 15px sans-serif', 'center');
      txt(c, 'Rättigheter (bit 2..0): ' + rwx(v) + ' = siffra ' + (v & 7) + '   →   chmod ' + (v & 7) + (v & 7) + (v & 7) + ' ger ' + rwx(v) + rwx(v) + rwx(v), 320, 160, GRN, 'bold 14px monospace', 'center');
      txt(c, 'Exempel: chmod 755 = rwx r-x r-x  (7 = 4+2+1, 5 = 4+1)', 320, 188, '#555', '13px sans-serif', 'center');
      if (p.msg) txt(c, p.msg, 320, 230, RED, 'bold 14px sans-serif', 'center');
      const on = FL.filter((f, i) => v & (1 << i));
      return `Satta flaggor: <strong>${on.length ? on.join(', ') : 'inga'}</strong>. Valt n = ${p.n}, masken är ${m}. ` + (p.msg ? p.msg + '. ' : '') + 'Mönster: sätt = <code>reg | mask</code>, nolla = <code>reg &amp; ~mask</code>, växla = <code>reg ^ mask</code>, testa = <code>(reg &amp; mask) != 0</code>.';
    },
    quiz: [
      { q: 'Vilket tal blir r-x (läs och kör, ingen skrivning) som en Unix-siffra?', options: ['5', '6', '3'], answer: 0, why: 'r = 4 och x = 1, så 4 + 1 = 5. w = 2 saknas. 6 vore rw- och 3 vore -wx.' },
      { q: 'Registret är 0b10110110. Du vill nolla bit 4 utan att ändra något annat. Vilket uttryck?', options: ['reg & ~0b00010000', 'reg | 0b00010000', 'reg & 0b00010000'], answer: 0, why: '~mask ger 11101111, och AND med den nollar bara bit 4. reg & mask skulle i stället behålla bara bit 4 och nolla resten.' },
      { q: 'Vad gör att köra reg ^ mask två gånger i rad?', options: ['Ger tillbaka det ursprungliga värdet', 'Sätter biten till 1', 'Nollar biten'], answer: 0, why: 'XOR växlar biten varje gång: en gång ändrar den, två gånger ger originalet. Därför passar XOR som "toggle", t.ex. en av/på-knapp.' }]
  };

  // ---------- 5. Logiska grindar ----------
  const GATES = {
    AND: { f: (a, b) => a & b, e: 'Y = A · B', two: true, t: 'Y är 1 bara när BÅDA ingångarna är 1.' },
    OR: { f: (a, b) => a | b, e: 'Y = A + B', two: true, t: 'Y är 1 när minst EN ingång är 1.' },
    NOT: { f: a => 1 - a, e: 'Y = ¬A', two: false, t: 'Y är motsatsen till A (inverterare).' },
    NAND: { f: (a, b) => 1 - (a & b), e: 'Y = ¬(A · B)', two: true, t: 'Y är 0 bara när BÅDA är 1. NAND är en universell grind: alla andra grindar kan byggas av enbart NAND.' },
    NOR: { f: (a, b) => 1 - (a | b), e: 'Y = ¬(A + B)', two: true, t: 'Y är 1 bara när BÅDA är 0. NOR är också universell: allt kan byggas av enbart NOR.' },
    XOR: { f: (a, b) => a ^ b, e: 'Y = A ⊕ B', two: true, t: 'Y är 1 när ingångarna är OLIKA.' },
    XNOR: { f: (a, b) => 1 - (a ^ b), e: 'Y = ¬(A ⊕ B)', two: true, t: 'Y är 1 när ingångarna är LIKA (likhetsgrind).' }
  };
  const wire = (c, x1, y1, x2, y2, v) => { c.strokeStyle = v ? GRN : GRY; c.lineWidth = v ? 4 : 2; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
  const gateShape = (c, g, x, y) => {
    c.strokeStyle = '#333'; c.fillStyle = '#f4f6fa'; c.lineWidth = 2; c.beginPath();
    let end = x + 90;
    if (g === 'AND' || g === 'NAND') { c.moveTo(x, y - 32); c.lineTo(x + 45, y - 32); c.arc(x + 45, y, 32, -Math.PI / 2, Math.PI / 2); c.lineTo(x, y + 32); c.closePath(); }
    else if (g === 'NOT') { c.moveTo(x, y - 28); c.lineTo(x + 70, y); c.lineTo(x, y + 28); c.closePath(); end = x + 70; }
    else { c.moveTo(x, y - 32); c.quadraticCurveTo(x + 60, y - 32, x + 90, y); c.quadraticCurveTo(x + 60, y + 32, x, y + 32); c.quadraticCurveTo(x + 24, y, x, y - 32); c.closePath(); }
    c.fill(); c.stroke();
    if (g === 'XOR' || g === 'XNOR') { c.beginPath(); c.moveTo(x - 9, y - 32); c.quadraticCurveTo(x + 15, y, x - 9, y + 32); c.stroke(); }
    return end;
  };
  const l5 = {
    id: 'grindar', name: 'Logiska grindar och sanningstabeller', icon: '🔌', blurb: 'AND, OR, NOT, NAND, NOR, XOR, XNOR',
    intro: '<strong>Vad ser du?</strong> En grind som tar in 0 eller 1 (spänning av/på) och ger ut ett resultat. Ledningar lyser <b style="color:#2a9d3f">grönt</b> vid 1. Sanningstabellen visar alla möjliga indata, och den rad du just nu har inställd är markerad. Välj grind med knapparna. <strong>I verkligheten:</strong> en processor består av miljarder grindar. <b>NAND och NOR är universella</b> – med bara den ena sorten kan man bygga alla andra grindar och därmed en hel dator (flashminnen är byggda av NAND).',
    sliders: [{ id: 'A', label: 'Ingång A (0/1)', min: 0, max: 1, step: 1, value: 1 }, { id: 'B', label: 'Ingång B (0/1)', min: 0, max: 1, step: 1, value: 0 }],
    init(p) { p.g = 'AND'; },
    actions: Object.keys(GATES).map(k => ({ label: k, run(p, r) { p.g = k; r(); } })),
    draw(c, p) {
      const G = GATES[p.g], A = p.A, B = p.B, Y = G.f(A, B), x = 110, y = 110;
      const end = gateShape(c, p.g, x, y), inv = p.g.length > 3 || p.g === 'NOT' && true, bub = ['NAND', 'NOR', 'XNOR', 'NOT'].includes(p.g);
      const oy = y; let ox = end;
      if (bub) { c.strokeStyle = '#333'; c.fillStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(end + 6, y, 6, 0, 7); c.fill(); c.stroke(); ox = end + 12; }
      if (G.two) { wire(c, 20, y - 16, x + (p.g === 'XOR' || p.g === 'XNOR' ? -9 : 0), y - 16, A); wire(c, 20, y + 16, x + (p.g === 'XOR' || p.g === 'XNOR' ? -9 : 0), y + 16, B); txt(c, 'A=' + A, 20, y - 24, A ? GRN : '#777', 'bold 13px sans-serif'); txt(c, 'B=' + B, 20, y + 36, B ? GRN : '#777', 'bold 13px sans-serif'); }
      else { wire(c, 20, y, x, y, A); txt(c, 'A=' + A, 20, y - 8, A ? GRN : '#777', 'bold 13px sans-serif'); }
      wire(c, ox, oy, 320, oy, Y); c.beginPath(); c.arc(335, oy, 14, 0, 7); c.fillStyle = Y ? '#ffd23a' : '#e4e4e4'; c.fill(); c.strokeStyle = '#333'; c.lineWidth = 2; c.stroke();
      txt(c, 'Y=' + Y, 335, oy + 34, Y ? GRN : '#777', 'bold 13px sans-serif', 'center');
      txt(c, p.g, 190 - (bub ? 10 : 0), 175, RED, 'bold 18px sans-serif', 'center'); txt(c, G.e, 190, 200, '#222', 'bold 15px sans-serif', 'center');
      const tx = 400, rows = G.two ? [[0, 0], [0, 1], [1, 0], [1, 1]] : [[0, 0], [1, 0]], cur = G.two ? A * 2 + B : A;
      txt(c, G.two ? 'A' : 'A', tx + 25, 40, '#222', 'bold 14px sans-serif', 'center'); if (G.two) txt(c, 'B', tx + 75, 40, '#222', 'bold 14px sans-serif', 'center'); txt(c, 'Y', tx + (G.two ? 140 : 100), 40, '#222', 'bold 14px sans-serif', 'center');
      rows.forEach((rw, i) => {
        const yy = 62 + i * 30; if (i === cur) { c.fillStyle = '#fff3b0'; c.fillRect(tx, yy - 20, 190, 28); }
        const yv = G.f(rw[0], rw[1]);
        txt(c, String(rw[0]), tx + 25, yy, '#222', '15px monospace', 'center'); if (G.two) txt(c, String(rw[1]), tx + 75, yy, '#222', '15px monospace', 'center'); txt(c, String(yv), tx + (G.two ? 140 : 100), yy, yv ? GRN : '#777', 'bold 15px monospace', 'center');
      });
      txt(c, 'Universell: ' + (p.g === 'NAND' || p.g === 'NOR' ? 'JA – kan bygga alla grindar' : 'nej (men kan byggas av NAND)'), 12, 245, p.g === 'NAND' || p.g === 'NOR' ? RED : '#888', 'bold 12px sans-serif');
      return `<strong>${p.g}</strong>: ${G.t} Med ${G.two ? 'A = ' + A + ', B = ' + B : 'A = ' + A} blir utsignalen Y = <strong>${Y}</strong> (formel ${G.e}). ` + (inv ? '' : '') + 'NAND och NOR kallas universella: t.ex. NOT = NAND(A, A), och AND = NOT(NAND(A, B)).';
    },
    quiz: [
      { q: 'Vilken grind ger 1 bara när båda ingångarna är 0?', options: ['NOR', 'NAND', 'XNOR'], answer: 0, why: 'NOR = ¬(A + B): ger 1 bara när A + B = 0, alltså A = B = 0. XNOR ger också 1 för 0,0 men dessutom för 1,1.' },
      { q: 'Hur kan du göra en NOT-grind av en NAND-grind?', options: ['Koppla ihop båda ingångarna: NAND(A, A)', 'Lämna ena ingången olöst', 'Det går inte'], answer: 0, why: 'NAND(A, A) = ¬(A · A) = ¬A. Därför är NAND universell: NOT, sedan AND = NOT(NAND), sedan OR via De Morgans lagar.' },
      { q: 'Hur många av de fyra raderna i sanningstabellen ger Y = 1 för XOR?', options: ['2 (när A och B är olika)', '1', '3'], answer: 0, why: 'XOR är 1 för (0,1) och (1,0). OR ger 1 för tre rader, AND för bara en.' }]
  };

  // ---------- 6. Halv- och heladderare ----------
  const bx = (c, x, y, w, h, lab, v) => { c.fillStyle = '#f4f6fa'; c.fillRect(x, y, w, h); c.strokeStyle = '#333'; c.lineWidth = 2; c.strokeRect(x, y, w, h); txt(c, lab, x + w / 2, y + h / 2 + 5, '#222', 'bold 14px sans-serif', 'center'); if (v != null) txt(c, '= ' + v, x + w / 2, y + h + 15, v ? GRN : '#777', 'bold 12px sans-serif', 'center'); };
  const l6 = {
    id: 'adderare', name: 'Halvadderare, heladderare och 4-bitars addition', icon: '➕', blurb: 'Så räknar en dator ihop tal',
    intro: '<strong>Vad ser du?</strong> En <b>halvadderare</b> adderar två bitar: <b>summa = A XOR B</b> och <b>carry (minnessiffra) = A AND B</b>. En <b>heladderare</b> tar dessutom emot en carry-in och byggs av två halvadderare plus en OR-grind. Kopplar du ihop flera heladdare med carry från den ena till nästa får du en <b>4-bitars adderare</b> (ripple carry). Välj läge med knapparna; reglagen A, B och Cin styr de två första lägena, och X och Y (0–15) styr 4-bitarsläget. <strong>I verkligheten:</strong> varje addition i en processor, adresser, pixlar och multiplikation görs av sådana kretsar.',
    sliders: [{ id: 'A', label: 'A (0/1)', min: 0, max: 1, step: 1, value: 1 }, { id: 'B', label: 'B (0/1)', min: 0, max: 1, step: 1, value: 1 }, { id: 'C', label: 'Cin (0/1)', min: 0, max: 1, step: 1, value: 1 }, { id: 'X', label: 'X för 4-bitarsläget (0–15)', min: 0, max: 15, step: 1, value: 11 }, { id: 'Y', label: 'Y för 4-bitarsläget (0–15)', min: 0, max: 15, step: 1, value: 6 }],
    init(p) { p.mode = 'full'; },
    actions: [{ label: 'Halvadderare', run(p, r) { p.mode = 'half'; r(); } }, { label: 'Heladderare', run(p, r) { p.mode = 'full'; r(); } }, { label: '4-bitars adderare', run(p, r) { p.mode = 'four'; r(); } }],
    draw(c, p) {
      const A = p.A, B = p.B, Ci = p.C;
      if (p.mode === 'half') {
        const S = A ^ B, K = A & B;
        txt(c, 'Halvadderare', 320, 22, '#222', 'bold 15px sans-serif', 'center');
        wire(c, 40, 80, 220, 80, A); wire(c, 40, 160, 220, 160, B); wire(c, 130, 80, 130, 190, A); wire(c, 160, 160, 160, 60, B);
        txt(c, 'A=' + A, 40, 72, A ? GRN : '#777', 'bold 13px sans-serif'); txt(c, 'B=' + B, 40, 152, B ? GRN : '#777', 'bold 13px sans-serif');
        bx(c, 220, 55, 90, 50, 'XOR', S); bx(c, 220, 155, 90, 50, 'AND', K);
        wire(c, 310, 80, 440, 80, S); wire(c, 310, 180, 440, 180, K);
        txt(c, 'Summa = ' + S, 450, 85, S ? GRN : '#777', 'bold 15px sans-serif'); txt(c, 'Carry = ' + K, 450, 185, K ? GRN : '#777', 'bold 15px sans-serif');
        txt(c, A + ' + ' + B + ' = ' + K + S + ' (binärt) = ' + (A + B), 320, 245, BLUE, 'bold 15px sans-serif', 'center');
        return `Halvadderare: summa = ${A} XOR ${B} = <strong>${S}</strong>, carry = ${A} AND ${B} = <strong>${K}</strong>. Alltså ${A} + ${B} = ${A + B} = ${K}${S} binärt. Den saknar ingång för carry från föregående position – därför "halv".`;
      }
      if (p.mode === 'full') {
        const s1 = A ^ B, c1 = A & B, S = s1 ^ Ci, c2 = s1 & Ci, Co = c1 | c2;
        txt(c, 'Heladderare = två halvadderare + OR', 320, 18, '#222', 'bold 14px sans-serif', 'center');
        txt(c, 'A=' + A, 12, 62, A ? GRN : '#777', 'bold 13px sans-serif'); txt(c, 'B=' + B, 12, 102, B ? GRN : '#777', 'bold 13px sans-serif'); txt(c, 'Cin=' + Ci, 12, 192, Ci ? GRN : '#777', 'bold 13px sans-serif');
        wire(c, 12, 70, 80, 70, A); wire(c, 12, 110, 80, 110, B);
        bx(c, 80, 45, 110, 80, 'Halv 1', null); txt(c, 's1=' + s1 + '  c1=' + c1, 135, 142, '#444', '11px sans-serif', 'center');
        wire(c, 190, 70, 270, 70, s1); wire(c, 190, 110, 340, 110, c1); wire(c, 340, 110, 340, 190, c1);
        wire(c, 12, 200, 270, 200, Ci); wire(c, 270, 70, 270, 200, s1);
        bx(c, 270, 150, 110, 70, 'Halv 2', null);
        wire(c, 380, 170, 470, 170, S); txt(c, 'Summa = ' + S, 475, 175, S ? GRN : '#777', 'bold 14px sans-serif');
        wire(c, 380, 205, 420, 205, c2); wire(c, 340, 190, 340, 190, c1);
        bx(c, 420, 190, 70, 40, 'OR', Co); wire(c, 490, 210, 520, 210, Co); txt(c, 'Cout = ' + Co, 525, 215, Co ? GRN : '#777', 'bold 14px sans-serif');
        txt(c, A + ' + ' + B + ' + ' + Ci + ' = ' + Co + S + ' (binärt) = ' + (A + B + Ci), 320, 250, BLUE, 'bold 14px sans-serif', 'center');
        return `Halvadderare 1: s1 = ${A} XOR ${B} = ${s1}, c1 = ${A} AND ${B} = ${c1}. Halvadderare 2: Summa = ${s1} XOR ${Ci} = <strong>${S}</strong>, c2 = ${s1} AND ${Ci} = ${c2}. Cout = c1 OR c2 = <strong>${Co}</strong>. Totalt ${A} + ${B} + ${Ci} = ${A + B + Ci} = ${Co}${S} binärt.`;
      }
      const X = p.X, Y = p.Y, sx = X.toString(2).padStart(4, '0'), sy = Y.toString(2).padStart(4, '0');
      let cin = Ci, bits = [], parts = [];
      for (let i = 0; i < 4; i++) { const a = +sx[3 - i], b = +sy[3 - i], s = a ^ b ^ cin, co = (a & b) | ((a ^ b) & cin); bits.push({ a, b, ci: cin, s, co }); parts.push(`bit ${i}: ${a}+${b}+${cin} = ${co}${s}`); cin = co; }
      const total = X + Y + Ci, sum5 = cin * 16 + bits.reduce((t, k, i) => t + (k.s << i), 0);
      txt(c, '4-bitars adderare (4 heladdare, carry rinner åt vänster)', 320, 18, '#222', 'bold 14px sans-serif', 'center');
      for (let i = 3; i >= 0; i--) {
        const k = bits[i], bxx = 60 + (3 - i) * 125, y = 70;
        txt(c, 'bit ' + i, bxx + 40, 40, '#888', '11px sans-serif', 'center');
        txt(c, 'A=' + k.a, bxx + 20, 62, k.a ? GRN : '#777', 'bold 12px sans-serif', 'center'); txt(c, 'B=' + k.b, bxx + 62, 62, k.b ? GRN : '#777', 'bold 12px sans-serif', 'center');
        bx(c, bxx, y, 80, 60, 'Hel', null);
        wire(c, i < 3 ? bxx - 45 : 30, y + 30, bxx, y + 30, k.co); if (i === 0) wire(c, bxx + 80, y + 30, bxx + 110, y + 30, bits[0].ci);
        txt(c, 'c=' + k.ci, bxx + 40, y + 78, k.ci ? GRN : '#777', '11px sans-serif', 'center');
        txt(c, 'S=' + k.s, bxx + 40, y + 108, k.s ? GRN : '#777', 'bold 14px sans-serif', 'center');
      }
      txt(c, 'Cout=' + cin, 12, 100, cin ? GRN : '#777', 'bold 12px sans-serif');
      txt(c, sx + ' (' + X + ')  +  ' + sy + ' (' + Y + ')' + (Ci ? '  + Cin 1' : '') + '  =  ' + (cin ? '1' : '') + bits.map(k => k.s).reverse().join('') + ' (' + sum5 + ')', 320, 220, BLUE, 'bold 14px monospace', 'center');
      txt(c, cin ? 'Carry ut ur sista biten: summan behöver en femte bit (överflöd i 4 bitar)' : 'Summan ryms i 4 bitar', 320, 245, cin ? RED : '#666', '12px sans-serif', 'center');
      return `Tal X = ${X} (${sx}) och Y = ${Y} (${sy})${Ci ? ', carry in 1' : ''}. Från höger: ${parts.join('; ')}. Resultat <strong>${sum5}</strong> (${total}${cin ? ', femte biten = carry ut' : ''}). Varje heladderares Cout går till nästa heladderares Cin.`;
    },
    quiz: [
      { q: 'Vad blir carry och summa när halvadderaren får A = 1 och B = 1?', options: ['Summa 0, carry 1', 'Summa 1, carry 0', 'Summa 1, carry 1'], answer: 0, why: '1 + 1 = 10 binärt: XOR ger summa 0 och AND ger carry 1.' },
      { q: 'Varför behövs en heladderare i stället för en halvadderare för att addera flerbitarstal?', options: ['Varje position måste kunna ta emot carry från positionen till höger', 'Den är snabbare', 'Halvadderaren kan bara 0 + 0'], answer: 0, why: 'Från andra biten och uppåt kan det komma en carry in från föregående bit. En heladderare adderar A + B + Cin, och halvadderaren saknar den ingången.' },
      { q: 'Du adderar 0b1111 + 0b0001 i en 4-bitars adderare. Vad händer?', options: ['Resultatet är 0000 med carry ut 1 (överflöd)', 'Resultatet är 10000 i fyra bitar', 'Resultatet är 1110'], answer: 0, why: '15 + 1 = 16 kräver fem bitar. Carry rinner genom alla fyra heladdare, summabitarna blir 0000 och carry ut blir 1.' }]
  };

  // Blanda svarsplatserna så rätt alternativ inte alltid står först.
  [l1, l2, l3, l4, l5, l6].forEach((l, i) => l.quiz.forEach((q, j) => { const k = (i + j) % 3, ok = q.options[q.answer], rest = q.options.filter((_, x) => x !== q.answer); rest.splice(k, 0, ok); q.options = rest; q.answer = k; }));

  (window.TRACKS ||= []).push({ id: 'binarlab', name: 'Binärlabbet: bitar, bitoperatorer och logiska grindar', icon: '🔢', type: 'lab', labs: [l1, l2, l3, l4, l5, l6] });
})();
