// Startsidan: sortera, filtrera och bläddra bland ämnena (kortens data-tid sätts i showHome).
// Val sparas i localStorage så att de finns kvar när man går tillbaka.
(() => {
  const AREAS = [
    ['sprak', '🗣️ Språk', ['sprak', 'sprakskillnader', 'grammatik', 'grannsprak', 'meningar', 'lanord', 'falskavanner']],
    ['natur', '🔬 Natur och vetenskap', ['geologi', 'havet', 'mikrobio', 'fylab', 'zoologi', 'biologi', 'zoobilder', 'kroppen', 'kemi', 'kememer', 'kemihist', 'periodiska', 'kemilab', 'celler', 'fysik', 'fysikomr', 'fysiklagar', 'sienheter', 'sihist', 'fysikvagor', 'fysiktermo', 'fysikkarn', 'fysikrel', 'kvant', 'kvantlab', 'mekanik', 'mekanismlab', 'mekanismer', 'hurvetvi', 'flygplan', 'meteorologi', 'vaderbilder', 'natur-knep', 'natur-rekord', 'kropp-hl', 'psykologi', 'halsa', 'genetik', 'ekologi']],
    ['matte', '🧮 Matte och logik', ['matte', 'mattelogik', 'geometri', 'matlab', 'mattemer', 'algolab', 'statistik', 'vardagsmatte', 'kalender', 'spelteori', 'algoritmer', 'felsokning', 'uppskatta', 'hogrelagre', 'minne']],
    ['samhalle', '🌍 Historia, samhälle och geografi', ['varldsorg', 'ekolab', 'tidsjamforelse', 'demokrati', 'krigshist', 'kvinnohist', 'arkeologi', 'svenskhist', 'efterkrig', 'katastrofer', 'ekonomitid', 'privatekonomi', 'juridik', 'historia-hl', 'historia', 'landerhist', 'omradehist', 'vetupp', 'ogonblick', 'vadvisste', 'histsort', 'samhalle', 'ekonomi', 'geografi', 'vapen', 'konturer', 'bluff', 'landnamn', 'storstader', 'koordinater', 'koordinater-platser', 'svenskkanon', 'svenskpolitik', 'jordklotet']],
    ['astro', '🔭 Astronomi', ['astronomi', 'rymdfard', 'stjarnliv', 'rymdskala', 'rymduppskatta']],
    ['vardag', '🛠️ Vardag, teknik och skapande', ['fulknep', 'matlagning', 'bygg', 'kedjor', 'rita']],
    ['teknik', '⚡ Elektronik och teknik', ['natverk', 'elektronik', 'krypto', 'elab', 'hurfunkar', 'energi', 'datorerai', 'binarlab', 'binarsort', 'binarquiz', 'aimodeller', 'aihist', 'ailab', 'webb']],
    ['kultur', '🎭 Kultur', ['kulturepoker', 'vilketverk', 'seder', 'religioner', 'filosofi', 'kultur-hl', 'kultur', 'kulturtid', 'berattelser', 'bilder', 'mytologi', 'arketyper', 'filmmyter', 'filosofitid', 'spelhist', 'personer']],
    ['ovrigt', '🥂 Övrigt', ['skamt', 'smalltalk', 'promptlab', 'nivamatare']],
  ];
  // Underämnen: barn → huvudämne. I läget "Grupperat" visas bara huvudämnena, med underämnena listade på kortet.
  const PARENT = { grammatik: 'sprak', grannsprak: 'sprak', meningar: 'sprak', kroppen: 'biologi', celler: 'biologi', zoologi: 'biologi',
    kalender: 'matte', bygg: 'ekonomi', kedjor: 'ekonomi', vardagsmatte: 'matte', konturer: 'geografi', mekanik: 'fysik', mekanismlab: 'fysik', mekanismer: 'fysik', flygplan: 'fysik',
    kulturtid: 'kultur', berattelser: 'kultur', bilder: 'kultur',
    ogonblick: 'historia', histsort: 'historia', vapen: 'geografi', landnamn: 'geografi', storstader: 'geografi', koordinater: 'geografi', 'koordinater-platser': 'geografi', svenskkanon: 'samhalle', svenskpolitik: 'historia', jordklotet: 'geografi', stjarnliv: 'astronomi', rymdskala: 'astronomi', rymduppskatta: 'astronomi',
    genetik: 'biologi', ekologi: 'biologi', halsa: 'biologi', 'kropp-hl': 'biologi', meteorologi: 'fysik',
    elab: 'elektronik', webb: 'datorerai', algolab: 'algoritmer', statistik: 'matte',
    religioner: 'kultur', filosofi: 'kultur', mytologi: 'kultur', seder: 'kultur', 'kultur-hl': 'kultur',
    privatekonomi: 'ekonomi', ekonomitid: 'ekonomi', 'historia-hl': 'historia', vadvisste: 'historia', juridik: 'samhalle',
    lanord: 'sprak', falskavanner: 'sprak',
    geometri: 'matte', fylab: 'fysik', varldsorg: 'geografi', sprakskillnader: 'sprak',
    landerhist: 'historia', omradehist: 'historia', vetupp: 'historia', vaderbilder: 'fysik', arketyper: 'kultur', filmmyter: 'kultur', matlab: 'matte', personer: 'historia', binarlab: 'datorerai', binarsort: 'datorerai', binarquiz: 'datorerai', sienheter: 'fysik', sihist: 'fysik', zoobilder: 'zoologi', arkeologi: 'historia', aimodeller: 'datorerai', aihist: 'datorerai', ailab: 'datorerai', periodiska: 'kemi', kemilab: 'kemi', ekolab: 'privatekonomi', tidsjamforelse: 'historia', mikrobio: 'biologi', rymdfard: 'astronomi', mattelogik: 'matte', kulturepoker: 'kultur', krigshist: 'historia', kvinnohist: 'historia', svenskhist: 'historia', vilketverk: 'personer', efterkrig: 'historia', katastrofer: 'historia', fysiktermo: 'fysik', fysikkarn: 'fysik', fysikrel: 'fysik', kememer: 'kemi', kemihist: 'historia', fysikomr: 'fysik', fysiklagar: 'fysik', fysikvagor: 'fysik', kvant: 'fysik', kvantlab: 'fysik', spelhist: 'historia', mattemer: 'matte', filosofitid: 'filosofi' };
  // Informationsspår: mer att läsa och lära sig än att gissa – markeras med 📖
  const INFO = ['sihist', 'arkeologi', 'aihist', 'krigshist', 'kvinnohist', 'svenskhist', 'efterkrig', 'katastrofer', 'spelhist', 'kemihist', 'omradehist', 'landerhist', 'vetupp', 'filosofitid', 'historia-hl', 'kultur-hl', 'kropp-hl', 'ekonomitid', 'kulturtid', 'svenskpolitik', 'religioner', 'filosofi'];
  window.INFO_TRACKS = INFO;
  window.TRACK_PARENT = PARENT;
  window.TRACK_AREAS = AREAS;

  // 🧭 Omplacering (v159): AI samlad i eget huvudämne, datavetenskap under Datorer, spel och verktyg för sig, max två nivåer.
  // Görs här (efter grundlistorna) så att varje ändring syns på ett ställe; sparade val i "Ordna ämnen" gäller fortfarande ovanpå.
  const moveArea = (id, to) => { AREAS.forEach(a => { const i = a[2].indexOf(id); if (i >= 0) a[2].splice(i, 1); }); AREAS.find(a => a[0] === to)[2].push(id); };
  const setPar = (id, p) => { if (p) PARENT[id] = p; else delete PARENT[id]; };
  AREAS.find(a => a[0] === 'ovrigt')[1] = '🎮 Spel och verktyg';
  ['ai'].forEach(id => moveArea(id, 'teknik'));
  ['algoritmer', 'algolab'].forEach(id => moveArea(id, 'teknik'));
  moveArea('minne', 'vardag');
  ['hogrelagre', 'bluff'].forEach(id => moveArea(id, 'ovrigt'));
  moveArea('svenskkanon', 'kultur');
  ['personer', 'spelhist'].forEach(id => moveArea(id, 'samhalle'));
  // AI: underämnen under AI och maskininlärning (AI-historia hör till AI, Promptlabbet är också kvar bland verktygen överst)
  ['aimodeller', 'aihist', 'ailab', 'promptlab'].forEach(id => setPar(id, 'ai'));
  // Datorer: webb, binärt, nätverk och algoritmer
  setPar('algoritmer', 'datorerai'); setPar('algolab', 'datorerai'); setPar('natverk', 'datorerai');
  // Kedjor och Bygg är interaktiva spel, inte ekonomi
  setPar('kedjor', ''); setPar('bygg', '');
  // Svensk kanon är kultur; Demokrati hör till Samhälle
  setPar('svenskkanon', 'kultur'); setPar('demokrati', 'samhalle');
  // Platta ut: högst två nivåer
  setPar('ekolab', 'ekonomi');
  setPar('zoologi', ''); setPar('zoobilder', 'zoologi');
  setPar('filosofi', ''); setPar('filosofitid', 'filosofi');
  setPar('vilketverk', 'kultur');
  // Historia av X ligger under X
  setPar('kemihist', 'kemi');
  moveArea('material', 'natur'); setPar('material', 'kemi'); moveArea('matval', 'natur'); setPar('matval', 'kemi');
  moveArea('nationalepos', 'kultur'); setPar('nationalepos', 'kultur');
  // v181: Högre eller lägre i fler områden
  moveArea('teknik-hl', 'teknik'); moveArea('mat-hl', 'vardag'); moveArea('sport-hl', 'vardag'); moveArea('fysik-hl', 'natur'); setPar('fysik-hl', 'fysik'); moveArea('ekonomi-hl', 'samhalle'); moveArea('musik-hl', 'kultur');
  // v162: nya ämnen
  moveArea('multiklick', 'ovrigt'); moveArea('aialgo', 'teknik'); moveArea('aialgosort', 'teknik'); setPar('aialgo', 'ai'); setPar('aialgosort', 'ai');
  moveArea('uppf21', 'teknik'); moveArea('uppf21sort', 'teknik'); setPar('uppf21sort', 'uppf21');
  moveArea('devval', 'teknik');
  // v174: tre spår för webbutveckling (systemdesign, kodarkitektur, drift och grunder) + länder i siffror
  ['systemdesign', 'kodarkitektur', 'drift'].forEach(id => moveArea(id, 'teknik'));
  moveArea('geo-siffror', 'samhalle'); setPar('geo-siffror', 'geografi');
  moveArea('fyllirutor', 'sprak'); moveArea('kannigen', 'sprak'); moveArea('karnan', 'kultur');
  moveArea('historiska-namn', 'samhalle'); setPar('historiska-namn', 'geografi');
  moveArea('grannar', 'samhalle'); setPar('grannar', 'geografi');
  moveArea('bang8020', 'vardag'); moveArea('lokalord', 'sprak'); setPar('lokalord', 'sprak');
  moveArea('etymologi', 'sprak'); moveArea('kulturbredd', 'kultur'); setPar('kulturbredd', 'kultur');
  const T = id => (window.TRACKS || []).find(x => x.id === id);
  const kids = id => Object.keys(PARENT).filter(k => PARENT[k] === id && T(k));
  const areaOf = id => (AREAS.find(a => a[2].includes(id)) || AREAS[AREAS.length - 1])[0];
  const PER = 12;
  const get = (k, d) => { try { return localStorage.getItem('home-' + k) || d; } catch { return d; } };
  const set = (k, v) => { try { localStorage.setItem('home-' + k, v); } catch {} };
  let page = 0;

  // ✨ Nytt: vilka ämnen som tillkommit eller vuxit, och i vilken version (höj v när du lägger till mer). Visas tills spelaren trycker Dölj.
  const NYTT = [
    { id: 'teknik-hl', v: 181, txt: 'Högre eller lägre i fler områden: teknik, mat, sport, fysik, ekonomi och musik' },
    { id: 'natur-rekord', v: 181, txt: 'Rekord i naturen: fler saker och nya kategorier (vikt, höjd, väder m.m.)' },
    { id: 'material', v: 177, txt: 'Material: sortera efter familj, egenskap och bindning (kemi) + Vilket material? Avvägningar' },
    { id: 'grannsprak', v: 191, txt: 'Träna bara orden som skiljer sig: välj svenska → danska (eller norska) och Ord som skiljer sig → Bara helt olika ord. Fungerar för alla språkpar under Språk.' },
    { id: 'bang8020', v: 185, txt: 'Mest nytta per minut (80/20): 14 sorteringsspel med det som ger mest i vardagen' },
    { id: 'sprakskillnader', v: 185, txt: 'Språken emellan: nordiska och romanska språk – ord som bara finns i ett språk' },
    { id: 'uppskatta', v: 185, txt: 'Uppskatta!: Matteknep och tumregler – capture–recapture, 72-regeln, födelsedagsparadoxen m.fl.' },
    { id: 'grannsprak', v: 185, txt: 'Grannspråk: ca 200 nya ord som skiljer mellan svenska, danska och norska' },
    { id: 'grannar', v: 183, txt: 'Gränsar till: ange alla grannländer till ett land – 156 länder, skriv eller klicka' },
    { id: 'koordinater', v: 183, txt: 'Koordinatspelen syns nu under Geografi även via länk, och visar hur många städer/platser de slumpar ur' },
    { id: 'nationalepos', v: 177, txt: 'Nationalepos: vilket land, vilket epos, vilken hjälte' },
    { id: 'namnquiz', v: 177, txt: 'Träna bara det jag inte kan finns nu även i namnquizzarna' },
    { id: 'karnan', v: 176, txt: 'Kärnan: vad är något egentligen när kultur och utseende skalas bort? Med egen prompt för fler' },
    { id: 'kannigen', v: 175, txt: 'Känn igen språket och skriften: textprov, översättning och ledtrådar' },
    { id: 'historiska-namn', v: 175, txt: 'Historiska namn: Tenochtitlan, Konstantinopel, Siam … vad heter det nu?' },
    { id: 'systemdesign', v: 174, txt: 'Systemdesign: varje låda i diagrammet finns för att något gick sönder' },
    { id: 'kodarkitektur', v: 174, txt: 'Kodarkitektur: kodlukter, principer, mönster och arkitekturstilar' },
    { id: 'drift', v: 174, txt: 'Drift och grunder: driftsättning, databaser och tester' },
    { id: 'geo-siffror', v: 174, txt: 'Högre eller lägre: alla länders yta och befolkning, även territorier' },
    { id: 'fulknep', v: 174, txt: 'Nytt fulknep: ideal mot nidbild (och andra orättvisa jämförelser)' },
    { id: 'fyllirutor', v: 173, txt: 'Fyll i rutorna + stavningstolerans (snäll och mycket snäll) i skrivlistorna' },
    { id: 'devval', v: 169, txt: 'Vilket verktyg? Avvägningar för utvecklare och intervjuer' },
    { id: 'multiklick', v: 162, txt: 'Sporcle-stil: klicka många saker till rätt kategori på en gång' },
    { id: 'aialgo', v: 162, txt: 'Algoritmerna bakom dagens AI, med kopplingar' },
    { id: 'uppf21', v: 162, txt: 'Uppfinningarna som format 2000-, 2010- och 2020-talen' },
    { id: 'etymologi', v: 162, txt: 'Ord med spännande bakgrund' },
    { id: 'kulturbredd', v: 162, txt: 'Musik, dans, scen, serier och mer' },
    { id: 'binarlab', v: 157, txt: '6 labb: bitar, bitoperatorer, grindar, adderare' },
    { id: 'binarsort', v: 157, txt: 'Läs och sortera bitoperatorer och kretsar' },
    { id: 'binarquiz', v: 157, txt: 'Räkna binärt och hex, 144 frågor' },
    { id: 'ai', v: 159, txt: 'All AI på ett ställe: begrepp, modeller, historia och labb' },
    { id: 'aimodeller', v: 157, txt: '+20 set: tidsserier, regression, rekommendation m.m.' },
    { id: 'datorerai', v: 159, txt: 'Nu även algoritmer och nätverk' },
    { id: 'hogrelagre', v: 188, txt: '38 nya kategorier: natur, människa och teknik, geografi och rymd' },
    { id: 'rita', v: 188, txt: '50 nya motiv: grimaser och minspel, fordon, vardagssaker och natur' },
    { id: 'historia', v: 188, txt: '190 nya händelser, från antiken till vår tid' },
    { id: 'zoobilder', v: 156, txt: 'Känn igen 496 djur på bild' },
    { id: 'sienheter', v: 156, txt: 'SI-enheterna och hur de hänger ihop' },
    { id: 'sihist', v: 156, txt: 'Måttens historia' },
    { id: 'svenskkanon', v: 156, txt: 'Den officiella kulturkanonen' },
    { id: 'hogrelagre', v: 156, txt: 'Fler kategorier, byggda på spelets egen data' },
    { id: 'arkeologi', v: 154, txt: '100 fynd på karta och tidslinje' },
    { id: 'ailab', v: 154, txt: '5 labb om hur AI lär sig' },
  ];
  const curV = () => (window.LAROSPEL_VERSION && window.LAROSPEL_VERSION.n) || 0;
  const seenV = () => { const s = parseInt(get('seenv', ''), 10); return Number.isFinite(s) ? s : curV() - 4; };
  const newOf = () => NYTT.filter(n => n.v > seenV() && T(n.id));
  const isNew = id => newOf().some(n => n.id === id);

  function stats() {
    const d = Store.load(), plays = {}, last = {}, known = {};
    (d.attempts || []).forEach(a => { const id = String(a.quiz || '').split('/')[0]; plays[id] = (plays[id] || 0) + 1; if (!last[id] || a.at > last[id]) last[id] = a.at; });
    Object.entries(d.known || {}).forEach(([pk, o]) => { const id = pk.split('/')[0]; known[id] = (known[id] || 0) + Object.values(o).filter(v => v >= KNOWN_AT).length; });
    return { plays, last, known };
  }

  function enhance() {
    const main = app.querySelector('.tracks'); if (!main || app.querySelector('#hometools')) return;
    // 🧰 Metaämnen (verktyg som mäter eller använder din kunskap) ligger för sig, som Min kunskapskarta
    const META = ['promptlab', 'nivamatare'];
    if (!app.querySelector('#kmmeta')) {
      const mc = META.map(id => app.querySelector('.tracks .card[data-tid="' + id + '"]')).filter(Boolean);
      if (mc.length) {
        const row = document.createElement('div'); row.id = 'kmmeta'; row.className = 'kmmeta';
        mc.forEach(c => {
          const t = T(c.dataset.tid), b = document.createElement('div'); b.className = 'kmentry kmmini'; b.setAttribute('role', 'button'); b.tabIndex = 0;
          b.innerHTML = '<div class="kmicon">' + t.icon + '</div><div><strong>' + esc(t.name) + '</strong><br><span class="small">' + esc(t.home || '') + '</span></div>';
          b.onclick = () => showTrack(t); b.onkeydown = e => { if (e.key === 'Enter') showTrack(t); };
          row.appendChild(b); c.remove();
        });
        const km = app.querySelector('#kmentry'); (km || main).insertAdjacentElement(km ? 'afterend' : 'beforebegin', row);
      }
    }
    const cards = [...app.querySelectorAll('.tracks .card[data-tid]')];
    if (cards.length < 8) return;
    const order = new Map(cards.map((c, i) => [c, i]));
    // Allt i ett rutnät – Övrigt finns kvar som område i filtret
    const ov = app.querySelector('#ovrigt');
    if (ov) { ov.previousElementSibling?.remove(); ov.remove(); }
    cards.forEach(c => main.appendChild(c));
    main.insertAdjacentHTML('beforebegin', `<div id="hometools" class="hometools">
      <input type="search" id="htq" placeholder="🔎 Sök ämne …" value="${esc(get('q', ''))}">
      <select id="htsort" title="Sortera ämnena">
        <option value="std">Sortera: standard</option><option value="az">A–Ö</option><option value="area">Efter område</option>
        <option value="recent">Senast spelade</option><option value="plays">Mest spelade</option><option value="known">Kan mest</option><option value="least">Kan minst – nytt för mig</option>
      </select>
      <select id="htgroup" title="Visa underämnen för sig eller under sitt huvudämne">
        <option value="">Visa: alla ämnen</option><option value="1">Visa: grupperat (underämnen under huvudämnet)</option>
      </select>
      <div class="htareas"><button data-a="" class="htchip">Alla</button>${AREAS.map(([k, n]) => `<button data-a="${k}" class="htchip">${n}</button>`).join('')}</div></div>`);
    main.insertAdjacentHTML('afterend', '<div id="htpager" class="htpager"></div>');
    const q = app.querySelector('#htq'), so = app.querySelector('#htsort');
    so.value = get('sort', 'std');
    try { if (localStorage.getItem('home-group') === null) localStorage.setItem('home-group', '1'); } catch {}
    const gr = app.querySelector('#htgroup'); gr.value = get('group', '');
    // Underämnes-rad på huvudämnenas kort (visas i grupperat läge)
    cards.forEach(c => {
      const ks = kids(c.dataset.tid); if (!ks.length) return;
      const box = document.createElement('div'); box.className = 'htsubs';
      box.innerHTML = '📂 ' + ks.map(k => `<span class="htsub" role="link" tabindex="0" data-k="${k}">${T(k).icon} ${esc(T(k).name)}${INFO.includes(k) ? ' <span title="Informationsspår: mycket att läsa och lära">📖</span>' : ''}${isNew(k) ? ' <span class="htnew" title="Nytt sedan sist">✨</span>' : ''}</span>`).join(' ');
      box.querySelectorAll('.htsub').forEach(b => b.onclick = e => { e.stopPropagation(); showTrack(T(b.dataset.k)); });
      c.appendChild(box);
    });
    cards.forEach(c => { if (INFO.includes(c.dataset.tid)) { const s = c.querySelector('strong'); if (s) s.insertAdjacentHTML('beforeend', ' <span title="Informationsspår: mycket att läsa och lära">📖</span>'); } });
    // ✨ på kort som själva är nya eller har nya underämnen, och en rad högst upp med vad som är nytt
    try {
      const nw = newOf(), nset = new Set(nw.map(n => n.id));
      cards.forEach(c => { const id = c.dataset.tid; if (nset.has(id) || kids(id).some(k => nset.has(k))) { const s = c.querySelector('strong'); if (s) s.insertAdjacentHTML('beforeend', ' <span class="htnew" title="Nytt sedan sist">✨</span>'); } });
      if (nw.length && !app.querySelector('#htnytt')) {
        const box = document.createElement('div'); box.id = 'htnytt'; box.className = 'htnytt';
        box.innerHTML = '<div class="htnyttHead"><strong>✨ Nytt sedan sist</strong><button class="htchip" id="htnyttHide" title="Dölj tills det kommer något nytt">Dölj</button></div><div class="htnyttRow">'
          + nw.map(n => '<div class="kmentry kmmini htnyttCard" role="button" tabindex="0" data-k="' + n.id + '"><div class="kmicon">' + T(n.id).icon + '</div><div><strong>' + esc(T(n.id).name) + '</strong><br><span class="small">' + esc(n.txt) + '</span></div></div>').join('') + '</div>';
        box.querySelectorAll('.htnyttCard').forEach(b => { const go = () => showTrack(T(b.dataset.k)); b.onclick = go; b.onkeydown = e => { if (e.key === 'Enter') go(); }; });
        box.querySelector('#htnyttHide').onclick = () => { set('seenv', String(curV())); box.remove(); cards.forEach(c => c.querySelectorAll('.htnew').forEach(x => x.remove())); };
        app.querySelector('#hometools').insertAdjacentElement('beforebegin', box);
      }
    } catch (e) { console.warn('nytt', e); }
    const name = c => (c.querySelector('strong')?.textContent || '').replace(/^\S+\s/, '');
    const t = c => c.dataset.tid;
    function render() {
      const area = get('area', ''), term = q.value.trim().toLowerCase(), sort = so.value, S = stats();
      app.querySelectorAll('.htchip[data-a]').forEach(b => b.classList.toggle('on', b.dataset.a === area));
      const grouped = gr.value === '1';
      cards.forEach(c => c.classList.toggle('htgrouped', grouped));
      const list = cards.filter(c => (!grouped || term || !PARENT[t(c)]) && (!area || term.startsWith('#') || areaOf(t(c)) === area) && (!term || c.textContent.toLowerCase().includes(term)));
      const ai = c => AREAS.findIndex(x => x[0] === areaOf(t(c)));
      const cmp = {
        az: (a, b) => name(a).localeCompare(name(b), 'sv'),
        area: (a, b) => ai(a) - ai(b),
        recent: (a, b) => (S.last[t(b)] || '').localeCompare(S.last[t(a)] || ''),
        plays: (a, b) => (S.plays[t(b)] || 0) - (S.plays[t(a)] || 0),
        known: (a, b) => (S.known[t(b)] || 0) - (S.known[t(a)] || 0),
        least: (a, b) => (S.known[t(a)] || 0) - (S.known[t(b)] || 0),
      }[sort] || (() => 0);
      list.sort((a, b) => cmp(a, b) || order.get(a) - order.get(b));
      const all = get('all', '') === '1', pages = Math.max(1, Math.ceil(list.length / PER));
      page = Math.min(page, pages - 1);
      const shown = all ? list : list.slice(page * PER, page * PER + PER);
      cards.forEach(c => { c.hidden = true; });
      shown.forEach(c => { c.hidden = false; main.appendChild(c); });
      const pg = app.querySelector('#htpager');
      pg.innerHTML = `<span class="small">${list.length} av ${cards.length} ämnen</span>
        ${!all && pages > 1 ? `<button class="htchip" id="htprev" ${page ? '' : 'disabled'}>‹ Föregående</button><span class="small">Sida ${page + 1} av ${pages}</span><button class="htchip" id="htnext" ${page < pages - 1 ? '' : 'disabled'}>Nästa ›</button>` : ''}
        ${list.length > PER ? `<button class="htchip" id="htall">${all ? 'Visa sidvis' : 'Visa alla'}</button>` : ''}
        ${!list.length ? '<span class="small">Inga ämnen matchar – prova ett annat filter.</span>' : ''}`;
      pg.querySelector('#htprev')?.addEventListener('click', () => { page--; render(); });
      pg.querySelector('#htnext')?.addEventListener('click', () => { page++; render(); });
      pg.querySelector('#htall')?.addEventListener('click', () => { set('all', all ? '' : '1'); render(); });
    }
    q.oninput = () => { set('q', q.value); page = 0; render(); };
    gr.onchange = () => { set('group', gr.value); page = 0; render(); };
    so.onchange = () => { set('sort', so.value); page = 0; render(); };
    app.querySelectorAll('.htchip[data-a]').forEach(b => { b.onclick = () => { set('area', b.classList.contains('on') ? '' : b.dataset.a); page = 0; render(); }; });   // klick på det valda området igen = släpp filtret
    render();
  }

  // Ämnessidan: länkar till underämnen (på huvudämnet) och till huvudämnet (på underämnet)
  const origTrack = window.showTrack;
  if (typeof origTrack === 'function') window.showTrack = function (track) {
    const r = origTrack.apply(this, arguments);
    try {
      const h = app.querySelector('h2'), ks = track && kids(track.id), par = track && T(PARENT[track.id]);
      if (h && !app.querySelector('.subnav') && (ks.length || par)) {
        const nav = document.createElement('div'); nav.className = 'subnav';
        nav.innerHTML = (par ? `<span class="small">↑ Del av</span> <button class="htsub" data-k="${par.id}">${par.icon} ${esc(par.name)}</button>` : '')
          + (ks.length ? `<span class="small">📂 Underämnen:</span> ${ks.map(k => `<button class="htsub" data-k="${k}">${T(k).icon} ${esc(T(k).name)}</button>`).join(' ')}` : '');
        nav.querySelectorAll('.htsub').forEach(b => b.onclick = () => showTrack(T(b.dataset.k)));
        h.after(nav);
      }
    } catch (e) { console.warn('subnav', e); }
    return r;
  };

  const orig = window.showHome;
  if (typeof orig !== 'function') return;
  window.showHome = function () { const r = orig.apply(this, arguments); try { enhance(); } catch (e) { console.warn('hometools', e); } return r; };
})();
