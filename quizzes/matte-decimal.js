// Aritmetik: "Decimaltal: gånger och delat" – steget som saknades före Procent. Ligger efter Bråk av ett tal.
// Låser ingenting för redan klarade steg (Procent m.fl. får bara en "Bygger på"-länk hit). Texterna är skrivna från minnet.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const br = m.branches.find(b => b.id === 'aritmetik'); if (!br) return;
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const G = (q, answer, h) => ({ q, answer, h });
  const dec = (i, k) => i / 10 ** k;                              // heltal och antal decimaler -> tal
  const fm = (i, k) => String(dec(i, k)).replace('.', ',');       // visning med komma
  const dw = k => (k === 1 ? 'decimal' : 'decimaler');

  const node = {
    id: 'ar-decimal', name: 'Decimaltal: gånger och delat', req: ['ar-div'],
    desc: 'Gånger: räkna först som om decimaltecknet inte fanns (0,25 · 8 → 25 · 8 = 200) och sätt tillbaka det: lika många decimaler som i talen tillsammans (2 decimaler → 2,00 = 2). Delat: gör talet du delar med till ett heltal genom att multiplicera båda talen med 10, 100 …: 575 ÷ 1,25 = 57 500 ÷ 125 = 460.',
    use: { idea: 'Ett decimaltal är bråkdelar: 0,25 är 25 hundradelar. Att multiplicera är att räkna hundradelar: 25 hundradelar gånger 8 = 200 hundradelar = 2. Att dela med ett decimaltal är att förlänga, precis som med bråk: du gör båda talen 100 gånger större så att du delar med ett heltal.', gives: 'Procent, priser, ränta, mått och mätningar – nästan all vardagsräkning har decimaltal. Utan det här steget blir faktorer som 1,25 och 0,8 bara trollformler.', when: 'Du har ett decimaltal i en multiplikation eller division. Gånger: räkna utan decimaltecken, sätt tillbaka det i slutet. Delat: gör talet du delar med till ett heltal först.' },
    gen: () => {
      const t = r(0, 3);
      if (t <= 1) { // decimaltal gånger heltal (en eller två decimaler)
        const k = t === 0 ? 1 : 2, ai = t === 0 ? r(2, 19) : pick([25, 75, 5, 15, 35, 45, 125, 150]), n = r(3, 12) * (t === 0 ? 1 : pick([1, 2, 4, 10]));
        const D = ai * n, ans = dec(D, k), txt = `${fm(ai, k)} · ${n} = ?`;
        return { text: txt, answer: ans, sol: `Räkna utan decimaltecken: ${ai} · ${n} = ${D}. ${fm(ai, k)} har ${k} ${dw(k)}, så flytta decimaltecknet ${k} steg: ${fm(D, k)}.`, guided: [
          G(`Räkna först som om decimaltecknet inte fanns: ${fm(ai, k)} blir ${ai}. ${ai} · ${n} = ?`, D, [`Ta ${ai} gånger ${n}.`, `Kontrollera genom att dela upp: ${ai} · ${n}.`]),
          G(`${fm(ai, k)} har <strong>${k} ${dw(k)}</strong>, så svaret ska också ha ${k}. Sätt tillbaka decimaltecknet: flytta det ${k} steg åt vänster i ${D}. Vad får du?`, ans, [`Räkna ${k} siffror från höger och sätt kommatecknet där.`, `Rimlighetskoll: ${fm(ai, k)} är ${dec(ai, k) < 1 ? 'mindre' : 'större'} än 1, så svaret ska vara ${dec(ai, k) < 1 ? 'mindre' : 'större'} än ${n}.`])] };
      }
      if (t === 2) { // decimaltal gånger decimaltal
        const a = r(12, 59), b = r(2, 9), ka = 1, kb = 1, D = a * b, ans = dec(D, ka + kb);
        return { text: `${fm(a, ka)} · ${fm(b, kb)} = ?`, answer: ans, sol: `Utan decimaltecken: ${a} · ${b} = ${D}. Talen har 1 + 1 = 2 decimaler tillsammans: ${fm(D, 2)}.`, guided: [
          G(`Räkna utan decimaltecknen: ${a} · ${b} = ?`, D, `${fm(a, ka)} blir ${a} och ${fm(b, kb)} blir ${b}.`),
          G(`${fm(a, ka)} har 1 decimal och ${fm(b, kb)} har 1 decimal – tillsammans <strong>2 decimaler</strong>. Flytta decimaltecknet 2 steg åt vänster i ${D}. Vad får du?`, ans, [`Räkna 2 siffror från höger.`, `Rimlighetskoll: ${fm(a, ka)} är ungefär ${Math.round(a / 10)} och ${fm(b, kb)} är mindre än 1, så svaret är mindre än ${Math.round(a / 10)}.`])] };
      }
      // delat med decimaltal
      const k = pick([1, 1, 2]), di = k === 1 ? pick([5, 2, 4, 8, 15, 25, 12, 11, 20]) : pick([25, 5, 75, 125, 15]), q = r(2, 40), xi = di * q, M = 10 ** k;
      return { text: `${fm(xi, k)} ÷ ${fm(di, k)} = ?`, answer: q, sol: `Multiplicera båda talen med ${M} så att du delar med ett heltal: ${xi} ÷ ${di} = ${q}.`, guided: [
        G(`Vi vill dela med ett heltal. Gör ${fm(di, k)} till ett heltal genom att multiplicera det med ${M}: ${fm(di, k)} · ${M} = ?`, di, `Flytta decimaltecknet ${k} steg åt höger.`),
        G(`Samma sak måste göras med det andra talet, annars ändras resultatet (precis som när du förlänger ett bråk). ${fm(xi, k)} · ${M} = ?`, xi, `Flytta decimaltecknet ${k} steg åt höger.`),
        G(`Nu delar vi heltalen: ${xi} ÷ ${di} = ?`, q, [`Hur många gånger går ${di} i ${xi}?`, `${di} · ${q} = ${xi}.`])] };
    },
  };
  const at = br.nodes.findIndex(n => n.id === 'ar-brak') + 1;
  br.nodes.splice(at > 0 ? at : br.nodes.length, 0, node);
  Object.assign(window.MATH_NEEDS ||= {}, {
    'ar-decimal': [{ id: 'ar-div', why: 'att dela' }, { id: 'ar-tabell', why: 'multiplikationstabellen' }],
    'ar-proc': [{ id: 'ar-decimal', why: 'att räkna med decimaltal (0,25 · 80)' }],
    'ar-procback': [{ id: 'ar-decimal', why: 'att multiplicera och dividera med decimaltal (1,25)' }],
    'ar-ranta': [{ id: 'ar-decimal', why: 'att multiplicera med decimaltal (1,1 · 1,1)' }],
    'hu-proc': [{ id: 'ar-decimal', why: 'att räkna med decimaltal' }],
  });
})();
