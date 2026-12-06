// 🧬 Biologi: Livets träd blir också ett spel – "Placera djuret i trädet". Två sorteringsspel (stora grenar och däggdjurens grenar)
// med sorteringsmotorn, och en tydlig markering att själva trädet är en informationssida. Laddas efter evotree.js och sort.js.
(() => {
  const I = ([n, e, b, why]) => ({ n, e, b, why });
  const SETS = [
    { id: 'trad-grenar', name: 'Placera djuret i trädet: de stora grenarna', icon: '🌳', speed: 0.35, defTitle: 'Grenarna i Livets träd',
      desc: 'Varje djur hör hemma på en gren i Livets träd. Dra djuret till rätt gren – se upp, några är luriga!',
      baskets: [
        { id: 'brosk', name: 'Broskfiskar', icon: '🦈', def: 'Skelett av brosk i stället för ben. Den äldsta grenen här.', where: 'hajar, rockor, havsmus' },
        { id: 'ben', name: 'Benfiskar', icon: '🐟', def: 'Fiskar med skelett av ben – de flesta fiskar i världen.', where: 'lax, torsk, gädda, sjöhäst' },
        { id: 'grod', name: 'Groddjur', icon: '🐸', def: 'Lägger ägg i vatten, ungarna andas med gälar och förvandlas.', where: 'grodor, paddor, salamandrar' },
        { id: 'dagg', name: 'Däggdjur', icon: '🐘', def: 'Hår och mjölk till ungarna.', where: 'från näbbdjur till valar' },
        { id: 'fjall', name: 'Ödlor och ormar', icon: '🦎', def: 'Fjällbärande kräldjur – ormar är ödlor som tappat benen.', where: 'ödlor, ormar, kameleonter' },
        { id: 'arkel', name: 'Sköldpaddor, krokodiler och fåglar', icon: '🐊', def: 'Archelosaurier: krokodilernas närmaste släktingar är fåglarna – båda är kvar från dinosauriernas släktgren.', where: 'sköldpaddor, krokodiler, alla fåglar' },
      ],
      items: [
        ['Rocka', '🐟', 'brosk', 'Platt släkting till hajarna – också broskfisk.'],
        ['Hammarhaj', '🦈', 'brosk', 'Hajarna har inga ben i skelettet – bara brosk.'],
        ['Gädda', '🐟', 'ben', 'Vanlig rovfisk i svenska sjöar – benfisk.'],
        ['Torsk', '🐟', 'ben', 'Benfisk.'],
        ['Sjöhäst', '🐴', 'ben', 'Ser inte ut som en fisk – men är en benfisk. Hanen bär ungarna!'],
        ['Ål', '🐍', 'ben', 'Ser ut som en orm men är en fisk.'],
        ['Salamander', '🦎', 'grod', 'Ser ut som en ödla men är ett groddjur – fuktig hud utan fjäll.'],
        ['Padda', '🐸', 'grod', 'Groddjur med torrare, vårtig hud.'],
        ['Axolotl', '🦎', 'grod', 'Salamander som behåller gälarna hela livet.'],
        ['Delfin', '🐬', 'dagg', 'Andas luft och ger di – ett däggdjur, ingen fisk.'],
        ['Fladdermus', '🦇', 'dagg', 'Det enda däggdjuret som verkligen kan flyga.'],
        ['Näbbdjur', '🦆', 'dagg', 'Lägger ägg – men har päls och ger mjölk.'],
        ['Valross', '🦭', 'dagg', 'Däggdjur i havet.'],
        ['Kameleont', '🦎', 'fjall', 'Ödla som byter färg.'],
        ['Huggorm', '🐍', 'fjall', 'Sveriges enda giftorm – en ödla utan ben, släktmässigt.'],
        ['Kopparödla', '🐍', 'fjall', 'Ser ut som en orm men är en benlös ödla!'],
        ['Gecko', '🦎', 'fjall', 'Ödla som kan gå i taket.'],
        ['Havssköldpadda', '🐢', 'arkel', 'Sköldpaddorna står närmare krokodiler och fåglar än ödlor.'],
        ['Alligator', '🐊', 'arkel', 'Krokodildjur – närmare släkt med fåglar än med ödlor.'],
        ['Struts', '🪶', 'arkel', 'Fåglar är levande dinosauriers släktingar.'],
        ['Kolibri', '🐦', 'arkel', 'Världens minsta fåglar.'],
        ['Kungsörn', '🦅', 'arkel', 'Rovfågel – archelosaurie.'],
      ] },
    { id: 'trad-dagg', name: 'Placera djuret i trädet: däggdjurens grenar', icon: '🐾', speed: 0.35, defTitle: 'Däggdjurens grenar',
      desc: 'Däggdjuren delas i stora grenar som skildes åt för länge sedan – på olika kontinenter. Utseendet lurar ofta: valen är släkt med flodhästen, kaninen med oss.',
      baskets: [
        { id: 'kloak', name: 'Kloakdjur', icon: '🦆', def: 'Lägger ägg – den äldsta grenen av däggdjur.', where: 'Australien och Nya Guinea' },
        { id: 'pung', name: 'Pungdjur', icon: '🦘', def: 'Ungen föds pytteliten och växer i en pung.', where: 'Australien, Sydamerika' },
        { id: 'afro', name: 'Afrikas urgamla gren', icon: '🐘', def: 'Afrotheria – utvecklades i Afrika när den var en ö-kontinent.', where: 'elefanter, sjökor, jordsvin, klippdassar' },
        { id: 'prim', name: 'Primater och gnagare', icon: '🐒', def: 'Euarchontoglires – apor, människor, gnagare och harar är en grupp.', where: 'människa, apor, möss, ekorrar, kaniner' },
        { id: 'laura', name: 'Rovdjur, hovdjur, valar och fladdermöss', icon: '🐋', def: 'Laurasiatheria – uppstod på norra superkontinenten Laurasien.', where: 'hund, katt, häst, ko, val, fladdermus, igelkott' },
      ],
      items: [
        ['Myrpiggsvin', '🦔', 'kloak', 'Ser ut som en igelkott men lägger ägg – kloakdjur.'],
        ['Näbbdjur', '🦆', 'kloak', 'Har giftsporrar på bakbenen.'],
        ['Koala', '🐨', 'pung', 'Pungdjur – inte en björn.'],
        ['Känguru', '🦘', 'pung', 'Ungen kryper upp i pungen när den är stor som en böna.'],
        ['Opossum', '🐀', 'pung', 'Amerikas pungdjur.'],
        ['Tasmansk djävul', '😈', 'pung', 'Köttätande pungdjur.'],
        ['Afrikansk elefant', '🐘', 'afro', 'Afrotheria.'],
        ['Sjöko (dugong)', '🌊', 'afro', 'Lever i havet – men är elefantens släkting!'],
        ['Jordsvin', '🐽', 'afro', 'Afrikansk myrätare – ingen gris.'],
        ['Klippdass', '🐹', 'afro', 'Liten och lurvig – elefantens släkting.'],
        ['Schimpans', '🐒', 'prim', 'Vår närmaste släkting.'],
        ['Kanin', '🐇', 'prim', 'Hardjuren är närmare släkt med primater än med hundar och katter.'],
        ['Ekorre', '🐿️', 'prim', 'Gnagare.'],
        ['Bäver', '🦫', 'prim', 'Gnagare.'],
        ['Blåval', '🐋', 'laura', 'Valar är släkt med flodhästar – partåiga hovdjur.'],
        ['Häst', '🐎', 'laura', 'Uddatåigt hovdjur.'],
        ['Igelkott', '🦔', 'laura', 'Ser ut som myrpiggsvinet men hör hit.'],
        ['Säl', '🦭', 'laura', 'Rovdjur som anpassat sig till havet – närmast släkt med björnar och mårddjur.'],
        ['Fladdermus', '🦇', 'laura', 'Laurasiatheria.'],
        ['Isbjörn', '🐻‍❄️', 'laura', 'Rovdjur.'],
      ] },
  ].map(s => ({ ...s, items: s.items.map(I) }));
  const pseudo = bio => ({ id: bio.id, name: bio.name, icon: bio.icon, type: 'sort', sets: SETS });
  window.EVO_SORT_SETS = SETS;

  const origTrack = window.showEvoTrack;
  if (typeof origTrack === 'function') window.showEvoTrack = function (track) {
    const r = origTrack.apply(this, arguments);
    const q = app.querySelector('.quizzes'); if (!q) return r;
    const lt = [...q.querySelectorAll('.card')].find(c => /Livets träd/.test(c.textContent));
    if (lt) lt.querySelector('small').textContent = 'ℹ️ Informationssida – hela släktträdet med svenska och latinska namn';
    SETS.slice().reverse().forEach(s => {
      const m = Store.known(`${track.id}/${s.id}`), k = s.items.filter(it => (m[it.n] || 0) >= KNOWN_AT).length;
      const c = card(`<strong>${s.icon} ${esc(s.name)}</strong><small>🧩 Spel: dra djuren till rätt gren · ${k}/${s.items.length} kan du</small>`, () => playSort(pseudo(track), s, false, () => showTrack(track)));
      lt ? lt.after(c) : q.appendChild(c);
    });
    return r;
  };
  const origTree = window.showEvoTree;
  if (typeof origTree === 'function') window.showEvoTree = function (track) {
    const r = origTree.apply(this, arguments);
    const lg = app.querySelector('.legend');
    if (lg) {
      lg.insertAdjacentHTML('afterend', '<p class="rnote">ℹ️ Det här är en <strong>informationssida</strong> – inget att svara på. Vill du spela? Prova <button class="btn secondary" id="evoplay">🌳 Placera djuret i trädet</button></p>');
      app.querySelector('#evoplay').onclick = () => playSort(pseudo(track), SETS[0], false, () => showEvoTree(track));
    }
    return r;
  };
})();
