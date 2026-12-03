// Mattemallar som data – kärnan (fristående, körs också av tools/validera.js).
// En mall: { id, name, icon, text: 'En jacka kostar {pris} kr …', vars: { pris: [200, 1500, 50], p: { of: [10, 25, 50] } },
//            let: { e: 'f*(1+p/100)' }, answer: 'pris*(1-p/100)', when: 'round(svar)==svar', dec: 0, unit: 'kr', how: '{pris} · (1 − {p}/100) = {svar}' }
// Formlerna tolkas av en liten egen parser – ingen eval, så en mall (t.ex. skriven av en AI) kan aldrig köra kod.
(() => {
  const FN = {
    sqrt: Math.sqrt, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, min: Math.min, max: Math.max,
    round: (x, d = 0) => { const f = 10 ** d; return Math.round(x * f + (x >= 0 ? 1e-9 : -1e-9)) / f; },
    sin: v => Math.sin(v * Math.PI / 180), cos: v => Math.cos(v * Math.PI / 180), tan: v => Math.tan(v * Math.PI / 180),
  };
  const CONST = { pi: Math.PI };
  function tokenize(s) {
    const out = [], re = /\s*(?:(\d+(?:\.\d+)?)|([a-zA-ZåäöÅÄÖ_]\w*)|(<=|>=|==|!=|&&|\|\||[-+*/^(),<>]))/y;
    let m, i = 0;
    s = String(s);
    while (i < s.length) {
      re.lastIndex = i;
      if (!(m = re.exec(s))) { if (/^\s*$/.test(s.slice(i))) break; throw new Error(`okänt tecken i "${s}" vid "${s.slice(i, i + 5)}"`); }
      i = re.lastIndex;
      out.push(m[1] ? { t: 'n', v: +m[1] } : m[2] ? { t: 'id', v: m[2] } : { t: 'op', v: m[3] });
    }
    return out;
  }
  // Recursive descent → funktion (env) => tal
  function compile(src) {
    const tk = tokenize(src); let p = 0;
    const peek = v => tk[p] && tk[p].t === 'op' && tk[p].v === v, eat = v => { if (!peek(v)) throw new Error(`väntade "${v}" i "${src}"`); p++; };
    const bin = (next, ops, f) => () => { let a = next(); while (tk[p] && tk[p].t === 'op' && ops.includes(tk[p].v)) { const o = tk[p++].v, l = a, r = next(); a = env => f(o, l(env), r(env)); } return a; };
    const prim = () => {
      const x = tk[p++];
      if (!x) throw new Error(`formeln "${src}" tar slut för tidigt`);
      if (x.t === 'n') return () => x.v;
      if (x.t === 'op' && x.v === '(') { const e = or(); eat(')'); return e; }
      if (x.t === 'op' && x.v === '-') { const e = unary(); return env => -e(env); }
      if (x.t === 'id') {
        if (peek('(')) {
          const f = FN[x.v]; if (!f) throw new Error(`okänd funktion "${x.v}"`);
          p++; const args = []; if (!peek(')')) { args.push(or()); while (peek(',')) { p++; args.push(or()); } } eat(')');
          return env => f(...args.map(a => a(env)));
        }
        if (x.v in CONST) return () => CONST[x.v];
        return env => { if (!(x.v in env)) throw new Error(`okänd variabel "${x.v}"`); return env[x.v]; };
      }
      throw new Error(`oväntat "${x.v}" i "${src}"`);
    };
    const pow = () => { const b = prim(); if (peek('^')) { p++; const e = unary(); return env => b(env) ** e(env); } return b; };
    const unary = () => { if (peek('-')) { p++; const e = unary(); return env => -e(env); } return pow(); };
    const mul = bin(unary, ['*', '/'], (o, a, b) => (o === '*' ? a * b : a / b));
    const add = bin(mul, ['+', '-'], (o, a, b) => (o === '+' ? a + b : a - b));
    const cmp = bin(add, ['<', '>', '<=', '>=', '==', '!='], (o, a, b) => +(o === '<' ? a < b : o === '>' ? a > b : o === '<=' ? a <= b : o === '>=' ? a >= b : o === '==' ? Math.abs(a - b) < 1e-9 : Math.abs(a - b) >= 1e-9));
    const and = bin(cmp, ['&&'], (o, a, b) => +(a && b));
    const or = bin(and, ['||'], (o, a, b) => +(a || b));
    const e = or();
    if (p < tk.length) throw new Error(`oväntat "${tk[p].v}" i "${src}"`);
    return e;
  }
  const fmt = (x, dec = 2) => (Number.isInteger(x) ? x : FN.round(x, dec)).toLocaleString('sv-SE', { maximumFractionDigits: dec });
  const sample = v => {
    if (Array.isArray(v)) { const [a, b, s = 1] = v, n = Math.floor((b - a) / s + 1e-9); return FN.round(a + s * Math.floor(Math.random() * (n + 1)), 6); }
    return v.of[Math.floor(Math.random() * v.of.length)];
  };
  // En ny uppgift ur mallen (eller null om villkoret aldrig uppfylls)
  function instantiate(t, tries = 60) {
    const ans = compile(t.answer), when = t.when ? compile(t.when) : null, lets = Object.entries(t.let || {}).map(([k, f]) => [k, compile(f)]);
    for (let k = 0; k < tries; k++) {
      const env = {};
      Object.entries(t.vars).forEach(([n, v]) => { env[n] = sample(v); });
      lets.forEach(([n, f]) => { env[n] = f(env); });
      env.svar = ans(env);
      if (!Number.isFinite(env.svar) || (when && !when(env))) continue;
      const answer = FN.round(env.svar, t.dec || 0);
      const fill = s => String(s || '').replace(/\{(\w+)\}/g, (_, n) => (n === 'svar' ? fmt(answer, t.dec || 0) : n in env ? fmt(env[n]) : `{${n}}`));
      return { id: t.id, text: fill(t.text), how: fill(t.how), answer, unit: t.unit || '', dec: t.dec || 0 };
    }
    return null;
  }
  // Kontroll av en mall – returnerar en lista med fel (tom = ok)
  function validate(t) {
    const e = [];
    if (!t || typeof t !== 'object') return ['mallen är inget objekt'];
    ['id', 'name', 'text', 'answer'].forEach(f => { if (typeof t[f] !== 'string' || !t[f].trim()) e.push(`saknar "${f}"`); });
    if (!t.vars || typeof t.vars !== 'object' || !Object.keys(t.vars).length) e.push('saknar "vars"');
    if (e.length) return e;
    Object.entries(t.vars).forEach(([n, v]) => {
      const okRange = Array.isArray(v) && v.length >= 2 && v.length <= 3 && v.every(Number.isFinite) && v[0] <= v[1] && (v[2] === undefined || v[2] > 0);
      const okList = v && Array.isArray(v.of) && v.of.length && v.of.every(Number.isFinite);
      if (!okRange && !okList) e.push(`variabeln "${n}" ska vara [min, max, steg] eller { of: [tal, …] }`);
    });
    if (t.dec !== undefined && !(Number.isInteger(t.dec) && t.dec >= 0 && t.dec <= 4)) e.push('"dec" ska vara 0–4');
    const names = new Set([...Object.keys(t.vars), ...Object.keys(t.let || {}), 'svar']);
    [t.text, t.how].forEach(s => (String(s || '').match(/\{(\w+)\}/g) || []).forEach(m => { if (!names.has(m.slice(1, -1))) e.push(`texten använder okänd platshållare ${m}`); }));
    if (String(t.text).includes('{svar}')) e.push('frågetexten får inte visa svaret ({svar})');
    try { [t.answer, t.when, ...Object.values(t.let || {})].filter(Boolean).forEach(compile); } catch (x) { return [...e, x.message]; }
    if (e.length) return e;
    let ok = 0;
    try { for (let k = 0; k < 200; k++) { const q = instantiate(t, 1); if (q) { ok++; if (!Number.isFinite(q.answer)) { e.push('svaret blir inte ett tal'); break; } } } }
    catch (x) { e.push(x.message); }
    if (!e.length && ok < 10) e.push(`villkoret ("when") uppfylls för sällan (${ok} av 200 försök) – ändra intervallen`);
    return e;
  }
  window.MathTpl = { compile, instantiate, validate, fmt };
})();
