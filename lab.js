// Labbmotor: visuella, konceptuella labb. Varje labb har draw(ctx, params, W, H), sliders, intro, quiz och ev. actions.
// Använder Store, card, esc, stopTimer, showHome.
function showLabTrack(track) {
  stopTimer();
  app.innerHTML = `
    <button class="back">← Alla ämnen</button>
    <h2>${track.icon} ${track.name}</h2>
    <p class="legend">Dra i reglagen och se vad som händer. Förutsäg först – testa sedan.</p>
    <div class="quizzes"></div>`;
  app.querySelector('.back').onclick = showHome;
  const done = Store.getSetting('lab-done') || {};
  track.labs.forEach(lab => app.querySelector('.quizzes').appendChild(
    card(`<strong>${lab.icon || '🔬'} ${esc(lab.name)}</strong><small>${done[track.id + '/' + lab.id] ? '✅ Avklarat' : esc(lab.blurb || '')}</small>`,
      () => playLab(track, lab))));
}

function playLab(track, lab) {
  stopTimer();
  const P = {}; (lab.sliders || []).forEach(s => P[s.id] = s.value);
  app.innerHTML = `
    <button class="back">← Alla labb</button>
    <h2>${lab.icon || '🔬'} ${esc(lab.name)}</h2>
    <p>${lab.intro}</p>
    <canvas style="width:100%;max-width:640px;aspect-ratio:640/260;background:#fff;border:1px solid #ccc;border-radius:8px;display:block"></canvas>
    <div class="ctl"></div><div class="acts"></div><p class="small info"></p>
    <h3>Förutsäg, testa sedan</h3><div class="qz"></div><div class="nav"></div>`;
  app.querySelector('.back').onclick = () => showLabTrack(track);
  const cv = app.querySelector('canvas'), ctx = cv.getContext('2d'), W = 640, H = 260;
  cv.width = W * 2; cv.height = H * 2;
  const info = app.querySelector('.info');
  const redraw = () => { ctx.setTransform(2, 0, 0, 2, 0, 0); ctx.clearRect(0, 0, W, H); const t = lab.draw(ctx, P, W, H); info.innerHTML = typeof t === 'string' ? t : ''; };
  const ctl = app.querySelector('.ctl');
  (lab.sliders || []).forEach(s => {
    const d = document.createElement('div');
    d.innerHTML = `<label>${esc(s.label)}: <strong>${s.value}</strong><br><input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${s.value}" style="width:100%;max-width:640px"></label>`;
    d.querySelector('input').oninput = e => { P[s.id] = +e.target.value; d.querySelector('strong').textContent = e.target.value; if (lab.onSlider) lab.onSlider(P, s.id); redraw(); };
    ctl.appendChild(d);
  });
  const acts = app.querySelector('.acts');
  (lab.actions || []).forEach(a => { const b = document.createElement('button'); b.className = 'btn'; b.textContent = a.label; b.style.margin = '6px 6px 6px 0'; b.onclick = () => a.run(P, redraw); acts.appendChild(b); });
  if (lab.init) lab.init(P);
  redraw();
  const qz = app.querySelector('.qz'); let answered = 0;
  const finish = () => {
    const d = Store.getSetting('lab-done') || {}; d[track.id + '/' + lab.id] = 1; Store.setSetting('lab-done', d);
    const i = track.labs.indexOf(lab), nx = track.labs[i + 1];
    const nav = app.querySelector('.nav');
    nav.innerHTML = `<p>✅ Labbet avklarat!</p>${nx ? '<button class="btn nx">Nästa labb →</button> ' : ''}<button class="btn bk">← Alla labb</button>`;
    if (nx) nav.querySelector('.nx').onclick = () => playLab(track, nx);
    nav.querySelector('.bk').onclick = () => showLabTrack(track);
  };
  (lab.quiz || []).forEach(q => {
    const d = document.createElement('div'); d.style.marginBottom = '14px';
    d.innerHTML = `<p><strong>${q.q}</strong></p><div class="opts"></div><p class="small why"></p>`;
    q.options.forEach((o, oi) => {
      const b = document.createElement('button'); b.className = 'btn'; b.style.cssText = 'display:block;margin:4px 0;text-align:left';
      b.innerHTML = o;
      b.onclick = () => {
        d.querySelectorAll('button').forEach(x => x.disabled = true);
        b.style.outline = '3px solid ' + (oi === q.answer ? '#2a9d3f' : '#d33');
        if (oi !== q.answer) d.querySelectorAll('button')[q.answer].style.outline = '3px solid #2a9d3f';
        d.querySelector('.why').innerHTML = (oi === q.answer ? '✅ Rätt! ' : '❌ Inte riktigt. ') + q.why;
        if (++answered === lab.quiz.length) finish();
      };
      d.querySelector('.opts').appendChild(b);
    });
    qz.appendChild(d);
  });
}

(window.TRACKS ||= []);
