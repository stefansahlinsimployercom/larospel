// Fler ord på franska och italienska (plus svenska och engelska) – 14 nya ämnen under Språk › Välj ämne, nivå A2–B2.
// Format per rad: svenska = engelska = franska = italienska ("/" = flera godkända svar, det första visas).
// En rad hoppas över bara om svenskan redan finns i en kategori som har både franska och italienska. Laddas efter övriga sprak-filer.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.filter(c => c.words.some(w => w.fr && w.it)).flatMap(c => c.words.filter(w => w.fr && w.it).flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const words = rows.trim().split('\n').map(r => { const [sv, en, fr, it] = r.split('=').map(s => s.trim()); return { sv, en, fr, it }; })
      .filter(w => w.sv && w.en && w.fr && w.it)
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false; k.forEach(x => have.add(x)); return true; });
    if (words.length >= 5) sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'fr', 'it'], words });
  };

  cat('fi2-hem', 'Vardagsliv och hem (fr, it)', '🏠', `
    tvål = soap = savon = sapone
    handduk = towel = serviette = asciugamano
    tandborste = toothbrush = brosse à dents = spazzolino
    tandkräm = toothpaste = dentifrice = dentifricio
    dusch = shower = douche = doccia
    badkar = bathtub = baignoire = vasca
    toalett = toilet = toilettes = gabinetto
    tvättmedel = detergent = lessive = detersivo
    strykjärn = iron = fer à repasser = ferro da stiro
    sopor = rubbish = ordures = spazzatura
    soptunna = bin = poubelle = pattumiera
    kvast = broom = balai = scopa
    lägenhet = apartment = appartement = appartamento
    hyra = rent = loyer = affitto
    hiss = lift = ascenseur = ascensore
    trädgård = garden = jardin = giardino
    glödlampa = light bulb = ampoule = lampadina
    eluttag = socket = prise = presa
    element = radiator = radiateur = termosifone
    elräkning = electricity bill = facture d'électricité = bolletta della luce
    möbel = piece of furniture = meuble = mobile
    skrivbord = desk = bureau = scrivania
    bokhylla = bookcase = bibliothèque = libreria
    diskmaskin = dishwasher = lave-vaisselle = lavastoviglie
    tvättmaskin = washing machine = machine à laver = lavatrice
    spis = stove = cuisinière = cucina
    ugn = oven = four = forno
    mikrovågsugn = microwave = micro-ondes = forno a microonde
    frys = freezer = congélateur = congelatore`);

  cat('fi2-mat', 'Mat och dryck (fr, it)', '🍽️', `
    frukost = breakfast = petit-déjeuner = colazione
    lunch = lunch = déjeuner = pranzo
    middag = dinner = dîner = cena
    mellanmål = snack = goûter = merenda
    efterrätt = dessert = dessert = dolce
    förrätt = starter = entrée = antipasto
    huvudrätt = main course = plat principal = piatto principale
    meny = menu = carte = menù
    nota = bill = addition = conto
    dricks = tip = pourboire = mancia
    servitör = waiter = serveur = cameriere
    gaffel = fork = fourchette = forchetta
    kniv = knife = couteau = coltello
    sked = spoon = cuillère = cucchiaio
    tallrik = plate = assiette = piatto
    dricksglas = drinking glass = verre = bicchiere
    kopp = cup = tasse = tazza
    flaska = bottle = bouteille = bottiglia
    servett = napkin = serviette de table = tovagliolo
    kyckling = chicken = poulet = pollo
    korv = sausage = saucisse = salsiccia
    skinka = ham = jambon = prosciutto
    gurka = cucumber = concombre = cetriolo
    päron = pear = poire = pera
    druva = grape = raisin = uva
    persika = peach = pêche = pesca
    jordnöt = peanut = cacahuète = arachide
    kex = biscuit = biscuit = biscotto
    choklad = chocolate = chocolat = cioccolato
    glass = ice cream = glace = gelato
    läsk = soft drink = soda = bibita gassata
    mineralvatten = mineral water = eau minérale = acqua minerale`);

  cat('fi2-kropp', 'Kropp och hälsa (fr, it)', '🩺', `
    lår = thigh = cuisse = coscia
    tå = toe = orteil = dito del piede
    nagel = nail = ongle = unghia
    handflata = palm = paume = palmo
    häl = heel = talon = tallone
    bröst = chest = poitrine = petto
    hals = throat = gorge = gola
    kind = cheek = joue = guancia
    ansikte = face = visage = viso
    skägg = beard = barbe = barba
    mustasch = moustache = moustache = baffi
    leende = smile = sourire = sorriso
    smärta = pain = douleur = dolore
    huvudvärk = headache = mal de tête = mal di testa
    magont = stomachache = mal au ventre = mal di pancia
    halsont = sore throat = mal de gorge = mal di gola
    förkylning = cold = rhume = raffreddore
    influensa = flu = grippe = influenza
    läkare = doctor = médecin = medico
    sjuk = ill = malade = malato
    frisk = healthy = en bonne santé = sano
    medicin = medicine = médicament = medicina
    vårdcentral = health centre = centre de santé = centro sanitario
    blodtryck = blood pressure = tension = pressione
    röntgen = X-ray = radiographie = radiografia
    träning = exercise = entraînement = allenamento
    vila = to rest = se reposer = riposare
    skada = injury = blessure = ferita`);

  cat('fi2-resor', 'Resor (fr, it)', '✈️', `
    pass = passport = passeport = passaporto
    tull = customs = douane = dogana
    bagage = luggage = bagages = bagaglio
    avgång = departure = départ = partenza
    ankomst = arrival = arrivée = arrivo
    försening = delay = retard = ritardo
    inställd = cancelled = annulé = cancellato
    perrong = platform = quai = banchina
    spår = track = voie = binario
    incheckning = check-in = enregistrement = accettazione
    bokning = booking = réservation = prenotazione
    rum = room = chambre = camera
    vandrarhem = hostel = auberge de jeunesse = ostello
    campingplats = campsite = camping = campeggio
    tält = tent = tente = tenda
    sovsäck = sleeping bag = sac de couchage = sacco a pelo
    sevärdhet = sight = curiosité = attrazione
    turist = tourist = touriste = turista
    guide = guide = guide = guida
    utflykt = excursion = excursion = gita
    semester = holiday = vacances = vacanza
    utlandet = abroad = étranger = estero
    valuta = currency = monnaie = valuta
    växelkurs = exchange rate = taux de change = tasso di cambio
    hyrbil = rental car = voiture de location = auto a noleggio
    resa = trip = voyage = viaggio
    hemresa = return journey = retour = ritorno
    fönsterplats = window seat = place côté fenêtre = posto finestrino
    mellanlandning = stopover = escale = scalo
    gräns = border = frontière = confine
    visum = visa = visa = visto`);

  cat('fi2-stad', 'Stad och samhälle (fr, it)', '🏙️', `
    gågata = pedestrian street = rue piétonne = zona pedonale
    trottoar = pavement = trottoir = marciapiede
    övergångsställe = zebra crossing = passage piéton = strisce pedonali
    trafikljus = traffic light = feu = semaforo
    korsning = junction = carrefour = incrocio
    busshållplats = bus stop = arrêt de bus = fermata dell'autobus
    tunnelbana = metro = métro = metropolitana
    centrum = centre = centre-ville = centro
    förort = suburb = banlieue = periferia
    landsbygd = countryside = campagne = campagna
    by = village = village = villaggio
    invånare = inhabitant = habitant = abitante
    befolkning = population = population = popolazione
    adress = address = adresse = indirizzo
    postnummer = postcode = code postal = codice postale
    brevlåda = mailbox = boîte aux lettres = cassetta delle lettere
    brandkår = fire brigade = pompiers = vigili del fuoco
    brand = fire = incendie = incendio
    affär = shop = magasin = negozio
    köpcentrum = shopping centre = centre commercial = centro commerciale
    grannskap = neighbourhood = quartier = quartiere
    förening = association = association = associazione
    volontär = volunteer = bénévole = volontario
    omröstning = vote = scrutin = votazione
    parti = party = parti = partito
    politiker = politician = politicien = politico`);

  cat('fi2-arbete', 'Arbete (fr, it)', '💼', `
    chef = boss = patron = capo
    kollega = colleague = collègue = collega
    lön = salary = salaire = stipendio
    kontrakt = contract = contrat = contratto
    möte = meeting = réunion = riunione
    kontor = office = bureau = ufficio
    dator = computer = ordinateur = computer
    skrivare = printer = imprimante = stampante
    e-post = email = courriel = posta elettronica
    uppgift = task = tâche = compito
    frist = deadline = délai = scadenza
    ansökan = application = candidature = candidatura
    erfarenhet = experience = expérience = esperienza
    utbildning = education = formation = formazione
    praktik = internship = stage = tirocinio
    heltid = full time = temps plein = tempo pieno
    deltid = part time = temps partiel = part-time
    ledighet = time off = congé = congedo
    överenskommelse = agreement = accord = accordo
    kund = customer = client = cliente
    företag = company = entreprise = azienda
    arbetslös = unemployed = chômeur = disoccupato
    arbetsplats = workplace = lieu de travail = posto di lavoro
    yrke = profession = profession = professione
    befordran = promotion = promotion = promozione
    övertid = overtime = heures supplémentaires = straordinario
    presentation = presentation = présentation = presentazione
    rapport = report = rapport = rapporto
    budget = budget = budget = bilancio`);

  cat('fi2-skola', 'Skola (fr, it)', '🎓', `
    skola = school = école = scuola
    lärare = teacher = professeur = insegnante
    elev = pupil = élève = alunno
    student = student = étudiant = studente
    universitet = university = université = università
    lektion = lesson = leçon = lezione
    läxa = homework = devoirs = compiti
    prov = test = contrôle = verifica
    betyg = grade = note = voto
    examen = degree = diplôme = laurea
    ämne = subject = matière = materia
    schema = timetable = emploi du temps = orario
    rast = break = récréation = ricreazione
    krita = chalk = craie = gesso
    penna = pen = stylo = penna
    blyertspenna = pencil = crayon = matita
    suddgummi = eraser = gomme = gomma
    linjal = ruler = règle = righello
    miniräknare = calculator = calculatrice = calcolatrice
    skrivbok = notebook = cahier = quaderno
    ordbok = dictionary = dictionnaire = dizionario
    fråga = question = question = domanda
    matematik = maths = mathématiques = matematica
    historia = history = histoire = storia
    gymnastik = PE = éducation physique = ginnastica
    kurs = course = cours = corso
    stipendium = scholarship = bourse = borsa di studio
    avhandling = thesis = thèse = tesi
    föreläsning = lecture = conférence = conferenza`);

  cat('fi2-natur', 'Natur och väder (fr, it)', '🌦️', `
    dimma = fog = brouillard = nebbia
    åska = thunder = tonnerre = tuono
    storm = storm = tempête = tempesta
    hagel = hail = grêle = grandine
    temperatur = temperature = température = temperatura
    grad = degree = degré = grado
    väderprognos = weather forecast = prévisions météo = previsioni del tempo
    fuktig = humid = humide = umido
    torr = dry = sec = secco
    blåsigt = windy = venteux = ventoso
    soligt = sunny = ensoleillé = soleggiato
    värmebölja = heatwave = canicule = ondata di caldo
    ö = island = île = isola
    backe = hill = colline = collina
    dal = valley = vallée = valle
    stig = path = sentier = sentiero
    gräs = grass = herbe = erba
    jord = soil = terre = terra
    sten = stone = pierre = pietra
    sand = sand = sable = sabbia
    is = ice = glace = ghiaccio
    våg = wave = vague = onda
    miljö = environment = environnement = ambiente
    natur = nature = nature = natura
    djur = animal = animal = animale
    växt = plant = plante = pianta
    skräp = litter = déchets = rifiuti
    återvinning = recycling = recyclage = riciclaggio`);

  cat('fi2-kanslor', 'Känslor (fr, it)', '💭', `
    kärlek = love = amour = amore
    hat = hatred = haine = odio
    glädje = joy = joie = gioia
    sorg = sadness = chagrin = tristezza
    ilska = anger = colère = rabbia
    rädsla = fear = peur = paura
    oro = worry = inquiétude = preoccupazione
    stolthet = pride = fierté = orgoglio
    skam = shame = honte = vergogna
    avund = envy = envie = invidia
    längtan = longing = nostalgie = nostalgia
    ensamhet = loneliness = solitude = solitudine
    lycka = happiness = bonheur = felicità
    hopp = hope = espoir = speranza
    förtvivlan = despair = désespoir = disperazione
    lättnad = relief = soulagement = sollievo
    överraskning = surprise = surprise = sorpresa
    tråkig = boring = ennuyeux = noioso
    arg = angry = fâché = arrabbiato
    nöjd = satisfied = satisfait = soddisfatto
    stressad = stressed = stressé = stressato
    trygg = secure = rassuré = sicuro
    nervös = nervous = nerveux = nervoso
    förälskad = in love = amoureux = innamorato`);

  cat('fi2-verb', 'Vanliga verb (fr, it)', '🏃', `
    ge = to give = donner = dare
    ta = to take = prendre = prendere
    komma = to come = venir = venire
    vilja = to want = vouloir = volere
    kunna = to be able = pouvoir = potere
    måste = must = devoir = dovere
    veta = to know = savoir = sapere
    känna = to feel = sentir = sentire
    bo = to live = habiter = abitare
    laga = to repair = réparer = riparare
    tvätta = to wash = laver = lavare
    städa = to clean = nettoyer = pulire
    laga mat = to cook = cuisiner = cucinare
    betala = to pay = payer = pagare
    ringa = to call = appeler = chiamare
    svara = to answer = répondre = rispondere
    fråga = to ask = demander = chiedere
    berätta = to tell = raconter = raccontare
    visa = to show = montrer = mostrare
    bära = to carry = porter = portare
    kasta = to throw = jeter = gettare
    dra = to pull = tirer = tirare
    trycka = to push = pousser = spingere
    hoppa = to jump = sauter = saltare
    lära sig = to learn = apprendre = imparare
    träffa = to meet = rencontrer = incontrare
    använda = to use = utiliser = usare
    försöka = to try = essayer = provare
    ändra = to change = changer = cambiare
    fortsätta = to continue = continuer = continuare
    sluta = to stop = arrêter = smettere
    vinna = to win = gagner = vincere
    förlora = to lose = perdre = perdere
    ha = to have = avoir = avere
    vara = to be = être = essere`);

  cat('fi2-adj', 'Vanliga adjektiv (fr, it)', '🔤', `
    tung = heavy = lourd = pesante
    lätt = light = léger = leggero
    svår = difficult = difficile = difficile
    enkel = simple = simple = semplice
    billig = cheap = bon marché = economico
    dyr = expensive = cher = caro
    ren = clean = propre = pulito
    smutsig = dirty = sale = sporco
    tom = empty = vide = vuoto
    full = full = plein = pieno
    tyst = quiet = silencieux = silenzioso
    högljudd = loud = bruyant = rumoroso
    mjuk = soft = doux = morbido
    hård = hard = dur = duro
    djup = deep = profond = profondo
    grund = shallow = peu profond = poco profondo
    bred = wide = large = largo
    smal = narrow = étroit = stretto
    tjock = thick = épais = spesso
    tunn = thin = mince = sottile
    rolig = funny = amusant = divertente
    vacker = beautiful = beau = bello
    ful = ugly = laid = brutto
    ung = young = jeune = giovane
    rik = rich = riche = ricco
    fattig = poor = pauvre = povero
    trött = tired = fatigué = stanco
    hungrig = hungry = affamé = affamato
    sann = true = vrai = vero
    farlig = dangerous = dangereux = pericoloso
    viktig = important = important = importante`);

  cat('fi2-tid', 'Tid och datum (fr, it)', '⏰', `
    sekund = second = seconde = secondo
    minut = minute = minute = minuto
    timme = hour = heure = ora
    dag = day = jour = giorno
    natt = night = nuit = notte
    morgon = morning = matin = mattina
    eftermiddag = afternoon = après-midi = pomeriggio
    kväll = evening = soir = sera
    midnatt = midnight = minuit = mezzanotte
    månad = month = mois = mese
    år = year = an = anno
    datum = date = date = data
    kalender = calendar = calendrier = calendario
    födelsedag = birthday = anniversaire = compleanno
    helg = weekend = week-end = fine settimana
    vardag = weekday = jour de semaine = giorno feriale
    ofta = often = souvent = spesso
    sällan = rarely = rarement = raramente
    alltid = always = toujours = sempre
    aldrig = never = jamais = mai
    ibland = sometimes = parfois = a volte
    just nu = right now = en ce moment = adesso
    snart = soon = bientôt = presto
    sent = late = tard = tardi
    tidigt = early = tôt = di buon'ora
    före = before = avant = prima
    efter = after = après = dopo
    ikväll = tonight = ce soir = stasera
    förra veckan = last week = la semaine dernière = la settimana scorsa
    nästa vecka = next week = la semaine prochaine = la settimana prossima`);

  cat('fi2-fritid', 'Fritid och kultur (fr, it)', '🎭', `
    hobby = hobby = loisir = passatempo
    film = film = film = film
    bio = cinema = cinéma = cinema
    konsert = concert = concert = concerto
    utställning = exhibition = exposition = mostra
    målning = painting = peinture = dipinto
    fotografi = photograph = photographie = fotografia
    fotboll = football = football = calcio
    tennis = tennis = tennis = tennis
    simning = swimming = natation = nuoto
    skidor = skis = skis = sci
    fiska = to fish = pêcher = pescare
    vandring = hike = randonnée = escursione
    schack = chess = échecs = scacchi
    kortspel = card game = jeu de cartes = gioco di carte
    brädspel = board game = jeu de société = gioco da tavolo
    match = match = match = partita
    mål = goal = but = gol
    vinnare = winner = gagnant = vincitore
    roman = novel = roman = romanzo
    dikt = poem = poème = poesia
    serie = series = série = serie
    radio = radio = radio = radio
    konst = art = art = arte
    kamera = camera = appareil photo = macchina fotografica`);

  cat('fi2-uttryck', 'Uttryck och idiom (fr, it)', '💬', `
    ha tur = to be lucky = avoir de la chance = avere fortuna
    ha bråttom = to be in a hurry = être pressé = avere fretta
    ha rätt = to be right = avoir raison = avere ragione
    ha fel = to be wrong = avoir tort = avere torto
    vad synd = what a pity = quel dommage = che peccato
    ingen fara = no worries = pas de souci = non c'è problema
    det gör inget = it doesn't matter = ça ne fait rien = non importa
    med nöje = with pleasure = avec plaisir = con piacere
    på riktigt = for real = pour de vrai = davvero
    för länge sedan = long ago = il y a longtemps = tanto tempo fa
    i alla fall = anyway = en tout cas = in ogni caso
    till exempel = for example = par exemple = per esempio
    på grund av = because of = à cause de = a causa di
    i stället för = instead of = au lieu de = invece di
    det beror på = it depends = ça dépend = dipende
    det är dags = it is time = il est temps = è ora
    ta det lugnt = take it easy = du calme = con calma
    slå två flugor i en smäll = to kill two birds with one stone = faire d'une pierre deux coups = prendere due piccioni con una fava
    det öser ner = it's pouring = il pleut des cordes = piove a dirotto
    ha huvudet i molnen = to have one's head in the clouds = avoir la tête dans les nuages = avere la testa fra le nuvole
    ge upp = to give up = abandonner = arrendersi
    i förväg = in advance = à l'avance = in anticipo
    ta hand om dig = take care = prends soin de toi = abbi cura di te
    vad är klockan = what time is it = quelle heure est-il = che ore sono
    mitt i prick = spot on = en plein dans le mille = nel segno
    det är lugnt = it's fine = c'est cool = va bene`);
})();
