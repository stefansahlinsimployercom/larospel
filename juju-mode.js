// Juju-läget och övningsläget.
//  • Juju-läget: den som kommer in via #/juju stannar i Juju – "tillbaka" leder till Juju-sidan i stället för startsidan,
//    och adressen fortsätter vara …/#/juju. Gäller fliken (sessionStorage) tills man trycker "Lämna Juju".
//  • Övningsläget: inget sparas (ord blir inte "kan", ingen XP, inga resultat) – så orden kommer tillbaka hur många gånger
//    som helst. Gäller hela sidan och syns som en orange knapp i menyraden så länge det är på.
// Använder Store, TRACKS, showTrack, showHome, Profiles. Laddas före links.js så att en direktlänk till #/juju får allt.
(() => {
  const en = () => { try { return localStorage.getItem('larospel-ui-lang') === 'en'; } catch { return false; } };   // i18n.js laddas senare
  const T = (sv, e) => en() ? e : sv;
  const JK = 'larospel-juju-mode';
  const jujuOn = () => { try { return sessionStorage.getItem(JK) === '1'; } catch { return false; } };
  const setJuju = v => { try { v ? sessionStorage.setItem(JK, '1') : sessionStorage.removeItem(JK); } catch {} };
  const jujuTrack = () => TRACKS.find(t => t.id === 'juju');

  // "Tillbaka till startsidan" → Juju-sidan när man är i Juju-läget
  const baseHome = window.showHome;
  window.showHome = function (...a) {
    const j = jujuTrack();
    if (jujuOn() && j && Profiles.active()) return showTrack(j);
    const r = baseHome.apply(this, a);
    // Diskret ingång till Juju längst ner på startsidan (för den som vet var den ska titta)
    if (j && !app.querySelector('.jujulink')) app.insertAdjacentHTML('beforeend', '<a class="jujulink" href="#/juju" title="Juju">🌟</a>');
    return r;
  };

  // ---- Övningsläget ----
  const practice = () => !!Store.getSetting('practiceMode');
  const baseUpd = Store.updateWords.bind(Store), baseAtt = Store.addAttempt.bind(Store);
  Store.updateWords = (pk, res) => practice() ? 0 : baseUpd(pk, res);
  Store.addAttempt = a => practice() ? undefined : baseAtt(a);

  function practiceBadge() {
    let b = document.getElementById('practicebadge');
    if (!practice()) { b?.remove(); return; }
    if (!b) {
      b = Object.assign(document.createElement('button'), { id: 'practicebadge', className: 'practicebadge' });
      b.onclick = () => { Store.setSetting('practiceMode', false); practiceBadge(); const c = document.getElementById('jpractice'); if (c) c.checked = false; };
      document.querySelector('header .hbtns')?.prepend(b);
    }
    b.textContent = T('🧪 Övningsläge – sparar inget (klicka för att stänga av)', '🧪 Practice mode – nothing is saved (click to turn off)');
  }
  window.practiceBadge = practiceBadge;

  // Juju-sidan: lägesrutor + "Lämna Juju" (anropas från juju.js)
  window.jujuModeUi = box => {
    setJuju(true);
    try { history.replaceState(history.state, '', location.pathname + location.search + '#/juju'); } catch {}
    const back = app.querySelector('.back');
    if (back) { back.textContent = T('🏠 Till startsidan', '🏠 Go to main page'); back.onclick = () => { setJuju(false); try { history.replaceState(history.state, '', location.pathname + location.search); } catch {} window.showHome(); }; }
    const p = Profiles.active();
    const div = document.createElement('div');
    div.className = 'jmodes';
    div.innerHTML = `<label class="check"><input type="checkbox" id="jpractice" ${practice() ? 'checked' : ''}> <strong>🧪 ${T('Övningsläge', 'Practice mode')}</strong> –
        ${T('sparar inget, så orden kommer tillbaka hur många gånger som helst. Stäng av för att spara vilka ord du kan.', 'saves nothing, so the words come back as many times as you like. Turn off to save which words you know.')}</label>
      <span class="small">${practice() ? '🧪 ' + T('Just nu: <b>övningsläge</b> – inget sparas.', 'Right now: <b>practice mode</b> – nothing is saved.')
        : '💾 ' + T(`Just nu: <b>sparar</b> för spelaren <b>${p ? p.name : ''}</b>. Ett ord räknas som "kan" när du svarat rätt, och "Träna bara ord jag inte kan" hoppar då över det.`,
          `Right now: <b>saving</b> for player <b>${p ? p.name : ''}</b>. A word counts as known once you answer it right, and "Only practise words I don't know" then skips it.`)}</span>`;
    div.insertAdjacentHTML('beforeend', `<label class="check"><input type="checkbox" id="jinf" ${Store.getSetting('infinite') ? 'checked' : ''}> <strong>♾️ ${T('Ingen tidsgräns', 'No time limit')}</strong> –
        ${T('quizen tar inte slut när tiden går ut; klockan räknar uppåt tills du hittat allt eller ger upp. Gäller alla ordquiz.', 'quizzes do not end when time runs out; the clock counts up until you find everything or give up. Applies to all word quizzes.')}</label>
      ${typeof talkSupported === 'function' && talkSupported() ? `<span class="small">🎤 ${T('Tips: tryck <b>🎤 Prata</b> i ett quiz och säg orden högt i stället för att skriva.', 'Tip: press <b>🎤 Talk</b> in a quiz and say the words out loud instead of typing.')}</span>` : ''}`);
    box.appendChild(div);
    div.querySelector('#jinf').onchange = e => Store.setSetting('infinite', e.target.checked);
    div.querySelector('#jpractice').onchange = e => { Store.setSetting('practiceMode', e.target.checked); practiceBadge(); showTrack(jujuTrack()); };
  };

  // Visa märket direkt och efter spelarbyte
  practiceBadge();
  const baseProf = window.showProfiles;
  if (typeof baseProf === 'function') window.showProfiles = function (...a) { const r = baseProf.apply(this, a); practiceBadge(); return r; };
})();
