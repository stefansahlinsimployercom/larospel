// ~500 nya ord på sju språk (svenska, engelska, tyska, franska, italienska, holländska, polska) – 20 ämnen × ca 25 ord under Språk › Välj ämne. Nivå B1–C1.
// Format per rad: svenska = engelska = tyska = franska = italienska = holländska = polska ("/" = flera godkända svar, det första visas). Tyska substantiv utan artikel.
// Dedupen: en rad hoppas över om dess svenska ord redan finns i en kategori som har ALLA språken de, fr, it, nl, pl (eller i en tidigare kategori i denna fil).
// Laddas efter övriga sprak-filer.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const need = ['de', 'fr', 'it', 'nl', 'pl'];
  const have = new Set(sprak.categories.filter(c => c.langs && need.every(l => c.langs.includes(l))).flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const words = rows.trim().split('\n').map(r => { const [sv, en, de, fr, it, nl, pl] = r.split('=').map(s => s.trim()); return { sv, en, de, fr, it, nl, pl }; })
      .filter(w => w.sv && w.en && w.de && w.fr && w.it && w.nl && w.pl)
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false; k.forEach(x => have.add(x)); return true; });
    if (words.length >= 5) sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'de', 'fr', 'it', 'nl', 'pl'], words });
  };

  cat('f5c-samhalle', 'Samhälle och politik (sju språk)', '🏛️', `
    riksdag = parliament = Parlament = parlement = parlamento = parlement = parlament
    opposition = opposition = Opposition = opposition = opposizione = oppositie = opozycja
    majoritet = majority = Mehrheit = majorité = maggioranza = meerderheid = większość
    minoritet = minority = Minderheit = minorité = minoranza = minderheid = mniejszość
    demokrati = democracy = Demokratie = démocratie = democrazia = democratie = demokracja
    diktatur = dictatorship = Diktatur = dictature = dittatura = dictatuur = dyktatura
    förbund = federation = Bund = fédération = federazione = bond = związek
    kommun = municipality = Gemeinde = commune = comune = gemeente = gmina
    ambassad = embassy = Botschaft = ambassade = ambasciata = ambassade = ambasada
    diplomat = diplomat = Diplomat = diplomate = diplomatico = diplomaat = dyplomata
    sanktion = sanction = Sanktion = sanction = sanzione = sanctie = sankcja
    allians = alliance = Bündnis = alliance = alleanza = bondgenootschap = sojusz
    folkomröstning = referendum = Volksabstimmung = référendum = referendum = referendum = referendum
    valkampanj = election campaign = Wahlkampf = campagne électorale = campagna elettorale = verkiezingscampagne = kampania wyborcza
    partiledare = party leader = Parteivorsitzender = chef de parti = capopartito = partijleider = lider partii
    koalition = coalition = Koalition = coalition = coalizione = coalitie = koalicja
    reform = reform = Reform = réforme = riforma = hervorming = reforma
    lagförslag = bill = Gesetzentwurf = projet de loi = disegno di legge = wetsvoorstel = projekt ustawy
    avgift = fee = Gebühr = redevance = tariffa = heffing = opłata
    myndighet = authority = Behörde = autorité = autorità = overheid = urząd
    förvaltning = administration = Verwaltung = administration = amministrazione = bestuur = administracja
    migration = migration = Migration = migration = migrazione = migratie = migracja
    integration = integration = Integration = intégration = integrazione = integratie = integracja
    asylsökande = asylum seeker = Asylbewerber = demandeur d'asile = richiedente asilo = asielzoeker = osoba ubiegająca się o azyl
    jämlikhet = equality = Gleichheit = égalité = uguaglianza = gelijkheid = równość
  `);

  cat('f5c-ekonomi', 'Ekonomi och pengar (sju språk)', '💶', `
    inflation = inflation = Inflation = inflation = inflazione = inflatie = inflacja
    ränta = interest rate = Zinsen = taux d'intérêt = tasso di interesse = rente = oprocentowanie
    lån = loan = Darlehen = prêt = prestito = lening = pożyczka
    skuld = debt = Schulden = dette = debito = schuld = dług
    sparande = savings = Ersparnisse = épargne = risparmio = spaargeld = oszczędności
    aktie = share = Aktie = action = azione = aandeel = akcja
    börs = stock exchange = Börse = bourse = borsa = beurs = giełda
    utdelning = dividend = Dividende = dividende = dividendo = dividend = dywidenda
    konkurs = bankruptcy = Konkurs = faillite = fallimento = faillissement = bankructwo
    budget = budget = Budget = budget = bilancio preventivo = begroting = budżet
    underskott = deficit = Defizit = déficit = disavanzo = tekort = deficyt
    överskott = surplus = Überschuss = excédent = eccedenza = overschot = nadwyżka
    tillväxt = growth = Wachstum = croissance = crescita = groei = wzrost
    lågkonjunktur = recession = Rezession = récession = recessione = recessie = recesja
    arbetslöshet = unemployment = Arbeitslosigkeit = chômage = disoccupazione = werkloosheid = bezrobocie
    lön = salary = Gehalt = salaire = stipendio = salaris = pensja
    pension = pension = Rente = retraite = pensione = pensioen = emerytura
    försäkring = insurance = Versicherung = assurance = assicurazione = verzekering = ubezpieczenie
    kvitto = receipt = Quittung = reçu = ricevuta = kassabon = paragon
    rabatt = discount = Rabatt = remise = sconto = korting = zniżka
    investering = investment = Investition = investissement = investimento = investering = inwestycja
    konkurrens = competition = Wettbewerb = concurrence = concorrenza = concurrentie = konkurencja
    export = export = Ausfuhr = exportation = esportazione = uitvoer = eksport
    import = import = Einfuhr = importation = importazione = invoer = import
    handelsbalans = trade balance = Handelsbilanz = balance commerciale = bilancia commerciale = handelsbalans = bilans handlowy
  `);

  cat('f5c-juridik', 'Juridik och rättsväsen (sju språk)', '⚖️', `
    domstol = court = Gericht = tribunal = tribunale = rechtbank = sąd
    domare = judge = Richter = juge = giudice = rechter = sędzia
    åklagare = prosecutor = Staatsanwalt = procureur = pubblico ministero = officier van justitie = prokurator
    försvarare = defence lawyer = Verteidiger = avocat de la défense = difensore = verdediger = obrońca
    vittne = witness = Zeuge = témoin = testimone = getuige = świadek
    bevis = evidence = Beweis = preuve = prova = bewijs = dowód
    brottsling = criminal = Verbrecher = criminel = criminale = misdadiger = przestępca
    misstänkt = suspect = Verdächtiger = suspect = sospettato = verdachte = podejrzany
    åtal = indictment = Anklage = accusation = accusa = tenlastelegging = akt oskarżenia
    rättegång = trial = Prozess = procès = processo = proces = rozprawa
    dom = verdict = Urteil = jugement = sentenza = vonnis = wyrok
    straff = punishment = Strafe = peine = pena = straf = kara
    fängelse = prison = Gefängnis = prison = prigione = gevangenis = więzienie
    böter = fine = Geldstrafe = amende = multa = boete = grzywna
    frikänd = acquitted = freigesprochen = acquitté = assolto = vrijgesproken = uniewinniony
    skadestånd = damages = Schadensersatz = dommages-intérêts = risarcimento = schadevergoeding = odszkodowanie
    överklagande = appeal = Berufung = appel = appello = hoger beroep = apelacja
    stämning = lawsuit = Klage = assignation = citazione = dagvaarding = pozew
    avtal = contract = Vertrag = contrat = contratto = overeenkomst = umowa
    äganderätt = ownership = Eigentumsrecht = droit de propriété = diritto di proprietà = eigendomsrecht = prawo własności
    upphovsrätt = copyright = Urheberrecht = droit d'auteur = diritto d'autore = auteursrecht = prawa autorskie
    brottsoffer = victim of crime = Opfer = victime = vittima = slachtoffer = ofiara
    tystnadsplikt = confidentiality = Schweigepflicht = secret professionnel = segreto professionale = geheimhoudingsplicht = tajemnica zawodowa
    laglig = legal = rechtmäßig = légal = legale = wettelijk = legalny
    olaglig = illegal = rechtswidrig = illégal = illegale = onwettig = nielegalny
  `);

  cat('f5c-medier', 'Medier och nyheter (sju språk)', '📰', `
    nyhet = news item = Nachricht = nouvelle = notizia = nieuwsbericht = wiadomość
    tidning = newspaper = Zeitung = journal = giornale = krant = gazeta
    tidskrift = magazine = Zeitschrift = revue = rivista = tijdschrift = czasopismo
    journalist = journalist = Journalist = journaliste = giornalista = journalist = dziennikarz
    reporter = reporter = Reporter = reporter = cronista = verslaggever = reporter
    redaktör = editor = Redakteur = rédacteur = redattore = redacteur = redaktor
    rubrik = headline = Schlagzeile = gros titre = titolo = kop = nagłówek
    intervju = interview = Interview = interview = intervista = interview = wywiad
    pressmeddelande = press release = Pressemitteilung = communiqué de presse = comunicato stampa = persbericht = komunikat prasowy
    debattartikel = opinion piece = Meinungsbeitrag = tribune = articolo d'opinione = opiniestuk = artykuł polemiczny
    ledare = editorial = Leitartikel = éditorial = editoriale = hoofdartikel = artykuł wstępny
    källa = source = Quelle = source = fonte = bron = źródło
    granskning = investigation = Recherche = enquête = inchiesta = onderzoek = śledztwo
    avslöjande = exposé = Enthüllung = révélation = rivelazione = onthulling = ujawnienie
    desinformation = disinformation = Desinformation = désinformation = disinformazione = desinformatie = dezinformacja
    rykte = rumour = Gerücht = rumeur = voce = gerucht = plotka
    reklam = advertisement = Werbung = publicité = pubblicità = reclame = reklama
    publik = audience = Publikum = public = pubblico = publiek = publiczność
    sändning = broadcast = Sendung = émission = trasmissione = uitzending = audycja
    direktsändning = live broadcast = Live-Übertragung = direct = diretta = livestream = transmisja na żywo
    tittare = viewer = Zuschauer = téléspectateur = telespettatore = kijker = widz
    lyssnare = listener = Hörer = auditeur = ascoltatore = luisteraar = słuchacz
    prenumeration = subscription = Abonnement = abonnement = abbonamento = abonnement = prenumerata
    censur = censorship = Zensur = censure = censura = censuur = cenzura
    yttrandefrihet = freedom of speech = Meinungsfreiheit = liberté d'expression = libertà di espressione = vrijheid van meningsuiting = wolność słowa
  `);

  cat('f5c-vetenskap', 'Vetenskap och teknik (sju språk)', '🔬', `
    forskare = researcher = Forscher = chercheur = ricercatore = onderzoeker = badacz
    forskning = research = Forschung = recherche = ricerca = onderzoek = badania
    experiment = experiment = Experiment = expérience = esperimento = experiment = eksperyment
    hypotes = hypothesis = Hypothese = hypothèse = ipotesi = hypothese = hipoteza
    teori = theory = Theorie = théorie = teoria = theorie = teoria
    upptäckt = discovery = Entdeckung = découverte = scoperta = ontdekking = odkrycie
    uppfinning = invention = Erfindung = invention = invenzione = uitvinding = wynalazek
    uppfinnare = inventor = Erfinder = inventeur = inventore = uitvinder = wynalazca
    laboratorium = laboratory = Labor = laboratoire = laboratorio = laboratorium = laboratorium
    mikroskop = microscope = Mikroskop = microscope = microscopio = microscoop = mikroskop
    teleskop = telescope = Teleskop = télescope = telescopio = telescoop = teleskop
    molekyl = molecule = Molekül = molécule = molecola = molecuul = cząsteczka
    atom = atom = Atom = atome = atomo = atoom = atom
    gen = gene = Gen = gène = gene = gen = gen
    bakterie = bacterium = Bakterie = bactérie = batterio = bacterie = bakteria
    virus = virus = Virus = virus = virus = virus = wirus
    algoritm = algorithm = Algorithmus = algorithme = algoritmo = algoritme = algorytm
    mjukvara = software = Software = logiciel = software = software = oprogramowanie
    maskinvara = hardware = Hardware = matériel = hardware = hardware = sprzęt
    sensor = sensor = Sensor = capteur = sensore = sensor = czujnik
    robot = robot = Roboter = robot = robot = robot = robot
    batteri = battery = Batterie = batterie = batteria = batterij = bateria
    elektricitet = electricity = Elektrizität = électricité = elettricità = elektriciteit = elektryczność
    rymdfarkost = spacecraft = Raumfahrzeug = vaisseau spatial = veicolo spaziale = ruimtevaartuig = statek kosmiczny
    krypterad = encrypted = verschlüsselt = chiffré = cifrato = versleuteld = zaszyfrowany
  `);

  cat('f5c-miljo', 'Miljö och klimat (sju språk)', '🌍', `
    klimatförändring = climate change = Klimawandel = changement climatique = cambiamento climatico = klimaatverandering = zmiana klimatu
    global uppvärmning = global warming = globale Erwärmung = réchauffement climatique = riscaldamento globale = opwarming van de aarde = globalne ocieplenie
    växthusgas = greenhouse gas = Treibhausgas = gaz à effet de serre = gas serra = broeikasgas = gaz cieplarniany
    utsläpp = emission = Ausstoß = émission = emissione = uitstoot = emisja
    förorening = pollution = Verschmutzung = pollution = inquinamento = vervuiling = zanieczyszczenie
    avfall = waste = Abfall = déchets = rifiuti = afval = odpady
    återvinning = recycling = Wiederverwertung = recyclage = riciclaggio = recycling = recykling
    förnybar = renewable = erneuerbar = renouvelable = rinnovabile = hernieuwbaar = odnawialny
    solenergi = solar energy = Solarenergie = énergie solaire = energia solare = zonne-energie = energia słoneczna
    vindkraft = wind power = Windkraft = énergie éolienne = energia eolica = windenergie = energia wiatrowa
    vattenkraft = hydropower = Wasserkraft = énergie hydraulique = energia idroelettrica = waterkracht = energia wodna
    kärnkraft = nuclear power = Kernkraft = énergie nucléaire = energia nucleare = kernenergie = energia jądrowa
    fossilt bränsle = fossil fuel = fossiler Brennstoff = combustible fossile = combustibile fossile = fossiele brandstof = paliwo kopalne
    biologisk mångfald = biodiversity = Artenvielfalt = biodiversité = biodiversità = biodiversiteit = bioróżnorodność
    utrotning = extinction = Aussterben = extinction = estinzione = uitsterving = wyginięcie
    avskogning = deforestation = Entwaldung = déforestation = deforestazione = ontbossing = wylesianie
    ökenspridning = desertification = Wüstenbildung = désertification = desertificazione = woestijnvorming = pustynnienie
    översvämning = flood = Überschwemmung = inondation = alluvione = overstroming = powódź
    torka = drought = Dürre = sécheresse = siccità = droogte = susza
    skogsbrand = forest fire = Waldbrand = incendie de forêt = incendio boschivo = bosbrand = pożar lasu
    havsnivå = sea level = Meeresspiegel = niveau de la mer = livello del mare = zeespiegel = poziom morza
    istid = ice age = Eiszeit = âge glaciaire = era glaciale = ijstijd = epoka lodowcowa
    hållbarhet = sustainability = Nachhaltigkeit = durabilité = sostenibilità = duurzaamheid = zrównoważony rozwój
    naturskydd = nature conservation = Naturschutz = protection de la nature = tutela della natura = natuurbescherming = ochrona przyrody
    ozonlager = ozone layer = Ozonschicht = couche d'ozone = strato di ozono = ozonlaag = warstwa ozonowa
  `);

  cat('f5c-kultur', 'Kultur och konst (sju språk)', '🎨', `
    konstnär = artist = Künstler = artiste = artista = kunstenaar = artysta
    målning = painting = Gemälde = tableau = dipinto = schilderij = obraz
    skulptur = sculpture = Skulptur = sculpture = scultura = beeldhouwwerk = rzeźba
    utställning = exhibition = Ausstellung = exposition = mostra = tentoonstelling = wystawa
    galleri = gallery = Galerie = galerie = galleria = galerij = galeria
    författare = author = Autor = auteur = autore = schrijver = autor
    diktare = poet = Dichter = poète = poeta = dichter = poeta
    roman = novel = Roman = roman = romanzo = roman = powieść
    novell = short story = Novelle = nouvelle = novella = novelle = nowela
    dikt = poem = Gedicht = poème = poesia = gedicht = wiersz
    litteratur = literature = Literatur = littérature = letteratura = literatuur = literatura
    översättare = translator = Übersetzer = traducteur = traduttore = vertaler = tłumacz
    regissör = director = Regisseur = réalisateur = regista = regisseur = reżyser
    skådespelare = actor = Schauspieler = acteur = attore = acteur = aktor
    manus = script = Drehbuch = scénario = sceneggiatura = scenario = scenariusz
    föreställning = performance = Aufführung = représentation = spettacolo = voorstelling = przedstawienie
    konsert = concert = Konzert = concert = concerto = concert = koncert
    tonsättare = composer = Komponist = compositeur = compositore = componist = kompozytor
    orkester = orchestra = Orchester = orchestre = orchestra = orkest = orkiestra
    dirigent = conductor = Dirigent = chef d'orchestre = direttore d'orchestra = dirigent = dyrygent
    arkitektur = architecture = Architektur = architecture = architettura = architectuur = architektura
    fotografi = photograph = Fotografie = photographie = fotografia = fotografie = fotografia
    konsthantverk = handicraft = Kunsthandwerk = artisanat d'art = artigianato artistico = kunstnijverheid = rzemiosło artystyczne
    kulturarv = cultural heritage = Kulturerbe = patrimoine culturel = patrimonio culturale = cultureel erfgoed = dziedzictwo kulturowe
    samtida = contemporary = zeitgenössisch = contemporain = contemporaneo = hedendaags = współczesny
  `);

  cat('f5c-historia', 'Historia och epoker (sju språk)', '📜', `
    forntid = antiquity = Altertum = antiquité = antichità = oudheid = starożytność
    medeltid = Middle Ages = Mittelalter = Moyen Âge = Medioevo = middeleeuwen = średniowiecze
    renässans = Renaissance = Renaissance = Renaissance = Rinascimento = renaissance = renesans
    upplysningen = Enlightenment = Aufklärung = Lumières = Illuminismo = verlichting = oświecenie
    revolution = revolution = Revolution = révolution = rivoluzione = revolutie = rewolucja
    imperium = empire = Reich = empire = impero = rijk = imperium
    kejsare = emperor = Kaiser = empereur = imperatore = keizer = cesarz
    drottning = queen = Königin = reine = regina = koningin = królowa
    kungadöme = kingdom = Königreich = royaume = regno = koninkrijk = królestwo
    dynasti = dynasty = Dynastie = dynastie = dinastia = dynastie = dynastia
    erövring = conquest = Eroberung = conquête = conquista = verovering = podbój
    ockupation = occupation = Besatzung = occupation = occupazione = bezetting = okupacja
    slag = battle = Schlacht = bataille = battaglia = slag = bitwa
    belägring = siege = Belagerung = siège = assedio = beleg = oblężenie
    vapenvila = armistice = Waffenstillstand = armistice = armistizio = bestand = rozejm
    fördrag = treaty = Vertrag = traité = trattato = verdrag = traktat
    uppror = rebellion = Aufstand = révolte = rivolta = opstand = powstanie
    slaveri = slavery = Sklaverei = esclavage = schiavitù = slavernij = niewolnictwo
    kolonialism = colonialism = Kolonialismus = colonialisme = colonialismo = kolonialisme = kolonializm
    självständighet = independence = Unabhängigkeit = indépendance = indipendenza = onafhankelijkheid = niepodległość
    industrialisering = industrialisation = Industrialisierung = industrialisation = industrializzazione = industrialisering = industrializacja
    kalla kriget = Cold War = Kalter Krieg = guerre froide = guerra fredda = Koude Oorlog = zimna wojna
    arkiv = archive = Archiv = archives = archivio = archief = archiwum
    ruin = ruin = Ruine = ruine = rovina = ruïne = ruina
    arv = heritage = Erbe = héritage = eredità = erfenis = spuścizna
  `);

  cat('f5c-religion', 'Religion och traditioner (sju språk)', '🕊️', `
    tro = faith = Glaube = foi = fede = geloof = wiara
    gudstjänst = church service = Gottesdienst = office religieux = funzione religiosa = dienst = nabożeństwo
    präst = priest = Priester = prêtre = sacerdote = priester = ksiądz
    biskop = bishop = Bischof = évêque = vescovo = bisschop = biskup
    munk = monk = Mönch = moine = monaco = monnik = mnich
    nunna = nun = Nonne = religieuse = suora = non = zakonnica
    kloster = monastery = Kloster = monastère = monastero = klooster = klasztor
    moské = mosque = Moschee = mosquée = moschea = moskee = meczet
    synagoga = synagogue = Synagoge = synagogue = sinagoga = synagoge = synagoga
    tempel = temple = Tempel = temple = tempio = tempel = świątynia
    helgon = saint = Heiliger = saint = santo = heilige = święty
    profet = prophet = Prophet = prophète = profeta = profeet = prorok
    bön = prayer = Gebet = prière = preghiera = gebed = modlitwa
    pilgrim = pilgrim = Pilger = pèlerin = pellegrino = pelgrim = pielgrzym
    döpa = baptise = taufen = baptiser = battezzare = dopen = chrzcić
    bröllop = wedding = Hochzeit = mariage = matrimonio = bruiloft = wesele
    begravning = funeral = Beerdigung = enterrement = funerale = begrafenis = pogrzeb
    sorg = grief = Trauer = deuil = lutto = rouw = żałoba
    fasta = fast = fasten = jeûner = digiunare = vasten = pościć
    högtid = festival = Feiertag = fête = festività = feestdag = święto
    midsommar = midsummer = Mittsommer = solstice d'été = solstizio d'estate = midzomer = noc świętojańska
    sed = custom = Brauch = coutume = usanza = gebruik = zwyczaj
    ritual = ritual = Ritual = rituel = rituale = ritueel = rytuał
    skapelse = creation = Schöpfung = création = creazione = schepping = stworzenie
    själ = soul = Seele = âme = anima = ziel = dusza
  `);

  cat('f5c-kanslor', 'Känslor och personlighet, nyanserat (sju språk)', '🎭', `
    avundsjuka = jealousy = Eifersucht = jalousie = gelosia = jaloezie = zazdrość
    skam = shame = Scham = honte = vergogna = schaamte = wstyd
    skuldkänsla = guilt = Schuldgefühl = culpabilité = senso di colpa = schuldgevoel = poczucie winy
    stolthet = pride = Stolz = fierté = orgoglio = trots = duma
    förtvivlan = despair = Verzweiflung = désespoir = disperazione = wanhoop = rozpacz
    saknad = longing = Sehnsucht = nostalgie = nostalgia = heimwee = tęsknota
    lättnad = relief = Erleichterung = soulagement = sollievo = opluchting = ulga
    besvikelse = disappointment = Enttäuschung = déception = delusione = teleurstelling = rozczarowanie
    ånger = regret = Reue = remords = rimorso = spijt = żal
    oro = worry = Sorge = inquiétude = preoccupazione = zorg = niepokój
    skygg = shy = scheu = timide = schivo = schuw = nieśmiały
    blyg = bashful = schüchtern = réservé = riservato = verlegen = wstydliwy
    självsäker = self-confident = selbstbewusst = sûr de soi = sicuro di sé = zelfverzekerd = pewny siebie
    envis = stubborn = stur = têtu = testardo = koppig = uparty
    nyfiken = curious = neugierig = curieux = curioso = nieuwsgierig = ciekawy
    tålmodig = patient = geduldig = patient = paziente = geduldig = cierpliwy
    otålig = impatient = ungeduldig = impatient = impaziente = ongeduldig = niecierpliwy
    ärlig = honest = ehrlich = honnête = onesto = eerlijk = uczciwy
    generös = generous = großzügig = généreux = generoso = gul = hojny
    snål = stingy = geizig = avare = avaro = gierig = skąpy
    hövlig = courteous = höflich = poli = cortese = beleefd = uprzejmy
    pålitlig = reliable = zuverlässig = fiable = affidabile = betrouwbaar = niezawodny
    envis i tanken = narrow-minded = engstirnig = étroit d'esprit = di vedute ristrette = bekrompen = ograniczony
    lättsinnig = frivolous = leichtsinnig = insouciant = spensierato = lichtzinnig = lekkomyślny
    känslig = sensitive = empfindlich = sensible = sensibile = gevoelig = wrażliwy
  `);

  cat('f5c-abstrakt', 'Abstrakta substantiv (sju språk)', '💭', `
    frihet = freedom = Freiheit = liberté = libertà = vrijheid = wolność
    rättvisa = justice = Gerechtigkeit = justice = giustizia = rechtvaardigheid = sprawiedliwość
    sanning = truth = Wahrheit = vérité = verità = waarheid = prawda
    lögn = lie = Lüge = mensonge = bugia = leugen = kłamstwo
    förtroende = trust = Vertrauen = confiance = fiducia = vertrouwen = zaufanie
    ansvar = responsibility = Verantwortung = responsabilité = responsabilità = verantwoordelijkheid = odpowiedzialność
    möjlighet = opportunity = Gelegenheit = occasion = opportunità = kans = okazja
    betydelse = significance = Bedeutung = importance = importanza = betekenis = znaczenie
    sammanhang = context = Zusammenhang = contexte = contesto = context = kontekst
    orsak = cause = Ursache = cause = causa = oorzaak = przyczyna
    följd = consequence = Folge = conséquence = conseguenza = gevolg = konsekwencja
    skillnad = difference = Unterschied = différence = differenza = verschil = różnica
    likhet = similarity = Ähnlichkeit = ressemblance = somiglianza = gelijkenis = podobieństwo
    gräns = border = Grenze = frontière = confine = grens = granica
    kunskap = knowledge = Wissen = connaissance = conoscenza = kennis = wiedza
    erfarenhet = experience = Erfahrung = expérience = esperienza = ervaring = doświadczenie
    mening = opinion = Meinung = opinion = opinione = mening = opinia
    åsikt = view = Ansicht = avis = parere = standpunt = pogląd
    tvivel = doubt = Zweifel = doute = dubbio = twijfel = wątpliwość
    hopp = hope = Hoffnung = espoir = speranza = hoop = nadzieja
    rädsla = fear = Angst = peur = paura = angst = strach
    värdighet = dignity = Würde = dignité = dignità = waardigheid = godność
    enighet = unity = Einigkeit = unité = unità = eensgezindheid = jedność
    motsättning = conflict of interests = Gegensatz = contradiction = contrasto = tegenstelling = sprzeczność
    tillfälle = occasion = Anlass = circonstance = circostanza = gelegenheid = sposobność
  `);

  cat('f5c-kommverb', 'Verb för kommunikation (sju språk)', '💬', `
    förklara = explain = erklären = expliquer = spiegare = uitleggen = wyjaśniać
    berätta = tell = erzählen = raconter = raccontare = vertellen = opowiadać
    påstå = claim = behaupten = prétendre = sostenere = beweren = twierdzić
    förneka = deny = leugnen = nier = negare = ontkennen = zaprzeczać
    erkänna = admit = gestehen = avouer = ammettere = toegeven = przyznawać
    antyda = imply = andeuten = insinuer = alludere = insinueren = sugerować
    förmedla = convey = vermitteln = transmettre = trasmettere = overbrengen = przekazywać
    diskutera = discuss = diskutieren = discuter = discutere = bespreken = dyskutować
    argumentera = argue = argumentieren = argumenter = argomentare = argumenteren = argumentować
    övertyga = convince = überzeugen = convaincre = convincere = overtuigen = przekonywać
    försäkra = assure = versichern = assurer = assicurare = verzekeren = zapewniać
    varna = warn = warnen = avertir = avvertire = waarschuwen = ostrzegać
    uppmana = urge = auffordern = exhorter = esortare = aansporen = wzywać
    föreslå = suggest = vorschlagen = proposer = proporre = voorstellen = proponować
    invända = object = einwenden = objecter = obiettare = opwerpen = zgłaszać zastrzeżenia
    protestera = protest = protestieren = protester = protestare = protesteren = protestować
    klaga = complain = sich beschweren = se plaindre = lamentarsi = klagen = skarżyć się
    beklaga = regret = bedauern = déplorer = rammaricarsi = betreuren = ubolewać
    tacka = thank = danken = remercier = ringraziare = bedanken = dziękować
    gratulera = congratulate = gratulieren = féliciter = congratularsi = feliciteren = gratulować
    viska = whisper = flüstern = chuchoter = sussurrare = fluisteren = szeptać
    mumla = mumble = murmeln = marmonner = borbottare = mompelen = mamrotać
    avbryta = interrupt = unterbrechen = interrompre = interrompere = onderbreken = przerywać
    upprepa = repeat = wiederholen = répéter = ripetere = herhalen = powtarzać
    sammanfatta = summarise = zusammenfassen = résumer = riassumere = samenvatten = streszczać
  `);

  cat('f5c-rorelse', 'Verb för rörelse och handling (sju språk)', '🏃', `
    kliva = step = treten = marcher = camminare = stappen = stąpać
    vandra = hike = wandern = randonner = escursionare = wandelen = wędrować
    smyga = sneak = schleichen = se faufiler = sgattaiolare = sluipen = skradać się
    ramla = fall over = hinfallen = tomber = cadere = vallen = przewracać się
    snubbla = stumble = stolpern = trébucher = inciampare = struikelen = potykać się
    glida = glide = gleiten = glisser = scivolare = glijden = ślizgać się
    klättra = climb = klettern = grimper = arrampicarsi = klimmen = wspinać się
    hoppa = jump = springen = sauter = saltare = springen = skakać
    krypa = crawl = kriechen = ramper = strisciare = kruipen = czołgać się
    simma = swim = schwimmen = nager = nuotare = zwemmen = pływać
    dyka = dive = tauchen = plonger = tuffarsi = duiken = nurkować
    sväva = hover = schweben = planer = fluttuare = zweven = unosić się
    skynda = hurry = eilen = se dépêcher = affrettarsi = haasten = spieszyć się
    knuffa = shove = schubsen = bousculer = spintonare = duwen = popychać
    släpa = drag = schleppen = traîner = trascinare = slepen = ciągnąć
    lyfta = lift = heben = soulever = sollevare = optillen = podnosić
    bära = carry = tragen = porter = portare = dragen = nosić
    kasta = throw = werfen = lancer = lanciare = gooien = rzucać
    fånga = catch = fangen = attraper = afferrare = vangen = łapać
    greppa = grasp = greifen = saisir = afferrare con la mano = grijpen = chwytać
    sträcka sig = stretch = sich strecken = s'étirer = stiracchiarsi = zich uitrekken = przeciągać się
    böja sig = bend over = sich bücken = se pencher = chinarsi = bukken = schylać się
    luta sig = lean = sich lehnen = s'appuyer = appoggiarsi = leunen = opierać się
    vända sig = turn around = sich umdrehen = se retourner = voltarsi = zich omdraaien = odwracać się
    stanna kvar = stay behind = zurückbleiben = rester = restare = achterblijven = zostawać
  `);

  cat('f5c-adverb', 'Adverb och konjunktioner (sju språk)', '🔗', `
    eftersom = because = weil = parce que = poiché = omdat = ponieważ
    medan = while = während = pendant que = mentre = terwijl = podczas gdy
    trots att = although = obwohl = bien que = sebbene = hoewel = chociaż
    därför = therefore = deshalb = c'est pourquoi = perciò = daarom = dlatego
    emellertid = however = jedoch = cependant = tuttavia = echter = jednakże
    dessutom = moreover = außerdem = de plus = inoltre = bovendien = ponadto
    ändå = nevertheless = trotzdem = quand même = comunque = toch = mimo to
    ibland = sometimes = manchmal = parfois = a volte = soms = czasami
    sällan = rarely = selten = rarement = raramente = zelden = rzadko
    ofta = often = oft = souvent = spesso = vaak = często
    alltid = always = immer = toujours = sempre = altijd = zawsze
    aldrig = never = nie = jamais = mai = nooit = nigdy
    nästan = almost = fast = presque = quasi = bijna = prawie
    knappast = hardly = kaum = à peine = a malapena = nauwelijks = ledwo
    särskilt = especially = besonders = surtout = specialmente = vooral = zwłaszcza
    huvudsakligen = mainly = hauptsächlich = principalement = principalmente = voornamelijk = głównie
    åtminstone = at least = wenigstens = au moins = almeno = tenminste = przynajmniej
    framför allt = above all = vor allem = avant tout = soprattutto = bovenal = przede wszystkim
    till exempel = for example = zum Beispiel = par exemple = per esempio = bijvoorbeeld = na przykład
    nämligen = namely = nämlich = à savoir = ovvero = namelijk = mianowicie
    oavsett = regardless = unabhängig = indépendamment = a prescindere = ongeacht = niezależnie
    således = thus = somit = ainsi = dunque = aldus = zatem
    snarare = rather = eher = plutôt = piuttosto = eerder = raczej
    vare sig = either = weder = ni = né = noch = ani
    ifall = in case = falls = au cas où = nel caso che = voor het geval dat = na wypadek gdyby
  `);

  cat('f5c-idiom', 'Uttryck och idiom (sju språk)', '🗣️', `
    ta för givet = take for granted = für selbstverständlich halten = considérer comme acquis = dare per scontato = als vanzelfsprekend beschouwen = uważać za oczywiste
    på sistone = lately = in letzter Zeit = dernièrement = ultimamente = de laatste tijd = ostatnio
    i längden = in the long run = auf Dauer = à la longue = alla lunga = op den duur = na dłuższą metę
    i förväg = in advance = im Voraus = à l'avance = in anticipo = van tevoren = z góry
    på förhand = beforehand = vorab = au préalable = in via preliminare = vooraf = z wyprzedzeniem
    i stort sett = by and large = im Großen und Ganzen = en gros = in linea di massima = over het algemeen = w zasadzie
    så att säga = so to speak = sozusagen = pour ainsi dire = per così dire = om zo te zeggen = że tak powiem
    med andra ord = in other words = mit anderen Worten = autrement dit = in altre parole = met andere woorden = innymi słowy
    för all del = by all means = bitte sehr = je vous en prie = ci mancherebbe = alsjeblieft = ależ proszę
    det spelar ingen roll = it doesn't matter = das spielt keine Rolle = cela n'a pas d'importance = non importa = het maakt niet uit = to nie ma znaczenia
    ingen fara = no worries = keine Sorge = pas de souci = nessun problema = geen probleem = nie ma problemu
    det är synd = it's a pity = es ist schade = c'est dommage = è un peccato = het is jammer = szkoda
    det gäller = it concerns = es geht um = il s'agit de = si tratta di = het gaat om = chodzi o
    det lönar sig = it pays off = es lohnt sich = ça vaut la peine = ne vale la pena = het loont = to się opłaca
    ta hänsyn = take into account = Rücksicht nehmen = tenir compte = tenere conto = rekening houden = uwzględniać
    dra slutsatser = draw conclusions = Schlüsse ziehen = tirer des conclusions = trarre conclusioni = conclusies trekken = wyciągać wnioski
    komma överens = come to an agreement = sich einigen = se mettre d'accord = mettersi d'accordo = het eens worden = dogadać się
    ge upp = give up = aufgeben = abandonner = arrendersi = opgeven = poddawać się
    hålla med = agree = zustimmen = être d'accord = essere d'accordo = het eens zijn = zgadzać się
    ha rätt = be right = recht haben = avoir raison = avere ragione = gelijk hebben = mieć rację
    ha fel = be wrong = unrecht haben = avoir tort = avere torto = ongelijk hebben = nie mieć racji
    göra skillnad = make a difference = einen Unterschied machen = faire la différence = fare la differenza = verschil maken = mieć znaczenie
    inte alls = not at all = überhaupt nicht = pas du tout = per niente = helemaal niet = wcale nie
    på riktigt = for real = wirklich = pour de vrai = sul serio = echt = naprawdę
    i alla fall = anyway = jedenfalls = en tout cas = in ogni caso = in elk geval = w każdym razie
  `);

  cat('f5c-hoflighet', 'Höflighet och fraser (sju språk)', '🙏', `
    med all respekt = with all due respect = bei allem Respekt = sauf votre respect = con tutto il rispetto = met alle respect = z całym szacunkiem
    tack för hjälpen = thanks for the help = danke für die Hilfe = merci pour l'aide = grazie dell'aiuto = bedankt voor de hulp = dziękuję za pomoc
    tack i förväg = thank you in advance = vielen Dank im Voraus = merci d'avance = grazie in anticipo = bij voorbaat dank = z góry dziękuję
    ursäkta förseningen = sorry for the delay = Entschuldigung für die Verspätung = excusez le retard = scusi il ritardo = excuses voor de vertraging = przepraszam za spóźnienie
    ha överseende = bear with me = Nachsicht haben = faire preuve d'indulgence = avere pazienza = geduld hebben = okazać wyrozumiałość
    det var snällt av dig = that was kind of you = das war nett von dir = c'était gentil de ta part = è stato gentile da parte tua = dat was aardig van je = to miło z twojej strony
    det var så lite = don't mention it = gern geschehen = de rien = di nulla = graag gedaan = nie ma za co
    var så god och sitt = please have a seat = nehmen Sie bitte Platz = asseyez-vous, je vous prie = si accomodi = gaat u zitten = proszę usiąść
    får jag fråga = may I ask = darf ich fragen = puis-je demander = posso chiedere = mag ik vragen = czy mogę zapytać
    skulle du kunna = could you = könntest du = pourrais-tu = potresti = zou je kunnen = czy mógłbyś
    jag skulle uppskatta = I would appreciate = ich würde es schätzen = j'apprécierais = apprezzerei = ik zou het waarderen = byłbym wdzięczny
    jag beklagar = I regret = ich bedaure = je regrette = mi dispiace = het spijt me = ubolewam
    grattis på födelsedagen = happy birthday = alles Gute zum Geburtstag = joyeux anniversaire = buon compleanno = gefeliciteerd met je verjaardag = wszystkiego najlepszego
    lycka till = good luck = viel Glück = bonne chance = buona fortuna = veel succes = powodzenia
    ha en trevlig helg = have a nice weekend = schönes Wochenende = bon week-end = buon fine settimana = fijn weekend = miłego weekendu
    god fortsättning = happy holidays = frohes Fest = bonnes fêtes = buone feste = fijne feestdagen = wesołych świąt
    välkommen tillbaka = welcome back = willkommen zurück = bon retour = bentornato = welkom terug = witaj z powrotem
    trevligt att träffas = nice to meet you = freut mich = enchanté = piacere di conoscerla = aangenaam = miło mi poznać
    hälsa hem = give my regards = grüß zu Hause = salue la famille = saluta a casa = doe de groeten thuis = pozdrów rodzinę
    med vänliga hälsningar = kind regards = mit freundlichen Grüßen = cordialement = cordiali saluti = met vriendelijke groet = z poważaniem
    bästa hälsningar = best wishes = beste Grüße = meilleures salutations = distinti saluti = beste groeten = najlepsze pozdrowienia
    hör av dig = get in touch = melde dich = donne des nouvelles = fatti sentire = laat van je horen = odezwij się
    ta hand om dig = take care = pass auf dich auf = prends soin de toi = abbi cura di te = pas goed op jezelf = dbaj o siebie
    tillåt mig = allow me = erlauben Sie mir = permettez-moi = mi permetta = sta mij toe = pozwolę sobie
    jag förstår inte = I don't understand = ich verstehe nicht = je ne comprends pas = non capisco = ik begrijp het niet = nie rozumiem
  `);

  cat('f5c-resor', 'Resor i praktiken (sju språk)', '🧳', `
    incheckning = check-in = Einchecken = enregistrement = check-in = inchecken = odprawa
    utcheckning = check-out = Auschecken = libération de la chambre = check-out = uitchecken = wymeldowanie
    bokning = reservation = Buchung = réservation = prenotazione = boeking = rezerwacja
    reception = reception = Rezeption = réception = reception = receptie = recepcja
    nyckelkort = key card = Schlüsselkarte = carte-clé = tessera magnetica = sleutelkaart = karta magnetyczna
    frukostbuffé = breakfast buffet = Frühstücksbuffet = buffet de petit-déjeuner = buffet della colazione = ontbijtbuffet = bufet śniadaniowy
    bagageutlämning = baggage claim = Gepäckausgabe = livraison des bagages = ritiro bagagli = bagageband = odbiór bagażu
    avgång = departure = Abflug = départ = partenza = vertrek = odlot
    ankomst = arrival = Ankunft = arrivée = arrivo = aankomst = przylot
    gate = gate = Flugsteig = porte = uscita = gate = bramka
    boardingkort = boarding pass = Bordkarte = carte d'embarquement = carta d'imbarco = instapkaart = karta pokładowa
    passkontroll = passport control = Passkontrolle = contrôle des passeports = controllo passaporti = paspoortcontrole = kontrola paszportowa
    tull = customs = Zoll = douane = dogana = douane = cło
    försening = delay = Verspätung = retard = ritardo = vertraging = opóźnienie
    inställd = cancelled = gestrichen = annulé = cancellato = geannuleerd = odwołany
    byte = connection = Umstieg = correspondance = coincidenza = overstap = przesiadka
    handbagage = hand luggage = Handgepäck = bagage à main = bagaglio a mano = handbagage = bagaż podręczny
    växelkurs = exchange rate = Wechselkurs = taux de change = tasso di cambio = wisselkoers = kurs wymiany
    uttag = withdrawal = Abhebung = retrait = prelievo = opname = wypłata
    kontantuttag = cash withdrawal = Bargeldabhebung = retrait d'espèces = prelievo di contanti = geldopname = wypłata gotówki
    bankomat = cash machine = Geldautomat = distributeur = bancomat = geldautomaat = bankomat
    överföring = transfer = Überweisung = virement = bonifico = overschrijving = przelew
    recept = prescription = Rezept = ordonnance = ricetta = recept = recepta
    apotekare = pharmacist = Apotheker = pharmacien = farmacista = apotheker = farmaceuta
    receptfri = over the counter = rezeptfrei = sans ordonnance = senza ricetta = zonder recept = bez recepty
  `);

  cat('f5c-halsa', 'Hälsa och sjukvård (sju språk)', '🩺', `
    sjukhus = hospital = Krankenhaus = hôpital = ospedale = ziekenhuis = szpital
    vårdcentral = health centre = Gesundheitszentrum = centre de santé = centro sanitario = gezondheidscentrum = przychodnia
    akutmottagning = emergency room = Notaufnahme = urgences = pronto soccorso = spoedeisende hulp = izba przyjęć
    läkare = doctor = Arzt = médecin = medico = arts = lekarz
    sjuksköterska = nurse = Krankenschwester = infirmière = infermiera = verpleegkundige = pielęgniarka
    kirurg = surgeon = Chirurg = chirurgien = chirurgo = chirurg = chirurg
    operation = operation = Operation = opération = operazione = operatie = operacja
    narkos = anaesthesia = Narkose = anesthésie = anestesia = narcose = znieczulenie
    diagnos = diagnosis = Diagnose = diagnostic = diagnosi = diagnose = diagnoza
    symptom = symptom = Symptom = symptôme = sintomo = symptoom = objaw
    behandling = treatment = Behandlung = traitement = trattamento = behandeling = leczenie
    smärta = pain = Schmerz = douleur = dolore = pijn = ból
    feber = fever = Fieber = fièvre = febbre = koorts = gorączka
    förkylning = cold = Erkältung = rhume = raffreddore = verkoudheid = przeziębienie
    influensa = flu = Grippe = grippe = influenza = griep = grypa
    allergi = allergy = Allergie = allergie = allergia = allergie = alergia
    blodtryck = blood pressure = Blutdruck = tension artérielle = pressione sanguigna = bloeddruk = ciśnienie krwi
    puls = pulse = Puls = pouls = polso = hartslag = tętno
    vaccin = vaccine = Impfstoff = vaccin = vaccino = vaccin = szczepionka
    smitta = infection = Ansteckung = contagion = contagio = besmetting = zakażenie
    sjukskriven = on sick leave = krankgeschrieben = en arrêt maladie = in malattia = ziekgemeld = na zwolnieniu lekarskim
    tillfrisknande = recovery = Genesung = guérison = guarigione = herstel = powrót do zdrowia
    rehabilitering = rehabilitation = Rehabilitation = rééducation = riabilitazione = revalidatie = rehabilitacja
    ambulans = ambulance = Krankenwagen = ambulance = ambulanza = ambulance = karetka
    journal = medical record = Krankenakte = dossier médical = cartella clinica = patiëntendossier = dokumentacja medyczna
  `);

  cat('f5c-boende', 'Boende och hushåll (sju språk)', '🏡', `
    hyresgäst = tenant = Mieter = locataire = inquilino = huurder = najemca
    hyresvärd = landlord = Vermieter = propriétaire = locatore = verhuurder = wynajmujący
    hyra = rent = Miete = loyer = affitto = huur = czynsz
    lägenhet = flat = Wohnung = appartement = appartamento = appartement = mieszkanie
    bostadsrätt = tenant-owned flat = Genossenschaftswohnung = logement coopératif = appartamento in cooperativa = coöperatieve woning = mieszkanie spółdzielcze
    grannar = neighbours = Nachbarn = voisins = vicini = buren = sąsiedzi
    trappuppgång = stairwell = Treppenhaus = cage d'escalier = tromba delle scale = trappenhuis = klatka schodowa
    källare = cellar = Keller = cave = cantina = kelder = piwnica
    vind = attic = Dachboden = grenier = soffitta = zolder = strych
    balkong = balcony = Balkon = balcon = balcone = balkon = balkon
    garderob = wardrobe = Kleiderschrank = armoire = guardaroba = kledingkast = szafa
    hylla = shelf = Regal = étagère = scaffale = plank = półka
    gardin = curtain = Vorhang = rideau = tenda = gordijn = zasłona
    matta = rug = Teppich = tapis = tappeto = tapijt = dywan
    kudde = cushion = Kissen = coussin = cuscino = kussen = poduszka
    filt = blanket = Decke = couverture = coperta = deken = koc
    lakan = sheet = Laken = drap = lenzuolo = laken = prześcieradło
    diskmaskin = dishwasher = Geschirrspülmaschine = lave-vaisselle = lavastoviglie = vaatwasser = zmywarka
    tvättmaskin = washing machine = Waschmaschine = machine à laver = lavatrice = wasmachine = pralka
    dammsugare = vacuum cleaner = Staubsauger = aspirateur = aspirapolvere = stofzuiger = odkurzacz
    städa = tidy up = aufräumen = ranger = riordinare = opruimen = sprzątać
    flytta = move house = umziehen = déménager = traslocare = verhuizen = przeprowadzać się
    renovering = renovation = Renovierung = rénovation = ristrutturazione = renovatie = remont
    reparera = repair = reparieren = réparer = riparare = repareren = naprawiać
    värme = heating = Heizung = chauffage = riscaldamento = verwarming = ogrzewanie
  `);

  cat('f5c-djurnatur', 'Djur och natur (sju språk)', '🦌', `
    rovdjur = predator = Raubtier = prédateur = predatore = roofdier = drapieżnik
    byte = prey = Beute = proie = preda = prooi = zdobycz
    flock = flock = Herde = troupeau = branco = kudde = stado
    boet = nest = Nest = nid = nido = nest = gniazdo
    ungar = young = Junge = petits = cuccioli = jongen = młode
    revir = territory = Revier = territoire = territorio = territorium = rewir
    vinterdvala = hibernation = Winterschlaf = hibernation = letargo = winterslaap = hibernacja
    flyttfågel = migratory bird = Zugvogel = oiseau migrateur = uccello migratore = trekvogel = ptak wędrowny
    örn = eagle = Adler = aigle = aquila = arend = orzeł
    uggla = owl = Eule = hibou = gufo = uil = sowa
    räv = fox = Fuchs = renard = volpe = vos = lis
    älg = elk = Elch = élan = alce = eland = łoś
    hjort = deer = Hirsch = cerf = cervo = hert = jeleń
    vildsvin = wild boar = Wildschwein = sanglier = cinghiale = wild zwijn = dzik
    varg = wolf = Wolf = loup = lupo = wolf = wilk
    björn = bear = Bär = ours = orso = beer = niedźwiedź
    säl = seal = Robbe = phoque = foca = zeehond = foka
    val = whale = Wal = baleine = balena = walvis = wieloryb
    haj = shark = Hai = requin = squalo = haai = rekin
    groda = frog = Frosch = grenouille = rana = kikker = żaba
    orm = snake = Schlange = serpent = serpente = slang = wąż
    skalbagge = beetle = Käfer = scarabée = scarabeo = kever = chrząszcz
    myra = ant = Ameise = fourmi = formica = mier = mrówka
    ängsmark = meadow = Wiese = prairie = prato = weide = łąka
    kärr = marsh = Sumpf = marais = palude = moeras = bagno
  `);

  cat('f5c-arbete', 'Arbetsliv och kontor (sju språk)', '💼', `
    anställning = employment = Anstellung = emploi = impiego = dienstverband = zatrudnienie
    arbetsgivare = employer = Arbeitgeber = employeur = datore di lavoro = werkgever = pracodawca
    arbetstagare = employee = Arbeitnehmer = salarié = dipendente = werknemer = pracownik
    kollega = colleague = Kollege = collègue = collega = collega = kolega
    chef = manager = Chef = chef = capo = baas = szef
    uppsägning = dismissal = Kündigung = licenciement = licenziamento = ontslag = wypowiedzenie
    ansökan = application = Bewerbung = candidature = candidatura = sollicitatie = podanie
    meritförteckning = CV = Lebenslauf = curriculum vitae = curriculum = cv = życiorys
    anställningsintervju = job interview = Vorstellungsgespräch = entretien d'embauche = colloquio di lavoro = sollicitatiegesprek = rozmowa kwalifikacyjna
    provanställning = probationary period = Probezeit = période d'essai = periodo di prova = proeftijd = okres próbny
    övertid = overtime = Überstunden = heures supplémentaires = straordinario = overuren = nadgodziny
    semester = holiday = Urlaub = congé = ferie = vakantie = urlop
    sjukfrånvaro = sick leave = Krankenstand = absence maladie = assenza per malattia = ziekteverzuim = absencja chorobowa
    föräldraledighet = parental leave = Elternzeit = congé parental = congedo parentale = ouderschapsverlof = urlop rodzicielski
    möte = meeting = Besprechung = réunion = riunione = vergadering = spotkanie
    protokoll = minutes = Protokoll = procès-verbal = verbale = notulen = protokół
    dagordning = agenda = Tagesordnung = ordre du jour = ordine del giorno = agenda = porządek obrad
    tidsfrist = deadline = Frist = délai = scadenza = deadline = termin
    uppdrag = assignment = Auftrag = mission = incarico = opdracht = zlecenie
    avdelning = department = Abteilung = service = reparto = afdeling = dział
    kontor = office = Büro = bureau = ufficio = kantoor = biuro
    skrivbord = desk = Schreibtisch = table de travail = scrivania = bureau = biurko
    kontorsstol = office chair = Bürostuhl = chaise de bureau = sedia da ufficio = bureaustoel = krzesło biurowe
    arbetsplats = workplace = Arbeitsplatz = lieu de travail = posto di lavoro = werkplek = miejsce pracy
    befordran = promotion = Beförderung = promotion = promozione = promotie = awans
  `);

  cat('f5c-skola', 'Utbildning och forskning (sju språk)', '🎓', `
    utbildning = education = Ausbildung = formation = formazione = opleiding = wykształcenie
    högskola = university college = Hochschule = établissement supérieur = istituto superiore = hogeschool = szkoła wyższa
    universitet = university = Universität = université = università = universiteit = uniwersytet
    professor = professor = Professor = professeur = professore = hoogleraar = profesor
    föreläsning = lecture = Vorlesung = cours magistral = lezione = college = wykład
    seminarium = seminar = Seminar = séminaire = seminario = seminar = seminarium
    examen = degree = Abschluss = diplôme = laurea = diploma = dyplom
    avhandling = thesis = Abschlussarbeit = mémoire = tesi = scriptie = rozprawa
    doktorand = doctoral student = Doktorand = doctorant = dottorando = promovendus = doktorant
    stipendium = scholarship = Stipendium = bourse = borsa di studio = studiebeurs = stypendium
    kurslitteratur = course literature = Kursliteratur = bibliographie du cours = testi del corso = studiemateriaal = literatura kursowa
    tentamen = exam = Prüfung = examen = esame = tentamen = egzamin
    betyg = grade = Note = note = voto = cijfer = ocena
    godkänd = passed = bestanden = réussi = promosso = geslaagd = zdany
    underkänd = failed = durchgefallen = recalé = bocciato = gezakt = niezdany
    behörighet = eligibility = Zulassungsvoraussetzung = admissibilité = idoneità = toelaatbaarheid = uprawnienia
    ansökningstid = application period = Bewerbungsfrist = période de candidature = periodo di iscrizione = aanmeldperiode = termin składania podań
    lärosäte = institution of higher education = Hochschuleinrichtung = établissement = ateneo = onderwijsinstelling = uczelnia
    läroplan = curriculum = Lehrplan = programme scolaire = programma didattico = leerplan = program nauczania
    studiemedel = student grant = Studienbeihilfe = aide aux études = sussidio di studio = studiefinanciering = pomoc stypendialna
    praktik = internship = Praktikum = stage = tirocinio = stage = praktyka
    kompetens = competence = Kompetenz = compétence = competenza = bekwaamheid = kompetencja
    fortbildning = further training = Fortbildung = formation continue = formazione continua = bijscholing = doskonalenie zawodowe
    bibliotek = library = Bibliothek = bibliothèque = biblioteca = bibliotheek = biblioteka
    källhänvisning = citation = Quellenangabe = référence = citazione = bronvermelding = przypis źródłowy
  `);

  cat('f5c-trafik', 'Trafik och transport (sju språk)', '🚦', `
    körkort = driving licence = Führerschein = permis de conduire = patente = rijbewijs = prawo jazdy
    trafikljus = traffic light = Ampel = feu de circulation = semaforo = verkeerslicht = sygnalizacja świetlna
    övergångsställe = pedestrian crossing = Zebrastreifen = passage piéton = strisce pedonali = zebrapad = przejście dla pieszych
    korsning = junction = Kreuzung = carrefour = incrocio = kruispunt = skrzyżowanie
    rondell = roundabout = Kreisverkehr = rond-point = rotatoria = rotonde = rondo
    motorväg = motorway = Autobahn = autoroute = autostrada = snelweg = autostrada
    avfart = exit = Ausfahrt = sortie = uscita = afrit = zjazd
    omkörning = overtaking = Überholen = dépassement = sorpasso = inhalen = wyprzedzanie
    hastighet = speed = Geschwindigkeit = vitesse = velocità = snelheid = prędkość
    trafikolycka = traffic accident = Verkehrsunfall = accident de la route = incidente stradale = verkeersongeval = wypadek drogowy
    trafikstockning = traffic jam = Stau = embouteillage = ingorgo = file = korek
    vägarbete = roadworks = Baustelle = travaux = lavori stradali = wegwerkzaamheden = roboty drogowe
    parkering = parking = Parkplatz = parking = parcheggio = parkeerplaats = parking
    p-böter = parking ticket = Strafzettel = contravention = multa per sosta = parkeerboete = mandat za parkowanie
    bensinmack = petrol station = Tankstelle = station-service = distributore = tankstation = stacja benzynowa
    bränsle = fuel = Kraftstoff = carburant = carburante = brandstof = paliwo
    däck = tyre = Reifen = pneu = pneumatico = band = opona
    bromsa = brake = bremsen = freiner = frenare = remmen = hamować
    växellåda = gearbox = Getriebe = boîte de vitesses = cambio = versnellingsbak = skrzynia biegów
    elbil = electric car = Elektroauto = voiture électrique = auto elettrica = elektrische auto = samochód elektryczny
    cykelbana = cycle path = Radweg = piste cyclable = pista ciclabile = fietspad = ścieżka rowerowa
    kollektivtrafik = public transport = öffentlicher Verkehr = transports en commun = trasporto pubblico = openbaar vervoer = transport publiczny
    tidtabell = timetable = Fahrplan = horaire = orario = dienstregeling = rozkład jazdy
    biljettautomat = ticket machine = Fahrkartenautomat = distributeur de billets = biglietteria automatica = kaartjesautomaat = biletomat
    pendla = commute = pendeln = faire la navette = fare il pendolare = pendelen = dojeżdżać
  `);

  cat('f5c-mat', 'Mat och måltider i djupet (sju språk)', '🍲', `
    ingrediens = ingredient = Zutat = ingrédient = ingrediente = ingrediënt = składnik
    förrätt = starter = Vorspeise = entrée = antipasto = voorgerecht = przystawka
    huvudrätt = main course = Hauptgericht = plat principal = secondo piatto = hoofdgerecht = danie główne
    efterrätt = dessert = Nachspeise = dessert = dolce = nagerecht = deser
    tillbehör = side dish = Beilage = accompagnement = contorno = bijgerecht = dodatek
    kryddor = spices = Gewürze = épices = spezie = specerijen = przyprawy
    sås = sauce = Soße = sauce = salsa = saus = sos
    buljong = broth = Brühe = bouillon = brodo = bouillon = bulion
    gryta = stew = Eintopf = ragoût = stufato = stoofpot = potrawka
    stek = roast = Braten = rôti = arrosto = braadstuk = pieczeń
    fläsk = pork = Schweinefleisch = porc = maiale = varkensvlees = wieprzowina
    nötkött = beef = Rindfleisch = bœuf = manzo = rundvlees = wołowina
    lamm = lamb = Lamm = agneau = agnello = lamsvlees = jagnięcina
    skaldjur = seafood = Meeresfrüchte = fruits de mer = frutti di mare = schaaldieren = owoce morza
    räkor = prawns = Garnelen = crevettes = gamberi = garnalen = krewetki
    musslor = mussels = Muscheln = moules = cozze = mosselen = małże
    svamp = mushroom = Pilz = champignon = fungo = paddenstoel = grzyb
    vitlök = garlic = Knoblauch = ail = aglio = knoflook = czosnek
    ingefära = ginger = Ingwer = gingembre = zenzero = gember = imbir
    honung = honey = Honig = miel = miele = honing = miód
    grädde = cream = Sahne = crème = panna = room = śmietana
    jäst = yeast = Hefe = levure = lievito = gist = drożdże
    mjöl = flour = Mehl = farine = farina = meel = mąka
    sallad = salad = Salat = salade = insalata = salade = sałatka
    gräddfil = sour cream = saure Sahne = crème aigre = panna acida = zure room = kwaśna śmietana
  `);

  cat('f5c-sport', 'Sport och fritid, mer avancerat (sju språk)', '🏅', `
    träning = training = Training = entraînement = allenamento = training = trening
    tränare = coach = Trainer = entraîneur = allenatore = trainer = trener
    lag = team = Mannschaft = équipe = squadra = ploeg = drużyna
    spelare = player = Spieler = joueur = giocatore = speler = zawodnik
    domare = referee = Schiedsrichter = arbitre = arbitro = scheidsrechter = sędzia sportowy
    mål = goal = Tor = but = rete = doelpunt = bramka
    seger = victory = Sieg = victoire = vittoria = overwinning = zwycięstwo
    förlust = defeat = Niederlage = défaite = sconfitta = nederlaag = porażka
    oavgjort = draw = Unentschieden = match nul = pareggio = gelijkspel = remis
    mästerskap = championship = Meisterschaft = championnat = campionato = kampioenschap = mistrzostwa
    pokal = trophy = Pokal = coupe = coppa = beker = puchar
    medalj = medal = Medaille = médaille = medaglia = medaille = medal
    rekord = record = Rekord = record = record = record = rekord
    tävling = competition = Wettkampf = compétition = gara = wedstrijd = zawody
    deltagare = participant = Teilnehmer = participant = partecipante = deelnemer = uczestnik
    läktare = stand = Tribüne = tribune = tribuna = tribune = trybuna
    motståndare = opponent = Gegner = adversaire = avversario = tegenstander = przeciwnik
    kondition = stamina = Kondition = endurance = resistenza = conditie = kondycja
    uppvärmning = warm-up = Aufwärmen = échauffement = riscaldamento = opwarming = rozgrzewka
    skada = injury = Verletzung = blessure = infortunio = blessure = kontuzja
    simhall = swimming pool = Schwimmhalle = piscine = piscina = zwembad = pływalnia
    skidor = skis = Skier = skis = sci = ski's = narty
    skridskor = ice skates = Schlittschuhe = patins à glace = pattini da ghiaccio = schaatsen = łyżwy
    fiske = fishing = Angeln = pêche = pesca = vissen = wędkarstwo
    segla = sail = segeln = naviguer à la voile = veleggiare = zeilen = żeglować
  `);

  cat('f5c-natur2', 'Geografi och landskap (sju språk)', '⛰️', `
    kontinent = continent = Kontinent = continent = continente = continent = kontynent
    halvö = peninsula = Halbinsel = péninsule = penisola = schiereiland = półwysep
    ögrupp = archipelago = Inselgruppe = archipel = arcipelago = archipel = archipelag
    skärgård = archipelago coast = Schärenküste = archipel côtier = arcipelago costiero = scherenkust = wyspy przybrzeżne
    kust = coast = Küste = côte = costa = kust = wybrzeże
    strand = beach = Strand = plage = spiaggia = strand = plaża
    klippa = cliff = Klippe = falaise = scogliera = klif = klif
    bergskedja = mountain range = Gebirge = chaîne de montagnes = catena montuosa = bergketen = pasmo górskie
    topp = summit = Gipfel = sommet = vetta = top = szczyt
    dal = valley = Tal = vallée = valle = dal = dolina
    glaciär = glacier = Gletscher = glacier = ghiacciaio = gletsjer = lodowiec
    vulkan = volcano = Vulkan = volcan = vulcano = vulkaan = wulkan
    jordbävning = earthquake = Erdbeben = tremblement de terre = terremoto = aardbeving = trzęsienie ziemi
    ökenlandskap = desert landscape = Wüstenlandschaft = paysage désertique = paesaggio desertico = woestijnlandschap = krajobraz pustynny
    oas = oasis = Oase = oasis = oasi = oase = oaza
    savann = savannah = Savanne = savane = savana = savanne = sawanna
    regnskog = rainforest = Regenwald = forêt tropicale = foresta pluviale = regenwoud = las deszczowy
    tundra = tundra = Tundra = toundra = tundra = toendra = tundra
    flod = river = Fluss = fleuve = fiume = rivier = rzeka
    biflod = tributary = Nebenfluss = affluent = affluente = zijrivier = dopływ
    delta = delta = Delta = delta = delta = delta = delta
    vattenfall = waterfall = Wasserfall = cascade = cascata = waterval = wodospad
    sund = strait = Meerenge = détroit = stretto = zeestraat = cieśnina
    bukt = bay = Bucht = baie = baia = baai = zatoka
    hav = ocean = Ozean = océan = oceano = oceaan = ocean
  `);
})();
