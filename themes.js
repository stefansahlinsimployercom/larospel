// 🎨 Utseende: välj bakgrund (automatiskt per ämne, en fast scen, ett eget tema eller ingen), slå av/på rörelse,
// och skapa egna teman. Ett tema är bara några värden – mönster, tre färger, emoji, täthet, rörelse – och ritas av
// spelets egna säkra mönster (olika varje gång). Teman delas som fil och kontrolleras vid uppladdning (bara tillåtna värden).
// Ersätter setScene() från scenes.js. Använder SCENES, Store, esc, gameToast.

const THEME_PATTERNS = { stjarnor: '✨ Stjärnhimmel', bubblor: '🫧 Bubblor', rutnat: '📐 Rutnät', vagor: '🌊 Vågor', pergament: '📜 Pergament', inget: '⬜ Bara färg och emoji' };
const SCENE_NAMES = { hem: '💰 Skattkammaren', geografi: '🗺️ Sjökort', sprak: '🔤 Bokstäver', historia: '📜 Pergament och tidslinje', matte: '📐 Rutat papper',
  fysik: '⚛️ Atomer och vågor', zoologi: '🍃 Blad och tassar', matlagning: '🍳 Rutig duk', bygg: '📘 Ritning', bluff: '❓ Frågetecken',
  skattkarta: '🏴‍☠️ Skattkarta', hav: '🐠 Havsdjupet', rymd: '🚀 Rymden', djungel: '🌴 Djungeln', konfetti: '🎉 Konfetti' };
const Themes = {
  KEY: 'larospel-themes',
  all() { try { const a = JSON.parse(localStorage.getItem(this.KEY)); if (Array.isArray(a)) return a; } catch {} return []; },
  save(a) { try { localStorage.setItem(this.KEY, JSON.stringify(a)); } catch {} },
};
const lookSettings = () => ({ all: null, motion: false, ...(Profiles.active() ? Store.getSetting('look') || {} : {}) });

// Kontrollera ett tema (t.ex. från en uppladdad fil): bara kända fält och tillåtna värden – ingen fri text som kod
function cleanTheme(t) {
  const col = c => (/^#[0-9a-f]{6}$/i.test(c) ? c : null);
  const emoji = (String(Array.isArray(t.emoji) ? t.emoji.join('') : t.emoji || '').match(/\p{Extended_Pictographic}/gu) || []).slice(0, 12);
  const colors = (t.colors || []).map(col).filter(Boolean).slice(0, 3);
  if (colors.length < 3 || !THEME_PATTERNS[t.pattern]) return null;
  return { id: String(t.id || 't' + Date.now().toString(36)).replace(/[^\w-]/g, '').slice(0, 24), name: String(t.name || 'Mitt tema').replace(/[<>"&]/g, '').slice(0, 30),
    pattern: t.pattern, colors, emoji, density: Math.max(0, Math.min(80, Math.round(+t.density || 20))), motion: !!t.motion };
}

// Rita ett eget tema som SVG (slumpas om varje gång)
function customScene(t) {
  const W = 1200, H = 800, rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
  const [bg, c1, c2] = t.colors, n = t.density, mv = t.motion;
  const many = (k, f) => Array.from({ length: k }, f).join('');
  let pat = '';
  if (t.pattern === 'stjarnor') pat = many(n * 6, () => `<circle cx="${rnd(0, W)}" cy="${rnd(0, H)}" r="${rnd(.6, 2.6)}" fill="${pick([c1, c2])}" opacity="${rnd(.3, .9)}" ${mv ? `class="sc-twinkle" style="animation-delay:${rnd(0, 6)}s"` : ''}/>`);
  if (t.pattern === 'bubblor') pat = many(n * 2, () => `<circle cx="${rnd(0, W)}" cy="${rnd(0, H)}" r="${rnd(10, 70)}" fill="none" stroke="${pick([c1, c2])}" stroke-width="${rnd(1, 4)}" opacity="${rnd(.2, .5)}" ${mv ? `class="sc-float" style="animation-delay:${rnd(0, 8)}s"` : ''}/>`);
  if (t.pattern === 'rutnat') pat = many(26, (_, i) => `<line x1="0" y1="${i * 32}" x2="${W}" y2="${i * 32}" stroke="${c1}" opacity=".35"/>`) + many(38, (_, i) => `<line x1="${i * 32}" y1="0" x2="${i * 32}" y2="${H}" stroke="${c1}" opacity=".35"/>`);
  if (t.pattern === 'vagor') pat = many(Math.max(3, Math.round(n / 4)), () => { const y = rnd(40, H - 40), a = rnd(10, 40), k = rnd(.005, .02);
    return `<path d="${Array.from({ length: 61 }, (_, i) => `${i ? 'L' : 'M'}${i * 20} ${y + a * Math.sin(i * 20 * k)}`).join(' ')}" fill="none" stroke="${pick([c1, c2])}" stroke-width="${rnd(2, 5)}" opacity=".4" ${mv ? 'class="sc-dash" stroke-dasharray="30 10"' : ''}/>`; });
  if (t.pattern === 'pergament') pat = `<rect width="${W}" height="${H}" filter="url(#tp)" opacity=".4"/>`;
  const emo = t.emoji.length ? many(Math.round(n / 2), () => `<text x="${rnd(0, W)}" y="${rnd(40, H)}" font-size="${rnd(26, 60)}" opacity="${rnd(.25, .5)}" ${mv ? `class="sc-float" style="animation-delay:${rnd(0, 8)}s"` : ''}>${pick(t.emoji)}</text>`) : '';
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><filter id="tp"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="3" seed="${Math.floor(rnd(1, 999))}"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .4  0 0 0 0 .25  0 0 0 .5 0"/></filter></defs>
    <rect width="${W}" height="${H}" fill="${bg}"/>${pat}${emo}</svg>`;
}

// Ny setScene: respekterar valet på Utseende-sidan
function setScene(name, force) {
  const L = lookSettings(), target = L.all || name || '';
  let bg = document.getElementById('scene');
  if (!bg) { bg = Object.assign(document.createElement('div'), { id: 'scene' }); bg.setAttribute('aria-hidden', 'true'); document.body.prepend(bg); }
  const key = `${target}|${L.motion}${target === 'hem' && typeof vaultP === 'function' ? '|v' + Math.round(vaultP() * 20) : ''}`;
  document.body.classList.toggle('no-motion', !L.motion);
  if (bg.dataset.name === key && !force) return;
  bg.dataset.name = key;
  let html = '';
  if (target.startsWith('custom:')) { const t = Themes.all().find(x => 'custom:' + x.id === target); html = t ? customScene(t) : ''; }
  else if (target !== 'none' && SCENES[target]) html = SCENES[target]();
  bg.innerHTML = html;
  document.body.classList.toggle('has-scene', !!html);
}

// ---------- Utseende-sidan ----------
function showLook() {
  stopTimer();
  if (typeof curRoute !== 'undefined') curRoute = '';   // ingen "Dela länk" här
  const L = lookSettings(), mine = Themes.all();
  const opt = (v, label) => `<label class="lookopt ${String(L.all || '') === v ? 'sel' : ''}"><input type="radio" name="look" value="${esc(v)}" ${String(L.all || '') === v ? 'checked' : ''}> ${label}</label>`;
  app.innerHTML = `<button class="back">← Alla ämnen</button><h2>🎨 Utseende</h2>
    <h3>Bakgrund</h3><div class="lookgrid">
      ${opt('', '✨ Automatiskt – varje ämne har sin egen')}${Object.entries(SCENE_NAMES).map(([k, n]) => opt(k, n)).join('')}
      ${mine.map(t => opt('custom:' + t.id, `🎨 ${esc(t.name)}`)).join('')}${opt('none', '⬜ Ingen bakgrund')}</div>
    <label class="check lookmotion"><input type="checkbox" id="lmotion" ${L.motion ? 'checked' : ''}> Rörelse i bakgrunden (blinkande stjärnor, svävande saker … – tar CPU, av som standard)</label>
    <p class="small">Har du valt "minska rörelse" i din dator står allt still oavsett.</p>
    <h3>Skapa eget tema</h3>
    <form class="cform themeform" id="tform">
      <div class="crow"><div class="cfield cgrow"><label>Namn</label><input name="name" placeholder="T.ex. Rymdresan" maxlength="30"></div>
        <div class="cfield"><label>Mönster</label><select name="pattern">${Object.entries(THEME_PATTERNS).map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></div></div>
      <div class="crow"><div class="cfield"><label>Bakgrund</label><input type="color" name="c0" value="#0f1a3a"></div>
        <div class="cfield"><label>Färg 1</label><input type="color" name="c1" value="#ffe27a"></div><div class="cfield"><label>Färg 2</label><input type="color" name="c2" value="#9ad0ff"></div>
        <div class="cfield cgrow"><label>Emoji (upp till 12)</label><input name="emoji" value="🪐🚀⭐☄️" maxlength="60"></div></div>
      <div class="crow"><div class="cfield cgrow"><label>Täthet</label><input type="range" name="density" min="0" max="80" value="25"></div>
        <label class="check"><input type="checkbox" name="motion" checked> Rörelse</label></div>
      <p><button class="btn secondary" type="button" id="tprev">👀 Förhandsvisa</button> <button class="btn" type="submit">💾 Spara temat</button></p>
    </form>
    ${mine.length ? `<h3>Dina teman</h3><ul class="clist">${mine.map(t => `<li><span class="cname">🎨 <strong>${esc(t.name)}</strong></span> <span class="small">${THEME_PATTERNS[t.pattern]} · ${t.emoji.join('')}</span>
      <span class="cbtns"><button class="link" data-tsave="${t.id}">💾 Spara som fil</button> <button class="link" data-tdel="${t.id}">🗑️ Ta bort</button></span></li>`).join('')}</ul>` : ''}
    <p><button class="btn secondary" id="tload">📂 Ladda upp ett tema (fil)</button></p>`;
  app.querySelector('.back').onclick = showHome;
  const set = patch => { Store.setSetting('look', { ...lookSettings(), ...patch }); setScene('hem', true); };
  app.querySelectorAll('[name=look]').forEach(r => r.onchange = () => { set({ all: r.value || null }); showLook(); });
  app.querySelector('#lmotion').onchange = e => set({ motion: e.target.checked });
  const form = app.querySelector('#tform');
  const fromForm = () => { const f = new FormData(form); return cleanTheme({ name: f.get('name') || 'Mitt tema', pattern: f.get('pattern'), colors: [f.get('c0'), f.get('c1'), f.get('c2')], emoji: f.get('emoji'), density: f.get('density'), motion: !!f.get('motion') }); };
  app.querySelector('#tprev').onclick = () => { const t = fromForm(); const bg = document.getElementById('scene'); bg.dataset.name = 'preview'; bg.innerHTML = customScene(t); document.body.classList.add('has-scene'); };
  form.onsubmit = e => { e.preventDefault(); const t = fromForm(); Themes.save([...Themes.all(), t]); set({ all: 'custom:' + t.id }); showLook(); };
  app.querySelectorAll('[data-tdel]').forEach(b => b.onclick = () => { Themes.save(Themes.all().filter(t => t.id !== b.dataset.tdel)); if (L.all === 'custom:' + b.dataset.tdel) set({ all: null }); showLook(); });
  app.querySelectorAll('[data-tsave]').forEach(b => b.onclick = () => {
    const t = Themes.all().find(x => x.id === b.dataset.tsave), a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ larospelTheme: 1, ...t }, null, 2)], { type: 'application/json' }));
    a.download = `larospel-tema-${t.id}.json`; a.click();
  });
  app.querySelector('#tload').onclick = () => {
    const inp = Object.assign(document.createElement('input'), { type: 'file', accept: '.json,application/json' });
    inp.onchange = () => { const r = new FileReader(); r.onload = () => {
      let t = null; try { const j = JSON.parse(r.result); if (j.larospelTheme === 1) t = cleanTheme({ ...j, id: 't' + Date.now().toString(36) }); } catch {}
      if (!t) return showInfo('Fel sorts fil', '<p>Det här ser inte ut som ett Lärospel-tema.</p>');
      Themes.save([...Themes.all(), t]); set({ all: 'custom:' + t.id }); showLook();
    }; r.readAsText(inp.files[0]); };
    inp.click();
  };
}

// Knapp längst ner på startsidan
(() => {
  const h = window.showHome;
  window.showHome = function (...a) {
    const r = h.apply(this, a);
    if (Profiles.active() && !app.querySelector('#lookbtn')) {
      const p = Object.assign(document.createElement('p'), { className: 'center' });
      p.innerHTML = '<button class="btn secondary" id="lookbtn">🎨 Utseende</button>';
      p.querySelector('button').onclick = showLook;
      app.appendChild(p);
    }
    return r;
  };
})();
