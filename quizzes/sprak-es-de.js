// 100 nya ord på spanska och 100 nya ord på tyska (svenska + engelska) – 5 ämnen × 20 ord per språk under Språk › Välj ämne.
// Spanska: europeisk spanska först, latinamerikansk variant efter "/" där den skiljer sig.
// Tyska: substantiv utan artikel i fältet, som i sprak.js.
// Format per rad: svenska = engelska = språk ("/" = flera godkända svar, det första visas).
// Dedupen är PER SPRÅK: ett ord hoppas över om dess svenska ord redan finns i en kategori som har just det språket.
// Måste laddas efter sprak.js, sprak-mer.js m.fl. Språk-filer.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const hasLang = (c, l) => !c.langs || c.langs.includes(l);
  const haveFor = {};
  const have = l => haveFor[l] || (haveFor[l] = new Set(sprak.categories.filter(c => hasLang(c, l)).flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key)))));
  const cat = (lang, id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const h = have(lang);
    const words = rows.trim().split('\n').map(r => { const [sv, en, x] = r.split('=').map(s => s.trim()); return { sv, en, [lang]: x }; })
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => h.has(x))) return false; k.forEach(x => h.add(x)); return true; });
    sprak.categories.push({ id, name, icon, langs: ['sv', 'en', lang], words });
  };

  // ===================== SPANSKA =====================
  cat('es', 'es7-verb', 'Vardagsverb', '🏃', `
    öppna = to open/open = abrir
    stänga = to close/close = cerrar
    börja = to begin/begin/to start/start = empezar/comenzar
    sluta = to stop/stop/to finish = terminar/acabar
    hjälpa = to help/help = ayudar
    fråga = to ask/ask = preguntar
    svara = to answer/answer = responder/contestar
    hitta = to find/find = encontrar
    förstå = to understand/understand = entender/comprender
    glömma = to forget/forget = olvidar
    komma ihåg = to remember/remember = recordar/acordarse
    tycka om = to like/like = gustar
    behöva = to need/need = necesitar
    vänta = to wait/wait = esperar
    bo = to live/live = vivir
    tvätta = to wash/wash = lavar
    laga mat = to cook/cook = cocinar
    städa = to clean/clean = limpiar
    ge = to give/give = dar
    resa = to travel/travel = viajar`);

  cat('es', 'es7-adjektiv', 'Adjektiv', '🎨', `
    vacker = beautiful = hermoso/bonito
    ful = ugly = feo
    rolig = fun/funny = divertido/gracioso
    tråkig = boring = aburrido
    svår = difficult/hard = difícil
    enkel = easy/simple = fácil/sencillo
    dyr = expensive = caro
    billig = cheap = barato
    ren = clean = limpio
    smutsig = dirty = sucio
    tom = empty = vacío
    öppen = open = abierto
    stängd = closed = cerrado
    stark = strong = fuerte
    svag = weak = débil
    rik = rich = rico
    fattig = poor = pobre
    sjuk = sick/ill = enfermo
    frisk = healthy/well = sano
    trött = tired = cansado`);

  cat('es', 'es7-kanslor', 'Känslor och personlighet', '💭', `
    kärlek = love = amor
    glädje = joy = alegría
    sorg = sorrow/grief = tristeza/pena
    ilska = anger = rabia/enfado
    rädsla = fear = miedo
    oro = worry/anxiety = preocupación
    stolt = proud = orgulloso
    blyg = shy = tímido
    arg = angry = enfadado/enojado
    nöjd = satisfied/content = contento/satisfecho
    nervös = nervous = nervioso
    avundsjuk = jealous = celoso
    snäll = kind/nice = amable/bueno
    envis = stubborn = terco/testarudo
    ärlig = honest = honesto
    modig = brave = valiente
    lat = lazy = perezoso/flojo
    duktig = clever/skilled = hábil/listo
    generös = generous = generoso
    tålmodig = patient = paciente`);

  cat('es', 'es7-resa', 'Resa och orientering', '🧭', `
    pass = passport = pasaporte
    bagage = luggage/baggage = equipaje
    ankomst = arrival = llegada
    avgång = departure = salida
    försening = delay = retraso
    gräns = border = frontera
    tull = customs = aduana
    reservation = reservation/booking = reserva
    rum = room = habitación/cuarto
    frukost = breakfast = desayuno
    turist = tourist = turista
    sevärdhet = sight/attraction = atracción turística/lugar de interés
    torg = square = plaza
    bro = bridge = puente
    korsning = crossing/junction = cruce
    hållplats = stop/bus stop = parada
    väg = road/way = camino/carretera
    vänster = left = izquierda
    höger = right = derecha
    rakt fram = straight ahead = todo recto/derecho
    resa = trip/journey = viaje`);

  cat('es', 'es7-bindeord', 'Småord och bindeord', '🔗', `
    eftersom = because/since = porque
    därför = therefore/so = por eso/por lo tanto
    om = if = si
    fast = although/though = aunque
    medan = while = mientras
    innan = before = antes de
    efter = after = después de
    utan = without = sin
    med = with = con
    mellan = between = entre
    mot = against/towards = contra/hacia
    genom = through = a través de
    under = under/during = bajo/durante
    över = over/above = sobre/encima de
    bakom = behind = detrás de
    framför = in front of = delante de
    bredvid = next to/beside = al lado de
    istället = instead = en cambio/en lugar de
    dessutom = besides/moreover = además
    ändå = still/anyway = sin embargo/de todos modos`);

  // ===================== TYSKA =====================
  cat('de', 'de7-verb', 'Vardagsverb', '🏃', `
    öppna = to open/open = öffnen
    stänga = to close/close = schließen/schliessen
    börja = to begin/begin/to start/start = anfangen/beginnen
    sluta = to stop/stop/to finish = aufhören
    hjälpa = to help/help = helfen
    fråga = to ask/ask = fragen
    svara = to answer/answer = antworten
    hitta = to find/find = finden
    förstå = to understand/understand = verstehen
    glömma = to forget/forget = vergessen
    komma ihåg = to remember/remember = sich erinnern
    tycka om = to like/like = mögen/gernhaben
    behöva = to need/need = brauchen
    vänta = to wait/wait = warten
    bo = to live/live = wohnen
    tvätta = to wash/wash = waschen
    laga mat = to cook/cook = kochen
    städa = to clean/clean = putzen/aufräumen
    ge = to give/give = geben
    resa = to travel/travel = reisen`);

  cat('de', 'de7-adjektiv', 'Adjektiv', '🎨', `
    vacker = beautiful = schön
    ful = ugly = hässlich
    rolig = fun/funny = lustig
    tråkig = boring = langweilig
    svår = difficult/hard = schwierig/schwer
    enkel = easy/simple = einfach/leicht
    dyr = expensive = teuer
    billig = cheap = billig/günstig
    ren = clean = sauber
    smutsig = dirty = schmutzig/dreckig
    tom = empty = leer
    öppen = open = offen/geöffnet
    stängd = closed = geschlossen
    stark = strong = stark
    svag = weak = schwach
    rik = rich = reich
    fattig = poor = arm
    sjuk = sick/ill = krank
    frisk = healthy/well = gesund
    trött = tired = müde`);

  cat('de', 'de7-arbete', 'Arbete och skola', '💼', `
    jobb = job = Arbeit/Job
    chef = boss/manager = Chef
    kollega = colleague = Kollege
    kund = customer = Kunde
    lön = salary/wage = Gehalt/Lohn
    möte = meeting = Besprechung/Sitzung
    företag = company = Firma/Unternehmen
    kontor = office = Büro
    ansökan = application = Bewerbung
    uppgift = task/assignment = Aufgabe
    semester = holiday/vacation = Urlaub
    arbetslös = unemployed = arbeitslos
    skola = school = Schule
    lärare = teacher = Lehrer
    elev = pupil/student = Schüler
    klass = class = Klasse
    läxa = homework = Hausaufgabe
    prov = test/exam = Prüfung/Test
    betyg = grade/mark = Note/Zeugnis
    universitet = university = Universität`);

  cat('de', 'de7-mat', 'Restaurang och matvaror', '🍽️', `
    restaurang = restaurant = Restaurant
    meny = menu = Speisekarte
    nota = bill/check = Rechnung
    dricks = tip = Trinkgeld
    servitör = waiter = Kellner
    förrätt = starter/appetizer = Vorspeise
    huvudrätt = main course = Hauptgericht
    efterrätt = dessert = Nachtisch/Dessert
    frukost = breakfast = Frühstück
    lunch = lunch = Mittagessen
    middag = dinner = Abendessen
    gaffel = fork = Gabel
    kniv = knife = Messer
    sked = spoon = Löffel
    tallrik = plate = Teller
    kyckling = chicken = Hähnchen/Huhn
    korv = sausage = Wurst
    nötter = nuts = Nüsse
    grönsak = vegetable = Gemüse
    frukt = fruit = Obst`);

  cat('de', 'de7-natur', 'Natur och miljö', '🌿', `
    miljö = environment = Umwelt
    natur = nature = Natur
    djur = animal = Tier
    växt = plant = Pflanze
    gräs = grass = Gras
    löv = leaf = Blatt
    ö = island = Insel
    strand = beach = Strand
    vattenfall = waterfall = Wasserfall
    dal = valley = Tal
    grotta = cave = Höhle
    sten = stone/rock = Stein
    sand = sand = Sand
    jord = soil/earth = Erde/Boden
    eld = fire = Feuer
    rök = smoke = Rauch
    storm = storm = Sturm
    åska = thunder = Donner
    dimma = fog = Nebel
    is = ice = Eis
    klimat = climate = Klima`);
})();
