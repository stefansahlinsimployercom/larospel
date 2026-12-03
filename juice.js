// 🎉 Spelglädje: konfetti och ett kort, mjukt ljud när man lyckas. Ljudet skapas i webbläsaren (inga ljudfiler)
// och slås av/på med 🔊-knappen i sidhuvudet (sparas). Konfetti visas inte för den som valt "minska rörelse".
// Används än så länge i Högre eller lägre? – juice(ok, element, svit).
const SOUND_KEY = 'larospel-sound';
const soundOn = () => { try { return localStorage.getItem(SOUND_KEY) !== 'off'; } catch { return true; } };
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
function juice(ok, el, streak = 0) {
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
