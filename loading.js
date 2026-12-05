// Laddar …: sidor som räknar mycket (kunskapskartan, resultat, kompetens …) visar först en laddningsrad
// och ett meddelande, och ritas sedan upp ett ögonblick senare – så att man ser att klicket gick fram.
// Laddas sist, så att den lindar de färdiga funktionerna (även äventyrskartan).
(() => {
  const T = (sv, en) => { try { return localStorage.getItem('larospel-ui-lang') === 'en' ? en : sv; } catch { return sv; } };
  let bar = null, msg = null;
  const show = () => {
    document.body.classList.add('isloading');
    bar = bar || Object.assign(document.createElement('div'), { className: 'loadingbar' });
    msg = msg || Object.assign(document.createElement('div'), { className: 'loadingmsg', role: 'status' });
    msg.textContent = '⏳ ' + T('Laddar …', 'Loading …');
    document.body.append(bar, msg);
  };
  const hide = () => { document.body.classList.remove('isloading'); bar?.remove(); msg?.remove(); };
  ['showKnowledgeMap', 'showResults', 'showProgress', 'showCompetence', 'showCrossMap', 'showTextKnowledge', 'showTimelineMap'].forEach(name => {
    const base = window[name];
    if (typeof base !== 'function') return;
    window[name] = function (...a) {
      show();
      // två bildrutor: först ritas laddningsraden, sedan körs det tunga
      requestAnimationFrame(() => setTimeout(() => { try { base.apply(this, a); } finally { hide(); } }, 0));
    };
  });
})();
