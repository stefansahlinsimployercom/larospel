// Mekanik, runda 12: utförligare förklaring + en enkel skiss för varje enkel maskin (ⓘ i listan och i facit),
// "var sitter den?" för varje sak (at: { princip: 'delen' }) och fler vardagssaker. Laddas efter quizzes/mekanik.js.
(() => {
  const T = (window.TRACKS || []).find(t => t.id === 'mekanik'); if (!T) return;
  const S = inner => `<svg viewBox="0 0 160 90" class="mekfig" xmlns="http://www.w3.org/2000/svg"><defs><marker id="mkar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#e4572e"/></marker></defs><g fill="none" stroke="#333" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
  const A = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e4572e" stroke-width="3" marker-end="url(#mkar)"/>`;
  const L = (x, y, t) => `<text x="${x}" y="${y}" fill="#333" stroke="none" font-size="10" font-family="sans-serif">${t}</text>`;
  const INFO = {
    havstang: {
      svg: S(`<line x1="10" y1="52" x2="150" y2="40"/><path d="M50 49 L42 66 L58 66 Z" fill="#ccc"/><rect x="14" y="36" width="18" height="14" fill="#9cc3e6"/>${A(140, 14, 140, 36)}${L(4, 74, 'last, kort arm')}${L(40, 86, 'stödpunkt')}${L(84, 12, 'liten kraft')}${L(96, 62, 'lång arm')}`),
      more: 'En hävstång är en stång som vrids kring en stödpunkt. Kraft × armlängd är lika på båda sidor: är din arm fem gånger längre än lastens behöver du bara en femtedel av kraften – men du får röra handen fem gånger så långt. Tre sorter: stödpunkten i mitten (gungbräda, sax), lasten i mitten (skottkärra, nötknäppare) eller kraften i mitten (pincett, din underarm – den ger fart i stället för kraft).',
      ex: 'Gungbräda, sax, kofot, nötknäppare, pincett, flasköppnare, din arm',
    },
    hjul: {
      svg: S(`<circle cx="70" cy="45" r="32"/><circle cx="70" cy="45" r="8" fill="#ccc"/><line x1="70" y1="45" x2="70" y2="13"/>${A(78, 13, 112, 13)}<line x1="62" y1="45" x2="62" y2="82"/><rect x="54" y="78" width="16" height="10" fill="#9cc3e6"/>${L(104, 30, 'stort hjul:')}${L(104, 42, 'liten kraft')}${L(80, 70, 'axel: stor kraft')}`),
      more: 'Ett stort hjul fast på en tunn axel – de vrids tillsammans. Vrider du ytterkanten av hjulet (lång väg) blir kraften på axeln stor. Åt andra hållet: driver man axeln går hjulets kant mycket fortare (cykelns bakhjul, vattenhjul). En ratt, en dörrvred och en skruvmejsel är alla hjul och axel – även om "hjulet" inte är runt.',
      ex: 'Ratt, dörrvred, skruvmejsel, vev, kranhandtag, cykelns pedaler och drev',
    },
    block: {
      svg: S(`<line x1="20" y1="8" x2="140" y2="8"/><circle cx="60" cy="24" r="12"/><line x1="60" y1="8" x2="60" y2="12"/><circle cx="60" cy="58" r="12"/><line x1="48" y1="24" x2="48" y2="58"/><line x1="72" y1="24" x2="72" y2="58"/><line x1="48" y1="24" x2="48" y2="8"/><rect x="52" y="74" width="16" height="12" fill="#9cc3e6"/><line x1="60" y1="70" x2="60" y2="74"/><line x1="72" y1="24" x2="104" y2="50"/>${A(104, 50, 114, 58)}${L(96, 34, 'dra 2 m')}${L(84, 76, 'lasten: 1 m upp')}${L(84, 87, 'halva kraften')}`),
      more: 'Ett rep över en trissa (ett block). Ett fast block byter bara riktning – du drar nedåt och lasten går uppåt, med samma kraft. Med ett rörligt block bärs lasten av två repdelar, så du behöver halva kraften men drar dubbelt så långt. En talja med många trissor (byggkranar, segelbåtar) kan dela lasten på 4, 6 eller fler repdelar.',
      ex: 'Flaggstång, persienner, byggkran, hiss, segelbåtens skot, gym-maskiner',
    },
    lutande: {
      svg: S(`<path d="M10 80 L150 80 L150 20 Z"/><rect x="-10" y="-16" width="20" height="16" fill="#9cc3e6" transform="translate(88 46.6) rotate(-23.2)"/>${A(30, 64, 62, 50)}${L(14, 54, 'lång väg')}${L(124, 52, 'liten')}${L(124, 62, 'höjd')}`),
      more: 'En ramp. För att lyfta något en meter rakt upp krävs hela tyngden. Rullar eller skjuter du det uppför en 5 meter lång ramp behövs bara ungefär en femtedel av kraften – men på fem gånger så lång väg. Arbetet (kraft × väg) blir detsamma, bara fördelat. Serpentinvägar och trappor är lutande plan.',
      ex: 'Rullstolsramp, lastbrygga, serpentinväg, trappa, rutschkana',
    },
    kil: {
      svg: S(`<rect x="20" y="50" width="120" height="30" fill="#e8d3b0"/><path d="M68 10 L92 10 L80 62 Z" fill="#ccc"/>${A(80, 2, 80, 12)}${A(70, 58, 50, 58)}${A(90, 58, 110, 58)}${L(96, 18, 'slag nedåt')}${L(14, 44, 'isär')}${L(120, 44, 'isär')}`),
      more: 'Två lutande plan rygg mot rygg. När kilen drivs in omvandlas kraften framåt till stora krafter åt sidorna som trycker isär eller klyver. Ju smalare och längre kilen är, desto större sidokraft – därför är en vass kniv lättare att skära med. Kilen är också det som håller fast: en dörrstopp och en spik fungerar som kilar.',
      ex: 'Kniv, yxa, mejsel, dörrstopp, spik, tänder, plogens bill',
    },
    skruv: {
      svg: S(`<rect x="62" y="10" width="36" height="70" fill="#eee"/><path d="M62 18 L98 26 M62 30 L98 38 M62 42 L98 50 M62 54 L98 62 M62 66 L98 74"/><path d="M40 10 Q80 -4 120 10" stroke="#e4572e"/>${A(110, 6, 120, 10)}${L(4, 40, 'ett varv =')}${L(4, 52, 'en gänga')}${L(4, 64, 'framåt')}${L(104, 46, 'lutande plan')}${L(104, 58, 'lindat runt')}`),
      more: 'Ett lutande plan som är lindat runt en axel – gängorna. Ett helt varv flyttar skruven bara en gänga framåt, så en liten vridkraft blir en stor tryck- eller dragkraft. Därför kan en domkraft lyfta en bil och ett skruvlock sitta så hårt. Kombineras ofta med hjul och axel (skruvmejsel, ratt på en domkraft).',
      ex: 'Skruv och bult, skruvlock, korkskruv, domkraft, skruvstycke, köttkvarn, glödlampssockel',
    },
  };
  Object.entries(INFO).forEach(([k, v]) => { if (T.tags[k]) Object.assign(T.tags[k], v); });
  // tagger.js visar ⓘ med denna text vid varje princip och extra(it) i facit
  T.tagInfo = t => `${t.svg || ''}<p>${esc(t.more || t.desc)}</p>${t.ex ? `<p class="small"><strong>Exempel:</strong> ${esc(t.ex)}</p>` : ''}`;
  T.extra = it => (it.at ? `<br>${it.tags.map(t => `📍 <strong>${esc(T.tags[t].n)}:</strong> ${esc(it.at[t] || '')}`).join('<br>')}` : '')
    + `<br><span class="small">Läs mer: ${it.tags.map(t => `${T.tags[t].icon} ${esc(T.tags[t].n)} ${infoBtn(`${T.tags[t].icon} ${T.tags[t].n}`, T.tagInfo(T.tags[t]))}`).join(' · ')}</span>`;

  // Var sitter principerna på sakerna?
  const AT = {
    sax: { havstang: 'skänklarna kring skruven i mitten', kil: 'de vassa eggarna' },
    notknappare: { havstang: 'armarna – stödpunkt i gångjärnet, nöten nära' },
    kofot: { havstang: 'hela stången – kanten den vilar på är stödpunkten', kil: 'den platta, kluvna spetsen' },
    yxa: { kil: 'bladet', havstang: 'skaftet' },
    kniv: { kil: 'eggen' },
    korkskruv: { skruv: 'spiralen', havstang: 'vingarna', hjul: 'kugghjulet i mitten' },
    cykel: { hjul: 'hjulen, vevpartiet och drevet', havstang: 'pedalvevarna och bromshandtagen' },
    skottkarra: { hjul: 'hjulet', havstang: 'handtagen – hjulet är stödpunkten, lasten i mitten' },
    domkraft: { skruv: 'den gängade stången', hjul: 'veven' },
    brunn: { hjul: 'veven och valsen som repet lindas på' },
    skruvlock: { skruv: 'gängorna på burken och locket' },
    gungbrada: { havstang: 'brädan över bocken i mitten' },
    spik: { kil: 'spetsen' },
    trappa: { lutande: 'hela trappan' },
  };
  T.items.forEach(it => { if (AT[it.id] && !it.at) it.at = AT[it.id]; });

  const I = (id, n, e, tags, why, at) => ({ id, n, e, tags, why, at });
  T.items.push(
    I('flaskoppnare', 'Kapsylöppnare', '🍾', ['havstang'], 'Kanten mot kapsylens topp är stödpunkt – en kort lyft vid kapsylkanten blir stor kraft.', { havstang: 'hela öppnaren – stödpunkt på kapsylens ovansida' }),
    I('dorrstopp', 'Dörrstopp', '🚪', ['kil'], 'En kil som pressas in under dörren – kraften från dörren trycker kilen hårdare mot golvet.', { kil: 'hela stoppet' }),
    I('kottkvarn', 'Köttkvarn', '🥩', ['skruv', 'hjul', 'kil'], 'En skruv matar fram köttet, veven är hjul och axel och knivarna är kilar.', { skruv: 'matarskruven inuti', hjul: 'veven', kil: 'knivarna vid hålskivan' }),
    I('skidlift', 'Skidlift', '🎿', ['hjul', 'lutande'], 'Vajern drivs runt stora hjul i dalstationen och bergstationen, och backen du åker upp är ett lutande plan.', { hjul: 'de stora drivhjulen', lutande: 'backen' }),
  );
})();

