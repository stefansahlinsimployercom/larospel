// Fler ord i Grannspråk, med tyngdpunkt på ord som skiljer sig mellan svenska och danska. Format: svenska = danska = norska.
(() => {
  const g = (window.TRACKS || []).find(t => t.id === 'grannsprak'); if (!g) return;
  const rows = txt => txt.trim().split('\n').map(r => { const [sv, da, nb] = r.split('=').map(s => s.trim()); return { sv, da, nb }; });
  const have = new Set(); g.categories.forEach(c => c.words.forEach(w => have.add(w.sv)));
  const cat = (id, name, icon, txt) => g.categories.push({ id, name, icon, words: rows(txt).filter(w => !have.has(w.sv) && have.add(w.sv)) });
  cat('vader', 'Väder och natur', '⛅', `
    snö = sne = snø
    moln = sky = sky
    åska = torden = torden
    blixt = lyn = lyn
    dimma = tåge = tåke
    isbjörn = isbjørn = isbjørn
    vågor = bølger = bølger
    strand = strand = strand
    ö = ø = øy
    udde = næs = nes
    lerig = lerede = leirete
    gräs = græs = gress
    blomma = blomst = blomst
    träd = træ = tre
    sten = sten = stein
    sand = sand = sand
    jord = jord = jord
    ljus = lys = lys
    mörk = mørk = mørk
    kall = kold = kald
    sommarfågel = sommerfugl = sommerfugl
    solsken = solskin = solskinn
  `);
  cat('motsatser', 'Beskrivande ord', '🔀', `
    tunn = tynd = tynn
    tjock = tyk = tykk
    hög = høj = høy
    låg = lav = lav
    stark = stærk = sterk
    svag = svag = svak
    våt = våd = våt
    torr = tør = tørr
    smutsig = beskidt = skitten
    full = fuld = full
    tom = tom = tom
    skön = dejlig = deilig
    ensam = alene = alene
    gammal = gammel = gammel
    rik = rig = rik
    fattig = fattig = fattig
    ren = ren = ren
    lyckad = vellykket = vellykket
    vass = skarp = skarp
    sur = sur = sur
    söt = sød = søt
    salt = salt = salt
    bitter = bitter = bitter
    nyfiken = nysgerrig = nysgjerrig
    envis = stædig = sta
    pinsam = pinlig = pinlig
    otrolig = utrolig = utrolig
    nödvändig = nødvendig = nødvendig
    ärlig = ærlig = ærlig
    frisk = rask = frisk
  `);
  cat('verb2', 'Vardagsverb som skiljer sig', '🏃', `
    äta = spise = spise
    dricka = drikke = drikke
    sova = sove = sove
    köpa = købe = kjøpe
    sälja = sælge = selge
    tvätta = vaske = vaske
    diska = vaske op = vaske opp
    städa = gøre rent = rydde
    laga mat = lave mad = lage mat
    tycka = synes = synes
    räkna = regne = regne
    mäta = måle = måle
    hälsa = hilse = hilse
    beställa = bestille = bestille
    betala = betale = betale
    kosta = koste = koste
    brinna = brænde = brenne
    lukta = lugte = lukte
    ge = give = gi
    ta = tage = ta
    vilja = ville = ville
    kunna = kunne = kunne
    måste = skal = må
    tala = tale = tale
    skriva = skrive = skrive
    läsa = læse = lese
    öppna = åbne = åpne
    stänga = lukke = stenge
    gräva = grave = grave
    kyssa = kysse = kysse
    bygga = bygge = bygge
    resa = rejse = reise
    flytta = flytte = flytte
    vänta = vente = vente
    lyssna = lytte = lytte
    skynda sig = skynde sig = skynde seg
    simma = svømme = svømme
    cykla = cykle = sykle
  `);
  cat('hus2', 'Hus och trädgård', '🏡', `
    lägenhet = lejlighed = leilighet
    hyra = leje = leie
    trädgård = have = hage
    dörr = dør = dør
    säng = seng = seng
    tapet = tapet = tapet
    trappa = trappe = trapp
    källare = kælder = kjeller
    vind = loft = loft
    uppfart = indkørsel = oppkjørsel
    staket = hegn = gjerde
    hylla = hylde = hylle
    gardin = gardin = gardin
    lampa = lampe = lampe
    spegel = spejl = speil
    badkar = badekar = badekar
    handduk = håndklæde = håndkle
    filt = tæppe = teppe
    kudde = pude = pute
    dyna = dyne = dyne
    stekpanna = stegepande = steikepanne
    kastrull = gryde = kjele
    ugn = ovn = ovn
    skärbräda = skærebræt = skjærebrett
  `);
  cat('djur2', 'Djur', '🐾', `
    katt = kat = katt
    ko = ko = ku
    häst = hest = hest
    fågel = fugl = fugl
    fisk = fisk = fisk
    mygga = myg = mygg
    fluga = flue = flue
    snigel = snegl = snegl
    ekorre = egern = ekorn
    igelkott = pindsvin = pinnsvin
    räv = ræv = rev
    björn = bjørn = bjørn
    kråka = krage = kråke
    gås = gås = gås
    ankunge = andunge = andunge
    hare = hare = hare
    mus = mus = mus
    groda = frø = frosk
    gris = gris = gris
    får = får = sau
  `);
  cat('artigt', 'Artigt och vardagssnack', '🙏', `
    tack = tak = takk
    ursäkta = undskyld = unnskyld
    varsågod = værsgo = vær så god
    godmorgon = godmorgen = god morgen
    hej då = farvel = ha det
    skål = skål = skål
    snälla = vær så venlig = vær så snill
    ingen orsak = det var så lidt = ingen årsak
    god natt = godnat = god natt
    lycka till = held og lykke = lykke til
    grattis = tillykke = gratulerer
    välkommen = velkommen = velkommen
    vad heter du = hvad hedder du = hva heter du
    jag förstår inte = jeg forstår ikke = jeg forstår ikke
    kan du hjälpa mig = kan du hjælpe mig = kan du hjelpe meg
  `);
  cat('olika2', 'Samma ord, olika betydelse', '🪤', `
    pynta = pynte = pynte
    kvällsmat = aftensmad = kveldsmat
    mellanmål = mellemmåltid = mellommåltid
    eftermiddag = eftermiddag = ettermiddag
    förmiddag = formiddag = formiddag
    uppgift = opgave = oppgave
    tidning = avis = avis
    ögonblick = øjeblik = øyeblikk
    skräp = affald = søppel
    fickpengar = lommepenge = lommepenger
    kalas = fødselsdagsfest = bursdagsfest
    spännande = spændende = spennende
    jättebra = super = kjempebra
    ovän = fjende = fiende
    skola = skole = skole
    kaffe = kaffe = kaffe
    fördel = fordel = fordel
    nackdel = ulempe = ulempe
  `);
})();
