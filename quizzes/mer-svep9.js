// Påfyllning: Bygg (cykeln), Samhälle (fler påståenden och två nya Stålmannen-frågor i Zorbia),
// Känn igen bilden (fyra nya uppsättningar) och ordlistor på sju språk.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);

  const b = TR('bygg');
  if (b) b.builds.push({
    id: 'cykel', name: 'Cykeln', icon: '🚲', icons: true, start: 'Börja trampa',
    intro: 'En vanlig cykel från sidan (framhjulet till höger). Dra in delarna där de sitter.',
    shapes: [
      { t: 'circle', cx: 22, cy: 42, r: 14, cls: 'wheel' }, { t: 'circle', cx: 78, cy: 42, r: 14, cls: 'wheel' },
      { t: 'circle', cx: 22, cy: 42, r: 11.5, cls: 'board' }, { t: 'circle', cx: 78, cy: 42, r: 11.5, cls: 'board' },
      { t: 'line', x1: 22, y1: 31, x2: 22, y2: 53, cls: 'thin' }, { t: 'line', x1: 11, y1: 42, x2: 33, y2: 42, cls: 'thin' },
      { t: 'line', x1: 78, y1: 31, x2: 78, y2: 53, cls: 'thin' }, { t: 'line', x1: 67, y1: 42, x2: 89, y2: 42, cls: 'thin' },
      { t: 'line', x1: 22, y1: 42, x2: 45, y2: 42, cls: 'thin' }, { t: 'line', x1: 22, y1: 42, x2: 36, y2: 20, cls: 'thin' },
      { t: 'line', x1: 36, y1: 20, x2: 66, y2: 20, cls: 'thin' }, { t: 'line', x1: 45, y1: 42, x2: 36, y2: 20, cls: 'thin' },
      { t: 'line', x1: 45, y1: 42, x2: 66, y2: 20, cls: 'thin' }, { t: 'line', x1: 66, y1: 20, x2: 78, y2: 42, cls: 'thin' },
      { t: 'line', x1: 66, y1: 20, x2: 64, y2: 10, cls: 'thin' }, { t: 'line', x1: 36, y1: 20, x2: 34, y2: 13, cls: 'thin' },
      { t: 'circle', cx: 45, cy: 42, r: 4, cls: 'part' },
    ],
    slots: [
      { id: 'styre', x: 64, y: 8, n: 'Styre', e: '🎮', hint: 'Högst upp fram – här styr du framhjulet.', info: 'Styret är kopplat till framgaffeln. Ett brett styre ger mer kontroll, ett smalt mindre luftmotstånd.' },
      { id: 'sadel', x: 33, y: 10, n: 'Sadel', e: '💺', hint: 'Där du sitter, ovanför trampen.', info: 'Rätt sadelhöjd: benet är nästan rakt när pedalen är längst ner.' },
      { id: 'vev', x: 45, y: 48, n: 'Pedaler och vevparti', e: '🦶', hint: 'Mitt under ramen – här trampar du.', info: 'Vevarmarna är hävstänger: dina fötter trycker långt ut och vrider det främre kugghjulet.' },
      { id: 'kedja', x: 34, y: 46, n: 'Kedja', e: '⛓️', hint: 'Går mellan trampen och bakhjulet.', info: 'Kedjan för över kraften från det främre kugghjulet till bakhjulets kugghjul.' },
      { id: 'drev', x: 22, y: 34, n: 'Bakre kugghjul', e: '⚙️', hint: 'Sitter på bakhjulets nav.', info: 'Ett litet bakre kugghjul ger hög fart men tungt att trampa – ett stort ger lätt trampning uppför.' },
      { id: 'gaffel', x: 74, y: 30, n: 'Framgaffel', e: '🍴', hint: 'Håller framhjulet och sitter ihop med styret.', info: 'Gaffeln vrids när du svänger. Vinkeln gör att cykeln vill gå rakt fram av sig själv.' },
      { id: 'broms', x: 90, y: 30, n: 'Broms', e: '🛑', hint: 'Vid hjulet – klämmer med friktion.', info: 'Fälg- eller skivbromsar gör om rörelseenergin till värme. Framhjulsbromsen bromsar mest.' },
      { id: 'dack', x: 8, y: 42, n: 'Däck och slang', e: '🛞', hint: 'Ytterst på hjulen – luftfyllda.', info: 'Luften i slangen fjädrar och ger grepp. Rätt tryck gör cykeln lättare att trampa.' },
      { id: 'lampa', x: 72, y: 15, n: 'Framlampa', e: '💡', hint: 'Fram på cykeln, lyser framåt.', info: 'I mörker ska cykeln ha vit lampa fram och röd bak – och reflexer.' },
    ],
    decoys: [
      { n: 'Motor', e: '⚙️', why: 'En vanlig cykel drivs av dina ben – motor finns bara på elcyklar och mopeder.' },
      { n: 'Propeller', e: '🌀', why: 'Cykeln drivs via kedjan till bakhjulet, inte av en propeller.' },
    ],
    tour: [
      ['vev', 'Du trampar – vevarmarna vrider det främre kugghjulet…'],
      ['kedja', '…kedjan drar runt…'],
      ['drev', '…det bakre kugghjulet, som snurrar bakhjulet.'],
      ['dack', 'Däcken greppar mot marken och cykeln rullar framåt.'],
      ['styre', 'Du styr med styret…'],
      ['gaffel', '…som vrider framgaffeln och framhjulet.'],
      ['lampa', 'Det skymmer – framlampan tänds.'],
      ['broms', 'Vid korsningen bromsar du – rörelseenergin blir värme. 🎉'],
    ],
  });

  const s = TR('samhalle');
  if (s) {
    const fmv = s.sets && s.sets.find(x => x.id === 'fmv');
    if (fmv) fmv.items.push(...[
      ['Zorbia har 40 mil kust.', '🏖️', 'fakta', 'Kan mätas på en karta.'],
      ['Arbetslösheten i Zorbia var 6 % i fjol.', '📉', 'fakta', 'Mäts i statistiken – även om hur man mäter kan diskuteras.'],
      ['Det föds färre barn i Zorbia i år än för tio år sedan.', '👶', 'fakta', 'Kan kontrolleras i folkbokföringen.'],
      ['Zorbias kameltåg är oftare försenade på vintern.', '🐪', 'fakta', 'Kan räknas i tidtabellsstatistiken.'],
      ['Om fler jobbar hemifrån blir det mindre kö i Zorbias städer.', '🏠', 'modell', 'En rimlig förutsägelse – men det beror på hur folk beter sig.'],
      ['Gratis kollektivtrafik skulle få fler att lämna kamelen hemma.', '🚌', 'modell', 'En prognos om beteende – kan prövas, men inte bevisas i förväg.'],
      ['Höjd lön för lärare skulle locka fler att bli lärare.', '🧑‍🏫', 'modell', 'En modell om orsak och verkan – trolig, men storleken är osäker.'],
      ['Om bananodlarna får bidrag kommer bananpriset att sjunka.', '🍌', 'modell', 'En förutsägelse som bygger på antaganden om utbud och efterfrågan.'],
      ['Alla zorbier borde lära sig simma.', '🏊', 'varde', '"Borde" är en värdering – även om det finns fakta om drunkningsolyckor.'],
      ['Det är fel att ha reklam riktad till barn.', '📺', 'varde', 'En moralisk bedömning.'],
      ['Kultur är lika viktig som vägar.', '🎭', 'varde', 'En prioritering mellan värden.'],
      ['Det är bättre att bo på landet än i stan.', '🌾', 'varde', 'En personlig värdering – olika för olika människor.'],
    ].map(([n, e, b, why]) => ({ n, e, b, why })));
    (s.issues ||= []).push(
      { id: 'fyradagar', e: '📅', prop: 'Zorbia vill införa fyradagarsvecka med samma lön.', qs: [
        { ask: 'Vilket är det starkaste argumentet FÖR fyradagarsveckan?', opts: [
          { t: 'Försök i flera zorbiska företag visade att lika mycket blev gjort på kortare tid, och färre blev sjukskrivna. Utvilade människor jobbar effektivare.', q: 'bra', why: 'Stålmannen: bygger på resultat från försök och en förklaring till varför det fungerar.' },
          { t: 'Alla vill ju vara lediga mer.', q: 'meh', why: 'Sant, men säger inget om vem som ska betala.' },
          { t: 'Den som är emot vill bara att folk ska slita ihjäl sig.', q: 'bad', why: 'Halmgubbe: tillskriver motståndarna onda motiv.' } ] },
        { ask: 'Vilket är det starkaste argumentet MOT fyradagarsveckan?', opts: [
          { t: 'I många jobb – vård, bussar, butiker – måste någon vara på plats. Där blir det inte mer gjort på kortare tid, utan fler måste anställas och kostnaden stiger.', q: 'bra', why: 'Stålmannen: pekar på var försöken inte går att överföra.' },
          { t: 'Det har aldrig gjorts förut.', q: 'meh', why: '"Det har alltid varit så" – svagt i sig.' },
          { t: 'De som vill ha det är bara lata.', q: 'bad', why: 'Personangrepp i stället för argument.' } ] },
        { ask: 'Vilken fråga skulle kunna få någon att byta sida?', opts: [
          { t: 'Hur gick det i försöken för yrken där man måste vara på plats – inte bara på kontor?', q: 'bra', why: 'Rätt: svaret avgör om försöken går att lita på för hela landet.' },
          { t: 'Vilken veckodag blir ledig?', q: 'meh', why: 'En detalj, inte kärnan.' },
          { t: 'Vilka kändisar som stödjer förslaget.', q: 'bad', why: 'Kändisar avgör inte om något fungerar.' } ] },
      ] },
      { id: 'mobilforbud', e: '📵', prop: 'Zorbia vill förbjuda mobiler i skolan under hela skoldagen.', qs: [
        { ask: 'Vilket är det starkaste argumentet FÖR mobilförbudet?', opts: [
          { t: 'Elever blir lätt distraherade av notiser; när mobilerna är borta blir det lugnare på lektionerna och mer socialt på rasterna – och ingen behöver vara den enda som lägger undan sin.', q: 'bra', why: 'Stålmannen: koncentration, socialt liv och en förklaring till varför en regel behövs.' },
          { t: 'Mobiler är irriterande.', q: 'meh', why: 'En känsla, inte ett argument.' },
          { t: 'De som vill ha mobiler i skolan bryr sig inte om barnen.', q: 'bad', why: 'Halmgubbe och moralisering.' } ] },
        { ask: 'Vilket är det starkaste argumentet MOT mobilförbudet?', opts: [
          { t: 'Mobilen är ett verktyg som elever behöver lära sig använda klokt, och vissa behöver den – för hjälpmedel eller kontakt med familjen. Ett totalförbud lär inte ut självkontroll.', q: 'bra', why: 'Stålmannen: både en princip (lära sig) och konkreta behov.' },
          { t: 'Alla har ju mobil ändå.', q: 'meh', why: '"Alla gör det" – svagt.' },
          { t: 'Lärare vill bara ha makt över eleverna.', q: 'bad', why: 'Tillskriver motiv i stället för att bemöta skälen.' } ] },
        { ask: 'Vilken fråga skulle kunna få någon att byta sida?', opts: [
          { t: 'Blev det bättre resultat och mindre stress i skolor som redan provat förbud?', q: 'bra', why: 'Rätt: erfarenheter från försök kan avgöra frågan.' },
          { t: 'Vilket märke mobilerna har.', q: 'bad', why: 'Spelar ingen roll.' },
          { t: 'Hur många mobiler som finns i Zorbia.', q: 'meh', why: 'Intressant fakta, men avgör inte frågan.' } ] },
      ] },
    );
  }

  const p = TR('bilder');
  const pics = (id, name, icon, list) => p && p.sets.push({ id, name, icon, items: list.map(([n, w]) => ({ n, w })) });
  pics('daggdjur', 'Svenska däggdjur', '🦌', [['Älg', 'sv:Älg'], ['Rådjur', 'sv:Rådjur'], ['Ekorre', 'sv:Ekorre'], ['Igelkott', 'sv:Igelkott'], ['Lodjur', 'sv:Lodjur'], ['Järv', 'sv:Järv'],
    ['Grävling', 'sv:Grävling'], ['Bäver', 'sv:Bäver'], ['Utter', 'sv:Utter'], ['Skogshare', 'sv:Skogshare'], ['Rödräv', 'sv:Rödräv'], ['Vildsvin', 'sv:Vildsvin']]);
  pics('trad', 'Svenska träd', '🌳', [['Björk', 'sv:Vårtbjörk'], ['Ek', 'sv:Skogsek'], ['Gran', 'sv:Gran'], ['Tall', 'sv:Tall'], ['Lönn', 'sv:Skogslönn'], ['Asp', 'sv:Asp_(träd)'],
    ['Rönn', 'sv:Rönn'], ['Lind', 'sv:Skogslind'], ['Al', 'sv:Klibbal'], ['Sälg', 'sv:Sälg']]);
  pics('flaggor', 'Flaggor', '🏳️', [['Sverige', 'sv:Sveriges_flagga'], ['Norge', 'sv:Norges_flagga'], ['Danmark', 'sv:Danmarks_flagga'], ['Finland', 'sv:Finlands_flagga'],
    ['Island', 'sv:Islands_flagga'], ['Tyskland', 'sv:Tysklands_flagga'], ['Frankrike', 'sv:Frankrikes_flagga'], ['Italien', 'sv:Italiens_flagga'], ['Spanien', 'sv:Spaniens_flagga'],
    ['Portugal', 'sv:Portugals_flagga'], ['Brasilien', 'sv:Brasiliens_flagga'], ['Japan', 'sv:Japans_flagga'], ['Kanada', 'sv:Kanadas_flagga'], ['Storbritannien', 'sv:Storbritanniens_flagga']]);
  pics('instrument', 'Musikinstrument', '🎻', [['Fiol', 'en:Violin'], ['Cello', 'en:Cello'], ['Trumpet', 'en:Trumpet'], ['Saxofon', 'en:Saxophone'], ['Tvärflöjt', 'en:Western_concert_flute'],
    ['Harpa', 'en:Harp'], ['Dragspel', 'en:Accordion'], ['Klarinett', 'en:Clarinet'], ['Nyckelharpa', 'en:Nyckelharpa']]);

  // Ordlistor på sju språk (svenska, engelska, spanska, portugisiska, tyska, franska, italienska)
  const sp = TR('sprak');
  const L = ['sv', 'en', 'es', 'pt', 'de', 'fr', 'it'];
  const cat = (id, name, icon, txt) => sp && sp.categories.push({ id, name, icon, langs: L,
    words: txt.trim().split('\n').map(r => Object.fromEntries(r.split('=').map((x, i) => [L[i], x.trim()]))) });
  cat('yrken', 'Yrken', '👩‍🔧', `
    lärare = teacher = profesor/profesora/maestro/maestra = professor/professora = Lehrer/Lehrerin = professeur/enseignant = insegnante/professore/professoressa
    läkare = doctor = médico/médica = médico/médica = Arzt/Ärztin = médecin = medico/medica
    sjuksköterska = nurse = enfermero/enfermera = enfermeiro/enfermeira = Krankenpfleger/Krankenschwester/Pflegekraft = infirmier/infirmière = infermiere/infermiera
    polis = police officer/policeman/policewoman = policía = polícia/policial = Polizist/Polizistin = policier/policière = poliziotto/poliziotta
    kock = cook/chef = cocinero/cocinera = cozinheiro/cozinheira = Koch/Köchin = cuisinier/cuisinière = cuoco/cuoca
    bonde = farmer = agricultor/agricultora/granjero = agricultor/agricultora/fazendeiro = Bauer/Bäuerin/Landwirt = agriculteur/agricultrice/fermier = contadino/agricoltore
    snickare = carpenter = carpintero/carpintera = carpinteiro/carpinteira = Tischler/Schreiner/Zimmermann = menuisier/charpentier = falegname/carpentiere
    frisör = hairdresser = peluquero/peluquera = cabeleireiro/cabeleireira = Friseur/Friseurin = coiffeur/coiffeuse = parrucchiere/parrucchiera
    advokat = lawyer = abogado/abogada = advogado/advogada = Anwalt/Anwältin/Rechtsanwalt = avocat/avocate = avvocato/avvocata
    ingenjör = engineer = ingeniero/ingeniera = engenheiro/engenheira = Ingenieur/Ingenieurin = ingénieur/ingénieure = ingegnere
    tandläkare = dentist = dentista = dentista = Zahnarzt/Zahnärztin = dentiste = dentista
    brandman = firefighter/fireman = bombero/bombera = bombeiro/bombeira = Feuerwehrmann/Feuerwehrfrau = pompier = pompiere/vigile del fuoco
    pilot = pilot = piloto = piloto = Pilot/Pilotin = pilote = pilota
    författare = writer/author = escritor/escritora/autor = escritor/escritora/autor = Schriftsteller/Schriftstellerin/Autor = écrivain/écrivaine/auteur = scrittore/scrittrice/autore
    städare = cleaner = limpiador/limpiadora = faxineiro/faxineira/empregado de limpeza = Reinigungskraft/Putzfrau = agent d'entretien/femme de ménage = addetto alle pulizie/donna delle pulizie`);
  cat('vader', 'Väder', '⛅', `
    väder = weather = tiempo/clima = tempo/clima = Wetter = temps/météo = tempo/meteo
    åska = thunder = trueno = trovão = Donner/Gewitter = tonnerre/orage = tuono/temporale
    blixt = lightning = relámpago/rayo = relâmpago/raio = Blitz = éclair/foudre = fulmine/lampo
    dimma = fog/mist = niebla = neblina/nevoeiro = Nebel = brouillard = nebbia
    storm = storm = tormenta/tempestad = tempestade = Sturm = tempête = tempesta
    is = ice = hielo = gelo = Eis = glace = ghiaccio
    frost = frost = escarcha/helada = geada = Frost/Raureif = gel/givre = brina/gelo
    regnbåge = rainbow = arcoíris/arco iris = arco-íris = Regenbogen = arc-en-ciel = arcobaleno
    hagel = hail = granizo = granizo = Hagel = grêle = grandine
    paraply = umbrella = paraguas = guarda-chuva = Regenschirm/Schirm = parapluie = ombrello
    soligt = sunny = soleado = ensolarado/soalheiro = sonnig = ensoleillé = soleggiato
    molnigt = cloudy = nublado = nublado = bewölkt/wolkig = nuageux = nuvoloso
    blåsigt = windy = ventoso = ventoso = windig = venteux = ventoso
    varmt = warm/hot = caluroso/cálido = quente = warm/heiß = chaud = caldo
    kallt = cold = frío = frio = kalt = froid = freddo`);
  cat('koket', 'I köket', '🍳', `
    stekpanna = frying pan/pan = sartén = frigideira = Pfanne/Bratpfanne = poêle = padella
    kastrull = saucepan/pot = cacerola/olla = panela/tacho = Topf/Kochtopf = casserole = pentola
    ugn = oven = horno = forno = Ofen/Backofen = four = forno
    spis = stove/cooker = cocina/estufa = fogão = Herd = cuisinière = fornello/cucina
    diskmaskin = dishwasher = lavavajillas/lavaplatos = lava-louça/máquina de lavar louça = Spülmaschine/Geschirrspüler = lave-vaisselle = lavastoviglie
    frys = freezer = congelador = congelador/freezer = Gefrierschrank/Tiefkühltruhe = congélateur = congelatore/freezer
    skärbräda = cutting board/chopping board = tabla de cortar = tábua de cortar/tábua de corte = Schneidebrett = planche à découper = tagliere
    vispa = whisk/to whisk = batir = bater = schlagen/verquirlen = fouetter/battre = sbattere/montare
    koka = boil/to boil = hervir = ferver = kochen = bouillir = bollire
    steka = fry/to fry = freír = fritar = braten = frire/poêler = friggere
    baka = bake/to bake = hornear = assar = backen = cuire/faire cuire au four = cuocere/infornare
    salt = salt = sal = sal = Salz = sel = sale
    peppar = pepper = pimienta = pimenta = Pfeffer = poivre = pepe
    mjöl = flour = harina = farinha = Mehl = farine = farina
    recept = recipe = receta = receita = Rezept = recette = ricetta`);
})();
