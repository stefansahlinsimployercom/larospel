// 👋 Välkomstruta för den som är ny (inga spelade rundor än): kort förklaring och en knapp som startar en första runda direkt.
// Försvinner när man stänger den eller har spelat. Laddas före privat.js. Använder Store, Profiles, openRoute, app.
(() => {
  const base = window.showHome;
  window.showHome = function () {
    const r = base.apply(this, arguments);
    try {
      if (!Profiles.active() || Store.getSetting('welcomed') || (Store.load().attempts || []).length || app.querySelector('#welcome')) return r;
      const box = Object.assign(document.createElement('div'), { id: 'welcome', className: 'welcomebox' });
      box.innerHTML = `<h3>👋 Välkommen till Lärospel!</h3><p>Korta spel där du lär dig mycket om många ämnen – historia, språk, natur, teknik, kultur och mer. Du behöver ingen inloggning, och du väljer själv vad och hur länge.</p>
        <p><button class="btn" id="wgo">🎯 Prova en runda direkt</button> <button class="link" id="wno">Jag tittar själv</button></p>`;
      const first = app.firstElementChild; app.insertBefore(box, first);
      const done = () => Store.setSetting('welcomed', true);
      box.querySelector('#wno').onclick = () => { done(); box.remove(); };
      box.querySelector('#wgo').onclick = () => { done(); openRoute('zoologi/grupper'); };
    } catch (e) { console.warn('welcome', e); }
    return r;
  };
})();
