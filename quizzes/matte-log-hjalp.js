// Logaritmer: steg för steg (delfrågor) med nuläge, variabel och "Varför och när" för Logaritm med godtycklig bas, Logaritmlagar,
// Lösa exponentialekvationer och Fördubbling och halvering. Texterna är skrivna från minnet och inte källkontrollerade.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const node = id => m.branches.flatMap(b => b.nodes).find(n => n.id === id);
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const G = (q, answer, h) => ({ q, answer, h });
  const sup = n => String(n).replace(/\d/g, d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).replace('-', '⁻');
  const sub = n => String(n).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
  const g = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const lg = (b, x) => `log${sub(b)}(${g(x)})`;
  const set = (id, patch) => { const n = node(id); if (n) Object.assign(n, patch); };

  // ---------------------------------------------------------------- Logaritm med godtycklig bas
  set('lg-b', {
    use: { idea: 'En logaritm är en fråga: "vilken exponent?" log₃(81) betyder "3 upphöjt till vad blir 81?". Svaret är exponenten.', gives: 'Du kan svara på "hur många gånger" något har dubblats, tredubblats eller tiodubblats, till exempel hur många steg det tar att nå ett visst tal.', when: 'Du ser log med en liten bas och ett tal, och ska hitta exponenten. Multiplicera basen med sig själv och räkna hur många gånger du behövde för att nå talet.' },
    gen: () => {
      const b = r(3, 9), n = r(0, 4), x = b ** n, text = lg(b, x);
      if (n <= 1) return { text, answer: n, state: [`${text} = ?`, `${b}^? = ${g(x)}`], sol: `${b}${sup(n)} = ${x}, så ${text} = ${n}.`, guided: [G(`Frågan är: ${b} upphöjt till vad blir ${x}? Vad är ${b} upphöjt till 0 respektive 1? (Kom ihåg: något upphöjt till 0 är 1, och upphöjt till 1 är talet självt.) Vilken exponent ger ${x}?`, n, n ? `${b}¹ = ${b}.` : `Allt upphöjt till 0 är 1.`)] };
      const guided = [], state = [`${text} = ?`];
      for (let k = 2; k <= n; k++) { guided.push(G(`${k === 2 ? `<strong>Frågan:</strong> ${b}<sup>?</sup> = ${g(x)}. Vi multiplicerar ${b} med sig självt tills vi når ${g(x)} och räknar hur många ${b}:or som behövs.<br>` : ''}${b}${sup(k - 1)} = ${g(b ** (k - 1))}. Gånger ${b} till: ${g(b ** (k - 1))} · ${b} = ?`, b ** k, `${b} upphöjt till ${k} är ${b} multiplicerat med sig självt ${k} gånger.`)); state.push(`${b}¹ = ${b}${Array.from({ length: k - 1 }, (_, i) => `, ${b}${sup(i + 2)} = ${g(b ** (i + 2))}`).join('')}`); }
      guided.push(G(`Vi nådde ${g(x)} efter att ha multiplicerat med ${b} totalt hur många gånger? Det är exponenten, alltså svaret på ${text}.`, n, `Räkna ${b}:orna: ${b}${sup(n)}.`)); state.push(`${b}${sup(n)} = ${g(x)}`);
      return { text, answer: n, state, sol: `${b}${sup(n)} = ${g(x)}, så ${text} = ${n}.`, guided };
    },
  });

  // ---------------------------------------------------------------- Logaritmlagar
  set('lg-lagar', {
    use: { idea: 'Logaritmer är exponenter, och exponenter följer exponentlagarna: att multiplicera tal motsvarar att addera exponenter. Därför blir log av en produkt en summa, log av en kvot en skillnad och log av en potens en multiplikation.', gives: 'Du kan göra svåra multiplikationer till enkla additioner (så räknade man före miniräknare, med räknestickan) och lösa ekvationer där det okända står i exponenten.', when: 'Du ser flera logaritmer med samma bas som läggs ihop eller dras ifrån, eller en logaritm av en potens. Skriv om med en lag så att det blir en enda enkel logaritm.' },
    gen: () => {
      const t = r(0, 2), b = pick([2, 3, 5, 10]);
      if (t === 0) {
        const n = r(2, 5), tot = b ** n, divs = []; for (let d = 2; d < tot; d++) if (tot % d === 0) divs.push(d);
        const x = pick(divs), y = tot / x, text = `${lg(b, x)} + ${lg(b, y)}`;
        return { text: `${text} = ?`, answer: n, state: [`${text} = ?`, `${lg(b, x * y)}`, `${n}`], sol: `Plus blir gånger: ${x} · ${y} = ${tot}, och ${lg(b, tot)} = ${n}.`, guided: [
          G(`<strong>Lag:</strong> log a + log b = log(a · b) (samma bas). Då blir ${text} = ${lg(b, 'a · b')}. Räkna a · b: ${x} · ${y} = ?`, tot, `Gånger, inte plus.`),
          G(`Nu har vi ${lg(b, tot)}. Det frågar: ${b} upphöjt till vad blir ${g(tot)}? Svar?`, n, `${b}${sup(n)} = ${g(tot)}.`)] };
      }
      if (t === 1) {
        const n = r(1, 4), d = pick([2, 3, 4, 5, 6, 7]), big = d * b ** n, text = `${lg(b, big)} − ${lg(b, d)}`;
        return { text: `${text} = ?`, answer: n, state: [`${text} = ?`, `${lg(b, 'kvot')}`, `${n}`], sol: `Minus blir division: ${g(big)} ÷ ${d} = ${b ** n}, och ${lg(b, b ** n)} = ${n}.`, guided: [
          G(`<strong>Lag:</strong> log a − log b = log(a / b) (samma bas). Då blir ${text} = ${lg(b, 'a ÷ b')}. Räkna a ÷ b: ${g(big)} ÷ ${d} = ?`, b ** n, `Delat, inte minus.`),
          G(`Nu har vi ${lg(b, b ** n)}. Det frågar: ${b} upphöjt till vad blir ${g(b ** n)}? Svar?`, n, `${b}${sup(n)} = ${g(b ** n)}.`)] };
      }
      const j = r(1, 3), k = r(2, 5), text = `log${sub(b)}(${b ** j}${sup(k)})`;
      return { text: `${text} = ?`, answer: j * k, state: [`${text} = ?`, `${k} · ${lg(b, b ** j)}`, `${k} · ${j}`], sol: `Potensen flyttas fram: ${k} · ${lg(b, b ** j)} = ${k} · ${j} = ${j * k}.`, guided: [
        G(`<strong>Lag:</strong> log(aⁿ) = n · log a. Exponenten ${k} flyttas fram: ${text} = ${k} · ${lg(b, b ** j)}. Först ${lg(b, b ** j)} = ? (${b} upphöjt till vad blir ${b ** j}?)`, j, `${b}${sup(j)} = ${b ** j}.`),
        G(`Nu är det ${k} · ${j} = ?`, j * k, `Multiplicera exponenten med logaritmen.`)] };
    },
  });

  // ---------------------------------------------------------------- Lösa exponentialekvationer
  set('lg-losa', {
    use: { idea: 'När det okända står i exponenten (2ˣ = 64) frågar ekvationen "2 upphöjt till vad är 64?" – och det är precis vad en logaritm svarar på: x = log₂(64).', gives: 'Du kan räkna ut hur lång tid något tar att växa (sparande, bakterier, befolkning) eller hur länge något klingar av (läkemedel, radioaktivitet).', when: 'Det okända står i en exponent. Få först x-delen ensam (dela bort tal framför, flytta ihop exponenten) och fråga sedan: vilken exponent ger det talet?' },
    gen: () => {
      const t = r(0, 2), b = pick([2, 3, 5, 10]);
      const find = (N, x) => `${b}^? = ${g(N)}. Hur många gånger ${b} ger ${g(N)}? (${b}¹ = ${b}, ${b}² = ${b * b}${x > 2 ? `, ${b}³ = ${b ** 3}` : ''}, …)`;
      if (t === 0) { const x = r(1, 6), N = b ** x, text = `${b}^x = ${g(N)}`; return { text: `${text}. x = ?`, answer: x, state: [text, `x = ${lg(b, N)}`], vars: [{ n: 'x', v: x, at: 1 }], sol: `${b}${sup(x)} = ${g(N)}, så x = ${x}.`, guided: [G(`<strong>Idé:</strong> ekvationen frågar "${b} upphöjt till vad blir ${g(N)}?" Alltså x = ${lg(b, N)}. ${find(N, x)} Vilket x?`, x, [`Fortsätt multiplicera med ${b}.`, `${b}${sup(x)} = ${g(N)}.`])] }; }
      if (t === 1) {
        const x = r(1, 5), c = pick([2, 3, 5, 7]), N = c * b ** x, M = b ** x, text = `${c} · ${b}^x = ${g(N)}`;
        return { text: `${text}. x = ?`, answer: x, state: [text, `${b}^x = ${g(M)}`, `x = ${lg(b, M)}`], vars: [{ n: 'x', v: x, at: 2 }], sol: `Dela med ${c}: ${b}^x = ${g(M)}, så x = ${x}.`, guided: [
          G(`<strong>Först:</strong> få ${b}^x ensamt genom att dela båda sidor med ${c}. ${g(N)} ÷ ${c} = ?`, M, `${c} står som en faktor framför ${b}^x, så dela bort den.`),
          G(`Nu har vi ${b}^x = ${g(M)}. ${find(M, x)} Vilket x?`, x, `${b}${sup(x)} = ${g(M)}.`)] };
      }
      const x = r(1, 5), s = r(1, 4), N = b ** (x + s), e = x + s, text = `${b}^(x + ${s}) = ${g(N)}`;
      return { text: `${text}. x = ?`, answer: x, state: [text, `x + ${s} = ${e}`, `x = ${x}`], vars: [{ n: 'x', v: x, at: 2 }], sol: `${b}^(x + ${s}) = ${g(N)} ger x + ${s} = ${e}, alltså x = ${x}.`, guided: [
        G(`<strong>Först hela exponenten:</strong> ${b}^(x + ${s}) = ${g(N)}. ${find(N, e)} Vad är x + ${s}?`, e, `${b}${sup(e)} = ${g(N)}.`),
        G(`Nu: x + ${s} = ${e}. Flytta över ${s}: x = ${e} − ${s} = ?`, x, `Dra bort ${s} från ${e}.`)] };
    },
  });

  // ---------------------------------------------------------------- Fördubbling och halvering
  set('lg-dubbl', {
    use: { idea: 'När något växer med en fast procent fördubblas det med jämna mellanrum. Efter k fördubblingar är det 2ᵏ gånger så mycket, och k = log₂ av faktorn.', gives: 'Du kan uppskatta hur länge ett sparande, en befolkning eller en smittspridning tar att bli dubbelt så stor, och hur länge ett läkemedel tar att halveras.', when: 'Du vet fördubblings- eller halveringstiden och en total tid (eller en faktor). Räkna först hur många fördubblingar eller halveringar som ryms, och räkna sedan med 2 upphöjt till det antalet.' },
    gen: () => {
      const t = r(0, 3);
      if (t === 0) { const p = pick([3, 4, 6, 8, 9, 12, 18, 24]), tt = 72 / p; return { text: `Pengar växer med ${p} % per år. Ungefär hur många år tar det att fördubblas (72-regeln)?`, answer: tt, tol: 0.6, state: [`${p} % per år`, `72 ÷ ${p}`], sol: `72 ÷ ${p} = ${tt} år (en tumregel, inte exakt).`, guided: [G(`<strong>72-regeln:</strong> fördubblingstiden är ungefär 72 delat med räntan i procent. 72 ÷ ${p} = ? år`, tt, `Hur många gånger går ${p} i 72?`)] }; }
      if (t === 1) {
        const T0 = r(2, 5), k = r(2, 6), tot = T0 * k;
        return { text: `Fördubblingstiden är ${T0} timmar. Hur många gånger fler bakterier efter ${tot} timmar?`, answer: 2 ** k, state: [`${tot} timmar`, `${k} fördubblingar`, `2${sup(k)}`], vars: [{ n: 'antal fördubblingar', v: k, at: 1 }], sol: `${tot} ÷ ${T0} = ${k} fördubblingar, och 2${sup(k)} = ${2 ** k}.`, guided: [
          G(`<strong>Först:</strong> hur många gånger hinner bakterierna fördubblas? Totala tiden delat med fördubblingstiden: ${tot} ÷ ${T0} = ?`, k, `Hur många ${T0}-timmarsperioder ryms på ${tot} timmar?`),
          G(`Nu fördubblas det ${k} gånger, så antalet blir 2 gånger sig självt ${k} gånger: 2${sup(k)} = ? (2, 4, 8, 16, …)`, 2 ** k, `Dubbla ${k} gånger från 1.`)] };
      }
      if (t === 2) {
        const T0 = r(2, 6), k = r(2, 5);
        return { text: `Fördubblingstiden är ${T0} år. Hur många år tar det att bli ${2 ** k} gånger så stort?`, answer: T0 * k, state: [`${2 ** k} gånger så stort`, `${k} fördubblingar`, `${k} · ${T0} år`], vars: [{ n: 'antal fördubblingar', v: k, at: 1 }], sol: `2${sup(k)} = ${2 ** k}, alltså ${k} fördubblingar: ${k} · ${T0} = ${T0 * k} år.`, guided: [
          G(`<strong>Först:</strong> hur många fördubblingar behövs? 2 upphöjt till vad blir ${2 ** k}? (2, 4, 8, 16, 32, …)`, k, `${2 ** k} = 2${sup(k)}. Det är log₂(${2 ** k}).`),
          G(`Varje fördubbling tar ${T0} år, och det behövs ${k} stycken: ${k} · ${T0} = ? år`, T0 * k, `Antal fördubblingar gånger tiden per fördubbling.`)] };
      }
      const T0 = r(2, 8), k = r(2, 5), a = r(1, 9) * 2 ** k, tot = T0 * k;
      return { text: `Halveringstiden är ${T0} år. Från ${a} mg – hur många mg återstår efter ${tot} år?`, answer: a / 2 ** k, state: [`${tot} år`, `${k} halveringar`, `${a} ÷ 2${sup(k)}`], vars: [{ n: 'antal halveringar', v: k, at: 1 }], sol: `${tot} ÷ ${T0} = ${k} halveringar: ${a} ÷ ${2 ** k} = ${a / 2 ** k} mg.`, guided: [
        G(`<strong>Först:</strong> hur många gånger hinner mängden halveras? ${tot} ÷ ${T0} = ?`, k, `Hur många ${T0}-årsperioder ryms på ${tot} år?`),
        G(`Varje halvering delar med 2, så ${k} halveringar delar med 2 gånger sig självt ${k} gånger: 2${sup(k)} = ?`, 2 ** k, `Dubbla ${k} gånger från 1.`),
        G(`Dela ${a} mg med ${2 ** k}: ${a} ÷ ${2 ** k} = ? mg`, a / 2 ** k, `Hur många gånger går ${2 ** k} i ${a}?`)] };
    },
  });
})();
