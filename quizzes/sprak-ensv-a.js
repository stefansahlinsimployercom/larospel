// Ca 250 nya svenska–engelska ord och uttryck på nivå B1–C1.
// Format per rad: svenska = engelska ("/" = flera godkända svar, det första visas).
// Ett ord vars svenska redan finns någonstans i Språk hoppas över.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const seenEn = new Set();
    const words = rows.trim().split('\n').map(r => { const [sv, en] = r.split('=').map(s => s.trim()); return { sv, en }; })
      .filter(w => {
        if (!w.sv || !w.en) return false;
        const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false;
        const e = key(w.en.split('/')[0]);
        if (seenEn.has(e)) return false;
        seenEn.add(e); k.forEach(x => have.add(x)); return true;
      });
    sprak.categories.push({ id, name, icon, langs: ['sv', 'en'], words });
  };

  cat('en1-phrasal', 'Engelska phrasal verbs', '🔤', `
    komma på = come up with
    ställa in = call off
    stöta på = run into
    klara sig utan = do without
    hitta på = make up
    ta över = take over
    dra sig ur = back out
    bryta ihop = break down
    hålla med om = go along with
    komma undan med = get away with
    stå ut med = put up with
    släppa in = let in
    fylla i = fill in
    reda ut = sort out
    ta reda på = find out
    dyka upp = turn up
    gå bet på = fall through
    skära ner på = cut back on
    sakta ner = slow down
    rensa ut = clear out
    ta itu med = deal with
  `);

  cat('en1-idiom', 'Engelska idiom och uttryck', '💬', `
    det regnar småspik = it's raining cats and dogs
    bryta isen = break the ice
    en droppe i havet = a drop in the ocean
    ha is i magen = keep a cool head
    glida över ytan = scratch the surface
    sitta i samma båt = be in the same boat
    inte ge sig = hang in there
    en gång i blåmånad = once in a blue moon
    sälja skinnet innan björnen är skjuten = count your chickens before they hatch
    nu är det kört = the game is up
    på tråden = on the line
    vara i farozonen = be on thin ice
    ge någon en chans = give someone the benefit of the doubt
    ha nära till skratt = be quick to laugh
    ligga lågt = keep a low profile
    gå över ån efter vatten = go out of your way for nothing
    vända kappan efter vinden = swing with the wind
    något är på tapeten = something is in the air
  `);

  cat('en1-falska', 'Falska vänner', '🪞', `
    bli bortgjord = be taken in
    handla = trade
    smak = taste
    underlig = peculiar
    så småningom = eventually
    faktiskt = actually
    sympatisk = nice
    aktuell = current
    kontroll = check
    sensibel = sensible
    fysiker = physicist
    kemist = chemist
    brandsläckare = fire extinguisher
    en gammal vän = an old friend
    hota = threaten
    resa sig = rise
    bli = become
    kompis = mate
    förbereda = prepare
    meddela = notify
  `);

  cat('en1-affar', 'Affärsengelska', '💼', `
    intressent = stakeholder
    arbetsflöde = workflow
    mervärde = added value
    leveranstid = lead time
    avkastning = return on investment
    uppsägningstid = notice period
    anbud = bid
    prissättning = pricing
    kassaflöde = cash flow
    budgetera = budget
    konkurrensfördel = competitive edge
    sammanslagning = merger
    uppköp = acquisition
    nyckeltal = key figure
    delmål = milestone
    flaskhals = bottleneck
    lönsamhet = profitability
    kundbas = customer base
    underleverantör = subcontractor
    försäljningsprognos = sales forecast
    avtalsbrott = breach of contract
  `);

  cat('en1-akademi', 'Akademiskt språk', '🎓', `
    betygssättning = grading
    opponent = discussant
    delta i seminarium = attend a seminar
    insamling av data = data collection
    kvalitativ = qualitative
    kvantitativ = quantitative
    litteraturöversikt = literature review
    referensgranskning = peer review
    metodval = methodology
    belägga = substantiate
    hävda = claim
    understryka = emphasise
    ifrågasätta = challenge
    bidra = contribute
    belysa = shed light on
    analysera = analyse
    tolkning = interpretation
    källhänvisning = citation
    fotnot = footnote
    sakkunnig = expert
    plagiat = plagiarism
  `);

  cat('en1-kanslor', 'Känslor och personlighet i nyans', '🎭', `
    modfälld = disheartened
    skadeglad = gloating
    storsint = magnanimous
    förbittrad = resentful
    kravlös = easygoing
    nöjd med sig själv = smug
    ambitiös = driven
    kylig = aloof
    vemodig = wistful
    häpen = astonished
    småsint = petty
    lättad = relieved
    förbryllad = puzzled
    fåordig = taciturn
    godtrogen = gullible
    mångsidig = versatile
    beslutsam = determined
    medkännande = compassionate
    cynisk = cynical
    förstrött = absent-mindedly
    snäsig = snappy
    lynnig = moody
    otrygg = insecure
  `);

  cat('en1-brit-amer', 'Brittisk och amerikansk engelska', '🇬🇧', `
    sockerkaka = sponge/cake
    korv i bröd = bangers/hot dogs
    pappersservett = serviette/napkin
    cykelstig = cycle path
    solglasögon = shades
    kylskåpsmagnet = fridge magnet
    pommes frites = chips/fries
    chips = crisps/chips
    godis = sweets/candy
    skräp = rubbish/trash
    gångbana = pavement/sidewalk
    huvudväg = main road
    tvärgata = side street
    motorhuv = bonnet/hood
    lov = holiday/vacation
    pantbank = pawnshop
  `);

  cat('en1-slang', 'Vardagsslang', '😎', `
    rövare = rascal
    suveränt = brilliant
    mysig = cosy
    jobbig = a pain
    fånigt = silly
    fjanta = fool around
    fuska = cheat
    jättebra = awesome
    skitnödig = desperate
    fixa = sort
    pank = broke
    kompis = buddy
    puss = smooch
    snubbe = bloke/dude
    skryta = brag
    fika = coffee break
    bakis = hungover
    snurrig = dizzy
    kul = cool
    knäpp = bonkers
    packa ihop = pack it in
    sova länge = sleep in
    tjata = nag
    pjäxig = stuck-up
    knepig = tricky
    jäklar = darn
  `);

  cat('en1-juridik', 'Juridik och politik', '⚖️', `
    häktad = remanded in custody
    jävig = biased
    bevisbörda = burden of proof
    ogiltigförklara = annul
    skiljedom = arbitration
    nämndeman = lay judge
    lagbrott = offence
    benådning = pardon
    partiledare = party leader
    val av ordförande = election of chairperson
    valfusk = electoral fraud
    skattelättnad = tax relief
    politisk fraktion = political faction
    stämma = sue
    frikänd = acquitted
    lagstiftare = legislator
    avgå = resign
    regeringsskifte = change of government
    valkrets = constituency
    stadga = charter
  `);

  cat('en1-it', 'Teknik och IT', '💻', `
    felmeddelande = error message
    drifttid = uptime
    nätfiske = phishing
    skadlig kod = malware
    programvaruuppdatering = software update
    brandvägg = firewall
    lösenordshantering = password manager
    molnlagring = cloud storage
    bandbredd = bandwidth
    kodgranskning = code review
    buggrättning = bug fix
    avkodning = decoding
    serverrum = server room
    krascha = crash
    fjärråtkomst = remote access
    nätverksfel = network outage
    gränssnitt = interface
    dataintrång = data breach
    tvåstegsverifiering = two-factor authentication
    öppen källkod = open source
  `);

  cat('en1-resor', 'Resor och boende', '🧳', `
    sovvagn = sleeper car
    sidoutgång = side exit
    bokningsavgift = booking fee
    stadskarta = city map
    helpension = full board
    halvpension = half board
    övernattning = overnight stay
    bokningsbekräftelse = booking confirmation
    avbokning = cancellation
    överbokad = overbooked
    resplan = itinerary
    turistfälla = tourist trap
    hyra ut = rent out
    ordna visum = apply for a visa
    gå ombord = board
    tullfri = duty-free
    skjuts = lift
    bagagehylla = luggage rack
  `);

  cat('en1-natur', 'Natur och väder i detalj', '⛅', `
    solsken med moln = sunny intervals
    isbark = black ice
    ögonblicksskur = passing shower
    blåsigt = breezy
    lövfällning = leaf fall
    sanddyn = dune
    korallrev = coral reef
    duggregn = drizzle
    skyfall = downpour
    hagelskur = hailstorm
    åskväder = thunderstorm
    islossning = thaw
    svalka = chill
    fuktig = humid
    mulen = overcast
    flodmynning = estuary
    myr = marsh
    ängsmark = meadow
    klippavsats = ledge
    fjällkedja = mountain range
  `);
})();
