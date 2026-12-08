// 100+ nya ord på fem språk i taget: franska, italienska, holländska, polska och ryska (plus svenska och engelska) – fyra nya ämnen under Språk › Välj ämne.
// Format per rad: svenska = engelska = franska = italienska = holländska = polska = ryska ("/" = flera godkända svar, det första visas).
// Ord vars svenska redan finns någonstans i Språk hoppas över, så att inga dubbletter uppstår. Laddas efter övriga sprak-filer.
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

  cat('fl5-stad', 'Stad och samhälle (fem språk)', '🏙️', `
    torg = square/marketplace = place = piazza = plein = plac/rynek = площадь
    bro = bridge = pont = ponte = brug = most = мост
    kyrka = church = église = chiesa = kerk = kościół = церковь
    slott = castle = château = castello = kasteel = zamek = замок
    museum = museum = musée = museo = museum = muzeum = музей
    teater = theatre = théâtre = teatro = theater = teatr = театр
    park = park = parc = parco = park = park = парк
    fontän = fountain = fontaine = fontana = fontein = fontanna = фонтан
    borgmästare = mayor = maire = sindaco = burgemeester = burmistrz = мэр
    regering = government = gouvernement = governo = regering = rząd = правительство
    val = election = élection = elezione = verkiezing = wybory = выборы
    lag = law = loi = legge = wet = prawo = закон
    medborgare = citizen = citoyen = cittadino = burger = obywatel = гражданин
    skatt = tax = impôt = tassa/imposta = belasting = podatek = налог
    fred = peace = paix = pace = vrede = pokój = мир
    krig = war = guerre = guerra = oorlog = wojna = война
    gräns = border = frontière = confine = grens = granica = граница
    hamn = harbour = port = porto = haven = port = порт
    flygplats = airport = aéroport = aeroporto = luchthaven = lotnisko = аэропорт
    järnvägsstation = railway station = gare = stazione = station = dworzec = вокзал
    sjukhus = hospital = hôpital = ospedale = ziekenhuis = szpital = больница
    polis = police = police = polizia = politie = policja = полиция
    apotek = pharmacy = pharmacie = farmacia = apotheek = apteka = аптека
    bank = bank = banque = banca = bank = bank = банк
    postkontor = post office = bureau de poste = ufficio postale = postkantoor = poczta = почта
    universitet = university = université = università = universiteit = uniwersytet = университет
    bibliotek = library = bibliothèque = biblioteca = bibliotheek = biblioteka = библиотека
    marknad = market = marché = mercato = markt = targ = рынок
    fabrik = factory = usine = fabbrica = fabriek = fabryka = фабрика/завод
    tidning = newspaper = journal = giornale = krant = gazeta = газета
    ambassad = embassy = ambassade = ambasciata = ambassade = ambasada = посольство
    rättegång = trial = procès = processo = proces = proces = суд/судебный процесс
    fängelse = prison = prison = prigione = gevangenis = więzienie = тюрьма
    rösta = to vote = voter = votare = stemmen = głosować = голосовать`);

  cat('fl5-natur', 'Natur och djur (fem språk)', '🌋', `
    vattenfall = waterfall = cascade = cascata = waterval = wodospad = водопад
    vulkan = volcano = volcan = vulcano = vulkaan = wulkan = вулкан
    öken = desert = désert = deserto = woestijn = pustynia = пустыня
    glaciär = glacier = glacier = ghiacciaio = gletsjer = lodowiec = ледник
    strand = beach = plage = spiaggia = strand = plaża = пляж
    molnig = cloudy = nuageux = nuvoloso = bewolkt = pochmurny = облачный
    dimma = fog = brouillard = nebbia = mist = mgła = туман
    åska = thunder = tonnerre = tuono = donder = grzmot = гром
    blixt = lightning = éclair = fulmine = bliksem = błyskawica = молния
    regnbåge = rainbow = arc-en-ciel = arcobaleno = regenboog = tęcza = радуга
    storm = storm = tempête = tempesta = storm = burza = буря
    frost = frost = gel = gelo = vorst = mróz = мороз
    is = ice = glace = ghiaccio = ijs = lód = лёд
    översvämning = flood = inondation = inondazione = overstroming = powódź = наводнение
    torka = drought = sécheresse = siccità = droogte = susza = засуха
    jordbävning = earthquake = tremblement de terre = terremoto = aardbeving = trzęsienie ziemi = землетрясение
    planet = planet = planète = pianeta = planeet = planeta = планета
    blomma = flower = fleur = fiore = bloem = kwiat = цветок
    ros = rose = rose = rosa = roos = róża = роза
    fågel = bird = oiseau = uccello = vogel = ptak = птица
    fjäril = butterfly = papillon = farfalla = vlinder = motyl = бабочка
    bi = bee = abeille = ape = bij = pszczoła = пчела
    orm = snake = serpent = serpente = slang = wąż = змея
    björn = bear = ours = orso = beer = niedźwiedź = медведь
    varg = wolf = loup = lupo = wolf = wilk = волк
    räv = fox = renard = volpe = vos = lis = лиса
    hare = hare = lièvre = lepre = haas = zając = заяц
    ekorre = squirrel = écureuil = scoiattolo = eekhoorn = wiewiórka = белка
    hjort = deer = cerf = cervo = hert = jeleń = олень
    uggla = owl = hibou = gufo = uil = sowa = сова
    delfin = dolphin = dauphin = delfino = dolfijn = delfin = дельфин
    säl = seal = phoque = foca = zeehond = foka = тюлень`);

  cat('fl5-mat', 'Mat och dryck (fem språk)', '🍽️', `
    ost = cheese = fromage = formaggio = kaas = ser = сыр
    smör = butter = beurre = burro = boter = masło = масло
    ägg = egg = œuf = uovo = ei = jajko = яйцо
    ris = rice = riz = riso = rijst = ryż = рис
    pasta = pasta = pâtes = pasta = pasta = makaron = макароны
    soppa = soup = soupe = zuppa = soep = zupa = суп
    sallad = salad = salade = insalata = salade = sałatka = салат
    kyckling = chicken = poulet = pollo = kip = kurczak = курица
    fläsk = pork = porc = maiale = varkensvlees = wieprzowina = свинина
    nötkött = beef = bœuf = manzo = rundvlees = wołowina = говядина
    lax = salmon = saumon = salmone = zalm = łosoś = лосось
    potatis = potato = pomme de terre = patata = aardappel = ziemniak = картофель
    tomat = tomato = tomate = pomodoro = tomaat = pomidor = помидор
    lök = onion = oignon = cipolla = ui = cebula = лук
    vitlök = garlic = ail = aglio = knoflook = czosnek = чеснок
    morot = carrot = carotte = carota = wortel = marchewka = морковь
    jordgubbe = strawberry = fraise = fragola = aardbei = truskawka = клубника
    citron = lemon = citron = limone = citroen = cytryna = лимон
    apelsin = orange = orange = arancia = sinaasappel = pomarańcza = апельсин
    socker = sugar = sucre = zucchero = suiker = cukier = сахар
    salt = salt = sel = sale = zout = sól = соль
    honung = honey = miel = miele = honing = miód = мёд
    kaffe = coffee = café = caffè = koffie = kawa = кофе
    te = tea = thé = tè = thee = herbata = чай
    öl = beer = bière = birra = bier = piwo = пиво
    vin = wine = vin = vino = wijn = wino = вино
    tårta = cake = gâteau = torta = taart = ciasto/tort = торт
    korv = sausage = saucisse = salsiccia = worst = kiełbasa = колбаса
    grädde = cream = crème = panna = room = śmietana = сливки
    sylt = jam = confiture = marmellata = jam = dżem = варенье/джем`);

  cat('fl5-liv', 'Livet, känslor och handlingar (fem språk)', '💭', `
    århundrade = century = siècle = secolo = eeuw = wiek = век
    dröm = dream = rêve = sogno = droom = sen = сон
    minne = memory = souvenir = ricordo = herinnering = wspomnienie = воспоминание
    framtid = future = avenir = futuro = toekomst = przyszłość = будущее
    hemlighet = secret = secret = segreto = geheim = tajemnica = секрет/тайна
    fråga = question = question = domanda = vraag = pytanie = вопрос
    svar = answer = réponse = risposta = antwoord = odpowiedź = ответ
    problem = problem = problème = problema = probleem = problem = проблема
    lösning = solution = solution = soluzione = oplossing = rozwiązanie = решение
    idé = idea = idée = idea = idee = pomysł = идея
    hjälp = help = aide = aiuto = hulp = pomoc = помощь
    resa = journey = voyage = viaggio = reis = podróż = путешествие
    arbete = work = travail = lavoro = werk = praca = работа
    pengar = money = argent = soldi = geld = pieniądze = деньги
    pris = price = prix = prezzo = prijs = cena = цена
    gåva = gift = cadeau = regalo = cadeau = prezent = подарок
    fest = party = fête = festa = feest = impreza = праздник/вечеринка
    glädje = joy = joie = gioia = vreugde = radość = радость
    rädsla = fear = peur = paura = angst = strach = страх
    kärlek = love = amour = amore = liefde = miłość = любовь
    vänskap = friendship = amitié = amicizia = vriendschap = przyjaźń = дружба
    frihet = freedom = liberté = libertà = vrijheid = wolność = свобода
    säkerhet = safety = sécurité = sicurezza = veiligheid = bezpieczeństwo = безопасность
    hälsa = health = santé = salute = gezondheid = zdrowie = здоровье
    kunskap = knowledge = connaissance = conoscenza = kennis = wiedza = знание
    vandra = to hike = randonner = fare escursioni = wandelen = wędrować = ходить в поход
    skratta = to laugh = rire = ridere = lachen = śmiać się = смеяться
    gråta = to cry = pleurer = piangere = huilen = płakać = плакать
    drömma = to dream = rêver = sognare = dromen = śnić/marzyć = мечтать
    simma = to swim = nager = nuotare = zwemmen = pływać = плавать
    dansa = to dance = danser = ballare = dansen = tańczyć = танцевать
    sjunga = to sing = chanter = cantare = zingen = śpiewać = петь
    laga mat = to cook = cuisiner = cucinare = koken = gotować = готовить
    köpa = to buy = acheter = comprare = kopen = kupować = покупать
    sälja = to sell = vendre = vendere = verkopen = sprzedawać = продавать
    hjälpa = to help = aider = aiutare = helpen = pomagać = помогать
    vänta = to wait = attendre = aspettare = wachten = czekać = ждать
    glömma = to forget = oublier = dimenticare = vergeten = zapominać = забывать
    minnas = to remember = se souvenir = ricordare = herinneren = pamiętać = помнить
    hitta = to find = trouver = trovare = vinden = znaleźć = найти
    leta = to look for = chercher = cercare = zoeken = szukać = искать
    öppna = to open = ouvrir = aprire = openen = otwierać = открывать
    stänga = to close = fermer = chiudere = sluiten = zamykać = закрывать
    börja = to begin = commencer = iniziare = beginnen = zaczynać = начинать
    välja = to choose = choisir = scegliere = kiezen = wybierać = выбирать
    tänka = to think = penser = pensare = denken = myśleć = думать
    förstå = to understand = comprendre = capire = begrijpen = rozumieć = понимать
    prata = to talk = parler = parlare = praten = rozmawiać = разговаривать`);
})();
