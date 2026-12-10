// Ca 250 nya ord på svenska och engelska – vardagsord nivå A2–B2.
// Format per rad: svenska = engelska ("/" = flera godkända svar, det första visas).
// Ett ord vars svenska redan finns någonstans i Språk hoppas över.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const seen = new Set();
    const words = rows.trim().split('\n').map(r => { const [sv, en] = r.split('=').map(s => s.trim()); return { sv, en }; })
      .filter(w => {
        if (!w.sv || !w.en) return false;
        const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false;
        const e = key(w.en.split('/')[0]);
        if (seen.has(e)) return false;
        seen.add(e); k.forEach(x => have.add(x)); return true;
      });
    sprak.categories.push({ id, name, icon, langs: ['sv', 'en'], words });
  };

cat('en2-kok', 'Kök och mat i detalj', '🍳', `
    nudelsil = noodle strainer
    matlagningsolja = cooking oil
    vaniljsocker = vanilla sugar
    ströbröd = breadcrumbs
    vitlöksklyfta = clove of garlic
    laxfilé = salmon fillet
    fläskfilé = pork fillet
    köttfärs = mince
    ugnsstekt = oven-roasted
    rester = leftovers
    smula = crumb
    klunk = sip
    tugga = bite
    mättande = filling
    saftig = juicy
    seg = tough
    frasig = crispy
    smaklös = bland
    bränd = burnt
    halstra = grill
    fritera = deep-fry
    ånga = steam
    knåda = knead
    smälta = melt
  `);

  cat('en2-kropp', 'Kropp och hälsa', '🩺', `
    pannben = forehead bone
    underarm = forearm
    överarm = upper arm
    knogar = knuckles
    nagelband = cuticle
    pekfinger = index finger
    lillfinger = little finger
    trampdyna = ball of the foot
    bukhåla = abdomen
    blodkärl = blood vessel
    andning = breathing
    hjärnskakning = concussion
    sträckning = strain
    brutet ben = broken bone
    magsjuka = stomach bug
    läkemedel = medicine
    sjukvård = healthcare
  `);

  cat('en2-hem', 'Hem och bostad', '🏠', `
    andrahandsuthyrning = subletting
    grannar = neighbours
    dörrklocka = doorbell
    tröskel = threshold
    förråd = storage room
    takkrona = chandelier
    golvlampa = floor lamp
    skohylla = shoe rack
    klädhängare = coat hanger
    sopborste = broom
    mögel = mould
    fuktskada = damp damage
    läcka = leak
    stopp i avloppet = blocked drain
    kran = tap
    duschdraperi = shower curtain
    toalettstol = toilet
    golvlist = skirting board
    parkettgolv = wooden floor
    takläggning = roofing
    fönsterbräde = windowsill
    spjäl = slat
    dörrhandtag = door handle
    lås = lock
  `);

  cat('en2-klader', 'Kläder och mode', '👗', `
    koftan = cardigan
    linne = vest top
    overall = overalls
    jeansjacka = denim jacket
    dunjacka = down jacket
    parkas = parka
    manschett = cuff
    axelband = strap
    axelvadd = shoulder pad
    fåll = hem
    söm = seam
    sidenscarf = silk scarf
    manchester = corduroy
    rutig = checked
    randig = striped
    prickig = spotted
    mönstrad = patterned
    enfärgad = plain
    tajt = tight
    oversize = oversized
    kragskydd = neck warmer
    pannband = headband
    solglasögon = sunglasses
    armband = bracelet
  `);

  cat('en2-transport', 'Transport', '🚆', `
    enkelbiljett = single ticket
    returbiljett = return ticket
    spår = track
    biljettkontroll = ticket inspection
    lokförare = train driver
    samåkning = carpooling
    gång- och cykelväg = shared path
    avfartsramp = slip road
    vägarbete = roadworks
    omväg = detour
    genväg = shortcut
    bilbälte = seat belt
    backspegel = rear-view mirror
    motorhuv = bonnet
    bränsle = fuel
    laddstation = charging point
    överfart = crossing
  `);

  cat('en2-skola-jobb', 'Skola och arbete', '💼', `
    raster = break
    passare = compasses
    anteckningsblock = notepad
    överstrykningspenna = highlighter
    frånvaro = absence
    närvaro = attendance
    studiecirkel = study circle
    yrkesutbildning = vocational training
    lärling = apprentice
    jobbansökan = job application
    referens = reference
    flextid = flexitime
    distansarbete = remote work
    kontorslandskap = open-plan office
    avsluta = finish
    gå i pension = retire
    yrke = occupation
    bransch = industry
  `);

  cat('en2-hobby', 'Hobbyer och fritid', '🎨', `
    myntsamling = coin collection
    sticknål = knitting needle
    nystan = ball of yarn
    symaskin = sewing machine
    penslar = brushes
    skissblock = sketchbook
    fiskespö = fishing rod
    metrev = angling line
    vandringsstav = walking stick
    fågelskådning = birdwatching
    kikare = binoculars
    gympapåse = gym bag
    löparskor = running shoes
    fotbollsmatch = football match
    schackbräde = chessboard
    teatergrupp = drama group
    bokklubb = book club
    podcast = podcast
    streama = stream
  `);

  cat('en2-natur', 'Natur och djur', '🦊', `
    rådjur = roe deer
    bäver = beaver
    sork = vole
    fladdermus = bat
    korp = raven
    hök = hawk
    gök = cuckoo
    and = duck
    getingar = wasps
    daggmask = earthworm
    bär = berry
  `);

  cat('en2-familj', 'Familj och relationer', '👪', `
    morfar = maternal grandfather
    farmor = paternal grandmother
    mormor = maternal grandmother
    farfar = paternal grandfather
    fastrar = paternal aunts
    morbror = maternal uncle
    moster = maternal aunt
    halvsyster = half-sister
    fostermamma = foster mother
    make = husband
    maka = wife
    exmake = ex-husband
    änkling = widower
    föräldraledig = on parental leave
    barnvakt = babysitter
    uppfostran = upbringing
    syskonskara = brood
    släktforskning = genealogy
    konfirmation = confirmation
    gravölsfest = wake
    barndomsvän = childhood friend
    kompis = mate
    kollegor = co-workers
    försonas = make up
  `);

  cat('en2-samhalle', 'Samhälle och pengar', '🏦', `
    landsting = county council
    kungahus = royal family
    oppositionen = opposition
    skattedeklaration = tax return
    bostadsbidrag = housing benefit
    sjukpenning = sickness benefit
    a-kassa = unemployment insurance
    självrisk = excess
    frikänd = acquitted
    fälld = convicted
    bankkort = debit card
    sparkonto = savings account
    extrapris = special offer
    lönsam = profitable
  `);

  cat('en2-tid', 'Tid och datum', '📅', `
    vardag = weekday
    årsdag = anniversary
    almanacka = diary
    veckodag = day of the week
    månadsskifte = turn of the month
    årsskifte = turn of the year
    under tiden = meanwhile
    i förväg = in advance
    försent = too late
    punktlig = punctual
    halvtimme = half an hour
    stund = while
    ögonblick = moment
    period = period
    epok = era
    sommartid = daylight saving time
    vintertid = standard time
    klockslag = time of day
    årligen = annually
    dagligen = daily
    varje vecka = every week
    månatligen = monthly
    tillfälligt = temporarily
    permanent = permanently
  `);

  cat('en2-adj', 'Adjektiv och adverb (nyanser)', '🎚️', `
    sturig = stubborn
    sorglös = carefree
    tankfull = pensive
    förstående = understanding
    osäker = insecure
    ambitiös = ambitious
    envishet = obstinacy
    bortskämd = spoilt
    tjurig = sulky
    oärlig = dishonest
    klyftig = clever
    vagare = vaguer
    ytterst = extremely
    tämligen = quite
    väldigt = very
    åtminstone = at least
    framför allt = above all
    dessvärre = unfortunately
    givetvis = of course
    definitivt = definitely
    knappast = scarcely
    överhuvudtaget = at all
    speciellt = especially
    särskilt = particularly
  `);
})();
