// Fem språk i taget, del 4: kropp och hälsa, landskap, kryddor och mat, hantverk, personlighet, samhälle. Samma format som sprak-fem-sprak3.js.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const words = rows.trim().split('\n').map(r => { const [sv, en, fr, it, nl, pl, ru] = r.split('=').map(s => s.trim()); return { sv, en, fr, it, nl, pl, ru }; })
      .filter(w => w.sv && w.en && w.fr && w.it && w.nl && w.pl && w.ru)
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false; k.forEach(x => have.add(x)); return true; });
    if (words.length >= 5) sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'fr', 'it', 'nl', 'pl', 'ru'], words });
  };

  cat('fl5-organ', 'Kroppens insida och hälsa (fem språk)', '🫀', `
    lunga = lung = poumon = polmone = long = płuco = лёгкое
    lever = liver = foie = fegato = lever = wątroba = печень
    njure = kidney = rein = rene = nier = nerka = почка
    magsäck = stomach = estomac = stomaco = maag = żołądek = желудок
    tarm = intestine = intestin = intestino = darm = jelito = кишечник
    blod = blood = sang = sangue = bloed = krew = кровь
    ven = vein = veine = vena = ader = żyła = вена
    skelett = skeleton = squelette = scheletro = skelet = szkielet = скелет
    led = joint = articulation = articolazione = gewricht = staw = сустав
    muskel = muscle = muscle = muscolo = spier = mięsień = мышца
    hjärna = brain = cerveau = cervello = hersenen = mózg = мозг
    nerv = nerve = nerf = nervo = zenuw = nerw = нерв
    hud = skin = peau = pelle = huid = skóra = кожа
    ryggrad = spine = colonne vertébrale = colonna vertebrale = ruggengraat = kręgosłup = позвоночник
    revben = rib = côte = costola = rib = żebro = ребро
    skalle = skull = crâne = cranio = schedel = czaszka = череп
    axel = shoulder = épaule = spalla = schouder = ramię = плечо
    armbåge = elbow = coude = gomito = elleboog = łokieć = локоть
    knä = knee = genou = ginocchio = knie = kolano = колено
    ankel = ankle = cheville = caviglia = enkel = kostka = лодыжка
    handled = wrist = poignet = polso = pols = nadgarstek = запястье
    nacke = neck = nuque = nuca = nek = kark = затылок
    haka = chin = menton = mento = kin = broda = подбородок
    panna = forehead = front = fronte = voorhoofd = czoło = лоб
    ögonbryn = eyebrow = sourcil = sopracciglio = wenkbrauw = brew = бровь
    ögonfrans = eyelash = cil = ciglio = wimper = rzęsa = ресница
    tunga = tongue = langue = lingua = tong = język = язык
    svalg = throat = gorge = gola = keel = gardło = горло
    feber = fever = fièvre = febbre = koorts = gorączka = лихорадка
    hosta = cough = toux = tosse = hoest = kaszel = кашель
    snuva = runny nose = rhume = raffreddore = verkoudheid = katar = насморк
    allergi = allergy = allergie = allergia = allergie = alergia = аллергия
    recept = prescription = ordonnance = ricetta = recept = recepta = рецепт
    tablett = pill = comprimé = pastiglia = pil = tabletka = таблетка
    spruta = syringe = seringue = siringa = spuit = strzykawka = шприц
    plåster = plaster = pansement = cerotto = pleister = plaster = пластырь
    bandage = bandage = bandage = benda = verband = bandaż = бинт
    gips = cast = plâtre = gesso = gips = gips = гипс
    sårskada = wound = blessure = ferita = wond = rana = рана
    operation = surgery = opération = operazione = operatie = operacja = операция
    vaccin = vaccine = vaccin = vaccino = vaccin = szczepionka = вакцина
    ambulans = ambulance = ambulance = ambulanza = ambulance = karetka = скорая помощь
    sjuksköterska = nurse = infirmière = infermiera = verpleegster = pielęgniarka = медсестра
    tandläkare = dentist = dentiste = dentista = tandarts = dentysta = стоматолог
    apotek = pharmacy = pharmacie = farmacia = apotheek = apteka = аптека
    ont = pain = douleur = dolore = pijn = ból = боль
    kräkas = vomit = vomir = vomitare = overgeven = wymiotować = рвать
    yr = dizzy = étourdi = stordito = duizelig = zawroty głowy = головокружение
    sömn = sleep = sommeil = sonno = slaap = sen = сон
    andas = breathe = respirer = respirare = ademen = oddychać = дышать
    puls = pulse = pouls = polso = hartslag = puls = пульс
  `);
  cat('fl5-landskap', 'Landskap och natur (fem språk)', '🏞️', `
    dal = valley = vallée = valle = vallei = dolina = долина
    kulle = hill = colline = collina = heuvel = wzgórze = холм
    klippa = cliff = falaise = scogliera = klif = klif = скала
    grotta = cave = grotte = grotta = grot = jaskinia = пещера
    vulkan = volcano = volcan = vulcano = vulkaan = wulkan = вулкан
    glaciär = glacier = glacier = ghiacciaio = gletsjer = lodowiec = ледник
    ökenområde = desert area = désert = deserto = woestijn = pustynia = пустыня
    oas = oasis = oasis = oasi = oase = oaza = оазис
    kust = coast = côte = costa = kust = wybrzeże = побережье
    vik = bay = baie = baia = baai = zatoka = залив
    halvö = peninsula = péninsule = penisola = schiereiland = półwysep = полуостров
    skärgård = archipelago = archipel = arcipelago = archipel = archipelag = архипелаг
    flod = river = rivière = fiume = rivier = rzeka = река
    bäck = stream = ruisseau = ruscello = beek = strumień = ручей
    vattenfall = waterfall = cascade = cascata = waterval = wodospad = водопад
    källa = spring = source = sorgente = bron = źródło = источник
    träsk = swamp = marais = palude = moeras = bagno = болото
    mosse = bog = tourbière = torbiera = veen = torfowisko = торфяник
    äng = meadow = prairie = prato = weide = łąka = луг
    slätt = plain = plaine = pianura = vlakte = równina = равнина
    stäpp = steppe = steppe = steppa = steppe = step = степь
    tundra = tundra = toundra = tundra = toendra = tundra = тундра
    regnskog = rainforest = forêt tropicale = foresta pluviale = regenwoud = las deszczowy = тропический лес
    klippblock = boulder = rocher = masso = rotsblok = głaz = валун
    grus = gravel = gravier = ghiaia = grind = żwir = гравий
    lera = clay = argile = argilla = klei = glina = глина
    lava = lava = lave = lava = lava = lawa = лава
    jordbävning = earthquake = tremblement de terre = terremoto = aardbeving = trzęsienie ziemi = землетрясение
    översvämning = flood = inondation = inondazione = overstroming = powódź = наводнение
    torka = drought = sécheresse = siccità = droogte = susza = засуха
    orkan = hurricane = ouragan = uragano = orkaan = huragan = ураган
    snöstorm = blizzard = blizzard = bufera di neve = sneeuwstorm = zamieć = метель
    frost = frost = gel = gelo = vorst = mróz = мороз
    dagg = dew = rosée = rugiada = dauw = rosa = роса
    regnbåge = rainbow = arc-en-ciel = arcobaleno = regenboog = tęcza = радуга
    norrsken = northern lights = aurore boréale = aurora boreale = noorderlicht = zorza polarna = северное сияние
    horisont = horizon = horizon = orizzonte = horizon = horyzont = горизонт
    stjärnbild = constellation = constellation = costellazione = sterrenbeeld = gwiazdozbiór = созвездие
    tidvatten = tide = marée = marea = getij = pływ = прилив
    brygga = pier = jetée = molo = steiger = molo = пристань
    fyr = lighthouse = phare = faro = vuurtoren = latarnia morska = маяк
    sandstrand = sandy beach = plage de sable = spiaggia = zandstrand = piaszczysta plaża = песчаный пляж
  `);
  cat('fl5-kryddor', 'Kryddor och matlagning (fem språk)', '🌶️', `
    kanel = cinnamon = cannelle = cannella = kaneel = cynamon = корица
    ingefära = ginger = gingembre = zenzero = gember = imbir = имбирь
    saffran = saffron = safran = zafferano = saffraan = szafran = шафран
    kardemumma = cardamom = cardamome = cardamomo = kardemom = kardamon = кардамон
    muskot = nutmeg = muscade = noce moscata = nootmuskaat = gałka muszkatołowa = мускатный орех
    kryddnejlika = clove = clou de girofle = chiodo di garofano = kruidnagel = goździk = гвоздика
    vanilj = vanilla = vanille = vaniglia = vanille = wanilia = ваниль
    koriander = coriander = coriandre = coriandolo = koriander = kolendra = кинза
    timjan = thyme = thym = timo = tijm = tymianek = тимьян
    rosmarin = rosemary = romarin = rosmarino = rozemarijn = rozmaryn = розмарин
    basilika = basil = basilic = basilico = basilicum = bazylia = базилик
    oregano = oregano = origan = origano = oregano = oregano = орегано
    dill = dill = aneth = aneto = dille = koperek = укроп
    persilja = parsley = persil = prezzemolo = peterselie = pietruszka = петрушка
    gräslök = chives = ciboulette = erba cipollina = bieslook = szczypiorek = зелёный лук
    lagerblad = bay leaf = feuille de laurier = foglia di alloro = laurierblad = liść laurowy = лавровый лист
    senap = mustard = moutarde = senape = mosterd = musztarda = горчица
    vinäger = vinegar = vinaigre = aceto = azijn = ocet = уксус
    olivolja = olive oil = huile d'olive = olio d'oliva = olijfolie = oliwa z oliwek = оливковое масло
    mjöl = flour = farine = farina = meel = mąka = мука
    jäst = yeast = levure = lievito = gist = drożdże = дрожжи
    florsocker = icing sugar = sucre glace = zucchero a velo = poedersuiker = cukier puder = сахарная пудра
    bakpulver = baking powder = levure chimique = lievito in polvere = bakpoeder = proszek do pieczenia = разрыхлитель
    grädde = cream = crème = panna = room = śmietana = сливки
    ost = cheese = fromage = formaggio = kaas = ser = сыр
    yoghurt = yoghurt = yaourt = yogurt = yoghurt = jogurt = йогурт
    honung = honey = miel = miele = honing = miód = мёд
    sirap = syrup = sirop = sciroppo = siroop = syrop = сироп
    nötter = nuts = noix = noci = noten = orzechy = орехи
    mandel = almond = amande = mandorla = amandel = migdał = миндаль
    russin = raisin = raisin sec = uvetta = rozijn = rodzynka = изюм
    linser = lentils = lentilles = lenticchie = linzen = soczewica = чечевица
    kikärtor = chickpeas = pois chiches = ceci = kikkererwten = ciecierzyca = нут
    ris = rice = riz = riso = rijst = ryż = рис
    pasta = pasta = pâtes = pasta = pasta = makaron = макароны
    soppa = soup = soupe = zuppa = soep = zupa = суп
    buljong = broth = bouillon = brodo = bouillon = bulion = бульон
    sås = sauce = sauce = salsa = saus = sos = соус
    stuva = stew = mijoter = stufare = stoven = dusić = тушить
    grädda = bake = cuire au four = infornare = bakken = piec = печь
    steka = fry = frire = friggere = bakken = smażyć = жарить
    koka = boil = bouillir = bollire = koken = gotować = варить
    skära = cut = couper = tagliare = snijden = kroić = резать
    riva = grate = râper = grattugiare = raspen = trzeć = тереть
    vispa = whisk = fouetter = sbattere = kloppen = ubijać = взбивать
    smaksätta = season = assaisonner = condire = kruiden = doprawić = приправить
  `);
  cat('fl5-hantverk', 'Hantverk och verkstad (fem språk)', '🔨', `
    hammare = hammer = marteau = martello = hamer = młotek = молоток
    spik = nail = clou = chiodo = spijker = gwóźdź = гвоздь
    skruv = screw = vis = vite = schroef = śruba = винт
    skruvmejsel = screwdriver = tournevis = cacciavite = schroevendraaier = śrubokręt = отвёртка
    tång = pliers = pince = pinza = tang = szczypce = плоскогубцы
    såg = saw = scie = sega = zaag = piła = пила
    borrmaskin = drill = perceuse = trapano = boormachine = wiertarka = дрель
    hyvel = plane = rabot = pialla = schaaf = strug = рубанок
    mejsel = chisel = ciseau = scalpello = beitel = dłuto = долото
    fil = file = lime = lima = vijl = pilnik = напильник
    sandpapper = sandpaper = papier de verre = carta vetrata = schuurpapier = papier ścierny = наждачная бумага
    lim = glue = colle = colla = lijm = klej = клей
    färgburk = paint can = pot de peinture = barattolo di vernice = verfblik = puszka z farbą = банка краски
    pensel = brush = pinceau = pennello = penseel = pędzel = кисть
    stege = ladder = échelle = scala = ladder = drabina = лестница
    arbetsbänk = workbench = établi = banco da lavoro = werkbank = stół warsztatowy = верстак
    måttband = tape measure = mètre ruban = metro a nastro = meetlint = miarka = рулетка
    vattenpass = spirit level = niveau à bulle = livella = waterpas = poziomica = уровень
    skiftnyckel = wrench = clé à molette = chiave inglese = moersleutel = klucz = гаечный ключ
    mutter = nut = écrou = dado = moer = nakrętka = гайка
    bult = bolt = boulon = bullone = bout = śruba = болт
    spånskiva = chipboard = aggloméré = truciolato = spaanplaat = płyta wiórowa = ДСП
    plywood = plywood = contreplaqué = compensato = multiplex = sklejka = фанера
    bräda = board = planche = asse = plank = deska = доска
    virke = timber = bois = legname = hout = drewno = пиломатериал
    svets = weld = soudure = saldatura = las = spaw = сварка
    löda = solder = souder = saldare = solderen = lutować = паять
    smida = forge = forger = forgiare = smeden = kuć = ковать
    sy = sew = coudre = cucire = naaien = szyć = шить
    sticka = knit = tricoter = lavorare a maglia = breien = robić na drutach = вязать
    virka = crochet = crocheter = uncinetto = haken = szydełkować = вязать крючком
    väva = weave = tisser = tessere = weven = tkać = ткать
    nål = needle = aiguille = ago = naald = igła = игла
    tråd = thread = fil = filo = draad = nić = нитка
    garn = yarn = laine = filato = garen = włóczka = пряжа
    tyg = fabric = tissu = tessuto = stof = tkanina = ткань
    sax = scissors = ciseaux = forbici = schaar = nożyczki = ножницы
    keramik = ceramics = céramique = ceramica = keramiek = ceramika = керамика
    drejskiva = potter's wheel = tour de potier = tornio = pottenbakkersschijf = koło garncarskie = гончарный круг
    ugnsbränd = fired = cuit = cotto = gebakken = wypalony = обожжённый
    glasblåsare = glassblower = souffleur de verre = soffiatore di vetro = glasblazer = szklarz = стеклодув
  `);
  cat('fl5-personlighet2', 'Egenskaper och beteenden (fem språk)', '🧠', `
    generös = generous = généreux = generoso = vrijgevig = hojny = щедрый
    snål = stingy = radin = avaro = gierig = skąpy = скупой
    blyg = shy = timide = timido = verlegen = nieśmiały = застенчивый
    modig = brave = courageux = coraggioso = dapper = odważny = храбрый
    feg = cowardly = lâche = codardo = laf = tchórzliwy = трусливый
    envis = stubborn = têtu = testardo = koppig = uparty = упрямый
    tålmodig = patient = patient = paziente = geduldig = cierpliwy = терпеливый
    otålig = impatient = impatient = impaziente = ongeduldig = niecierpliwy = нетерпеливый
    ödmjuk = humble = humble = umile = nederig = skromny = скромный
    stolt = proud = fier = orgoglioso = trots = dumny = гордый
    svartsjuk = jealous = jaloux = geloso = jaloers = zazdrosny = ревнивый
    avundsjuk = envious = envieux = invidioso = afgunstig = zawistny = завистливый
    nyfiken = curious = curieux = curioso = nieuwsgierig = ciekawy = любопытный
    slarvig = careless = négligent = sbadato = slordig = niedbały = небрежный
    noggrann = careful = minutieux = meticoloso = nauwkeurig = dokładny = тщательный
    pålitlig = reliable = fiable = affidabile = betrouwbaar = niezawodny = надёжный
    lat = lazy = paresseux = pigro = lui = leniwy = ленивый
    flitig = hardworking = travailleur = laborioso = ijverig = pracowity = трудолюбивый
    klok = wise = sage = saggio = wijs = mądry = мудрый
    dum = stupid = bête = stupido = dom = głupi = глупый
    listig = cunning = rusé = astuto = sluw = przebiegły = хитрый
    arg = angry = fâché = arrabbiato = boos = zły = сердитый
    glad = happy = joyeux = allegro = vrolijk = radosny = весёлый
    ledsen = sad = triste = triste = verdrietig = smutny = грустный
    orolig = worried = inquiet = preoccupato = bezorgd = zaniepokojony = встревоженный
    förvånad = surprised = surpris = sorpreso = verbaasd = zaskoczony = удивлённый
    besviken = disappointed = déçu = deluso = teleurgesteld = rozczarowany = разочарованный
    nöjd = satisfied = satisfait = soddisfatto = tevreden = zadowolony = довольный
    skamsen = ashamed = honteux = vergognoso = beschaamd = zawstydzony = пристыженный
    tacksam = grateful = reconnaissant = grato = dankbaar = wdzięczny = благодарный
    skämta = joke = plaisanter = scherzare = grappen maken = żartować = шутить
    ljuga = lie = mentir = mentire = liegen = kłamać = лгать
    lova = promise = promettre = promettere = beloven = obiecać = обещать
    bråka = quarrel = se disputer = litigare = ruziën = kłócić się = ссориться
    förlåta = forgive = pardonner = perdonare = vergeven = wybaczyć = прощать
    skylla på = blame = blâmer = incolpare = beschuldigen = obwiniać = обвинять
    lita på = trust = faire confiance = fidarsi = vertrouwen = ufać = доверять
    ångra = regret = regretter = rimpiangere = betreuren = żałować = сожалеть
  `);
  cat('fl5-samhalle', 'Samhälle och rättigheter (fem språk)', '⚖️', `
    lag = law = loi = legge = wet = prawo = закон
    domstol = court = tribunal = tribunale = rechtbank = sąd = суд
    domare = judge = juge = giudice = rechter = sędzia = судья
    advokat = lawyer = avocat = avvocato = advocaat = adwokat = адвокат
    vittne = witness = témoin = testimone = getuige = świadek = свидетель
    brott = crime = crime = crimine = misdaad = przestępstwo = преступление
    straff = punishment = peine = pena = straf = kara = наказание
    fängelse = prison = prison = prigione = gevangenis = więzienie = тюрьма
    böter = fine = amende = multa = boete = grzywna = штраф
    val = election = élection = elezione = verkiezing = wybory = выборы
    rösta = vote = voter = votare = stemmen = głosować = голосовать
    regering = government = gouvernement = governo = regering = rząd = правительство
    riksdag = parliament = parlement = parlamento = parlement = parlament = парламент
    president = president = président = presidente = president = prezydent = президент
    kung = king = roi = re = koning = król = король
    drottning = queen = reine = regina = koningin = królowa = королева
    medborgare = citizen = citoyen = cittadino = burger = obywatel = гражданин
    pass = passport = passeport = passaporto = paspoort = paszport = паспорт
    gräns = border = frontière = confine = grens = granica = граница
    invandrare = immigrant = immigré = immigrato = immigrant = imigrant = иммигрант
    flykting = refugee = réfugié = rifugiato = vluchteling = uchodźca = беженец
    fred = peace = paix = pace = vrede = pokój = мир
    krig = war = guerre = guerra = oorlog = wojna = война
    armé = army = armée = esercito = leger = armia = армия
    skatt = tax = impôt = tassa = belasting = podatek = налог
    pension = pension = retraite = pensione = pensioen = emerytura = пенсия
    lön = salary = salaire = stipendio = salaris = pensja = зарплата
    arbetslös = unemployed = chômeur = disoccupato = werkloos = bezrobotny = безработный
    fackförening = trade union = syndicat = sindacato = vakbond = związek zawodowy = профсоюз
    strejk = strike = grève = sciopero = staking = strajk = забастовка
    demonstration = demonstration = manifestation = manifestazione = demonstratie = demonstracja = демонстрация
    yttrandefrihet = freedom of speech = liberté d'expression = libertà di parola = vrijheid van meningsuiting = wolność słowa = свобода слова
    rättighet = right = droit = diritto = recht = prawo = право
    skyldighet = duty = devoir = dovere = plicht = obowiązek = обязанность
    jämlikhet = equality = égalité = uguaglianza = gelijkheid = równość = равенство
    kommun = municipality = commune = comune = gemeente = gmina = муниципалитет
    stadshus = city hall = hôtel de ville = municipio = stadhuis = ratusz = ратуша
    bibliotek = library = bibliothèque = biblioteca = bibliotheek = biblioteka = библиотека
    museum = museum = musée = museo = museum = muzeum = музей
    skattkammare = treasury = trésor = tesoro = schatkist = skarbiec = сокровищница
  `);
})();
