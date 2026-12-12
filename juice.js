// 🎉 Spelglädje: konfetti och ett kort, mjukt ljud när man lyckas. Ljudet skapas i webbläsaren (inga ljudfiler)
// och slås av/på med 🔊-knappen i sidhuvudet (sparas). Konfetti visas inte för den som valt "minska rörelse".
// Spel kan anropa juice(ok, element, svit) direkt. Dessutom lyssnar en observatör längst ner på alla spel:
// när ett svar markeras rätt/fel (klasserna ok/right/good resp. bad/wrong) eller en resultatskärm dyker upp.
const SOUND_KEY = 'larospel-sound';
const soundOn = () => { try { return localStorage.getItem(SOUND_KEY) === 'on'; } catch { return false; } };   // ljud är av tills man slår på det
let juiceCtx = null;
function sfx(ok, big) {
  if (!soundOn()) return;
  try {
    juiceCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    const notes = ok ? (big ? [523, 659, 784, 1047] : [659, 988]) : [196, 165];
    notes.forEach((f, i) => {
      const o = juiceCtx.createOscillator(), g = juiceCtx.createGain(), t = juiceCtx.currentTime + i * (ok ? 0.08 : 0.12);
      o.type = ok ? 'triangle' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(ok ? 0.12 : 0.08, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + (ok ? 0.35 : 0.25));
      o.connect(g).connect(juiceCtx.destination); o.start(t); o.stop(t + 0.4);
    });
  } catch {}
}
function confetti(el, n) {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = el ? el.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
  const x = r.left + r.width / 2, y = r.top + r.height / 2, colors = ['#ffcf4a', '#ff6b6b', '#4ecdc4', '#7a5cc4', '#2e9d5b', '#ff9f43'];
  for (let i = 0; i < n; i++) {
    const p = document.createElement('span'), a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 140;
    p.className = 'confetti';
    p.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % colors.length]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 60}px;--rot:${Math.random() * 720 - 360}deg`;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1000);
  }
}
let lastJuice = 0;
function juice(ok, el, streak = 0) {
  lastJuice = Date.now();
  sfx(ok, ok && streak >= 3);
  if (ok) confetti(el, streak >= 3 ? 40 : 18);
  else if (el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
}
(() => {
  const b = Object.assign(document.createElement('button'), { id: 'soundbtn' });
  const paint = () => { b.textContent = soundOn() ? '🔊' : '🔇'; b.title = soundOn() ? 'Ljud på – klicka för att stänga av' : 'Ljud av – klicka för att slå på'; };
  b.onclick = () => { try { localStorage.setItem(SOUND_KEY, soundOn() ? 'off' : 'on'); } catch {} paint(); if (soundOn()) sfx(true); };
  paint();
  document.querySelector('header .hbtns')?.prepend(b);
})();

// Spelglädje i alla spel, utan att varje motor behöver ändras.
(() => {
  const root = document.getElementById('app'); if (!root || !window.MutationObserver) return;
  const OK = /\b(ok|right|good)\b/, BAD = /\b(bad|wrong)\b/;
  let streak = 0, pend = null;
  const flush = () => {
    const p = pend; pend = null;
    if (Date.now() - lastJuice < 400) return;   // spelet har redan firat själv
    if (p.result) {
      const m = p.result.textContent.match(/(\d+)\s*(?:av|\/)\s*(\d+)/), r = m && +m[2] ? +m[1] / +m[2] : null;
      streak = 0; lastJuice = Date.now();
      if (r == null || r >= 0.5) { sfx(true, r == null || r >= 0.8); confetti(p.result.querySelector('h2,h3,strong') || p.result, r != null && r >= 0.8 ? 60 : 20); }
      return;
    }
    if (p.bad) { streak = 0; juice(false, p.bad); }
    else if (p.ok) { streak++; juice(true, p.ok, streak); if (streak < 3) document.querySelectorAll('.confetti').forEach((c, i) => { if (i >= 8) c.remove(); }); }
  };
  const note = (k, el) => { if (!pend) { pend = {}; setTimeout(flush, 30); } if (!pend[k]) pend[k] = el; };
  new MutationObserver(muts => muts.forEach(m => {
    if (m.type === 'attributes') {
      const el = m.target, was = m.oldValue || '', now = el.className;
      if (typeof now !== 'string' || el === root || el.classList.contains('confetti')) return;
      if (BAD.test(now) && !BAD.test(was)) note('bad', el);
      else if (OK.test(now) && !OK.test(was)) note('ok', el);
    } else m.addedNodes.forEach(n => {
      if (n.nodeType !== 1) return;
      const res = n.matches('.result') ? n : n.querySelector('.result');
      if (res) note('result', res);
      else if (m.target === root) return;   // hela sidor som ritas om (med varningsrutor) räknas inte
      else if (n.matches('.rnote.bad')) note('bad', n);
      else if (n.matches('.rnote.ok')) note('ok', n);
    });
  })).observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });
  // Ny sida = ny svit
  new MutationObserver(() => { streak = 0; }).observe(root, { childList: true });
})();
