// Algebra, nytt steg efter Additionsmetoden: välj rätt metod för ett ekvationssystem (substitution eller addition).
// Texterna är skrivna från minnet och inte källkontrollerade.
(() => {
  const m = (window.TRACKS || []).find(t => t.id === 'matte'); if (!m) return;
  const br = m.branches.find(b => b.nodes.some(n => n.id === 'al-sys2')); if (!br) return;
  const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const nz = (a, b) => { let v = 0; while (!v) v = r(a, b); return v; };
  const N = n => (n < 0 ? '−' + (-n) : String(n));
  const G = (q, answer, h) => ({ q, answer, h });
  const lhs = (a, b) => `${a === 1 ? '' : a === -1 ? '−' : N(a)}x ${b < 0 ? '−' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y`;
  const sysH = rows => `<div class="eqsys">${rows.map(x => `<div>${x}</div>`).join('')}</div>`;
  const node = {
    id: 'al-sysval', name: 'Välj metod: substitution eller addition', req: ['al-sys2'],
    desc: 'Två metoder löser samma sak, men ibland är den ena mycket smidigare. Står en variabel redan ensam (y = 2x + 3) är substitution enklast: sätt in uttrycket i den andra ekvationen. Har två termer motsatta tal eller multiplar (3y och −6y) är additionsmetoden enklast: multiplicera och addera så att en variabel försvinner.',
    use: { idea: 'Båda metoderna ger samma svar. Skillnaden är hur mycket räknearbete du slipper. En variabel som står ensam är redan "utlöst", och motsatta termer försvinner direkt när du adderar.', gives: 'Du väljer rätt verktyg direkt i stället för att prova dig fram, och slipper onödiga bråk och långa uträkningar.', when: 'Du har ett ekvationssystem och ska välja väg. Titta först efter y = … eller x = … (substitution), sedan efter motsatta eller lika stora termer (addition).' },
    gen: () => {
      const kind = r(0, 2), x = r(-4, 6), y = r(-4, 6);
      let rows, ans, why, step1;
      if (kind === 0) {           // y = kx + m
        const a = nz(-3, 3), k = y - a * x, c = nz(-3, 3);
        rows = [`y = ${a === 1 ? '' : a === -1 ? '−' : N(a)}x${k ? (k < 0 ? ' − ' + -k : ' + ' + k) : ''}`, `${lhs(1, c)} = ${x + c * y}`]; ans = 1; step1 = 1;
        why = 'y står redan ensamt i ekvation 1, så vi byter ut y i ekvation 2 (substitution).';
      } else if (kind === 1) {    // x = ...
        const a = nz(-3, 3), k = x - a * y, c = nz(-3, 3);
        rows = [`x = ${a === 1 ? '' : a === -1 ? '−' : N(a)}y${k ? (k < 0 ? ' − ' + -k : ' + ' + k) : ''}`, `${lhs(c, 1)} = ${c * x + y}`]; ans = 1; step1 = 1;
        why = 'x står redan ensamt i ekvation 1, så vi byter ut x i ekvation 2 (substitution).';
      } else {                    // motsatta/multipla y-termer, allt i standardform
        const b = nz(-4, 4), mult = [1, -1, 2, -2][r(0, 3)], a1 = nz(-5, 5), a2 = nz(-5, 5), b2 = -b * mult;
        rows = [`${lhs(a1, b)} = ${a1 * x + b * y}`, `${lhs(a2, b2)} = ${a2 * x + b2 * y}`]; ans = 2; step1 = 0;
        why = `Ingen variabel står ensam, men y-termerna ${N(b)}y och ${N(b2)}y är ${mult === -1 ? 'motsatta tal' : 'multiplar av varandra'} – additionsmetoden går snabbt.`;
      }
      return {
        text: `${rows.join(' och ')}. Vilken metod är smidigast? 1 = substitution, 2 = additionsmetoden. Svara med siffran.`, answer: ans, state: [rows.join('<br>')],
        html: sysH(rows) + `<div>Vilken metod är smidigast? 1 = substitution, 2 = additionsmetoden</div>`,
        sol: why,
        guided: [
          G(`Står någon variabel <strong>ensam</strong> på ena sidan av ett likhetstecken (som y = … eller x = …) i någon ekvation? Skriv 1 för ja, 0 för nej.`, step1, 'Titta efter en ekvation som börjar med y = eller x =.'),
          G(`${step1 ? 'Då är det enklast att sätta in uttrycket i den andra ekvationen.' : 'Då måste vi se på termerna: är y-termerna (eller x-termerna) motsatta eller multiplar av varandra, så att de försvinner när vi adderar?'} Vilken metod väljer du? 1 = substitution, 2 = additionsmetoden.`, ans, step1 ? 'Ensam variabel: substitution (1).' : 'Motsatta eller multipla termer: addition (2).'),
        ],
      };
    },
  };
  const at = br.nodes.findIndex(n => n.id === 'al-sys2') + 1;
  br.nodes.splice(at, 0, node);
  Object.assign(window.MATH_NEEDS ||= {}, { 'al-sysval': [{ id: 'al-sys1', why: 'substitution' }, { id: 'al-sys2', why: 'additionsmetoden' }] });
})();
