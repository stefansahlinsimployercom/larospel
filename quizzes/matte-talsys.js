// Huvudräkning: "Binära och hexadecimala tal" – tydligare förklaring (vad betyder det lilla ₂ / ₁₆?), delfrågor och facit-rad.
// Skriver om steget hu-talsys från matte-mer3.js. Texterna är skrivna från minnet.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const node = m.branches.flatMap(b => b.nodes).find(n => n.id === 'hu-talsys'); if (!node) return;
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const G = (q, answer, h) => ({ q, answer, h });
  const SUBS = { 2: '₂', 16: '₁₆' };
  const HEX = '0123456789ABCDEF';
  const LET = 'A = 10, B = 11, C = 12, D = 13, E = 14, F = 15';
  const note = b => `<div class="small">Det lilla talet ${SUBS[b]} efter talet säger vilket talsystem det är skrivet i (${b === 2 ? 'binärt: bara siffrorna 0 och 1' : 'hexadecimalt: 16 olika siffror'}). Det ska inte räknas med – det är bara en etikett.</div>${b === 2 ? '<div class="small"><strong>Läs binära tal från höger:</strong> siffran längst till höger är värd 1, nästa åt vänster 2, sedan 4, 8, 16 …</div>' : ''}`;
  const table = bin => {
    const n = bin.length, cell = 'style="padding:2px 10px;border:1px solid #ccd;text-align:center"';
    const w = [...bin].map((_, i) => 2 ** (n - 1 - i));
    return `<table style="margin:6px auto;border-collapse:collapse;font-family:monospace"><tr><td ${cell}><small>värde</small></td>${w.map(x => `<td ${cell}>${x}</td>`).join('')}</tr><tr><td ${cell}><small>siffra</small></td>${[...bin].map(c => `<td ${cell}><strong>${c}</strong></td>`).join('')}</tr></table>`;
  };

  node.desc = 'Vi räknar vanligtvis i tiotalssystemet: varje plats är värd 10 gånger så mycket som platsen till höger om (1, 10, 100 …). Det lilla talet efter ett tal – som i 1011₂ eller D3₁₆ – säger vilket talsystem talet är skrivet i; det räknas inte med i talet. ₂ betyder binärt: bara siffrorna 0 och 1, och platserna är värda 1, 2, 4, 8, 16 … (1011₂ = 8 + 2 + 1 = 11). Börja alltid från höger: siffran längst till höger är värd 1, nästa åt vänster 2, sedan 4, 8 … ₁₆ betyder hexadecimalt: 16 olika siffror, och platserna är värda 1, 16, 256 … Eftersom vi bara har siffrorna 0–9 används bokstäver för resten: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. Så D3₁₆ = 13 · 16 + 3 = 211. Inget litet tal betyder vanliga tal (tiotalssystemet).';
  node.use = {
    idea: 'Ett talsystem är bara en överenskommelse om vad varje plats är värd. I vårt vanliga system är platserna värda 1, 10, 100. I binärt är de värda 1, 2, 4, 8 – varje plats är dubbelt så mycket som den till höger. Hex är en kortare skrivning av binärt: en hex-siffra motsvarar exakt fyra binära siffror.',
    gives: 'Du förstår hur datorer lagrar tal, och kan läsa färgkoder som #FF8800, IP-adresser och minnesadresser.',
    when: 'Du ser ett tal med litet ₂ eller ₁₆ efter, eller en kod med bokstäverna A–F. Skriv ner platsvärdena över siffrorna och addera dem som har en etta (binärt) eller multiplicera siffran med platsvärdet (hex).',
  };

  node.gen = () => {
    const t = r(0, 3);
    if (t === 0) { // binärt -> decimalt
      const n = r(5, 63), bin = n.toString(2), len = bin.length;
      const parts = [...bin].map((c, i) => c === '1' ? 2 ** (len - 1 - i) : 0).filter(Boolean);
      return {
        text: `Skriv ${bin}${SUBS[2]} som ett vanligt tal (binärt: läs från höger, platsvärden 1, 2, 4, 8 …)`, answer: n,
        html: `<div class="eqline">${bin}${SUBS[2]} = <span class="qm">?</span></div><div class="small"><strong>Uppgift:</strong> ${bin} är skrivet med bara ettor och nollor (binärt). Skriv det som ett vanligt tal.</div><div class="howto"><strong>Så gör du:</strong> Läs från <strong>höger</strong>. Platserna är värda 1, 2, 4, 8, 16, 32 … Addera värdena där det står en 1.<br><em>Exempel med ett annat tal:</em> 1011${SUBS[2]} → 8 + 2 + 1 = 11.</div><div class="small">Det lilla ₂ är bara en etikett som säger att talet är binärt.</div>`,
        sol: `Platsvärdena från höger är 1, 2, 4, 8, 16, 32. Etta på platserna ${parts.join(', ')}: ${parts.join(' + ')} = ${n}.`,
        guided: [
          G(`${bin}${SUBS[2]} har ${len} siffror. Platsvärdena från höger är 1, 2, 4, 8, 16, 32 (varje plats är dubbelt så mycket som den till höger). Vilket värde har siffran längst till vänster?`, 2 ** (len - 1), `Räkna från höger: 1, 2, 4, 8 … tills du har ${len} platser.`),
          G(`Skriv platsvärdena över siffrorna:${table(bin)}Addera platsvärdena där det står en <strong>1</strong> (nollor är värda 0). Vad blir summan?`, n, [`Bara ettorna räknas: ${parts.length} stycken.`, `Börja med det stora värdet längst till vänster och lägg till ett värde i taget.`]),
        ],
      };
    }
    if (t === 1) { // decimalt -> binärt
      const n = r(5, 31), bin = n.toString(2), len = bin.length;
      const guided = []; let rest = n, first = true;
      for (let k = len - 1; k >= 0; k--) {
        if (rest >= 2 ** k && (n >> k) & 1) {
          guided.push(G(first ? `Vi bygger ${n} av tvåpotenserna 1, 2, 4, 8, 16, 32. Vilken är den <strong>största</strong> av dem som ryms i ${n}?` : `Det återstår ${rest}. Vilken är den största tvåpotensen (1, 2, 4, 8, 16 …) som ryms i ${rest}?`, 2 ** k, `Prova uppåt: 1, 2, 4, 8, 16 … vilken är den sista som inte är större än ${rest}?`));
          rest -= 2 ** k; first = false;
        }
      }
      const w = [...bin].map((_, i) => 2 ** (len - 1 - i));
      guided.push(G(`Sätt en <strong>1</strong> på de platser som du använde och <strong>0</strong> på resten. Platserna från vänster är värda ${w.join(', ')}. Skriv talet i binärt (bara ettor och nollor).`, +bin, `Den största platsen (${w[0]}) är alltid en etta. För varje annan plats: användes just det värdet?`));
      const used = w.filter((_, i) => bin[i] === '1');
      return {
        text: `${n} i binär form (skriv bara ettor och nollor)?`, answer: +bin,
        html: `<div class="eqline">${n} = <span class="qm">?</span>${SUBS[2]}</div><div class="small">Skriv ${n} i binärt – bara ettor och nollor.</div>`,
        sol: `${n} = ${used.join(' + ')}. Ettor på platserna ${used.join(', ')}, nollor på resten: ${bin}.`,
        guided,
      };
    }
    // hex -> decimalt (t 2: tvåsiffrigt, t 3: ofta med bokstav)
    const hiN = t === 2 ? r(1, 15) : r(10, 15), loN = r(0, 15), n = hiN * 16 + loN, hx = HEX[hiN] + HEX[loN];
    const guided = [];
    if (hiN >= 10) guided.push(G(`Bokstäverna står för tal: ${LET}. Vilket tal är första siffran <strong>${HEX[hiN]}</strong> värd?`, hiN, `Räkna från A = 10: ${LET}.`));
    if (loN >= 10) guided.push(G(`Vilket tal är andra siffran <strong>${HEX[loN]}</strong> värd? (${LET})`, loN, `Räkna från A = 10.`));
    guided.push(G(`Första siffran står på 16-platsen (varje plats är 16 gånger mer än den till höger). ${hiN} · 16 = ?`, hiN * 16, `${hiN} gånger 16.`));
    guided.push(G(`Andra siffran står på ettornas plats och är värd ${loN}. Lägg ihop: ${hiN * 16} + ${loN} = ?`, n, `Addera de två delarna.`));
    return {
      text: `Skriv ${hx}${SUBS[16]} som ett vanligt tal (hexadecimalt: A–F = 10–15, första siffran · 16 + andra siffran)`, answer: n,
      html: `<div class="eqline">${hx}${SUBS[16]} = <span class="qm">?</span></div><div class="small"><strong>Uppgift:</strong> ${hx} är ett tal skrivet med 16 olika siffror (hexadecimalt). Skriv det som ett vanligt tal, så som vi normalt räknar (tiotalssystemet).</div><div class="howto"><strong>Så gör du (två siffror):</strong><br>1. Byt bokstäver mot tal: ${LET}.<br>2. Första siffran · 16 + andra siffran.<br><em>Exempel med ett annat tal:</em> 2F${SUBS[16]} → F = 15 → 2 · 16 + 15 = 47.</div><div class="small">Det lilla ₁₆ är bara en etikett som säger att talet är hexadecimalt – det räknas inte med.</div>`,
      sol: `${HEX[hiN]} = ${hiN} och ${HEX[loN]} = ${loN}. Första siffran står på 16-platsen: ${hiN} · 16 + ${loN} = ${hiN * 16} + ${loN} = ${n}.`,
      guided,
    };
  };
})();
