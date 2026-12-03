// 🧮 Vardagsmatte (type 'mtpl'): uppgifter ur mattemallar (mathtpl-core.js) + sida där en gratis-AI skriver nya mallar.
// Egna mallar sparas i webbläsaren (larospel-mtpl) och kontrolleras med samma validering som de inbyggda.
// Använder Store, KNOWN_AT, esc, card, shuffle, stopTimer, showInfo, juice.
const MTPL_KEY = 'larospel-mtpl', MTPL_ROUND = 8;
const ownTpls = () => { try { const a = JSON.parse(localStorage.getItem(MTPL_KEY)); return Array.isArray(a) ? a : []; } catch { return []; } };
const saveOwnTpls = a => { try { localStorage.setItem(MTPL_KEY, JSON.stringify(a.slice(-50))); } catch {} };
const allTpls = () => [...(window.MATH_TEMPLATES || []), ...ownTpls().filter(t => !MathTpl.validate(t).length)];

function showMtplTrack(track) {
  stopTimer();
  const T = allTpls(), m = Store.known('vardagsmatte/mallar'), own = ownTpls().length;
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>${track.icon} ${track.name}</h2>
    <p class="legend">Räkna på vardagen: rea, moms, restid, recept, ränta. Varje uppgift skapas ur en <strong>mall</strong> med nya tal varje gång – och svaret räknas ut av spelet, så det är alltid rätt. Mallarna är vanlig text, så vem som helst (eller en AI) kan skriva nya.</p>
    <div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  const q = app.querySelector('.quizzes');
  q.appendChild(card(`<strong>▶ Blandade uppgifter</strong><small>${MTPL_ROUND} uppgifter ur ${T.length} mallar · ${T.filter(t => (m[t.id] || 0) >= KNOWN_AT).length} mallar klarade</small>`, () => playMtpl(track)));
  q.appendChild(card(`<strong>🤖 Låt en AI skriva nya mallar</strong><small>Kopiera en färdig prompt, klistra in svaret, testa${own ? ` · ${own} egna` : ''}</small>`, () => showMtplAI(track)));
  q.insertAdjacentHTML('beforeend', `<p class="small">Mallar: ${T.map(t => `${esc(t.icon || '🧮')} ${esc(t.name)}${(m[t.id] || 0) >= KNOWN_AT ? ' ✅' : ''}`).join(' · ')}</p>`);
}

function playMtpl(track) {
  stopTimer();
  const m = Store.known('vardagsmatte/mallar');
  const tpls = shuffle(allTpls()).sort((a, b) => (m[a.id] || 0) - (m[b.id] || 0));
  const qs = []; for (let k = 0; qs.length < MTPL_ROUND && k < tpls.length * 3; k++) { const q = MathTpl.instantiate(tpls[k % tpls.length]); if (q) qs.push({ ...q, tpl: tpls[k % tpls.length] }); }
  const results = [];
  let i = 0;
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🧮 Vardagsmatte <small class="lvl" id="mtsc"></small></h2><div class="dots" id="dots"></div><div id="mtst"></div>`;
  app.querySelector('.back').onclick = () => showMtplTrack(track);
  const st = app.querySelector('#mtst');
  const dots = () => app.querySelector('#dots').innerHTML = qs.map((_, k) => `<span class="fdot ${k < results.length ? (results[k] ? 'ok' : 'bad') : k === i ? 'cur' : ''}"></span>`).join('');
  function show() {
    dots();
    const q = qs[i];
    st.innerHTML = `<div class="stsit"><span class="small">${esc(q.tpl.icon || '🧮')} ${esc(q.tpl.name)}${q.tpl._own ? ' · ✍️ egen mall' : ''}</span><div>${esc(q.text)}</div></div>
      <form class="center mtform"><input id="mtin" inputmode="decimal" autocomplete="off" placeholder="Svar"> ${esc(q.unit)} <button class="btn">Svara</button></form><div id="mtmsg"></div>`;
    const inp = st.querySelector('#mtin'); inp.focus();
    st.querySelector('form').onsubmit = e => {
      e.preventDefault();
      const v = parseFloat(inp.value.replace(/\s/g, '').replace(',', '.'));
      if (!Number.isFinite(v)) { inp.classList.add('wrong'); setTimeout(() => inp.classList.remove('wrong'), 400); return; }
      const ok = Math.abs(v - q.answer) <= 0.5 * 10 ** -q.dec + 1e-9 || Math.abs(v - q.answer) <= Math.abs(q.answer) * 0.001;
      results.push(ok);
      inp.disabled = true; st.querySelector('form button').disabled = true;
      app.querySelector('#mtsc').textContent = `${results.filter(Boolean).length}/${qs.length}`;
      st.querySelector('#mtmsg').innerHTML = `<div class="rnote ${ok ? 'ok' : 'bad'}"><strong>${ok ? '✅ Rätt!' : `❌ Svaret är ${MathTpl.fmt(q.answer, q.dec)} ${esc(q.unit)}.`}</strong>
        ${q.how ? `<br>🧮 ${esc(q.how)}` : ''}<br><button class="btn" id="mtn">${i + 1 < qs.length ? 'Nästa →' : 'Se resultatet →'}</button></div>`;
      if (typeof juice === 'function') juice(ok, st.querySelector('.stsit'), 0);
      const nb = st.querySelector('#mtn'); nb.focus();
      nb.onclick = () => { i++; i < qs.length ? show() : finish(); };
    };
  }
  function finish() {
    dots();
    const score = results.filter(Boolean).length;
    Store.updateWords('vardagsmatte/mallar', qs.map((q, k) => ({ key: q.tpl.id, ok: results[k] })));
    Store.addAttempt({ quiz: 'vardagsmatte/mallar', title: '🧮 Vardagsmatte', at: new Date().toISOString(), score, total: qs.length, secs: 0, missed: [] });
    st.innerHTML = `<div class="result"><strong>${score === qs.length ? '🎉 Alla rätt!' : 'Klart!'}</strong> ${score} av ${qs.length} rätt<br><button class="btn" id="again">Nya uppgifter</button></div>`;
    st.querySelector('#again').onclick = () => playMtpl(track);
  }
  if (!qs.length) { st.innerHTML = '<p>Inga mallar fungerade just nu.</p>'; return; }
  show();
}

// ---------- 🤖 AI skriver mallar ----------
function mtplPrompt() {
  const ex = (window.MATH_TEMPLATES || []).filter(t => ['rea', 'notan', 'stege'].includes(t.id));
  return `Du ska skriva mattemallar till ett svenskt lärospel. Svara ENBART med en JSON-lista (ingen annan text).
Varje mall är ett objekt med:
- id: kort unikt id (a-z, bindestreck)
- name: kort namn, icon: en emoji
- text: frågan på svenska, med {variabel} där talen ska stå. Får INTE innehålla {svar}.
- vars: varje variabel är [min, max, steg] eller {"of": [tal, tal, …]}
- let (valfritt): härledda värden, t.ex. {"nota": "per*n"} – bra för att få jämna svar
- answer: formel för svaret. Tillåtet: + - * / ^ ( ), sqrt, round, floor, ceil, abs, min, max, sin/cos/tan (grader), pi
- when (valfritt): villkor som måste gälla, t.ex. "round(svar)==svar" eller "a<c" (svar = svaret)
- dec: antal decimaler i svaret (0–4), unit: enhet (t.ex. "kr")
- how: uträkningen med platshållare, t.ex. "{pris} · (1 − {p}/100) = {svar} kr"
Exempel:
${JSON.stringify(ex, null, 1)}
Skriv 5 nya mallar om: [SKRIV ÄMNE HÄR, t.ex. "matlagning", "resor", "sparande", "sport"]. Talen ska vara realistiska och svaren rimliga.`;
}
function showMtplAI(track) {
  stopTimer();
  const own = ownTpls();
  app.innerHTML = `<button class="back">← ${esc(track.name)}</button><h2>🤖 Låt en AI skriva nya mallar</h2>
    <p class="legend">1. Kopiera prompten och klistra in den i valfri gratis-AI (t.ex. ChatGPT, Gemini eller Claude) – byt ut ämnet. 2. Klistra in AI:ns svar här nedanför. 3. Spelet kontrollerar varje mall och visar exempeluppgifter. Inga nycklar eller konton behövs här i spelet – svaret räknas alltid ut av spelet, inte av AI:n.</p>
    <p><button class="btn secondary" id="mtcopy">📋 Kopiera prompten</button></p>
    <textarea id="mtpaste" class="mtpaste" placeholder="Klistra in AI:ns svar (JSON) här …"></textarea>
    <p><button class="btn" id="mttest">🔍 Testa mallarna</button></p><div id="mtres"></div>
    <h3>Dina egna mallar (${own.length})</h3>
    ${own.length ? `<ul class="clist">${own.map((t, k) => `<li>${esc(t.icon || '🧮')} <strong>${esc(t.name)}</strong> <span class="small">${esc(t.text)}</span> <button class="link" data-del="${k}">🗑️ Ta bort</button></li>`).join('')}</ul>
      <p><button class="btn secondary" id="mtcode">📤 Kopiera som kod</button> <span class="small">– för att lägga in dem i spelet för alla (quizzes/mattemallar.js)</span></p>` : '<p class="small">Inga än.</p>'}`;
  app.querySelector('.back').onclick = () => showMtplTrack(track);
  const copy = (txt, msg) => (navigator.clipboard ? navigator.clipboard.writeText(txt).then(() => typeof gameToast === 'function' && gameToast(msg), () => prompt('Kopiera:', txt)) : prompt('Kopiera:', txt));
  app.querySelector('#mtcopy').onclick = () => copy(mtplPrompt(), '📋 Prompten är kopierad');
  const cb = app.querySelector('#mtcode'); if (cb) cb.onclick = () => copy(own.map(({ _own, ...t }) => '  ' + JSON.stringify(t) + ',').join('\n'), '📤 Koden är kopierad');
  app.querySelectorAll('[data-del]').forEach(b => b.onclick = () => { const a = ownTpls(); a.splice(+b.dataset.del, 1); saveOwnTpls(a); showMtplAI(track); });
  app.querySelector('#mttest').onclick = () => {
    const res = app.querySelector('#mtres'), raw = app.querySelector('#mtpaste').value;
    let list;
    try { const j = raw.slice(raw.indexOf('['), raw.lastIndexOf(']') + 1) || raw; list = JSON.parse(j); if (!Array.isArray(list)) list = [list]; }
    catch { res.innerHTML = '<div class="rnote bad">Det gick inte att läsa som JSON. Be AI:n svara med bara en JSON-lista.</div>'; return; }
    const checked = list.map(t => ({ t, errs: MathTpl.validate(t) }));
    const good = checked.filter(c => !c.errs.length).map(c => ({ ...c.t, id: 'egen-' + String(c.t.id).replace(/[^a-z0-9-]/gi, '').slice(0, 30), _own: true }));
    res.innerHTML = checked.map(({ t, errs }) => {
      if (errs.length) return `<div class="rnote bad"><strong>❌ ${esc(t && t.name || 'Mall')}</strong><br>${errs.map(esc).join('<br>')}</div>`;
      const ex = [0, 1, 2].map(() => MathTpl.instantiate(t)).filter(Boolean);
      return `<div class="rnote ok"><strong>✅ ${esc(t.icon || '🧮')} ${esc(t.name)}</strong>${ex.map(q => `<br>• ${esc(q.text)} <span class="small">→ ${MathTpl.fmt(q.answer, q.dec)} ${esc(q.unit)}</span>`).join('')}</div>`;
    }).join('') + (good.length ? `<p><button class="btn" id="mtsave">💾 Spara ${good.length} fungerande mallar</button> <span class="small">Läs exemplen – stämmer frågorna och är talen rimliga?</span></p>` : '');
    const sv = res.querySelector('#mtsave');
    if (sv) sv.onclick = () => { const a = ownTpls().filter(o => !good.some(g => g.id === o.id)); saveOwnTpls([...a, ...good]); showMtplAI(track); };
  };
}
