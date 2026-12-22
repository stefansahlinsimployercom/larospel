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
      G(`<span class="small"><strong>Idé:</strong> ekvation 1 har y ensamt, så vi byter ut y i ekvation 2 mot ${rhs1}. Då finns bara x kvar.</span><div class="eqwrap"><div class="eqline">x ${c < 0 ? '−' : '+'} ${Math.abs(c)}·(${rhs1}) = ${N(R)}</div></div><strong>Multiplicera in ${N(c)} i parentesen, först på x-termen: ${P(c)} · ${P(a)} = ?</strong>`, c * a, [`${N(c)} gånger ${N(a)}. (Minus gånger minus blir plus.)`]),
      G(`Nu har vi x-termerna 1x och ${N(c * a)}x. Hur många x är det tillsammans, alltså 1 + ${P(c * a)} = ?`, coef, `Lägg ihop antalet x.`),
      G(`Parentesen gav också en konstant: ${P(c)} · ${P(k)} = ?`, ck, `Multiplicera ${N(c)} med ${N(k)}. (Minus gånger minus blir plus.)`),
      G(`Nu har vi: ${N(coef)}x ${ck < 0 ? '−' : '+'} ${Math.abs(ck)} = ${N(R)}. Flytta över konstanten: ${N(coef)}x = ${N(R)} − (${N(ck)}) = ?`, rest, `Dra bort ${N(ck)} från båda sidor.`),
      G(`${N(coef)}x = ${N(rest)}. Dela med ${N(coef)}: x = ?`, x, `${N(rest)} ÷ ${P(coef)}.`),
    ];
    if (askY) guided.push(G(`Nu vet vi x = ${N(x)}. Sätt in det i ekvation 1 (där y står ensamt): y = ${N(a)}·${P(x)}${k ? ` ${k < 0 ? '−' : '+'} ${Math.abs(k)}` : ''} = ?`, y, `Räkna ${N(a)}·${P(x)} = ${a * x} först${k ? `, ${k < 0 ? 'dra bort' : 'lägg sedan till'} ${Math.abs(k)}` : ''}.`));
    const state = [`${e1}<br>${e2}`, `x ${c * a < 0 ? '−' : '+'} ${Math.abs(c * a)}x + ${P(c)}·${P(k)} = ${N(R)}`, `${N(coef)}x + ${P(c)}·${P(k)} = ${N(R)}`, `${N(coef)}x ${ck < 0 ? '−' : '+'} ${Math.abs(ck)} = ${N(R)}`, `${N(coef)}x = ${N(rest)}`, `x = ${N(x)}`];
    return {
      ghtml: sysH([e1, e2]) + `<div>${askY ? 'y' : 'x'} = ?</div>`, state, vars: [{ n: 'x', v: x, at: 5 }].concat(askY ? [{ n: 'y', v: y, at: guided.length }] : []), text: `${e1} och ${e2}. ${askY ? 'y' : 'x'} = ?`, html: sysH([e1, e2]) + `<div>${askY ? 'y' : 'x'} = ?</div>`, answer: askY ? y : x,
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
    const sys = `${e1}<br>${e2}`, both = `${n1}<br>${n2}`;
    const guided = [], state = [];
    const add = (q, a, h, st) => { guided.push(G(q, a, h)); state.push(st); };
    if (mult) {
      const L = Math.abs(b1 * m1);
      add(`<strong>Mål:</strong> få y att försvinna. Det går om y-termerna blir <em>motsatta tal</em> (till exempel 4y och −4y), för då blir de 0 när man adderar. Nu är y-termerna ${N(b1)}y och ${N(b2)}y. Först ekvation 1: vad ska den multipliceras med för att y-termen ska få beloppet ${L}? (${N(b1)} · ? = ±${L})`, m1, [`Hur många gånger går ${Math.abs(b1)} i ${L}?`, `Svara med ett positivt tal.`], sys);
      add(`Nu ekvation 2 (y-termen ${N(b2)}y). Den ska bli <em>motsatt</em> mot ${N(b1 * m1)}y, alltså ${N(-b1 * m1)}y. Vad ska ekvation 2 multipliceras med? (${N(b2)} · ? = ${N(-b1 * m1)})`, m2, [`${N(-b1 * m1)} ÷ ${P(b2)}.`, `Blir y-termerna lika tecken måste du multiplicera med ett negativt tal.`], sys);
      add(`Efter multiplikationen:<div class="eqwrap"><div class="eqsys"><div>${n1}</div><div>${n2}</div></div></div>y-termerna (${N(b1 * m1)}y och ${N(b2 * m2)}y) är nu motsatta. Addera ekvationerna rad för rad – vi tar x först: ${N(a1 * m1)} + ${P(a2 * m2)} = ?`, A, [`Addera talen framför x: ${N(a1 * m1)} och ${N(a2 * m2)}.`, `y försvinner eftersom ${N(b1 * m1)} + ${P(b2 * m2)} = 0.`], both);
    } else {
      add(`<strong>Mål:</strong> få y att försvinna. y-termerna (${N(b1)}y och ${N(b2)}y) är redan motsatta tal, så de blir 0 när vi adderar. Addera ekvationerna rad för rad – vi tar x först: ${N(a1)} + ${P(a2)} = ?`, A, [`Addera talen framför x: ${N(a1)} och ${N(a2)}.`, `y försvinner eftersom ${N(b1)} + ${P(b2)} = 0.`], sys);
    }
    add(`Addera högerleden också: ${N(c1 * m1)} + ${P(c2 * m2)} = ?`, C, `Lägg ihop de två talen efter likhetstecknet.`, `${N(A)}x = ?`);
    add(`Nu har vi ${N(A)}x = ${N(C)}. Dela med ${N(A)}: x = ?`, x, `${N(C)} ÷ ${P(A)}.`, `${N(A)}x = ${N(C)}`);
    const xAt = guided.length;
    if (askY) {
      const t = c1 - a1 * x, ax1 = a1 * x, rest1 = `${N(ax1)} ${b1 < 0 ? '−' : '+'} ${Math.abs(b1) === 1 ? '' : Math.abs(b1)}y = ${N(c1)}`;
      add(`Nu vet vi x = ${N(x)}. Sätt in det i ekvation 1 (${e1}) – skriv ${N(x)} i stället för x. Först x-termen: ${N(a1)}·${P(x)} = ?`, ax1, `${N(a1)} gånger ${N(x)}. (Minus gånger minus blir plus.)`, `x = ${N(x)}<br>${e1}`);
      add(`Då står det ${rest1}. Flytta över ${N(ax1)} till högersidan (dra bort det från båda sidor): ${N(b1)}y = ${N(c1)} − (${N(ax1)}) = ?`, t, `${N(c1)} minus ${P(ax1)}.`, rest1);
      add(`${N(b1)}y = ${N(t)}. Dela med ${N(b1)}: y = ?`, y, `${N(t)} ÷ ${P(b1)}.`, `${N(b1)}y = ${N(t)}`);
    }
    return {
      ghtml: sysH([e1, e2]) + `<div>${askY ? 'y' : 'x'} = ?</div>`, state, vars: [{ n: 'x', v: x, at: xAt }].concat(askY ? [{ n: 'y', v: y, at: guided.length }] : []), text: `${e1} och ${e2}. ${askY ? 'y' : 'x'} = ?`, html: sysH([e1, e2]) + `<div>${askY ? 'y' : 'x'} = ?</div>`, answer: askY ? y : x,
      sol: `${mult ? `Multiplicera (ekv 1 · ${N(m1)}, ekv 2 · ${N(m2)}) så att y-termerna blir motsatta och addera: ` : 'Addera ekvationerna så att y försvinner: '}${N(A)}x = ${N(C)}, så x = ${N(x)}${askY ? `. Sätt in i ekvation 1: y = ${N(y)}.` : '.'}`,
      guided,
    };
  };

  // ---------------------------------------------------------------- Tre ekvationer, tre okända
  // Gausselimination i små steg: 1) ta bort x ur ekvation 2 och 3, 2) ta bort z ur de två nya, 3) sätt tillbaka.
  const s3 = node('al-sys3');
  if (s3) s3.gen = () => {
    let A, b, s, E2, E3, m1, m2;
    for (let tries = 0; tries < 500; tries++) {
      A = [[1, r(-3, 3), r(-3, 3)], [r(-2, 2), r(-3, 3), r(-3, 3)], [r(-2, 2), r(-3, 3), r(-3, 3)]];
      if (A.some(row => row.every(v => !v))) continue;
      s = [r(-4, 4), r(-4, 4), r(-4, 4)]; b = A.map(row => row.reduce((t, a, k) => t + a * s[k], 0));
      const el = i => { const mm = A[i][0]; return [A[i][1] - mm * A[0][1], A[i][2] - mm * A[0][2], b[i] - mm * b[0]]; };
      E2 = el(1); E3 = el(2);
      if (!E2[0] || !E3[0] || !E2[1] || !E3[1]) continue;                  // y- och z-koefficienterna ska finnas
      if (E2[0] * E3[1] - E2[1] * E3[0] === 0) continue;                   // 2×2-systemet ska gå att lösa
      if (A[1][0] === 0 && A[2][0] === 0) continue;                        // minst en eliminering att göra
      break;
    }
    const rows = A.map((row, i) => eqn(row, b[i], ['x', 'y', 'z'])), k = r(0, 2), v = 'xyz'[k];
    const guided = [], state = [], pair = e => `${lhs([e[0], e[1]], ['y', 'z'])} = ${N(e[2])}`;
    const add = (q, a, h, st) => { guided.push(G(q, a, h)); state.push(st); };
    const cur = rows.slice(), show = () => cur.join('<br>');
    let first = true;
    [1, 2].forEach(i => {
      const mm = A[i][0], E = i === 1 ? E2 : E3, nm = i + 1;
      if (mm === 0) return;   // ingen x i den här ekvationen – inget att ta bort
      const head = first ? `<strong>Mål:</strong> få ett system med bara y och z. Vi tar bort x i två omgångar: först ur ekvation 2, sedan ur ekvation 3, båda med hjälp av ekvation 1 (där x har koefficienten 1).<br><br>` : '';
      first = false;
      add(`${head}<strong>Ekvation ${nm}:</strong> den har ${N(mm)}x. Om vi drar bort <em>ekvation 1 gånger ${N(mm)}</em> från ekvation ${nm} försvinner x. <strong>Vad ska ekvation 1 multipliceras med? (Talet framför x i ekvation ${nm}.)</strong>`, mm, `Ekvation 1 har 1x, så 1 · ? = ${N(mm)}.`, show());
      add(`Nu räknar vi <em>ekvation ${nm} − ${P(mm)} · ekvation 1</em>, en term i taget. x försvinner (${N(mm)} − ${P(mm)}·1 = 0). <strong>y-termen: ${N(A[i][1])} − ${P(mm)}·${P(A[0][1])} = ?</strong>`, E[0], `Räkna ${P(mm)}·${P(A[0][1])} = ${mm * A[0][1]} och dra bort det från ${N(A[i][1])}.`, show());
      add(`<strong>z-termen i ekvation ${nm}: ${N(A[i][2])} − ${P(mm)}·${P(A[0][2])} = ?</strong>`, E[1], `Räkna ${P(mm)}·${P(A[0][2])} = ${mm * A[0][2]} och dra bort det från ${N(A[i][2])}.`, show());
      add(`<strong>Högerledet i ekvation ${nm}: ${N(b[i])} − ${P(mm)}·${P(b[0])} = ?</strong>`, E[2], `Räkna ${P(mm)}·${P(b[0])} = ${mm * b[0]} och dra bort det från ${N(b[i])}.`, show());
      cur[i] = pair(E);
    });
    const e2s = pair(E2), e3s = pair(E3), both0 = `${e2s}<br>${e3s}`;
    const L = Math.abs(E2[1]) * Math.abs(E3[1]) / gcd(E2[1], E3[1]);
    m1 = E2[1] === -E3[1] ? 1 : L / Math.abs(E2[1]);
    m2 = E2[1] === -E3[1] ? 1 : (L / Math.abs(E3[1])) * (Math.sign(E2[1]) === Math.sign(E3[1]) ? -1 : 1);
    const mult = m1 !== 1 || m2 !== 1, nA = E2[0] * m1 + E3[0] * m2, nC = E2[2] * m1 + E3[2] * m2;
    const n1 = `${lhs([E2[0] * m1, E2[1] * m1], ['y', 'z'])} = ${N(E2[2] * m1)}`, n2 = `${lhs([E3[0] * m2, E3[1] * m2], ['y', 'z'])} = ${N(E3[2] * m2)}`, both1 = `${n1}<br>${n2}`;
    const sysBox = rows2 => `<div class="eqwrap"><div class="eqsys">${rows2.map(x => `<div>${x}</div>`).join('')}</div></div>`;
    if (mult) {
      const Lz = Math.abs(E2[1] * m1);
      add(`<strong>Nästa mål:</strong> nu har vi två ekvationer med bara y och z:${sysBox([e2s, e3s])}Nu tar vi bort z, precis som i additionsmetoden: z-termerna ska bli <em>motsatta tal</em>. Först ekvation 1 (${e2s}): vad ska den multipliceras med för att z-termen ska få beloppet ${Lz}? (${N(E2[1])} · ? = ±${Lz})`, m1, [`Hur många gånger går ${Math.abs(E2[1])} i ${Lz}?`, 'Svara med ett positivt tal.'], both0);
      add(`Nu ekvation 2 (z-termen ${N(E3[1])}z). Den ska bli <em>motsatt</em> mot ${N(E2[1] * m1)}z, alltså ${N(-E2[1] * m1)}z. Vad ska ekvation 2 multipliceras med? (${N(E3[1])} · ? = ${N(-E2[1] * m1)})`, m2, [`${N(-E2[1] * m1)} ÷ ${P(E3[1])}.`, 'Blir z-termerna lika tecken måste du multiplicera med ett negativt tal.'], both0);
      add(`Efter multiplikationen:${sysBox([n1, n2])}z-termerna är nu motsatta. Addera ekvationerna – vi tar y först: ${N(E2[0] * m1)} + ${P(E3[0] * m2)} = ?`, nA, 'Addera talen framför y. z försvinner.', both1);
    } else {
      add(`<strong>Nästa mål:</strong> nu har vi två ekvationer med bara y och z:${sysBox([e2s, e3s])}z-termerna är redan motsatta tal, så z försvinner när vi adderar. Addera ekvationerna – vi tar y först: ${N(E2[0])} + ${P(E3[0])} = ?`, nA, 'Addera talen framför y. z försvinner.', both0);
    }
    add(`Addera högerleden också: ${N(E2[2] * m1)} + ${P(E3[2] * m2)} = ?`, nC, 'Lägg ihop de två talen efter likhetstecknet.', `${N(nA)}y = ?`);
    add(`${N(nA)}y = ${N(nC)}. Dela med ${N(nA)}: y = ?`, s[1], `${N(nC)} ÷ ${P(nA)}.`, `${N(nA)}y = ${N(nC)}`);
    const vars = [{ n: 'y', v: s[1], at: guided.length }];
    if (k !== 1) {
      const t = E2[2] - E2[0] * s[1], ay = E2[0] * s[1], rest = `${N(ay)} ${E2[1] < 0 ? '−' : '+'} ${Math.abs(E2[1]) === 1 ? '' : Math.abs(E2[1])}z = ${N(E2[2])}`;
      add(`Nu vet vi y = ${N(s[1])}. Sätt in det i ${e2s} – skriv ${N(s[1])} i stället för y. Först y-termen: ${N(E2[0])}·${P(s[1])} = ?`, ay, `${N(E2[0])} gånger ${N(s[1])}.`, `y = ${N(s[1])}<br>${e2s}`);
      add(`Då står det ${rest}. Flytta över ${N(ay)} till högersidan (dra bort det från båda sidor): ${N(E2[1])}z = ${N(E2[2])} − (${N(ay)}) = ?`, t, `${N(E2[2])} minus ${P(ay)}.`, rest);
      add(`${N(E2[1])}z = ${N(t)}. Dela med ${N(E2[1])}: z = ?`, s[2], `${N(t)} ÷ ${P(E2[1])}.`, `${N(E2[1])}z = ${N(t)}`);
      vars.push({ n: 'z', v: s[2], at: guided.length });
      if (k === 0) {
        const p1 = A[0][1] * s[1], p2 = A[0][2] * s[2], r1 = b[0] - p1;
        add(`Nu vet vi y = ${N(s[1])} och z = ${N(s[2])}. Sätt in dem i ekvation 1 (${rows[0]}). Först y-termen: ${N(A[0][1])}·${P(s[1])} = ?`, p1, `${N(A[0][1])} gånger ${N(s[1])}.`, `y = ${N(s[1])}, z = ${N(s[2])}<br>${rows[0]}`);
        add(`Sedan z-termen: ${N(A[0][2])}·${P(s[2])} = ?`, p2, `${N(A[0][2])} gånger ${N(s[2])}.`, `x ${p1 < 0 ? '−' : '+'} ${Math.abs(p1)} ${p2 < 0 ? '−' : '+'} ${Math.abs(p2)} = ${N(b[0])}`.replace('x + 0', 'x'));
        add(`Nu står det x ${p1 < 0 ? '−' : '+'} ${Math.abs(p1)} ${p2 < 0 ? '−' : '+'} ${Math.abs(p2)} = ${N(b[0])}. Flytta över: x = ${N(b[0])} − (${N(p1)}) − (${N(p2)}) = ?`, s[0], `Dra bort båda talen från ${N(b[0])}.`, `x ${p1 < 0 ? '−' : '+'} ${Math.abs(p1)} ${p2 < 0 ? '−' : '+'} ${Math.abs(p2)} = ${N(b[0])}`);
      }
    }
    if (k === 0) vars.unshift({ n: 'x', v: s[0], at: guided.length });
    return {
      vars, state, ghtml: sysH(rows) + `<div>${v} = ?</div>`, text: `${rows.join(', ')}. ${v} = ?`, html: sysH(rows) + `<div>${v} = ?</div>`, answer: s[k],
      sol: `Ta bort x ur ekvation 2 och 3 med ekvation 1: ${e2s} och ${e3s}. Addera (efter ev. multiplikation) så att z försvinner: ${N(nA)}y = ${N(nC)}, så y = ${N(s[1])}. ${k !== 1 ? `Sätt tillbaka: z = ${N(s[2])}${k === 0 ? `, x = ${N(s[0])}` : ''}.` : ''}`,
      guided,
    };
  };
})();
