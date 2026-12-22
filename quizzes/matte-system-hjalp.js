// Ekvationssystem: steg-för-steg-läge (delfrågor) för Substitution och Additionsmetoden.
// Skriver om gen i matte-mer2.js: samma sorts uppgifter, men med guided-steg och facit-rad (sol).
// Texterna är skrivna från minnet – inte källkontrollerade.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const node = id => m.branches.flatMap(b => b.nodes).find(n => n.id === id);
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const nz = (a, b) => { let v = 0; while (!v) v = r(a, b); return v; };
  const N = n => (n < 0 ? '−' + -n : String(n));
  const P = n => (n < 0 ? `(−${-n})` : String(n));   // tal inom parentes om negativt
  const G = (q, answer, h) => ({ q, answer, h });
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const term = (c, v, first) => (c === 0 ? '' : `${first ? (c < 0 ? '−' : '') : c < 0 ? ' − ' : ' + '}${Math.abs(c) === 1 ? '' : Math.abs(c)}${v}`);
  const lhs = (cs, vs) => { let s = '', f = true; cs.forEach((c, i) => { if (c) { s += term(c, vs[i], f); f = false; } }); return s || '0'; };
  const eqn = (cs, d, vs = ['x', 'y']) => `${lhs(cs, vs)} = ${N(d)}`;
  const sysH = rows => `<div class="eqsys">${rows.map(x => `<div>${x}</div>`).join('')}</div>`;

  // ---------------------------------------------------------------- Substitution
  const s1 = node('al-sys1');
  if (s1) s1.gen = () => {
    let x, y, a, c;
    do { x = r(-4, 6); y = r(-4, 6); a = nz(-3, 3); c = nz(-3, 3); } while (1 + c * a === 0);
    const k = y - a * x, ax = a === 1 ? '' : a === -1 ? '−' : N(a), rhs1 = `${ax}x${k ? (k < 0 ? ' − ' + -k : ' + ' + k) : ''}`;
    const e1 = `y = ${rhs1}`, R = x + c * y, e2 = eqn([1, c], R), askY = Math.random() < 0.5;
    const coef = 1 + c * a, ck = c * k, rest = R - ck;
    const guided = [
      G(`<strong>Idé:</strong> ekvation 1 har y ensamt (y = ${rhs1}). Då byter vi ut y i ekvation 2 mot det uttrycket, så att bara x finns kvar.<br>Ekvation 2: ${e2} blir x ${c < 0 ? '−' : '+'} ${Math.abs(c)}·(${rhs1}) = ${N(R)}.<br><strong>Multiplicera in ${N(c)} i parentesen. Hur många x har du då tillsammans, alltså 1 + ${P(c)}·${P(a)} = ?</strong>`, coef, [`x-termerna: 1x + ${P(c)}·${P(a)}x.`, `Räkna först ${P(c)} · ${P(a)} = ${c * a}, och lägg sedan till 1.`]),
      G(`Parentesen gav också en konstant: ${P(c)} · ${P(k)} = ?`, ck, `Multiplicera ${N(c)} med ${N(k)}. (Minus gånger minus blir plus.)`),
      G(`Nu har vi: ${N(coef)}x ${ck < 0 ? '−' : '+'} ${Math.abs(ck)} = ${N(R)}. Flytta över konstanten: ${N(coef)}x = ${N(R)} − (${N(ck)}) = ?`, rest, `Dra bort ${N(ck)} från båda sidor.`),
      G(`${N(coef)}x = ${N(rest)}. Dela med ${N(coef)}: x = ?`, x, `${N(rest)} ÷ ${P(coef)}.`),
    ];
    if (askY) guided.push(G(`Nu vet vi x = ${N(x)}. Sätt in det i ekvation 1 (där y står ensamt): y = ${N(a)}·${P(x)}${k ? ` ${k < 0 ? '−' : '+'} ${Math.abs(k)}` : ''} = ?`, y, `Räkna ${N(a)}·${P(x)} = ${a * x} först${k ? `, ${k < 0 ? 'dra bort' : 'lägg sedan till'} ${Math.abs(k)}` : ''}.`));
    return {
      text: `${e1} och ${e2}. ${askY ? 'y' : 'x'} = ?`, html: sysH([e1, e2]) + `<div>${askY ? 'y' : 'x'} = ?</div>`, answer: askY ? y : x,
      sol: `Byt ut y i ekvation 2: ${coef}x ${ck < 0 ? '−' : '+'} ${Math.abs(ck)} = ${N(R)}, så ${N(coef)}x = ${N(rest)} och x = ${N(x)}${askY ? `. Sätt in i ekvation 1: y = ${N(y)}.` : '.'}`,
      guided,
    };
  };

  // ---------------------------------------------------------------- Additionsmetoden
  const s2 = node('al-sys2');
  if (s2) s2.gen = () => {
    let a1, b1, a2, b2;
    do { a1 = nz(-5, 5); b1 = nz(-5, 5); a2 = nz(-5, 5); b2 = Math.random() < 0.5 ? -b1 : nz(-5, 5); } while (a1 * b2 - a2 * b1 === 0);
    const x = r(-5, 5), y = r(-5, 5), c1 = a1 * x + b1 * y, c2 = a2 * x + b2 * y, e1 = eqn([a1, b1], c1), e2 = eqn([a2, b2], c2), askY = Math.random() < 0.5;
    let m1 = 1, m2 = 1;
    if (b2 !== -b1) { const L = Math.abs(b1) * Math.abs(b2) / gcd(b1, b2); m1 = L / Math.abs(b1); m2 = (L / Math.abs(b2)) * (Math.sign(b1) === Math.sign(b2) ? -1 : 1); }
    const A = a1 * m1 + a2 * m2, C = c1 * m1 + c2 * m2, mult = m1 !== 1 || m2 !== 1;
    const n1 = eqn([a1 * m1, b1 * m1], c1 * m1), n2 = eqn([a2 * m2, b2 * m2], c2 * m2);
    const guided = [
      mult
        ? G(`<strong>Mål:</strong> få y att försvinna. Multiplicera ekvation 1 med ${N(m1)} och ekvation 2 med ${N(m2)}:<div class="eqwrap"><div class="eqsys"><div>${n1}</div><div>${n2}</div></div></div>y-termerna (${N(b1 * m1)}y och ${N(b2 * m2)}y) är nu motsatta. Addera ekvationerna: x-termerna ger ${N(a1 * m1)} + ${P(a2 * m2)} = ?`, A, [`Addera talen framför x: ${N(a1 * m1)} och ${N(a2 * m2)}.`, `y försvinner eftersom ${N(b1 * m1)} + ${P(b2 * m2)} = 0.`])
        : G(`<strong>Mål:</strong> få y att försvinna. y-termerna (${N(b1)}y och ${N(b2)}y) är redan motsatta – addera ekvationerna rakt av. x-termerna: ${N(a1)} + ${P(a2)} = ?`, A, [`Addera talen framför x: ${N(a1)} och ${N(a2)}.`, `y försvinner eftersom ${N(b1)} + ${P(b2)} = 0.`]),
      G(`Addera högerleden också: ${N(c1 * m1)} + ${P(c2 * m2)} = ?`, C, `Lägg ihop de två talen efter likhetstecknet.`),
      G(`Nu har vi ${N(A)}x = ${N(C)}. Dela med ${N(A)}: x = ?`, x, `${N(C)} ÷ ${P(A)}.`),
    ];
    if (askY) {
      const t = c1 - a1 * x;
      guided.push(G(`Sätt in x = ${N(x)} i ekvation 1: ${e1}. Flytta över x-termen: ${N(b1)}y = ${N(c1)} − (${N(a1 * x)}) = ?`, t, `${N(a1)}·${P(x)} = ${a1 * x}. Dra bort det från ${N(c1)}.`));
      guided.push(G(`${N(b1)}y = ${N(t)}. Dela med ${N(b1)}: y = ?`, y, `${N(t)} ÷ ${P(b1)}.`));
    }
    return {
      text: `${e1} och ${e2}. ${askY ? 'y' : 'x'} = ?`, html: sysH([e1, e2]) + `<div>${askY ? 'y' : 'x'} = ?</div>`, answer: askY ? y : x,
      sol: `${mult ? `Multiplicera (ekv 1 · ${N(m1)}, ekv 2 · ${N(m2)}) så att y-termerna blir motsatta och addera: ` : 'Addera ekvationerna så att y försvinner: '}${N(A)}x = ${N(C)}, så x = ${N(x)}${askY ? `. Sätt in i ekvation 1: y = ${N(y)}.` : '.'}`,
      guided,
    };
  };
})();
