// Fler ord i Grannspråk (del 5): ord som skiljer sig mellan svenska, danska och norska (bokmål). Format: svenska = danska = norska.
(() => {
  const g = (window.TRACKS || []).find(t => t.id === 'grannsprak'); if (!g) return;
  const rows = txt => txt.trim().split('\n').map(r => { const [sv, da, nb] = r.split('=').map(s => s.trim()); return { sv, da, nb }; });
  const have = new Set(); g.categories.forEach(c => c.words.forEach(w => have.add(w.sv)));
  const cat = (id, name, icon, txt) => g.categories.push({ id, name, icon, words: rows(txt).filter(w => !have.has(w.sv) && have.add(w.sv)) });

  cat('dk5-familj', 'Familj och människor', '👨‍👩‍👧', `
    syskon = søskende = søsken
    barnbarn = barnebarn = barnebarn
    svärmor = svigermor = svigermor
    svärfar = svigerfar = svigerfar
    svåger = svoger = svoger
    systerdotter = niece = niese
    släkting = slægtning = slektning
    tonåring = teenager = tenåring
    pensionär = pensionist = pensjonist
    främling = fremmed = fremmed
    tjej = pige = jente
    kille = dreng = gutt
    man = mand = mann
    kvinna = kvinde = kvinne
    gäst = gæst = gjest
    värd = vært = vert
    barnvakt = babysitter = barnevakt
    förskola = børnehave = barnehage
    efternamn = efternavn = etternavn
    smeknamn = kælenavn = kallenavn
  `);

  cat('dk5-mat', 'Mat och dryck 2', '🍽️', `
    fläsk = svinekød = svinekjøtt
    nötkött = oksekød = storfekjøtt
    räkor = rejer = reker
    choklad = chokolade = sjokolade
    grönsaker = grøntsager = grønnsaker
    vitkål = hvidkål = hvitkål
    rödbeta = rødbede = rødbete
    purjolök = porre = purre
    jordnöt = jordnød = peanøtt
    russin = rosiner = rosiner
    pålägg = pålæg = pålegg
    leverpastej = leverpostej = leverpostei
    köttfärs = hakket kød = kjøttdeig
    stek = steg = stek
    steka = stege = steke
    koka = koge = koke
    baka = bage = bake
    tallrik = tallerken = tallerken
    kopp = kop = kopp
    bestick = bestik = bestikk
    servett = serviet = serviett
    dryck = drik = drikke
    vatten = vand = vann
    smaka = smage = smake
    hunger = sult = sult
    mjöl = mel = mel
  `);

  cat('dk5-halsa', 'Hälsa och sjukvård', '🩺', `
    sjuksköterska = sygeplejerske = sykepleier
    sjukdom = sygdom = sykdom
    sjukskriven = sygemeldt = sykmeldt
    tandläkare = tandlæge = tannlege
    tandvärk = tandpine = tannverk
    spruta = sprøjte = sprøyte
    kräkas = kaste op = kaste opp
    värk = smerte = smerte
    yrsel = svimmelhed = svimmelhet
    svimma = besvime = besvime
    sjukhus = sygehus = sykehus
  `);

  cat('dk5-skola', 'Skola och jobb', '🎓', `
    rast = frikvarter = friminutt
    klassrum = klasseværelse = klasserom
    betyg = karakter = karakter
    prov = prøve = prøve
    tentamen = eksamen = eksamen
    student = studerende = student
    schema = skema = timeplan
    ämne = fag = fag
    grundskola = folkeskole = grunnskole
    arbetslös = arbejdsløs = arbeidsledig
    heltid = fuldtid = heltid
    övertid = overarbejde = overtid
    säga upp = sige op = si opp
    uppdrag = opdrag = oppdrag
    kunskap = viden = kunnskap
    häftapparat = hæftemaskine = stiftemaskin
    blyertspenna = blyant = blyant
    suddgummi = viskelæder = viskelær
    skolväska = skoletaske = skolesekk
  `);

  cat('dk5-pengar', 'Pengar och handel 2', '💰', `
    inköp = indkøb = innkjøp
    öppettider = åbningstider = åpningstider
    stängt = lukket = stengt
    öppet = åbent = åpent
    inkomst = indkomst = inntekt
    moms = moms = mva/moms
    hyresgäst = lejer = leietaker
    hyresvärd = udlejer = utleier
    köp = køb = kjøp
    förpackning = emballage = emballasje
    plånbok = pung = lommebok
  `);

  cat('dk5-resor', 'Resor och transport 2', '🧳', `
    flygbolag = flyselskab = flyselskap
    inställd = aflyst = innstilt
    incheckning = indtjekning = innsjekking
    bagage = bagage = bagasje
    handbagage = håndbagage = håndbagasje
    tull = told = toll
    cykelhjälm = cykelhjelm = sykkelhjelm
    motorcykel = motorcykel = motorsykkel
    bilverkstad = autoværksted = bilverksted
    pendeltåg = pendlertog = pendeltog
    lokförare = lokomotivfører = lokfører
    besättning = besætning = mannskap
    seglbåt = sejlbåd = seilbåt
    segla = sejle = seile
    övergångsställe = fodgængerovergang = fotgjengerfelt
    fotgängare = fodgænger = fotgjenger
    chaufför = chauffør = sjåfør
    trafikstockning = trafikprop = trafikkork
    bagageutrymme = bagagerum = bagasjerom
    vindruta = forrude = frontrute
  `);

  cat('dk5-natur', 'Natur och djur 3', '🌲', `
    gräsand = gråand = stokkand
    mås = måge = måke
    duva = due = due
    anka = and = and
    kattunge = killing = kattunge
    valp = hvalp = valp
    sköldpadda = skildpadde = skilpadde
    fjäril = sommerfugl = sommerfugl
    trollslända = guldsmed = øyenstikker
    skalbagge = bille = bille
    tall = fyr = furu
    björk = birk = bjørk
    ek = eg = eik
    lönn = ahorn = lønn
    tulpan = tulipan = tulipan
    maskros = mælkebøtte = løvetann
    gräsklippare = plæneklipper = gressklipper
    gräsmatta = græsplæne = plen
    mossa = mos = mose
    snöflinga = snefnug = snøfnugg
    oväder = uvejr = uvær
    jordbävning = jordskælv = jordskjelv
    skärgård = skærgård = skjærgård
    vik = bugt = bukt
    fiskespö = fiskestang = fiskestang
  `);

  cat('dk5-verb', 'Vardagsverb 3', '🏃', `
    hälla = hælde = helle
    spilla = spilde = søle
    torka = tørre = tørke
    plocka = plukke = plukke
    skala = skrælle = skrelle
    skära = skære = skjære
    tända = tænde = tenne
    låtsas = lade som om = late som
    minnas = huske = huske
    klia = klø = klø
    kittla = kildre = kilde
    skälla = gø = bjeffe
    jama = mjave = mjaue
    gäspa = gabe = gjespe
    rapa = bøvse = rape
    fisa = prutte = fise
    snyta sig = pudse næse = pusse nesa
    kamma = rede = gre
    raka sig = barbere sig = barbere seg
    klä på sig = tage tøj på = kle på seg
    klä av sig = tage tøj af = kle av seg
  `);

  cat('dk5-adj', 'Adjektiv och adverb 3', '🔤', `
    liten = lille = liten
    väldigt = meget = veldig
    ungefär = omkring = omtrent
    någonstans = et eller andet sted = et sted
    inuti = inden i = inni
    framför = foran = foran
    framåt = fremad = fremover
    förut = før = før
    direkt = straks = med en gang
    tyst = stille = stille
    hal = glat = glatt
    klibbig = klistret = klissete
    snål = nærig = gjerrig
    frikostig = gavmild = gavmild
    blyg = genert = sjenert
    slarvig = sjusket = slurvete
    stökig = rodet = rotete
    läskig = uhyggelig = skummel
  `);

  cat('dk5-hem', 'Hushåll 3', '🧺', `
    köksbänk = køkkenbord = kjøkkenbenk
    diskho = køkkenvask = vask
    diskmaskin = opvaskemaskine = oppvaskmaskin
    torktumlare = tørretumbler = tørketrommel
    damm = støv = støv
    sopskyffel = fejebakke = feiebrett
    fläkt = ventilator = vifte
    mikrovågsugn = mikroovn = mikrobølgeovn
    vattenkokare = elkedel = vannkoker
    kaffebryggare = kaffemaskine = kaffetrakter
    klädhängare = bøjle = kleshenger
    klädnypa = tøjklemme = klesklype
    kläder = tøj = klær
    byrå = kommode = kommode
    nattduksbord = natbord = nattbord
    täcke = dyne = dyne
    örngott = pudebetræk = putevar
    lakan = lagen = laken
    matta = tæppe = teppe
    dörrmatta = dørmåtte = dørmatte
    vägg = væg = vegg
    ljusstake = lysestage = lysestake
    tändsticka = tændstik = fyrstikk
    altan = terrasse = terrasse
    brevbärare = postbud = postbud
    toalettpapper = toiletpapir = toalettpapir
    handfat = håndvask = servant
    hårtork = hårtørrer = føner
  `);
})();
