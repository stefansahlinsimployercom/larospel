// ~400 nya ord på tyska (svenska + engelska) – 16 ämnen × ca 25 ord under Språk › Välj ämne. Nivå A2–B2.
// Tyska: substantiv utan artikel i fältet, som i sprak.js (versal för substantiv).
// Format per rad: svenska = engelska = tyska ("/" = flera godkända svar, det första visas).
// Dedupen är PER SPRÅK: ett ord hoppas över om dess svenska ord redan finns i en kategori som har just det språket.
// Måste laddas efter sprak.js m.fl. Språk-filer.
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

  cat('de', 'de2-hem', 'Vardagsliv och hem', '🏠', `
    lägenhet = apartment/flat = Wohnung
    hyra = rent = Miete
    granne = neighbour/neighbor = Nachbar
    trädgård = garden = Garten
    balkong = balcony = Balkon
    tak = roof/ceiling = Dach
    hiss = elevator/lift = Aufzug/Fahrstuhl
    tvättmaskin = washing machine = Waschmaschine
    dammsugare = vacuum cleaner = Staubsauger
    handduk = towel = Handtuch
    tvål = soap = Seife
    borste = brush = Bürste
    skåp = cupboard/cabinet = Schrank
    hylla = shelf = Regal
    matta = carpet/rug = Teppich
    gardin = curtain = Vorhang
    glödlampa = light bulb = Glühbirne
    sopor = rubbish/garbage = Müll
    disk = dishes = Geschirr
    diska = to do the dishes = abwaschen/spülen
    flytta = to move (house) = umziehen
    värme = heating/warmth = Heizung
    hyresvärd = landlord = Vermieter
    nyckelring = key ring = Schlüsselbund
    brevlåda = mailbox/letterbox = Briefkasten`);

  cat('de', 'de2-mat', 'Mat och dryck', '🥘', `
    nudlar = noodles = Nudeln
    pannkaka = pancake = Pfannkuchen
    gurka = cucumber = Gurke
    morot = carrot = Karotte/Möhre
    lök = onion = Zwiebel
    vitlök = garlic = Knoblauch
    svamp = mushroom = Pilz
    jordgubbe = strawberry = Erdbeere
    citron = lemon = Zitrone
    päron = pear = Birne
    druva = grape = Traube
    grädde = cream = Sahne
    yoghurt = yogurt = Joghurt
    honung = honey = Honig
    mjöl = flour = Mehl
    peppar = pepper = Pfeffer
    olja = oil = Öl
    ättika = vinegar = Essig
    öl = beer = Bier
    vin = wine = Wein
    grillad kyckling = roast chicken = Brathähnchen
    stek = roast/steak = Braten
    kaka = cake = Kuchen
    glass = ice cream = Eis
    smaklig måltid = enjoy your meal = Guten Appetit`);

  cat('de', 'de2-kropp', 'Kropp och hälsa', '🩺', `
    hals = throat/neck = Hals
    axel = shoulder = Schulter
    arm = arm = Arm
    knä = knee = Knie
    fot = foot = Fuß
    tå = toe = Zeh
    hud = skin = Haut
    blod = blood = Blut
    lunga = lung = Lunge
    hjärna = brain = Gehirn
    muskel = muscle = Muskel
    läkare = doctor = Arzt
    sjuksköterska = nurse = Krankenschwester
    sjukhus = hospital = Krankenhaus
    apotek = pharmacy = Apotheke
    medicin = medicine = Medikament
    recept = prescription = Rezept
    feber = fever = Fieber
    förkylning = cold = Erkältung
    huvudvärk = headache = Kopfschmerzen
    ont = pain = Schmerz
    skada = injury = Verletzung
    allergi = allergy = Allergie
    spruta = injection/shot = Spritze
    må bra = to feel well = sich wohlfühlen`);

  cat('de', 'de2-resa', 'Resor och transport', '🧳', `
    pass = passport = Reisepass
    tull = customs = Zoll
    avgång = departure = Abfahrt
    ankomst = arrival = Ankunft
    försening = delay = Verspätung
    spår = platform/track = Gleis
    hållplats = bus stop = Haltestelle
    taxi = taxi = Taxi
    färja = ferry = Fähre
    motorväg = motorway/highway = Autobahn
    bensinstation = petrol station = Tankstelle
    parkering = parking = Parkplatz
    körkort = driving licence = Führerschein
    trafikljus = traffic light = Ampel
    korsning = crossing/intersection = Kreuzung
    bro = bridge = Brücke
    tunnel = tunnel = Tunnel
    hyrbil = rental car = Mietwagen
    bagage = luggage = Gepäck
    campingplats = campsite = Campingplatz
    vandrarhem = hostel = Jugendherberge
    boka = to book = buchen
    avboka = to cancel = stornieren
    sevärdhet = sights/attraction = Sehenswürdigkeit
    utflykt = excursion = Ausflug`);

  cat('de', 'de2-stad', 'Stad och samhälle', '🏙️', `
    torg = square = Platz
    kyrka = church = Kirche
    stadshus = town hall = Rathaus
    bibliotek = library = Bibliothek
    museum = museum = Museum
    park = park = Park
    affär = shop/store = Geschäft/Laden
    marknad = market = Markt
    bageri = bakery = Bäckerei
    postkontor = post office = Post
    bank = bank = Bank
    polis = police = Polizei
    brandkår = fire brigade = Feuerwehr
    invånare = inhabitant = Einwohner
    medborgare = citizen = Bürger
    regering = government = Regierung
    val = election = Wahl
    lag = law = Gesetz
    skatt = tax = Steuer
    förening = club/association = Verein
    grannskap = neighbourhood = Viertel
    förort = suburb = Vorort
    landsbygd = countryside = Land
    byggnad = building = Gebäude
    trafik = traffic = Verkehr`);

  cat('de', 'de2-arbete', 'Arbete och ekonomi', '💶', `
    anställd = employee = Angestellter/Mitarbeiter
    arbetsgivare = employer = Arbeitgeber
    intervju = interview = Vorstellungsgespräch
    avtal = contract = Vertrag
    uppsägning = notice/dismissal = Kündigung
    pension = pension/retirement = Rente
    karriär = career = Karriere
    erfarenhet = experience = Erfahrung
    ansvar = responsibility = Verantwortung
    försäljning = sales = Verkauf
    kvitto = receipt = Quittung
    faktura = invoice = Rechnung
    pengar = money = Geld
    sedel = banknote = Geldschein
    mynt = coin = Münze
    konto = account = Konto
    spara = to save = sparen
    låna = to borrow = leihen
    skuld = debt = Schuld
    ränta = interest = Zins
    budget = budget = Haushalt
    vinst = profit = Gewinn
    förlust = loss = Verlust
    prisnivå = price level = Preisniveau
    rabatt = discount = Rabatt`);

  cat('de', 'de2-skola', 'Skola och utbildning', '🎓', `
    lektion = lesson = Unterrichtsstunde
    ämne = subject = Fach
    rast = break = Pause
    tavla = blackboard/board = Tafel
    skolväska = school bag = Schulranzen
    penna = pencil/pen = Stift
    suddgummi = eraser = Radiergummi
    ordbok = dictionary = Wörterbuch
    övning = exercise = Übung
    fel = mistake = Fehler
    rätt = correct = richtig
    examen = exam = Prüfung
    diplom = diploma = Abschluss
    student = student = Student
    föreläsning = lecture = Vorlesung
    kurs = course = Kurs
    betygsätta = to grade = benoten
    lära sig = to learn = lernen
    undervisa = to teach = unterrichten
    plugga = to study = studieren
    repetera = to revise = wiederholen
    stipendium = scholarship = Stipendium
    gymnasium = upper secondary school = Gymnasium
    lärling = apprentice = Lehrling
    avhandling = thesis = Abschlussarbeit`);

  cat('de', 'de2-natur', 'Natur och väder', '⛅', `
    väder = weather = Wetter
    temperatur = temperature = Temperatur
    solsken = sunshine = Sonnenschein
    åskväder = thunderstorm = Gewitter
    regnbåge = rainbow = Regenbogen
    hagel = hail = Hagel
    frost = frost = Frost
    torka = drought = Dürre
    översvämning = flood = Überschwemmung
    jordbävning = earthquake = Erdbeben
    ängen = meadow = Wiese
    fält = field = Feld
    kulle = hill = Hügel
    udde = headland = Landzunge
    kust = coast = Küste
    våg = wave = Welle
    skogsstig = forest path = Waldweg
    gran = spruce = Fichte
    ek = oak = Eiche
    ros = rose = Rose
    insekt = insect = Insekt
    fjäril = butterfly = Schmetterling
    ekorre = squirrel = Eichhörnchen
    igelkott = hedgehog = Igel
    solnedgång = sunset = Sonnenuntergang`);

  cat('de', 'de2-kansla', 'Känslor och personlighet', '😊', `
    rädsla = fear = Angst
    glädje = joy = Freude
    sorg = grief/sadness = Trauer
    ilska = anger = Wut
    överraskning = surprise = Überraschung
    skam = shame = Scham
    stolthet = pride = Stolz
    svartsjuka = jealousy = Eifersucht
    kärlek = love = Liebe
    hopp = hope = Hoffnung
    tålamod = patience = Geduld
    humor = humour = Humor
    vänlig = friendly = freundlich
    snäll = kind = nett
    ärlig = honest = ehrlich
    blyg = shy = schüchtern
    modig = brave = mutig
    envis = stubborn = stur
    lat = lazy = faul
    flitig = diligent = fleißig
    nyfiken = curious = neugierig
    nervös = nervous = nervös
    avundsjuk = envious = neidisch
    självsäker = self-confident = selbstbewusst
    besviken = disappointed = enttäuscht`);

  cat('de', 'de2-verb', 'Vanliga verb och trennbare Verben', '🔧', `
    stå upp = to get up = aufstehen
    ringa upp = to phone = anrufen
    köpa in = to shop = einkaufen
    komma an = to arrive = ankommen
    avgå = to depart = abfahren
    stiga på = to get on = einsteigen
    stiga av = to get off = aussteigen
    byta tåg = to change trains = umsteigen
    ta med = to bring along = mitbringen
    titta på tv = to watch tv = fernsehen
    ha på sig = to wear = anziehen
    klä av = to undress = ausziehen
    slå på = to switch on = einschalten
    stänga av = to switch off = ausschalten
    kolla upp = to look up = nachschlagen
    delta = to take part = teilnehmen
    träffas = to meet = treffen
    bjuda in = to invite = einladen
    bestämma = to decide = entscheiden
    försöka = to try = versuchen
    berätta = to tell = erzählen
    förklara = to explain = erklären
    använda = to use = benutzen
    lova = to promise = versprechen
    tänka = to think = denken`);

  cat('de', 'de2-adj', 'Vanliga adjektiv', '🎯', `
    bred = wide = breit
    smal = narrow = schmal
    tung = heavy = schwer
    lätt = light = leicht
    hård = hard = hart
    mjuk = soft = weich
    våt = wet = nass
    torr = dry = trocken
    mörk = dark = dunkel
    ljus = bright/light = hell
    tyst = quiet = leise
    högljudd = loud = laut
    farlig = dangerous = gefährlich
    säker = safe = sicher
    viktig = important = wichtig
    nödvändig = necessary = notwendig
    möjlig = possible = möglich
    omöjlig = impossible = unmöglich
    nyttig = useful = nützlich
    ledig = free/vacant = frei
    upptagen = busy/occupied = besetzt
    sällsynt = rare = selten
    vanlig = common = üblich
    konstig = strange = seltsam
    tydlig = clear = deutlich`);

  cat('de', 'de2-tid', 'Tid och datum', '🕐', `
    klocka = clock/watch = Uhr
    timme = hour = Stunde
    minut = minute = Minute
    sekund = second = Sekunde
    morgon = morning = Morgen
    förmiddag = late morning = Vormittag
    eftermiddag = afternoon = Nachmittag
    kväll = evening = Abend
    natt = night = Nacht
    midnatt = midnight = Mitternacht
    månad = month = Monat
    år = year = Jahr
    århundrade = century = Jahrhundert
    helg = weekend/holiday = Wochenende
    födelsedag = birthday = Geburtstag
    nyår = New Year = Neujahr
    påsk = Easter = Ostern
    jul = Christmas = Weihnachten
    nyligen = recently = neulich
    snart = soon = bald
    sedan = then/since = dann
    förut = before = vorher
    sällan = rarely = selten
    ofta = often = oft
    alltid = always = immer`);

  cat('de', 'de2-fritid', 'Fritid och sport', '⚽', `
    fotboll = football/soccer = Fußball
    handboll = handball = Handball
    tennis = tennis = Tennis
    simning = swimming = Schwimmen
    skidor = skis = Ski
    skridskor = ice skates = Schlittschuhe
    löpning = running = Laufen
    träning = training/workout = Training
    lag = team = Mannschaft
    match = match = Spiel
    seger = victory = Sieg
    nederlag = defeat = Niederlage
    mål = goal = Tor
    domare = referee = Schiedsrichter
    publik = audience/crowd = Publikum
    hobby = hobby = Hobby
    fiska = to fish = angeln
    vandra = to hike = wandern
    cykla = to cycle = Rad fahren
    segla = to sail = segeln
    måla = to paint = malen
    sticka = to knit = stricken
    samla = to collect = sammeln
    brädspel = board game = Brettspiel
    pyssel = crafts = Basteln`);

  cat('de', 'de2-teknik', 'Teknik och internet', '💻', `
    dator = computer = Computer/Rechner
    skärm = screen = Bildschirm
    tangentbord = keyboard = Tastatur
    datormus = computer mouse = Maus
    mobiltelefon = mobile phone = Handy
    laddare = charger = Ladegerät
    batteri = battery = Batterie/Akku
    lösenord = password = Passwort
    användarnamn = username = Benutzername
    e-post = email = E-Mail
    meddelande = message = Nachricht
    bilaga = attachment = Anhang
    webbplats = website = Webseite
    nätverk = network = Netzwerk
    trådlöst = wireless = drahtlos
    ladda ner = to download = herunterladen
    ladda upp = to upload = hochladen
    spara fil = to save a file = abspeichern
    radera = to delete = löschen
    uppdatering = update = Aktualisierung
    program = program = Programm
    appen = app = App
    sökmotor = search engine = Suchmaschine
    skrivare = printer = Drucker
    molnet = cloud = Cloud`);

  cat('de', 'de2-kultur', 'Kultur och media', '🎭', `
    film = film = Film
    biograf = cinema = Kino
    teater = theatre = Theater
    konsert = concert = Konzert
    utställning = exhibition = Ausstellung
    konstnär = artist = Künstler
    författare = author = Schriftsteller
    roman = novel = Roman
    dikt = poem = Gedicht
    tidning = newspaper = Zeitung
    tidskrift = magazine = Zeitschrift
    nyheter = news = Nachrichten
    rubrik = headline = Schlagzeile
    reklam = advertisement = Werbung
    tv-program = programme = Sendung
    kanal = channel = Sender
    skådespelare = actor = Schauspieler
    regissör = director = Regisseur
    sångare = singer = Sänger
    låt = song = Lied
    sång = singing = Gesang
    band = band = Band
    publicera = to publish = veröffentlichen
    berömd = famous = berühmt
    tradition = tradition = Brauch`);

  cat('de', 'de2-uttryck', 'Uttryck och fraser (Redewendungen)', '💬', `
    det spelar ingen roll = it doesn't matter = Das ist egal
    ingen fara = no problem = Kein Problem
    förlåt, hur sa? = pardon? = Wie bitte?
    jag förstår inte = I don't understand = Ich verstehe nicht
    kan du upprepa det? = can you repeat that? = Können Sie das wiederholen?
    hur långt är det? = how far is it? = Wie weit ist es?
    vad kostar det? = how much is it? = Was kostet das?
    jag tar den = I'll take it = Ich nehme es
    jag har ingen aning = I have no idea = Ich habe keine Ahnung
    det stämmer = that's right = Das stimmt
    tyvärr = unfortunately = leider
    lycka till = good luck = Viel Glück
    grattis = congratulations = Herzlichen Glückwunsch
    skål = cheers = Prost
    krya på dig = get well soon = Gute Besserung
    ha en bra dag = have a nice day = Schönen Tag noch
    vi ses = see you = Bis bald
    det beror på = it depends = Das kommt darauf an
    precis = exactly = genau
    kanske = maybe = vielleicht
    naturligtvis = of course = natürlich
    jag håller med = I agree = Ich stimme zu
    ha tålamod = be patient = Nur Geduld
    i alla fall = anyway = jedenfalls
    det är synd = it's a pity = Schade`);
})();
