// Brödsmulor: på sidor djupare än ett ämne visas "🏠 Startsidan › Ämnet" bredvid tillbaka-knappen,
// så att man kan hoppa hem eller till ämnet direkt i stället för att backa ett steg i taget.
// Ämnet = det ämne man senast öppnade (showTrack), nollställs på startsidan. Ingen brödsmula om tillbaka-knappen redan leder hem.
(() => {
  const app = document.getElementById('app');
  const T = (sv, en) => { try { return localStorage.getItem('larospel-ui-lang') === 'en' ? en : sv; } catch { return sv; } };
  let lastTrack = null;
  const wrap = (name, f) => { const b = window[name]; if (typeof b === 'function') window[name] = function (...a) { f(a); return b.apply(this, a); }; };
  // Byter man till en ämnessida eller startsidan ska ingen spelklocka ticka kvar (då syns heller ingen pausknapp)
  wrap('showTrack', a => { lastTrack = a[0] || null; if (typeof stopTimer === 'function') stopTimer(); });
  wrap('showHome', () => { lastTrack = null; if (typeof stopTimer === 'function') stopTimer(); });
  window.crumbTrack = () => lastTrack;
  function add() {
    const back = app.querySelector(':scope > .back');
    if (!back || app.querySelector('.crumbs')) return;
    const bt = back.textContent.trim();
    if (/Alla ämnen|All subjects|startsidan|main page|Byt spelare/i.test(bt)) return;   // redan ett steg från start
    const tr = lastTrack;
    const h2 = (app.querySelector('h2')?.textContent || '').replace(/\s*[⏸▶] (Paus|Pause|Fortsätt|Resume)\s*$/, '').trim();
    const nav = document.createElement('nav');
    nav.className = 'crumbs';
    nav.setAttribute('aria-label', T('Var du är', 'Where you are'));
    nav.innerHTML = `<button data-c="home">🏠 ${T('Startsidan', 'Home')}</button>` +
      (tr && !bt.includes(tr.name) && !h2.startsWith(tr.icon + ' ' + tr.name) ? `<span class="sep">›</span><button data-c="track">${tr.icon} ${esc(tr.name)}</button>` : '');
    back.after(nav);
    nav.querySelector('[data-c=home]').onclick = () => { back.click(); window.showHome(); };   // back först, så att spelet städar efter sig
    nav.querySelector('[data-c=track]')?.addEventListener('click', () => { back.click(); showTrack(tr); });
  }
  new MutationObserver(add).observe(app, { childList: true });
})();
