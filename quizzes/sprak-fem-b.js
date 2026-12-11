// ~520 nya ord på fem språk i taget: tyska, franska, italienska, holländska och polska (plus svenska och engelska) – 21 ämnen × ca 25 ord under Språk › Välj ämne. Nivå A2–B2.
// Tyska: substantiv utan artikel i fältet, med versal (som i sprak.js).
// Format per rad: svenska = engelska = tyska = franska = italienska = holländska = polska ("/" = flera godkända svar, det första visas).
// Dedupen är PER SPRÅK-UPPSÄTTNING: en rad hoppas över om dess svenska ord redan finns i en kategori som har ALLA fem språken de, fr, it, nl, pl.
// Måste laddas efter sprak.js m.fl. Språk-filer.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const L5 = ['de', 'fr', 'it', 'nl', 'pl'];
  const hasAll = c => !c.langs || L5.every(l => c.langs.includes(l));
  const have = new Set(sprak.categories.filter(hasAll).flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const words = rows.trim().split('\n').map(r => { const [sv, en, de, fr, it, nl, pl] = r.split('=').map(s => s.trim()); return { sv, en, de, fr, it, nl, pl }; })
      .filter(w => w.sv && w.en && w.de && w.fr && w.it && w.nl && w.pl)
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false; k.forEach(x => have.add(x)); return true; });
    if (words.length >= 5) sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'de', 'fr', 'it', 'nl', 'pl'], words });
  };

  cat('f5b-hem', 'Vardagsliv hemma (fem språk)', '🏠', `
    tvål = soap = Seife = savon = sapone = zeep = mydło
    handduk = towel = Handtuch = serviette = asciugamano = handdoek = ręcznik
    tandborste = toothbrush = Zahnbürste = brosse à dents = spazzolino = tandenborstel = szczoteczka do zębów
    nyckel = key = Schlüssel = clé = chiave = sleutel = klucz
    dörr = door = Tür = porte = porta = deur = drzwi
    fönster = window = Fenster = fenêtre = finestra = raam = okno
    stol = chair = Stuhl = chaise = sedia = stoel = krzesło
    bord = table = Tisch = table = tavolo = tafel = stół
    tak = roof = Dach = toit = tetto = dak = dach
    städa = to tidy up = aufräumen = ranger = riordinare = opruimen = sprzątać
    tvätta = to wash = waschen = laver = lavare = wassen = prać
    diska = to do the dishes = abwaschen = faire la vaisselle = lavare i piatti = afwassen = zmywać
    sopor = rubbish = Müll = déchets = spazzatura = afval = śmieci
    dammsugare = vacuum cleaner = Staubsauger = aspirateur = aspirapolvere = stofzuiger = odkurzacz
    tvättmaskin = washing machine = Waschmaschine = machine à laver = lavatrice = wasmachine = pralka
    glödlampa = light bulb = Glühbirne = ampoule = lampadina = gloeilamp = żarówka
    hylla = shelf = Regal = étagère = scaffale = plank = półka
    garderob = wardrobe = Kleiderschrank = armoire = armadio = kledingkast = szafa
    gardin = curtain = Vorhang = rideau = tenda = gordijn = zasłona
    matta = rug = Teppich = tapis = tappeto = tapijt = dywan
    klocka = clock = Uhr = horloge = orologio = klok = zegar
    granne = neighbour = Nachbar = voisin = vicino = buur = sąsiad
    hyresvärd = landlord = Vermieter = propriétaire = proprietario = verhuurder = właściciel
    trädgård = garden = Garten = jardin = giardino = tuin = ogród
    balkong = balcony = Balkon = balcon = balcone = balkon = balkon
  `);

  cat('f5b-mat', 'Mat och dryck (fem språk)', '🍞', `
    bröd = bread = Brot = pain = pane = brood = chleb
    ost = cheese = Käse = fromage = formaggio = kaas = ser
    smör = butter = Butter = beurre = burro = boter = masło
    ägg = egg = Ei = œuf = uovo = ei = jajko
    mjölk = milk = Milch = lait = latte = melk = mleko
    socker = sugar = Zucker = sucre = zucchero = suiker = cukier
    salt = salt = Salz = sel = sale = zout = sól
    peppar = pepper = Pfeffer = poivre = pepe = peper = pieprz
    ris = rice = Reis = riz = riso = rijst = ryż
    pasta = pasta = Nudeln = pâtes = pasta = pasta = makaron
    kyckling = chicken = Hähnchen = poulet = pollo = kip = kurczak
    fisk = fish = Fisch = poisson = pesce = vis = ryba
    kött = meat = Fleisch = viande = carne = vlees = mięso
    skinka = ham = Schinken = jambon = prosciutto = ham = szynka
    korv = sausage = Wurst = saucisse = salsiccia = worst = kiełbasa
    potatis = potato = Kartoffel = pomme de terre = patata = aardappel = ziemniak
    tomat = tomato = Tomate = tomate = pomodoro = tomaat = pomidor
    gurka = cucumber = Gurke = concombre = cetriolo = komkommer = ogórek
    lök = onion = Zwiebel = oignon = cipolla = ui = cebula
    vitlök = garlic = Knoblauch = ail = aglio = knoflook = czosnek
    äpple = apple = Apfel = pomme = mela = appel = jabłko
    banan = banana = Banane = banane = banana = banaan = banan
    citron = lemon = Zitrone = citron = limone = citroen = cytryna
    jordgubbe = strawberry = Erdbeere = fraise = fragola = aardbei = truskawka
    honung = honey = Honig = miel = miele = honing = miód
  `);

  cat('f5b-restaurang', 'På restaurang (fem språk)', '🍽️', `
    meny = menu = Speisekarte = carte = menu = menukaart = jadłospis
    servitör = waiter = Kellner = serveur = cameriere = ober = kelner
    nota = bill = Rechnung = addition = conto = rekening = rachunek
    dricks = tip = Trinkgeld = pourboire = mancia = fooi = napiwek
    förrätt = starter = Vorspeise = entrée = antipasto = voorgerecht = przystawka
    huvudrätt = main course = Hauptgericht = plat principal = secondo piatto = hoofdgerecht = danie główne
    efterrätt = dessert = Nachspeise = dessert = dolce = nagerecht = deser
    bokning = reservation = Reservierung = réservation = prenotazione = reservering = rezerwacja
    gaffel = fork = Gabel = fourchette = forchetta = vork = widelec
    kniv = knife = Messer = couteau = coltello = mes = nóż
    sked = spoon = Löffel = cuillère = cucchiaio = lepel = łyżka
    tallrik = plate = Teller = assiette = piatto = bord = talerz
    glas = glass = Glas = verre = bicchiere = glas = szklanka
    servett = napkin = Serviette = serviette = tovagliolo = servet = serwetka
    flaska = bottle = Flasche = bouteille = bottiglia = fles = butelka
    kaffe = coffee = Kaffee = café = caffè = koffie = kawa
    te = tea = Tee = thé = tè = thee = herbata
    vin = wine = Wein = vin = vino = wijn = wino
    öl = beer = Bier = bière = birra = bier = piwo
    vatten = water = Wasser = eau = acqua = water = woda
    soppa = soup = Suppe = soupe = zuppa = soep = zupa
    sallad = salad = Salat = salade = insalata = salade = sałatka
    biff = steak = Steak = steak = bistecca = biefstuk = befsztyk
    glass = ice cream = Speiseeis = glace = gelato = ijsje = lody
    kock = chef = Koch = cuisinier = cuoco = kok = kucharz
  `);

  cat('f5b-kropp', 'Kroppen (fem språk)', '🧍', `
    huvud = head = Kopf = tête = testa = hoofd = głowa
    hals = neck = Hals = cou = collo = nek = szyja
    axel = shoulder = Schulter = épaule = spalla = schouder = bark
    arm = arm = Arm = bras = braccio = arm = ramię
    armbåge = elbow = Ellbogen = coude = gomito = elleboog = łokieć
    hand = hand = Hand = main = mano = hand = dłoń
    finger = finger = Finger = doigt = dito = vinger = palec
    knä = knee = Knie = genou = ginocchio = knie = kolano
    fot = foot = Fuß = pied = piede = voet = stopa
    tå = toe = Zeh = orteil = dito del piede = teen = palec u nogi
    mage = stomach = Bauch = ventre = pancia = buik = brzuch
    rygg = back = Rücken = dos = schiena = rug = plecy
    bröst = chest = Brust = poitrine = petto = borst = klatka piersiowa
    hjärta = heart = Herz = cœur = cuore = hart = serce
    lunga = lung = Lunge = poumon = polmone = long = płuco
    blod = blood = Blut = sang = sangue = bloed = krew
    ben = bone = Knochen = os = osso = bot = kość
    hud = skin = Haut = peau = pelle = huid = skóra
    hår = hair = Haar = cheveux = capelli = haar = włosy
    öga = eye = Auge = œil = occhio = oog = oko
    öra = ear = Ohr = oreille = orecchio = oor = ucho
    näsa = nose = Nase = nez = naso = neus = nos
    mun = mouth = Mund = bouche = bocca = mond = usta
    tand = tooth = Zahn = dent = dente = tand = ząb
    tunga = tongue = Zunge = langue = lingua = tong = język
  `);

  cat('f5b-halsa', 'Hälsa och sjukvård (fem språk)', '🩺', `
    läkare = doctor = Arzt = médecin = medico = arts = lekarz
    sjukhus = hospital = Krankenhaus = hôpital = ospedale = ziekenhuis = szpital
    apotek = pharmacy = Apotheke = pharmacie = farmacia = apotheek = apteka
    medicin = medicine = Medikament = médicament = medicina = medicijn = lek
    recept = prescription = Rezept = ordonnance = ricetta = recept = recepta
    feber = fever = Fieber = fièvre = febbre = koorts = gorączka
    förkylning = cold = Erkältung = rhume = raffreddore = verkoudheid = przeziębienie
    hosta = cough = Husten = toux = tosse = hoest = kaszel
    huvudvärk = headache = Kopfschmerzen = mal de tête = mal di testa = hoofdpijn = ból głowy
    smärta = pain = Schmerz = douleur = dolore = pijn = ból
    allergi = allergy = Allergie = allergie = allergia = allergie = alergia
    vaccin = vaccine = Impfstoff = vaccin = vaccino = vaccin = szczepionka
    operation = surgery = Operation = opération = operazione = operatie = operacja
    tablett = pill = Tablette = comprimé = pastiglia = tablet = tabletka
    plåster = plaster = Pflaster = pansement = cerotto = pleister = plaster
    röntgen = X-ray = Röntgenbild = radiographie = radiografia = röntgenfoto = zdjęcie rentgenowskie
    sjuksköterska = nurse = Krankenschwester = infirmière = infermiera = verpleegster = pielęgniarka
    tandläkare = dentist = Zahnarzt = dentiste = dentista = tandarts = dentysta
    patient = patient = Patient = patient = paziente = patiënt = pacjent
    sjukdom = illness = Krankheit = maladie = malattia = ziekte = choroba
    skada = injury = Verletzung = blessure = ferita = verwonding = uraz
    blodtryck = blood pressure = Blutdruck = tension = pressione sanguigna = bloeddruk = ciśnienie krwi
    sömn = sleep = Schlaf = sommeil = sonno = slaap = sen
    kondition = fitness = Kondition = condition physique = forma fisica = conditie = kondycja
    frisk = healthy = gesund = en bonne santé = sano = gezond = zdrowy
  `);

  cat('f5b-resor', 'Resor och semester (fem språk)', '🧳', `
    pass = passport = Reisepass = passeport = passaporto = paspoort = paszport
    visum = visa = Visum = visa = visto = visum = wiza
    bagage = luggage = Gepäck = bagages = bagaglio = bagage = bagaż
    avgång = departure = Abflug = départ = partenza = vertrek = odlot
    ankomst = arrival = Ankunft = arrivée = arrivo = aankomst = przyjazd
    försening = delay = Verspätung = retard = ritardo = vertraging = opóźnienie
    incheckning = check-in = Check-in = enregistrement = accettazione = check-in = odprawa
    boardingkort = boarding pass = Bordkarte = carte d'embarquement = carta d'imbarco = instapkaart = karta pokładowa
    tull = customs = Zoll = douane = dogana = douane = cło
    semester = holiday = Urlaub = vacances = vacanza = vakantie = wakacje
    turist = tourist = Tourist = touriste = turista = toerist = turysta
    guide = guide = Reiseleiter = guide = guida = gids = przewodnik
    sevärdhet = sight = Sehenswürdigkeit = attraction = attrazione = bezienswaardigheid = atrakcja
    utflykt = excursion = Ausflug = excursion = gita = uitstapje = wycieczka
    rundresa = tour = Rundreise = circuit = giro turistico = rondreis = objazd
    kamera = camera = Kamera = appareil photo = macchina fotografica = camera = aparat
    solglasögon = sunglasses = Sonnenbrille = lunettes de soleil = occhiali da sole = zonnebril = okulary przeciwsłoneczne
    ryggsäck = backpack = Rucksack = sac à dos = zaino = rugzak = plecak
    tält = tent = Zelt = tente = tenda da campeggio = tent = namiot
    camping = campsite = Campingplatz = camping = campeggio = camping = kemping
    vandrarhem = hostel = Jugendherberge = auberge de jeunesse = ostello = jeugdherberg = schronisko młodzieżowe
    rum = room = Zimmer = chambre = camera = kamer = pokój
    frukost = breakfast = Frühstück = petit-déjeuner = colazione = ontbijt = śniadanie
    utsikt = view = Aussicht = vue = vista = uitzicht = widok
    souvenir = souvenir = Andenken = souvenir = ricordo = souvenir = pamiątka
    valuta = currency = Währung = monnaie = valuta = valuta = waluta
  `);

  cat('f5b-transport', 'Trafik och fordon (fem språk)', '🚗', `
    bil = car = Auto = voiture = macchina = auto = samochód
    lastbil = truck = Lastwagen = camion = camion = vrachtwagen = ciężarówka
    motorcykel = motorcycle = Motorrad = moto = moto = motorfiets = motocykl
    taxi = taxi = Taxi = taxi = taxi = taxi = taksówka
    spårvagn = tram = Straßenbahn = tramway = tram = tram = tramwaj
    tunnelbana = subway = U-Bahn = métro = metropolitana = metro = metro
    färja = ferry = Fähre = ferry = traghetto = veerboot = prom
    helikopter = helicopter = Hubschrauber = hélicoptère = elicottero = helikopter = helikopter
    fartyg = ship = Schiff = navire = nave = schip = statek
    hamn = harbour = Hafen = port = porto = haven = port
    körkort = driving licence = Führerschein = permis de conduire = patente = rijbewijs = prawo jazdy
    motorväg = motorway = Autobahn = autoroute = autostrada = snelweg = autostrada
    trafik = traffic = Verkehr = circulation = traffico = verkeer = ruch drogowy
    trafikljus = traffic light = Ampel = feu rouge = semaforo = stoplicht = sygnalizacja świetlna
    korsning = junction = Kreuzung = carrefour = incrocio = kruispunt = skrzyżowanie
    hastighet = speed = Geschwindigkeit = vitesse = velocità = snelheid = prędkość
    bensin = petrol = Benzin = essence = benzina = benzine = benzyna
    bensinstation = petrol station = Tankstelle = station-service = distributore = tankstation = stacja benzynowa
    parkering = parking = Parkplatz = parking = parcheggio = parkeerplaats = parking
    olycka = accident = Unfall = accident = incidente = ongeluk = wypadek
    däck = tyre = Reifen = pneu = pneumatico = band = opona
    ratt = steering wheel = Lenkrad = volant = volante = stuur = kierownica
    broms = brake = Bremse = frein = freno = rem = hamulec
    motor = engine = Motor = moteur = motore = motor = silnik
    hjälm = helmet = Helm = casque = casco = helm = kask
  `);

  cat('f5b-stad', 'Staden (fem språk)', '🏙️', `
    gata = street = Straße = rue = strada = straat = ulica
    hörn = corner = Ecke = coin = angolo = hoek = róg
    centrum = centre = Zentrum = centre-ville = centro = centrum = centrum
    förort = suburb = Vorort = banlieue = sobborgo = voorstad = przedmieście
    invånare = inhabitant = Einwohner = habitant = abitante = inwoner = mieszkaniec
    byggnad = building = Gebäude = bâtiment = edificio = gebouw = budynek
    skyskrapa = skyscraper = Wolkenkratzer = gratte-ciel = grattacielo = wolkenkrabber = drapacz chmur
    rådhus = town hall = Rathaus = mairie = municipio = stadhuis = ratusz
    bibliotek = library = Bibliothek = bibliothèque = biblioteca = bibliotheek = biblioteka
    postkontor = post office = Postamt = bureau de poste = ufficio postale = postkantoor = poczta
    bank = bank = Bank = banque = banca = bank = bank
    polisstation = police station = Polizeiwache = commissariat = commissariato = politiebureau = komisariat
    brandstation = fire station = Feuerwache = caserne de pompiers = caserma dei vigili del fuoco = brandweerkazerne = remiza strażacka
    kyrkogård = cemetery = Friedhof = cimetière = cimitero = begraafplaats = cmentarz
    gågata = pedestrian street = Fußgängerzone = rue piétonne = zona pedonale = voetgangersgebied = deptak
    trottoar = pavement = Bürgersteig = trottoir = marciapiede = stoep = chodnik
    övergångsställe = pedestrian crossing = Zebrastreifen = passage piéton = passaggio pedonale = zebrapad = przejście dla pieszych
    busshållplats = bus stop = Bushaltestelle = arrêt de bus = fermata dell'autobus = bushalte = przystanek autobusowy
    gränd = alley = Gasse = ruelle = vicolo = steeg = zaułek
    torn = tower = Turm = tour = torre = toren = wieża
    stadsmur = city wall = Stadtmauer = remparts = mura cittadine = stadsmuur = mur miejski
    kvarter = neighbourhood = Viertel = quartier = quartiere = wijk = dzielnica
    lekplats = playground = Spielplatz = aire de jeux = parco giochi = speeltuin = plac zabaw
    stadion = stadium = Stadion = stade = stadio = stadion = stadion
    marknad = market = Markt = marché = mercato = markt = targ
    skylt = sign = Schild = panneau = cartello = bord = tablica
  `);

  cat('f5b-shopping', 'Shopping och kläder (fem språk)', '🛍️', `
    butik = shop = Geschäft = magasin = negozio = winkel = sklep
    varuhus = department store = Kaufhaus = grand magasin = grande magazzino = warenhuis = dom towarowy
    mataffär = grocery store = Supermarkt = supermarché = supermercato = supermarkt = supermarket
    kassa = checkout = Kasse = caisse = cassa = kassa = kasa
    kvitto = receipt = Quittung = reçu = scontrino = kassabon = paragon
    pris = price = Preis = prix = prezzo = prijs = cena
    rabatt = discount = Rabatt = remise = sconto = korting = zniżka
    rea = sale = Ausverkauf = soldes = saldi = uitverkoop = wyprzedaż
    kontanter = cash = Bargeld = espèces = contanti = contant geld = gotówka
    kreditkort = credit card = Kreditkarte = carte de crédit = carta di credito = creditcard = karta kredytowa
    plånbok = wallet = Geldbeutel = portefeuille = portafoglio = portemonnee = portfel
    väska = bag = Tasche = sac = borsa = tas = torba
    kundvagn = trolley = Einkaufswagen = chariot = carrello = winkelwagen = wózek sklepowy
    påse = carrier bag = Tüte = sachet = sacchetto = zakje = torebka
    skor = shoes = Schuhe = chaussures = scarpe = schoenen = buty
    byxor = trousers = Hose = pantalon = pantaloni = broek = spodnie
    tröja = sweater = Pullover = pull = maglione = trui = sweter
    jacka = jacket = Jacke = veste = giacca = jas = kurtka
    klänning = dress = Kleid = robe = vestito = jurk = sukienka
    kjol = skirt = Rock = jupe = gonna = rok = spódnica
    skjorta = shirt = Hemd = chemise = camicia = overhemd = koszula
    strumpor = socks = Socken = chaussettes = calzini = sokken = skarpetki
    mössa = beanie = Mütze = bonnet = berretto = muts = czapka
    storlek = size = Größe = taille = taglia = maat = rozmiar
    provrum = fitting room = Umkleidekabine = cabine d'essayage = camerino = paskamer = przymierzalnia
    garanti = warranty = Garantie = garantie = garanzia = garantie = gwarancja
  `);

  cat('f5b-arbete', 'Arbete och yrken (fem språk)', '💼', `
    arbete = work = Arbeit = travail = lavoro = werk = praca
    anställning = employment = Anstellung = emploi = impiego = aanstelling = zatrudnienie
    chef = boss = Chef = patron = capo = baas = szef
    kollega = colleague = Kollege = collègue = collega = collega = kolega
    lön = salary = Gehalt = salaire = stipendio = salaris = pensja
    intervju = job interview = Vorstellungsgespräch = entretien d'embauche = colloquio = sollicitatiegesprek = rozmowa kwalifikacyjna
    ansökan = application = Bewerbung = candidature = candidatura = sollicitatie = podanie
    cv = CV = Lebenslauf = CV = curriculum = cv = życiorys
    kontrakt = contract = Vertrag = contrat = contratto = contract = umowa
    arbetslös = unemployed = arbeitslos = au chômage = disoccupato = werkloos = bezrobotny
    företag = company = Unternehmen = entreprise = azienda = bedrijf = firma
    fabrik = factory = Fabrik = usine = fabbrica = fabriek = fabryka
    verkstad = workshop = Werkstatt = atelier = officina = werkplaats = warsztat
    byggarbetare = construction worker = Bauarbeiter = ouvrier du bâtiment = operaio edile = bouwvakker = robotnik budowlany
    snickare = carpenter = Tischler = menuisier = falegname = timmerman = stolarz
    rörmokare = plumber = Klempner = plombier = idraulico = loodgieter = hydraulik
    elektriker = electrician = Elektriker = électricien = elettricista = elektricien = elektryk
    bonde = farmer = Bauer = agriculteur = agricoltore = boer = rolnik
    advokat = lawyer = Anwalt = avocat = avvocato = advocaat = adwokat
    ingenjör = engineer = Ingenieur = ingénieur = ingegnere = ingenieur = inżynier
    bokhållare = accountant = Buchhalter = comptable = ragioniere = boekhouder = księgowy
    säljare = salesperson = Verkäufer = vendeur = venditore = verkoper = sprzedawca
    städare = cleaner = Reinigungskraft = agent d'entretien = addetto alle pulizie = schoonmaker = sprzątacz
    chaufför = driver = Fahrer = chauffeur = autista = chauffeur = kierowca
    heltid = full-time = Vollzeit = temps plein = tempo pieno = voltijd = pełny etat
  `);

  cat('f5b-kontor', 'På kontoret (fem språk)', '🖥️', `
    kontor = office = Büro = bureau = ufficio = kantoor = biuro
    skrivbord = desk = Schreibtisch = table de travail = scrivania = bureau = biurko
    dator = computer = Computer = ordinateur = computer = computer = komputer
    skärm = screen = Bildschirm = écran = schermo = scherm = ekran
    tangentbord = keyboard = Tastatur = clavier = tastiera = toetsenbord = klawiatura
    mus = mouse = Maus = souris = mouse = muis = mysz
    skrivare = printer = Drucker = imprimante = stampante = printer = drukarka
    mejl = email = E-Mail = courriel = e-mail = e-mail = e-mail
    möte = meeting = Besprechung = réunion = riunione = vergadering = spotkanie
    presentation = presentation = Präsentation = présentation = presentazione = presentatie = prezentacja
    rapport = report = Bericht = rapport = relazione = rapport = raport
    fil = file = Datei = fichier = file = bestand = plik
    mapp = folder = Ordner = dossier = cartella = map = folder
    pärm = binder = Aktenordner = classeur = raccoglitore = ordner = segregator
    papper = paper = Papier = papier = carta = papier = papier
    penna = pen = Stift = stylo = penna = pen = długopis
    häftapparat = stapler = Hefter = agrafeuse = pinzatrice = nietmachine = zszywacz
    kopiera = to copy = kopieren = copier = copiare = kopiëren = kopiować
    skanna = to scan = scannen = numériser = scansionare = scannen = skanować
    underskrift = signature = Unterschrift = signature = firma = handtekening = podpis
    frist = deadline = Frist = délai = scadenza = deadline = termin
    budget = budget = Budget = budget = bilancio preventivo = begroting = budżet
    kund = customer = Kunde = client = cliente = klant = klient
    leverantör = supplier = Lieferant = fournisseur = fornitore = leverancier = dostawca
    faktura = invoice = Faktura = facture = fattura = factuur = faktura
    konferens = conference = Konferenz = conférence = conferenza = conferentie = konferencja
  `);

  cat('f5b-skola', 'Skola och studier (fem språk)', '🎓', `
    klassrum = classroom = Klassenzimmer = salle de classe = aula = klaslokaal = klasa
    elev = pupil = Schüler = élève = alunno = leerling = uczeń
    student = student = Student = étudiant = studente = student = student
    universitet = university = Universität = université = università = universiteit = uniwersytet
    lektion = lesson = Unterrichtsstunde = cours = lezione = les = lekcja
    läxa = homework = Hausaufgabe = devoirs = compiti = huiswerk = praca domowa
    prov = test = Klassenarbeit = contrôle = verifica = proefwerk = sprawdzian
    betyg = grade = Note = note = voto = cijfer = ocena
    tavla = blackboard = Tafel = tableau = lavagna = schoolbord = tablica
    skolväska = school bag = Schultasche = cartable = zaino scolastico = schooltas = tornister
    linjal = ruler = Lineal = règle = righello = liniaal = linijka
    suddgummi = eraser = Radiergummi = gomme = gomma = gum = gumka
    krita = chalk = Kreide = craie = gesso = krijt = kreda
    bokstav = letter = Buchstabe = lettre = lettera = letter = litera
    mening = sentence = Satz = phrase = frase = zin = zdanie
    grammatik = grammar = Grammatik = grammaire = grammatica = grammatica = gramatyka
    stava = to spell = buchstabieren = épeler = sillabare = spellen = literować
    räkna = to calculate = rechnen = calculer = calcolare = rekenen = liczyć
    matematik = mathematics = Mathematik = mathématiques = matematica = wiskunde = matematyka
    historia = history = Geschichte = histoire = storia = geschiedenis = historia
    biologi = biology = Biologie = biologie = biologia = biologie = biologia
    kemi = chemistry = Chemie = chimie = chimica = scheikunde = chemia
    fysik = physics = Physik = physique = fisica = natuurkunde = fizyka
    rektor = headteacher = Schulleiter = directeur = preside = schooldirecteur = dyrektor
    lärare = teacher = Lehrer = professeur = insegnante = leraar = nauczyciel
    examen = degree = Abschluss = diplôme = laurea = diploma = dyplom
  `);

  cat('f5b-natur', 'Natur och djur (fem språk)', '🌲', `
    skog = forest = Wald = forêt = foresta = bos = las
    berg = mountain = Berg = montagne = montagna = berg = góra
    dal = valley = Tal = vallée = valle = dal = dolina
    flod = river = Fluss = rivière = fiume = rivier = rzeka
    sjö = lake = See = lac = lago = meer = jezioro
    hav = sea = Meer = mer = mare = zee = morze
    ö = island = Insel = île = isola = eiland = wyspa
    kust = coast = Küste = côte = costa = kust = wybrzeże
    öken = desert = Wüste = désert = deserto = woestijn = pustynia
    äng = meadow = Wiese = prairie = prato = weide = łąka
    träd = tree = Baum = arbre = albero = boom = drzewo
    blomma = flower = Blume = fleur = fiore = bloem = kwiat
    gräs = grass = Gras = herbe = erba = gras = trawa
    löv = leaf = Blatt = feuille = foglia = blad = liść
    sten = stone = Stein = pierre = pietra = steen = kamień
    sand = sand = Sand = sable = sabbia = zand = piasek
    vattenfall = waterfall = Wasserfall = cascade = cascata = waterval = wodospad
    grotta = cave = Höhle = grotte = grotta = grot = jaskinia
    vulkan = volcano = Vulkan = volcan = vulcano = vulkaan = wulkan
    fågel = bird = Vogel = oiseau = uccello = vogel = ptak
    räv = fox = Fuchs = renard = volpe = vos = lis
    varg = wolf = Wolf = loup = lupo = wolf = wilk
    björn = bear = Bär = ours = orso = beer = niedźwiedź
    hjort = deer = Hirsch = cerf = cervo = hert = jeleń
    fjäril = butterfly = Schmetterling = papillon = farfalla = vlinder = motyl
  `);

  cat('f5b-vader', 'Väder och klimat (fem språk)', '⛅', `
    väder = weather = Wetter = temps = tempo = weer = pogoda
    sol = sun = Sonne = soleil = sole = zon = słońce
    regn = rain = Regen = pluie = pioggia = regen = deszcz
    snö = snow = Schnee = neige = neve = sneeuw = śnieg
    vind = wind = Wind = vent = vento = wind = wiatr
    moln = cloud = Wolke = nuage = nuvola = wolk = chmura
    dimma = fog = Nebel = brouillard = nebbia = mist = mgła
    åska = thunder = Donner = tonnerre = tuono = donder = grzmot
    blixt = lightning = Blitz = éclair = fulmine = bliksem = błyskawica
    storm = storm = Sturm = tempête = tempesta = storm = burza
    hagel = hail = Hagel = grêle = grandine = hagel = grad
    is = ice = Eis = glace = ghiaccio = ijs = lód
    frost = frost = Frost = gel = gelo = vorst = mróz
    temperatur = temperature = Temperatur = température = temperatura = temperatuur = temperatura
    grad = degree = Grad = degré = grado = graad = stopień
    regnbåge = rainbow = Regenbogen = arc-en-ciel = arcobaleno = regenboog = tęcza
    paraply = umbrella = Regenschirm = parapluie = ombrello = paraplu = parasol
    pöl = puddle = Pfütze = flaque = pozzanghera = plas = kałuża
    översvämning = flood = Überschwemmung = inondation = alluvione = overstroming = powódź
    torka = drought = Dürre = sécheresse = siccità = droogte = susza
    värmebölja = heatwave = Hitzewelle = canicule = ondata di caldo = hittegolf = fala upałów
    solig = sunny = sonnig = ensoleillé = soleggiato = zonnig = słoneczny
    molnig = cloudy = bewölkt = nuageux = nuvoloso = bewolkt = pochmurny
    blåsig = windy = windig = venteux = ventoso = winderig = wietrzny
    prognos = forecast = Vorhersage = prévision = previsione = voorspelling = prognoza
  `);

  cat('f5b-kanslor', 'Känslor (fem språk)', '😊', `
    glädje = joy = Freude = joie = gioia = vreugde = radość
    sorg = grief = Kummer = chagrin = lutto = verdriet = żałoba
    ilska = anger = Wut = colère = rabbia = woede = złość
    rädsla = fear = Angst = peur = paura = angst = strach
    överraskning = surprise = Überraschung = surprise = sorpresa = verrassing = niespodzianka
    skam = shame = Scham = honte = vergogna = schaamte = wstyd
    stolthet = pride = Stolz = fierté = orgoglio = trots = duma
    avund = envy = Neid = envie = invidia = afgunst = zazdrość
    kärlek = love = Liebe = amour = amore = liefde = miłość
    hat = hate = Hass = haine = odio = haat = nienawiść
    hopp = hope = Hoffnung = espoir = speranza = hoop = nadzieja
    oro = worry = Sorge = inquiétude = preoccupazione = zorg = niepokój
    ensamhet = loneliness = Einsamkeit = solitude = solitudine = eenzaamheid = samotność
    lycka = happiness = Glück = bonheur = felicità = geluk = szczęście
    nyfikenhet = curiosity = Neugier = curiosité = curiosità = nieuwsgierigheid = ciekawość
    tålamod = patience = Geduld = patience = pazienza = geduld = cierpliwość
    besvikelse = disappointment = Enttäuschung = déception = delusione = teleurstelling = rozczarowanie
    trötthet = tiredness = Müdigkeit = fatigue = stanchezza = vermoeidheid = zmęczenie
    nervös = nervous = nervös = nerveux = nervoso = zenuwachtig = zdenerwowany
    arg = angry = wütend = en colère = arrabbiato = boos = zły
    ledsen = sad = traurig = triste = triste = verdrietig = smutny
    glad = happy = froh = content = contento = blij = zadowolony
    förvånad = surprised = überrascht = surpris = sorpreso = verrast = zdziwiony
    orolig = anxious = besorgt = inquiet = ansioso = bezorgd = zaniepokojony
    avslappnad = relaxed = entspannt = détendu = rilassato = ontspannen = zrelaksowany
  `);

  cat('f5b-verb', 'Vanliga verb (fem språk)', '🏃', `
    gå = to walk = gehen = marcher = camminare = lopen = chodzić
    springa = to run = rennen = courir = correre = hardlopen = biegać
    hoppa = to jump = springen = sauter = saltare = springen = skakać
    sitta = to sit = sitzen = être assis = stare seduto = zitten = siedzieć
    stå = to stand = stehen = être debout = stare in piedi = staan = stać
    ligga = to lie = liegen = être allongé = giacere = liggen = leżeć
    sova = to sleep = schlafen = dormir = dormire = slapen = spać
    vakna = to wake up = aufwachen = se réveiller = svegliarsi = wakker worden = budzić się
    äta = to eat = essen = manger = mangiare = eten = jeść
    dricka = to drink = trinken = boire = bere = drinken = pić
    laga mat = to cook = kochen = cuisiner = cucinare = koken = gotować
    köpa = to buy = kaufen = acheter = comprare = kopen = kupować
    sälja = to sell = verkaufen = vendre = vendere = verkopen = sprzedawać
    betala = to pay = bezahlen = payer = pagare = betalen = płacić
    öppna = to open = öffnen = ouvrir = aprire = openen = otwierać
    stänga = to close = schließen = fermer = chiudere = sluiten = zamykać
    tänka = to think = denken = penser = pensare = denken = myśleć
    förstå = to understand = verstehen = comprendre = capire = begrijpen = rozumieć
    glömma = to forget = vergessen = oublier = dimenticare = vergeten = zapominać
    komma ihåg = to remember = sich erinnern = se souvenir = ricordare = herinneren = pamiętać
    hitta = to find = finden = trouver = trovare = vinden = znajdować
    söka = to search = suchen = chercher = cercare = zoeken = szukać
    vänta = to wait = warten = attendre = aspettare = wachten = czekać
    hjälpa = to help = helfen = aider = aiutare = helpen = pomagać
    ringa = to call = anrufen = appeler = telefonare = bellen = dzwonić
  `);

  cat('f5b-adjektiv', 'Vanliga adjektiv (fem språk)', '🎨', `
    stor = big = groß = grand = grande = groot = duży
    liten = small = klein = petit = piccolo = klein = mały
    lång = long = lang = long = lungo = lang = długi
    kort = short = kurz = court = corto = kort = krótki
    snabb = fast = schnell = rapide = veloce = snel = szybki
    långsam = slow = langsam = lent = lento = langzaam = wolny
    tung = heavy = schwer = lourd = pesante = zwaar = ciężki
    lätt = light = leicht = léger = leggero = licht = lekki
    varm = warm = warm = chaud = caldo = warm = ciepły
    kall = cold = kalt = froid = freddo = koud = zimny
    ny = new = neu = nouveau = nuovo = nieuw = nowy
    gammal = old = alt = vieux = vecchio = oud = stary
    ung = young = jung = jeune = giovane = jong = młody
    dyr = expensive = teuer = cher = caro = duur = drogi
    billig = cheap = billig = bon marché = economico = goedkoop = tani
    ren = clean = sauber = propre = pulito = schoon = czysty
    smutsig = dirty = schmutzig = sale = sporco = vies = brudny
    tom = empty = leer = vide = vuoto = leeg = pusty
    full = full = voll = plein = pieno = vol = pełny
    mjuk = soft = weich = doux = morbido = zacht = miękki
    hård = hard = hart = dur = duro = hard = twardy
    farlig = dangerous = gefährlich = dangereux = pericoloso = gevaarlijk = niebezpieczny
    säker = safe = sicher = sûr = sicuro = veilig = bezpieczny
    vacker = beautiful = schön = beau = bello = mooi = piękny
    ful = ugly = hässlich = laid = brutto = lelijk = brzydki
  `);

  cat('f5b-tid', 'Tid och tidsord (fem språk)', '⏰', `
    sekund = second = Sekunde = seconde = secondo = seconde = sekunda
    minut = minute = Minute = minute = minuto = minuut = minuta
    timme = hour = Stunde = heure = ora = uur = godzina
    dag = day = Tag = jour = giorno = dag = dzień
    vecka = week = Woche = semaine = settimana = week = tydzień
    månad = month = Monat = mois = mese = maand = miesiąc
    år = year = Jahr = an = anno = jaar = rok
    århundrade = century = Jahrhundert = siècle = secolo = eeuw = wiek
    igår = yesterday = gestern = hier = ieri = gisteren = wczoraj
    idag = today = heute = aujourd'hui = oggi = vandaag = dzisiaj
    veckoslut = weekend = Wochenende = week-end = fine settimana = weekend = weekend
    morgon = morning = Morgen = matin = mattina = ochtend = ranek
    kväll = evening = Abend = soir = sera = avond = wieczór
    natt = night = Nacht = nuit = notte = nacht = noc
    middag = noon = Mittag = midi = mezzogiorno = middag = południe
    midnatt = midnight = Mitternacht = minuit = mezzanotte = middernacht = północ
    nu = now = jetzt = maintenant = adesso = nu = teraz
    snart = soon = bald = bientôt = presto = binnenkort = wkrótce
    sedan = then = danach = ensuite = poi = daarna = potem
    förr = formerly = früher = autrefois = un tempo = vroeger = dawniej
    alltid = always = immer = toujours = sempre = altijd = zawsze
    aldrig = never = nie = jamais = mai = nooit = nigdy
    ofta = often = oft = souvent = spesso = vaak = często
    ibland = sometimes = manchmal = parfois = a volte = soms = czasami
    försent = late = spät = tard = tardi = laat = późno
  `);

  cat('f5b-familj', 'Familj och relationer (fem språk)', '👨‍👩‍👧', `
    mamma = mother = Mutter = mère = madre = moeder = matka
    pappa = father = Vater = père = padre = vader = ojciec
    syster = sister = Schwester = sœur = sorella = zus = siostra
    bror = brother = Bruder = frère = fratello = broer = brat
    dotter = daughter = Tochter = fille = figlia = dochter = córka
    son = son = Sohn = fils = figlio = zoon = syn
    mormor = grandmother = Großmutter = grand-mère = nonna = grootmoeder = babcia
    morfar = grandfather = Großvater = grand-père = nonno = grootvader = dziadek
    barnbarn = grandchild = Enkelkind = petit-enfant = nipote = kleinkind = wnuk
    kusin = cousin = Cousin = cousin = cugino = neef = kuzyn
    faster = aunt = Tante = tante = zia = tante = ciotka
    farbror = uncle = Onkel = oncle = zio = oom = wujek
    svärmor = mother-in-law = Schwiegermutter = belle-mère = suocera = schoonmoeder = teściowa
    make = husband = Ehemann = mari = marito = echtgenoot = mąż
    maka = wife = Ehefrau = épouse = moglie = echtgenote = żona
    gift = married = verheiratet = marié = sposato = getrouwd = żonaty
    skild = divorced = geschieden = divorcé = divorziato = gescheiden = rozwiedziony
    singel = single = ledig = célibataire = celibe = alleenstaand = samotny
    vän = friend = Freund = ami = amico = vriend = przyjaciel
    dejt = date = Verabredung = rendez-vous = appuntamento = afspraakje = randka
    bröllop = wedding = Hochzeit = mariage = matrimonio = bruiloft = wesele
    förlovning = engagement = Verlobung = fiançailles = fidanzamento = verloving = zaręczyny
    födelsedag = birthday = Geburtstag = anniversaire = compleanno = verjaardag = urodziny
    baby = baby = Baby = bébé = neonato = baby = niemowlę
    tvilling = twin = Zwilling = jumeau = gemello = tweeling = bliźniak
    släkting = relative = Verwandter = parent = parente = familielid = krewny
  `);

  cat('f5b-fritid', 'Fritid och sport (fem språk)', '⚽', `
    fotboll = football = Fußball = football = calcio = voetbal = piłka nożna
    tennis = tennis = Tennis = tennis = tennis = tennis = tenis
    simning = swimming = Schwimmen = natation = nuoto = zwemmen = pływanie
    löpning = running = Laufen = course à pied = corsa = hardlopen = bieganie
    skidor = skis = Ski = ski = sci = ski = narty
    skridsko = ice skate = Schlittschuh = patin à glace = pattino = schaats = łyżwa
    cykling = cycling = Radfahren = cyclisme = ciclismo = fietsen = kolarstwo
    gymnastik = gymnastics = Turnen = gymnastique = ginnastica = gymnastiek = gimnastyka
    träning = training = Training = entraînement = allenamento = training = trening
    match = match = Spiel = match = partita = wedstrijd = mecz
    lag = team = Mannschaft = équipe = squadra = team = drużyna
    spelare = player = Spieler = joueur = giocatore = speler = gracz
    domare = referee = Schiedsrichter = arbitre = arbitro = scheidsrechter = sędzia
    mål = goal = Tor = but = gol = doelpunt = gol
    boll = ball = Ball = balle = palla = bal = piłka
    vinna = to win = gewinnen = gagner = vincere = winnen = wygrywać
    förlora = to lose = verlieren = perdre = perdere = verliezen = przegrywać
    bio = cinema = Kino = cinéma = cinema = bioscoop = kino
    konsert = concert = Konzert = concert = concerto = concert = koncert
    dans = dance = Tanz = danse = danza = dans = taniec
    fiske = fishing = Angeln = pêche = pesca = vissen = wędkarstwo
    vandring = hiking = Wandern = randonnée = escursionismo = wandelen = wędrówka
    hobby = hobby = Hobby = passe-temps = passatempo = hobby = hobby
    brädspel = board game = Brettspiel = jeu de société = gioco da tavolo = bordspel = gra planszowa
    målning = painting = Malerei = peinture = pittura = schilderkunst = malarstwo
  `);

  cat('f5b-teknik', 'Teknik och internet (fem språk)', '💻', `
    telefon = phone = Telefon = téléphone = telefono = telefoon = telefon
    mobil = mobile phone = Handy = portable = cellulare = mobieltje = komórka
    surfplatta = tablet = Tablet = tablette = tavoletta = tablet = tablet
    laddare = charger = Ladegerät = chargeur = caricabatterie = oplader = ładowarka
    batteri = battery = Batterie = batterie = batteria = batterij = bateria
    hörlurar = headphones = Kopfhörer = écouteurs = cuffie = koptelefoon = słuchawki
    högtalare = speaker = Lautsprecher = haut-parleur = altoparlante = luidspreker = głośnik
    internet = internet = Internet = internet = internet = internet = internet
    lösenord = password = Passwort = mot de passe = password = wachtwoord = hasło
    app = app = App = application = app = app = aplikacja
    webbplats = website = Webseite = site web = sito web = website = strona internetowa
    sökmotor = search engine = Suchmaschine = moteur de recherche = motore di ricerca = zoekmachine = wyszukiwarka
    video = video = Video = vidéo = video = video = wideo
    foto = photo = Foto = photo = foto = foto = zdjęcie
    ladda ner = to download = herunterladen = télécharger = scaricare = downloaden = pobierać
    spara = to save = speichern = enregistrer = salvare = opslaan = zapisywać
    radera = to delete = löschen = supprimer = eliminare = verwijderen = usuwać
    skicka = to send = senden = envoyer = inviare = verzenden = wysyłać
    klicka = to click = klicken = cliquer = cliccare = klikken = klikać
    uppdatera = to update = aktualisieren = mettre à jour = aggiornare = bijwerken = aktualizować
    robot = robot = Roboter = robot = robot = robot = robot
    fjärrkontroll = remote control = Fernbedienung = télécommande = telecomando = afstandsbediening = pilot
    tv = television = Fernseher = télévision = televisore = televisie = telewizor
    radio = radio = Radio = radio = radio = radio = radio
    el = electricity = Strom = électricité = elettricità = elektriciteit = prąd
    kabel = cable = Kabel = câble = cavo = kabel = kabel
  `);
})();
