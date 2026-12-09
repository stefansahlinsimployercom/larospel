// Fler ord i Grannspråk (del 4), med tyngdpunkt på ord som skiljer sig mellan svenska och danska. Format: svenska = danska = norska.
(() => {
  const g = (window.TRACKS || []).find(t => t.id === 'grannsprak'); if (!g) return;
  const rows = txt => txt.trim().split('\n').map(r => { const [sv, da, nb] = r.split('=').map(s => s.trim()); return { sv, da, nb }; });
  const have = new Set(); g.categories.forEach(c => c.words.forEach(w => have.add(w.sv)));
  const cat = (id, name, icon, txt) => g.categories.push({ id, name, icon, words: rows(txt).filter(w => !have.has(w.sv) && have.add(w.sv)) });
  cat('dk4-hem', 'Hem och hushåll', '🏠', `
    kök = køkken = kjøkken
    sovrum = soveværelse = soverom
    vardagsrum = stue = stue
    tvättstuga = vaskerum = vaskerom
    fönster = vindue = vindu
    tvättmaskin = vaskemaskine = vaskemaskin
    disktrasa = karklud = oppvaskklut
    tvål = sæbe = såpe
    tandborste = tandbørste = tannbørste
    spik = søm = spiker
    skruv = skrue = skrue
    stege = stige = stige
    sopborste = fejekost = sopelime
    hink = spand = bøtte
    påse = pose = pose
    glödlampa = pære = lyspære
    sladd = ledning = ledning
    vägguttag = stikkontakt = stikkontakt
    fönsterbräde = vindueskarm = vinduskarm
    sopor = affald = søppel
    soptunna = skraldespand = søppelkasse
    brevlåda = postkasse = postkasse
    strykjärn = strygejern = strykejern
    garderob = klædeskab = klesskap
    skrivbord = skrivebord = skrivebord
  `);
  cat('dk4-mat', 'Mat och dryck', '🍽️', `
    vetemjöl = hvedemel = hvetemel
    grädde = fløde = fløte
    mjölk = mælk = melk
    ost = ost = ost
    ris = ris = ris
    gryta = gryderet = gryterett
    köttbulle = frikadelle = kjøttkake
    skinka = skinke = skinke
    bacon = bacon = bacon
    pannkaka = pandekage = pannekake
    våffla = vaffel = vaffel
    glass = is = iskrem
    bulle = bolle = bolle
    kaka = kage = kake
    tårta = lagkage = bløtkake
    sylt = syltetøj = syltetøy
    smör = smør = smør
    knäckebröd = knækbrød = knekkebrød
    rågbröd = rugbrød = rugbrød
    ärtor = ærter = erter
    bönor = bønner = bønner
    paprika = peberfrugt = paprika
    svamp = svamp = sopp
    sallad = salat = salat
    vitlök = hvidløg = hvitløk
    apelsin = appelsin = appelsin
    körsbär = kirsebær = kirsebær
    hallon = hindbær = bringebær
    blåbär = blåbær = blåbær
    mjölk = mælk = melk
    läsk = sodavand = brus
    öl = øl = øl
    vin = vin = vin
    nubbe = snaps = snaps
    kryddor = krydderier = krydder
    nötter = nødder = nøtter
  `);
  cat('dk4-trafik', 'Trafik och resor', '🚗', `
    bil = bil = bil
    lastbil = lastbil = lastebil
    buss = bus = buss
    spårvagn = sporvogn = trikk
    tunnelbana = metro = T-bane
    cykelbana = cykelsti = sykkelsti
    körfält = kørebane = kjørefelt
    motorväg = motorvej = motorvei
    hastighet = fart = fart
    körkort = kørekort = førerkort
    parkera = parkere = parkere
    parkeringsplats = parkeringsplads = parkeringsplass
    bensinmack = tankstation = bensinstasjon
    tanka = tanke = fylle bensin
    däck = dæk = dekk
    bilbälte = sikkerhedssele = bilbelte
    avfart = frakørsel = avkjørsel
    korsning = kryds = kryss
    rondell = rundkørsel = rundkjøring
    vägarbete = vejarbejde = veiarbeid
    omväg = omvej = omvei
    biljett = billet = billett
    avgång = afgang = avgang
    ankomst = ankomst = ankomst
    perrong = perron = plattform
    resväska = kuffert = koffert
    hållplats = stoppested = holdeplass
    färja = færge = ferje
    hamn = havn = havn
  `);
  cat('dk4-kanslor', 'Känslor och tycke', '💛', `
    glad = glad = glad
    ledsen = ked af det = lei seg
    rädd = bange = redd
    orolig = urolig = urolig
    stolt = stolt = stolt
    avundsjuk = misundelig = misunnelig
    svartsjuk = jaloux = sjalu
    förvånad = overrasket = overrasket
    besviken = skuffet = skuffet
    generad = flov = flau
    förälskad = forelsket = forelsket
    nöjd = tilfreds = fornøyd
    arg = vred = sint
    sur = sur = sur
    förtvivlad = fortvivlet = fortvilet
    hoppfull = håbefuld = håpefull
    skratta = grine = le
    le = smile = smile
    skrika = råbe = rope
    viska = hviske = hviske
    sakna = savne = savne
    älska = elske = elske
    hata = hade = hate
    skämmas = skamme sig = skamme seg
    överraska = overraske = overraske
  `);
  cat('dk4-uttryck', 'Uttryck och småord', '💬', `
    kanske = måske = kanskje
    precis = præcis = nøyaktig
    verkligen = virkelig = virkelig
    förmodligen = sandsynligvis = sannsynligvis
    tyvärr = desværre = dessverre
    förresten = forresten = forresten
    egentligen = egentlig = egentlig
    plötsligt = pludselig = plutselig
    dessutom = desuden = dessuten
    annars = ellers = ellers
    istället = i stedet = i stedet
    eller hur = ikke også = ikke sant
    på riktigt = for alvor = på ordentlig
    visst = vist = visst
    nästan = næsten = nesten
    kanske inte = nok ikke = kanskje ikke
    tack så mycket = mange tak = tusen takk
    det är lugnt = det er fint = det er greit
    ingen fara = ingen årsag = ingen fare
    jag älskar dig = jeg elsker dig = jeg elsker deg
    jag vet inte = jeg ved ikke = jeg vet ikke
    vad är klockan = hvad er klokken = hva er klokken
    ha det bra = hav det godt = ha det bra
    ett ögonblick = et øjeblik = et øyeblikk
    hur mår du = hvordan har du det = hvordan har du det
  `);
  cat('dk4-tid', 'Tid och kalender', '📅', `
    vecka = uge = uke
    månad = måned = måned
    år = år = år
    dygn = døgn = døgn
    minut = minut = minutt
    sekund = sekund = sekund
    måndag = mandag = mandag
    tisdag = tirsdag = tirsdag
    onsdag = onsdag = onsdag
    torsdag = torsdag = torsdag
    fredag = fredag = fredag
    januari = januar = januar
    februari = februar = februar
    våren = foråret = våren
    hösten = efteråret = høsten
    vintern = vinteren = vinteren
    förra veckan = i sidste uge = i forrige uke
    nästa månad = næste måned = neste måned
    i morse = i morges = i morges
    i natt = i nat = i natt
    för länge sedan = for længe siden = for lenge siden
    snart = snart = snart
    sent = sent = sent
    tidigt = tidligt = tidlig
    nyss = lige før = nettopp
    midnatt = midnat = midnatt
  `);
  cat('dk4-kropp', 'Kropp och hälsa', '🫀', `
    hals = hals = hals
    nacke = nakke = nakke
    axel = skulder = skulder
    arm = arm = arm
    armbåge = albue = albue
    handled = håndled = håndledd
    hand = hånd = hånd
    finger = finger = finger
    tumme = tommelfinger = tommel
    knä = knæ = kne
    fotled = ankel = ankel
    tå = tå = tå
    hjärta = hjerte = hjerte
    lunga = lunge = lunge
    rygg = ryg = rygg
    bröst = bryst = bryst
    hud = hud = hud
    hår = hår = hår
    skägg = skæg = skjegg
    kind = kind = kinn
    panna = pande = panne
    haka = hage = hake
    läpp = læbe = leppe
    tunga = tunge = tunge
    blod = blod = blod
    feber = feber = feber
    hosta = hoste = hoste
    snuva = snue = forkjølelse
    sjukhus = sygehus = sykehus
    apotek = apotek = apotek
    tablett = tablet = tablett
    sår = sår = sår
    plåster = plaster = plaster
    ont = ondt = vondt
    öm = øm = øm
  `);
  cat('dk4-arbete', 'Arbete och kontor', '💼', `
    arbete = arbejde = arbeid
    jobb = job = jobb
    chef = chef = sjef
    kollega = kollega = kollega
    anställd = ansat = ansatt
    arbetsgivare = arbejdsgiver = arbeidsgiver
    lön = løn = lønn
    semester = ferie = ferie
    möte = møde = møte
    kontor = kontor = kontor
    skrivare = printer = skriver
    dator = computer = datamaskin
    skärm = skærm = skjerm
    tangentbord = tastatur = tastatur
    mejl = mail = e-post
    bilaga = bilag = vedlegg
    avtal = aftale = avtale
    kontrakt = kontrakt = kontrakt
    ansökan = ansøgning = søknad
    intervju = samtale = intervju
    praktik = praktik = praksis
    uppsägning = opsigelse = oppsigelse
    pension = pension = pensjon
    företag = firma = firma
    fack = fagforening = fagforening
    verkstad = værksted = verksted
    hantverkare = håndværker = håndverker
    snickare = tømrer = snekker
    rörmokare = blikkenslager = rørlegger
    murare = murer = murer
  `);
  cat('dk4-handel', 'Handel och pengar', '🛒', `
    pengar = penge = penger
    kronor = kroner = kroner
    mynt = mønt = mynt
    sedel = seddel = seddel
    kvitto = kvittering = kvittering
    rabatt = rabat = rabatt
    erbjudande = tilbud = tilbud
    dyr = dyr = dyr
    billig = billig = billig
    kassa = kasse = kasse
    kundvagn = indkøbsvogn = handlevogn
    kasse = pose = pose
    butik = butik = butikk
    handla = handle = handle
    lånat = lånt = lånt
    låna = låne = låne
    spara = spare = spare
    ränta = rente = rente
    skatt = skat = skatt
    avgift = gebyr = avgift
    bank = bank = bank
    bankkort = betalingskort = bankkort
    kontanter = kontanter = kontanter
    skuld = gæld = gjeld
    räkning = regning = regning
    faktura = faktura = faktura
    kund = kunde = kunde
    försäljning = salg = salg
    varor = varer = varer
  `);
  cat('dk4-natur', 'Natur och djur', '🌲', `
    hav = hav = hav
    flod = flod = elv
    bäck = bæk = bekk
    vattenfall = vandfald = foss
    kust = kyst = kyst
    klippa = klippe = klippe
    grotta = hule = hule
    ängen = engen = engen
    fält = mark = jorde
    åker = ager = åker
    bonde = landmand = bonde
    gård = gård = gård
    skogsbrand = skovbrand = skogbrann
    storm = storm = storm
    regn = regn = regn
    regnbåge = regnbue = regnbue
    skur = byge = byge
    frost = frost = frost
    hagel = hagl = hagl
    stjärna = stjerne = stjerne
    måne = måne = måne
    sol = sol = sol
    älg = elg = elg
    rådjur = rådyr = rådyr
    varg = ulv = ulv
    sälar = sæler = seler
    val = hval = hval
    svan = svane = svane
    uggla = ugle = ugle
    örn = ørn = ørn
    bi = bi = bie
    geting = hveps = veps
    myra = myre = maur
    spindel = edderkop = edderkopp
    orm = slange = slange
  `);
  cat('dk4-verb', 'Vanliga verb', '🏃', `
    gå = gå = gå
    komma = komme = komme
    se = se = se
    höra = høre = høre
    känna = føle = føle
    veta = vide = vite
    heta = hedde = hete
    bo = bo = bo
    arbeta = arbejde = arbeide
    laga = reparere = reparere
    sätta = sætte = sette
    ställa = stille = stille
    lägga = lægge = legge
    sitta = sidde = sitte
    ligga = ligge = ligge
    stå = stå = stå
    hålla = holde = holde
    dra = trække = dra
    knuffa = skubbe = skyve
    bära = bære = bære
    kasta = smide = kaste
    fånga = fange = fange
    vinna = vinde = vinne
    förlora = tabe = tape
    ringa = ringe = ringe
    svara = svare = svare
    berätta = fortælle = fortelle
    visa = vise = vise
    hitta = finde = finne
    sakna = mangle = mangle
    tåla = tåle = tåle
    gifta sig = blive gift = gifte seg
    träna = træne = trene
    vakna = vågne = våkne
    somna = falde i søvn = sovne
    drömma = drømme = drømme
    ljuga = lyve = lyve
    skratta = le = le
    tvinga = tvinge = tvinge
  `);
  cat('dk4-adj', 'Fler beskrivande ord', '🎨', `
    rolig = sjov = morsom
    farlig = farlig = farlig
    säker = sikker = sikker
    osäker = usikker = usikker
    duktig = dygtig = flink
    dum = dum = dum
    smart = klog = smart
    klok = vis = klok
    snäll = sød = snill
    elak = ond = slem
    trevlig = rar = hyggelig
    sällsynt = sjælden = sjelden
    vanlig = almindelig = vanlig
    märklig = mærkelig = merkelig
    konstig = underlig = rar
    flitig = flittig = flittig
    slö = sløv = sløv
    glömsk = glemsom = glemsom
    bekväm = behagelig = behagelig
    obekväm = ubehagelig = ubehagelig
    nyttig = nyttig = nyttig
    värdefull = værdifuld = verdifull
    fri = fri = fri
    upptagen = optaget = opptatt
    ledig = ledig = ledig
    redo = klar = klar
    färdig = færdig = ferdig
    sen = sen = sen
    mjuk = blød = myk
    hård = hård = hard
    rund = rund = rund
    skev = skæv = skjev
    rak = lige = rett
    bred = bred = bred
    smal = smal = smal
  `);
})();
