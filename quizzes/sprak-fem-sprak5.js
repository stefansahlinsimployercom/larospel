// Fem språk i taget, del 5: växter, rarare djur, instrument, båtliv, bil, grönsaker och fisk, byggnader. Samma format som del 4.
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

  cat('fl5-vaxter', 'Växter och svampar (fem språk)', '🌿', `
    ek = oak = chêne = quercia = eik = dąb = дуб
    bok = beech = hêtre = faggio = beuk = buk = бук
    björk = birch = bouleau = betulla = berk = brzoza = берёза
    gran = spruce = épicéa = abete rosso = spar = świerk = ель
    tall = pine = pin = pino = den = sosna = сосна
    lönn = maple = érable = acero = esdoorn = klon = клён
    al = alder = aulne = ontano = els = olcha = ольха
    asp = aspen = tremble = pioppo tremulo = esp = osika = осина
    lind = linden = tilleul = tiglio = linde = lipa = липа
    pil = willow = saule = salice = wilg = wierzba = ива
    rönn = rowan = sorbier = sorbo = lijsterbes = jarzębina = рябина
    hassel = hazel = noisetier = nocciolo = hazelaar = leszczyna = лещина
    enbuske = juniper = genévrier = ginepro = jeneverbes = jałowiec = можжевельник
    ormbunke = fern = fougère = felce = varen = paproć = папоротник
    mossa = moss = mousse = muschio = mos = mech = мох
    lav = lichen = lichen = lichene = korstmos = porost = лишайник
    tistel = thistle = chardon = cardo = distel = oset = чертополох
    nässla = nettle = ortie = ortica = brandnetel = pokrzywa = крапива
    maskros = dandelion = pissenlit = tarassaco = paardenbloem = mniszek = одуванчик
    prästkrage = daisy = marguerite = margherita = madeliefje = stokrotka = ромашка
    klöver = clover = trèfle = trifoglio = klaver = koniczyna = клевер
    vallmo = poppy = coquelicot = papavero = klaproos = mak = мак
    tulpan = tulip = tulipe = tulipano = tulp = tulipan = тюльпан
    ros = rose = rose = rosa = roos = róża = роза
    lilja = lily = lys = giglio = lelie = lilia = лилия
    viol = violet = violette = viola = viooltje = fiołek = фиалка
    solros = sunflower = tournesol = girasole = zonnebloem = słonecznik = подсолнух
    lavendel = lavender = lavande = lavanda = lavendel = lawenda = лаванда
    kantarell = chanterelle = girolle = gallinaccio = cantharel = kurka = лисичка
    champinjon = mushroom = champignon = champignon = champignon = pieczarka = шампиньон
    fluga svamp = fly agaric = amanite tue-mouches = ovolo malefico = vliegenzwam = muchomor = мухомор
    blåbär = blueberry = myrtille = mirtillo = bosbes = borówka = черника
    lingon = lingonberry = airelle = mirtillo rosso = rode bosbes = borówka brusznica = брусника
    hallon = raspberry = framboise = lampone = framboos = malina = малина
    smultron = wild strawberry = fraise des bois = fragolina = bosaardbei = poziomka = земляника
    hjortron = cloudberry = chicouté = camemoro = kruipbraam = malina moroszka = морошка
    nypon = rose hip = cynorhodon = rosa canina = rozenbottel = owoc dzikiej róży = шиповник
    kåda = resin = résine = resina = hars = żywica = смола
    barr = needle = aiguille de pin = ago di pino = naald = igła = хвоя
    kotte = cone = cône = pigna = kegel = szyszka = шишка
    rot = root = racine = radice = wortel = korzeń = корень
    stam = trunk = tronc = tronco = stam = pień = ствол
    kvist = twig = brindille = ramoscello = twijg = gałązka = веточка
    blad = leaf = feuille = foglia = blad = liść = лист
    knopp = bud = bourgeon = gemma = knop = pączek = почка
    frö = seed = graine = seme = zaad = nasienie = семя
    gödsel = fertilizer = engrais = concime = mest = nawóz = удобрение
    ogräs = weed = mauvaise herbe = erbaccia = onkruid = chwast = сорняк
  `);
  cat('fl5-djur3', 'Djur du inte ser varje dag (fem språk)', '🦘', `
    surikat = meerkat = suricate = suricato = stokstaartje = surykatka = сурикат
    gepard = cheetah = guépard = ghepardo = jachtluipaard = gepard = гепард
    leopard = leopard = léopard = leopardo = luipaard = lampart = леопард
    noshörning = rhinoceros = rhinocéros = rinoceronte = neushoorn = nosorożec = носорог
    flodhäst = hippopotamus = hippopotame = ippopotamo = nijlpaard = hipopotam = бегемот
    giraff = giraffe = girafe = giraffa = giraf = żyrafa = жираф
    zebra = zebra = zèbre = zebra = zebra = zebra = зебра
    antilop = antelope = antilope = antilope = antilope = antylopa = антилопа
    buffel = buffalo = buffle = bufalo = buffel = bawół = буйвол
    kamel = camel = chameau = cammello = kameel = wielbłąd = верблюд
    lama = llama = lama = lama = lama = lama = лама
    känguru = kangaroo = kangourou = canguro = kangoeroe = kangur = кенгуру
    koala = koala = koala = koala = koala = koala = коала
    vombat = wombat = wombat = vombato = wombat = wombat = вомбат
    pungdjur = marsupial = marsupial = marsupiale = buideldier = torbacz = сумчатое
    sengångare = sloth = paresseux = bradipo = luiaard = leniwiec = ленивец
    myrslok = anteater = fourmilier = formichiere = miereneter = mrówkojad = муравьед
    bältdjur = armadillo = tatou = armadillo = gordeldier = pancernik = броненосец
    tapir = tapir = tapir = tapiro = tapir = tapir = тапир
    orangutang = orangutan = orang-outan = orango = orang-oetan = orangutan = орангутан
    gorilla = gorilla = gorille = gorilla = gorilla = goryl = горилла
    schimpans = chimpanzee = chimpanzé = scimpanzé = chimpansee = szympans = шимпанзе
    lemur = lemur = lémurien = lemure = maki = lemur = лемур
    pangolin = pangolin = pangolin = pangolino = schubdier = łuskowiec = панголин
    sälar = seals = phoques = foche = zeehonden = foki = тюлени
    valross = walrus = morse = tricheco = walrus = mors = морж
    späckhuggare = orca = orque = orca = orka = orka = косатка
    narval = narwhal = narval = narvalo = narwal = narwal = нарвал
    sjöhäst = seahorse = hippocampe = cavalluccio marino = zeepaardje = konik morski = морской конёк
    manet = jellyfish = méduse = medusa = kwal = meduza = медуза
    bläckfisk = octopus = pieuvre = polpo = octopus = ośmiornica = осьминог
    hummer = lobster = homard = aragosta = kreeft = homar = омар
    krabba = crab = crabe = granchio = krab = krab = краб
    sjöstjärna = starfish = étoile de mer = stella marina = zeester = rozgwiazda = морская звезда
    salamander = salamander = salamandre = salamandra = salamander = salamandra = саламандра
    ödla = lizard = lézard = lucertola = hagedis = jaszczurka = ящерица
    kameleont = chameleon = caméléon = camaleonte = kameleon = kameleon = хамелеон
    krokodil = crocodile = crocodile = coccodrillo = krokodil = krokodyl = крокодил
    sköldpadda = turtle = tortue = tartaruga = schildpad = żółw = черепаха
    orm = snake = serpent = serpente = slang = wąż = змея
    uggla = owl = hibou = gufo = uil = sowa = сова
    örn = eagle = aigle = aquila = arend = orzeł = орёл
    pelikan = pelican = pélican = pellicano = pelikaan = pelikan = пеликан
    flamingo = flamingo = flamant = fenicottero = flamingo = flaming = фламинго
    papegoja = parrot = perroquet = pappagallo = papegaai = papuga = попугай
    pingvin = penguin = pingouin = pinguino = pinguïn = pingwin = пингвин
    struts = ostrich = autruche = struzzo = struisvogel = struś = страус
    stork = stork = cigogne = cicogna = ooievaar = bocian = аист
    trana = crane = grue = gru = kraanvogel = żuraw = журавль
    svan = swan = cygne = cigno = zwaan = łabędź = лебедь
    kolibri = hummingbird = colibri = colibrì = kolibrie = koliber = колибри
    bläckfisken = squid = calmar = calamaro = inktvis = kałamarnica = кальмар
    bävern = beaver = castor = castoro = bever = bóbr = бобр
    utter = otter = loutre = lontra = otter = wydra = выдра
    mård = marten = martre = martora = marter = kuna = куница
    iller = polecat = putois = puzzola = bunzing = tchórz = хорёк
    lodjur = lynx = lynx = lince = lynx = ryś = рысь
    älg = elk = élan = alce = eland = łoś = лось
    ren = reindeer = renne = renna = rendier = renifer = северный олень
  `);
  cat('fl5-instrument', 'Musikinstrument och scen (fem språk)', '🎻', `
    fiol = violin = violon = violino = viool = skrzypce = скрипка
    altfiol = viola = alto = viola = altviool = altówka = альт
    cello = cello = violoncelle = violoncello = cello = wiolonczela = виолончель
    kontrabas = double bass = contrebasse = contrabbasso = contrabas = kontrabas = контрабас
    harpa = harp = harpe = arpa = harp = harfa = арфа
    flöjt = flute = flûte = flauto = fluit = flet = флейта
    klarinett = clarinet = clarinette = clarinetto = klarinet = klarnet = кларнет
    oboe = oboe = hautbois = oboe = hobo = obój = гобой
    fagott = bassoon = basson = fagotto = fagot = fagot = фагот
    trumpet = trumpet = trompette = tromba = trompet = trąbka = труба
    trombon = trombone = trombone = trombone = trombone = puzon = тромбон
    tuba = tuba = tuba = tuba = tuba = tuba = туба
    valthorn = French horn = cor = corno = hoorn = waltornia = валторна
    saxofon = saxophone = saxophone = sassofono = saxofoon = saksofon = саксофон
    piano = piano = piano = pianoforte = piano = pianino = пианино
    orgel = organ = orgue = organo = orgel = organy = орган
    dragspel = accordion = accordéon = fisarmonica = accordeon = akordeon = аккордеон
    munspel = harmonica = harmonica = armonica a bocca = mondharmonica = harmonijka = губная гармошка
    gitarr = guitar = guitare = chitarra = gitaar = gitara = гитара
    banjo = banjo = banjo = banjo = banjo = banjo = банджо
    mandolin = mandolin = mandoline = mandolino = mandoline = mandolina = мандолина
    trummor = drums = batterie = batteria = drums = perkusja = ударные
    cymbal = cymbal = cymbale = piatto = bekken = talerz = тарелки
    triangel = triangle = triangle = triangolo = triangel = trójkąt = треугольник
    tamburin = tambourine = tambourin = tamburello = tamboerijn = tamburyn = бубен
    xylofon = xylophone = xylophone = xilofono = xylofoon = ksylofon = ксилофон
    synt = synthesizer = synthétiseur = sintetizzatore = synthesizer = syntezator = синтезатор
    dirigent = conductor = chef d'orchestre = direttore d'orchestra = dirigent = dyrygent = дирижёр
    orkester = orchestra = orchestre = orchestra = orkest = orkiestra = оркестр
    kör = choir = chœur = coro = koor = chór = хор
    sångare = singer = chanteur = cantante = zanger = piosenkarz = певец
    ouvertyr = overture = ouverture = ouverture = ouverture = uwertura = увертюра
    symfoni = symphony = symphonie = sinfonia = symfonie = symfonia = симфония
    opera = opera = opéra = opera = opera = opera = опера
    balett = ballet = ballet = balletto = ballet = balet = балет
    kuliss = backdrop = coulisse = quinta = coulisse = kulisa = кулиса
    ridå = curtain = rideau = sipario = gordijn = kurtyna = занавес
    publik = audience = public = pubblico = publiek = publiczność = публика
    applåd = applause = applaudissements = applauso = applaus = oklaski = аплодисменты
    pausmusik = interlude = intermède = intermezzo = intermezzo = przerywnik = интермедия
  `);
  cat('fl5-batliv', 'Båtliv och segling (fem språk)', '⛵', `
    segelbåt = sailboat = voilier = barca a vela = zeilboot = żaglówka = парусная лодка
    roddbåt = rowing boat = barque à rames = barca a remi = roeiboot = łódź wiosłowa = гребная лодка
    motorbåt = motorboat = bateau à moteur = motoscafo = motorboot = motorówka = моторная лодка
    kanot = canoe = canoë = canoa = kano = kanu = каноэ
    kajak = kayak = kayak = kayak = kajak = kajak = байдарка
    färja = ferry = ferry = traghetto = veerboot = prom = паром
    fartyg = vessel = navire = nave = schip = statek = судно
    ubåt = submarine = sous-marin = sottomarino = onderzeeër = łódź podwodna = подводная лодка
    segel = sail = voile = vela = zeil = żagiel = парус
    mast = mast = mât = albero = mast = maszt = мачта
    köl = keel = quille = chiglia = kiel = kil = киль
    roder = rudder = gouvernail = timone = roer = ster = руль
    ratt = wheel = barre = ruota = stuurwiel = koło sterowe = штурвал
    ankare = anchor = ancre = ancora = anker = kotwica = якорь
    kajuta = cabin = cabine = cabina = hut = kajuta = каюта
    däck = deck = pont = ponte = dek = pokład = палуба
    för = bow = proue = prua = boeg = dziób = нос
    akter = stern = poupe = poppa = achtersteven = rufa = корма
    babord = port = bâbord = babordo = bakboord = bakburta = левый борт
    styrbord = starboard = tribord = tribordo = stuurboord = sterburta = правый борт
    sjökort = chart = carte marine = carta nautica = zeekaart = mapa morska = морская карта
    kompass = compass = boussole = bussola = kompas = kompas = компас
    flytväst = life jacket = gilet de sauvetage = giubbotto di salvataggio = reddingsvest = kamizelka ratunkowa = спасательный жилет
    livbåt = lifeboat = canot de sauvetage = scialuppa = reddingsboot = szalupa = спасательная шлюпка
    hamn = harbour = port = porto = haven = port = порт
    kaj = quay = quai = banchina = kade = nabrzeże = причал
    sjöman = sailor = marin = marinaio = zeeman = żeglarz = моряк
    kapten = captain = capitaine = capitano = kapitein = kapitan = капитан
    besättning = crew = équipage = equipaggio = bemanning = załoga = экипаж
    storm = storm = tempête = tempesta = storm = sztorm = шторм
    vindstilla = calm = calme plat = bonaccia = windstil = flauta = штиль
    motvind = headwind = vent contraire = vento contrario = tegenwind = przeciwny wiatr = встречный ветер
    medvind = tailwind = vent arrière = vento in poppa = rugwind = wiatr w plecy = попутный ветер
    knop = knot = nœud = nodo = knoop = węzeł = узел
    skeppsbrott = shipwreck = naufrage = naufragio = schipbreuk = katastrofa morska = кораблекрушение
    fyrtorn = beacon = balise = faro costiero = baken = bakan = бакен
  `);
  cat('fl5-bil2', 'Bilen och verkstaden (fem språk)', '🚗', `
    motor = engine = moteur = motore = motor = silnik = двигатель
    växellåda = gearbox = boîte de vitesses = cambio = versnellingsbak = skrzynia biegów = коробка передач
    koppling = clutch = embrayage = frizione = koppeling = sprzęgło = сцепление
    broms = brake = frein = freno = rem = hamulec = тормоз
    gaspedal = accelerator = accélérateur = acceleratore = gaspedaal = gaz = педаль газа
    ratt = steering wheel = volant = volante = stuur = kierownica = руль
    däck = tyre = pneu = pneumatico = band = opona = шина
    fälg = rim = jante = cerchione = velg = felga = диск
    batteri = battery = batterie = batteria = accu = akumulator = аккумулятор
    tändstift = spark plug = bougie = candela = bougie = świeca zapłonowa = свеча зажигания
    kylare = radiator = radiateur = radiatore = radiator = chłodnica = радиатор
    avgasrör = exhaust = pot d'échappement = marmitta = uitlaat = wydech = выхлопная труба
    strålkastare = headlight = phare = faro = koplamp = reflektor = фара
    blinkers = indicator = clignotant = freccia = knipperlicht = kierunkowskaz = поворотник
    vindruta = windscreen = pare-brise = parabrezza = voorruit = szyba przednia = лобовое стекло
    torkare = wiper = essuie-glace = tergicristallo = ruitenwisser = wycieraczka = дворник
    bagageutrymme = boot = coffre = bagagliaio = kofferbak = bagażnik = багажник
    handbroms = handbrake = frein à main = freno a mano = handrem = hamulec ręczny = ручной тормоз
    säkerhetsbälte = seat belt = ceinture de sécurité = cintura di sicurezza = veiligheidsgordel = pas bezpieczeństwa = ремень безопасности
    krockkudde = airbag = airbag = airbag = airbag = poduszka powietrzna = подушка безопасности
    körkort = driving licence = permis de conduire = patente = rijbewijs = prawo jazdy = водительские права
    registreringsskylt = number plate = plaque d'immatriculation = targa = kenteken = tablica rejestracyjna = номерной знак
    bensinstation = petrol station = station-service = stazione di servizio = tankstation = stacja benzynowa = автозаправка
    verkstad = garage = garage = officina = garage = warsztat = мастерская
    punktering = puncture = crevaison = foratura = lekke band = przebita opona = прокол
    besiktning = inspection = contrôle technique = revisione = keuring = przegląd techniczny = техосмотр
    parkering = parking = stationnement = parcheggio = parkeren = parking = парковка
    motorväg = motorway = autoroute = autostrada = snelweg = autostrada = автомагистраль
    rondell = roundabout = rond-point = rotatoria = rotonde = rondo = круговое движение
    omkörning = overtaking = dépassement = sorpasso = inhalen = wyprzedzanie = обгон
    fartkamera = speed camera = radar = autovelox = flitser = fotoradar = камера скорости
    bilkö = traffic jam = embouteillage = ingorgo = file = korek = пробка
    olycka = accident = accident = incidente = ongeluk = wypadek = авария
  `);
  cat('fl5-grontsaker', 'Grönsaker, fisk och skaldjur (fem språk)', '🥦', `
    broccoli = broccoli = brocoli = broccoli = broccoli = brokuł = брокколи
    blomkål = cauliflower = chou-fleur = cavolfiore = bloemkool = kalafior = цветная капуста
    vitkål = cabbage = chou = cavolo = kool = kapusta = капуста
    rödkål = red cabbage = chou rouge = cavolo rosso = rode kool = czerwona kapusta = краснокочанная капуста
    spenat = spinach = épinards = spinaci = spinazie = szpinak = шпинат
    sallad = lettuce = laitue = lattuga = sla = sałata = салат
    selleri = celery = céleri = sedano = selderij = seler = сельдерей
    fänkål = fennel = fenouil = finocchio = venkel = koper włoski = фенхель
    purjolök = leek = poireau = porro = prei = por = лук-порей
    vitlök = garlic = ail = aglio = knoflook = czosnek = чеснок
    rödbeta = beetroot = betterave = barbabietola = rode biet = burak = свёкла
    rättika = radish = radis = ravanello = radijs = rzodkiewka = редис
    kålrot = swede = rutabaga = rapa svedese = koolraap = brukiew = брюква
    palsternacka = parsnip = panais = pastinaca = pastinaak = pasternak = пастернак
    sparris = asparagus = asperge = asparago = asperge = szparagi = спаржа
    aubergine = aubergine = aubergine = melanzana = aubergine = bakłażan = баклажан
    zucchini = courgette = courgette = zucchina = courgette = cukinia = кабачок
    pumpa = pumpkin = citrouille = zucca = pompoen = dynia = тыква
    majs = corn = maïs = mais = maïs = kukurydza = кукуруза
    ärtor = peas = petits pois = piselli = erwten = groszek = горох
    bönor = beans = haricots = fagioli = bonen = fasola = фасоль
    oliver = olives = olives = olive = olijven = oliwki = оливки
    kapris = capers = câpres = capperi = kappertjes = kapary = каперсы
    ingefärsrot = ginger root = racine de gingembre = radice di zenzero = gemberwortel = korzeń imbiru = корень имбиря
    torsk = cod = morue = merluzzo = kabeljauw = dorsz = треска
    sill = herring = hareng = aringa = haring = śledź = сельдь
    lax = salmon = saumon = salmone = zalm = łosoś = лосось
    makrill = mackerel = maquereau = sgombro = makreel = makrela = скумбрия
    tonfisk = tuna = thon = tonno = tonijn = tuńczyk = тунец
    sardin = sardine = sardine = sardina = sardine = sardynka = сардина
    ansjovis = anchovy = anchois = acciuga = ansjovis = sardela = анчоус
    ål = eel = anguille = anguilla = paling = węgorz = угорь
    gädda = pike = brochet = luccio = snoek = szczupak = щука
    abborre = perch = perche = pesce persico = baars = okoń = окунь
    gös = zander = sandre = lucioperca = snoekbaars = sandacz = судак
    räkor = shrimp = crevettes = gamberetti = garnalen = krewetki = креветки
    musslor = mussels = moules = cozze = mosselen = małże = мидии
    ostron = oysters = huîtres = ostriche = oesters = ostrygi = устрицы
    bläckfiskarna = calamari = calamars = calamari = calamares = kalmary = кальмары
    kaviar = caviar = caviar = caviale = kaviaar = kawior = икра
  `);
  cat('fl5-byggnader', 'Byggnader och arkitektur (fem språk)', '🏛️', `
    slott = castle = château = castello = kasteel = zamek = замок
    borg = fortress = forteresse = fortezza = vesting = twierdza = крепость
    palats = palace = palais = palazzo = paleis = pałac = дворец
    katedral = cathedral = cathédrale = cattedrale = kathedraal = katedra = собор
    kapell = chapel = chapelle = cappella = kapel = kaplica = часовня
    kloster = monastery = monastère = monastero = klooster = klasztor = монастырь
    moské = mosque = mosquée = moschea = moskee = meczet = мечеть
    synagoga = synagogue = synagogue = sinagoga = synagoge = synagoga = синагога
    tempel = temple = temple = tempio = tempel = świątynia = храм
    minaret = minaret = minaret = minareto = minaret = minaret = минарет
    klocktorn = bell tower = clocher = campanile = klokkentoren = dzwonnica = колокольня
    kupol = dome = coupole = cupola = koepel = kopuła = купол
    valv = vault = voûte = volta = gewelf = sklepienie = свод
    pelare = column = colonne = colonna = zuil = kolumna = колонна
    båge = arch = arc = arco = boog = łuk = арка
    fasad = facade = façade = facciata = gevel = fasada = фасад
    tak = roof = toit = tetto = dak = dach = крыша
    skorsten = chimney = cheminée = camino = schoorsteen = komin = дымоход
    balkong = balcony = balcon = balcone = balkon = balkon = балкон
    veranda = veranda = véranda = veranda = veranda = weranda = веранда
    innergård = courtyard = cour = cortile = binnenplaats = dziedziniec = внутренний двор
    mur = wall = mur = muro = muur = mur = стена
    stadsmur = city wall = rempart = mura = stadsmuur = mury miejskie = городская стена
    port = gate = porte = portone = poort = brama = ворота
    bro = bridge = pont = ponte = brug = most = мост
    tunnel = tunnel = tunnel = tunnel = tunnel = tunel = туннель
    damm = dam = barrage = diga = dam = tama = плотина
    vattentorn = water tower = château d'eau = torre dell'acqua = watertoren = wieża ciśnień = водонапорная башня
    skyskrapa = skyscraper = gratte-ciel = grattacielo = wolkenkrabber = drapacz chmur = небоскрёб
    ruin = ruin = ruine = rovina = ruïne = ruina = руины
    monument = monument = monument = monumento = monument = pomnik = памятник
    staty = statue = statue = statua = standbeeld = posąg = статуя
    fontän = fountain = fontaine = fontana = fontein = fontanna = фонтан
    arena = arena = arène = arena = arena = arena = арена
    stadion = stadium = stade = stadio = stadion = stadion = стадион
    gravplats = tomb = tombeau = tomba = graf = grobowiec = гробница
    kyrkogård = cemetery = cimetière = cimitero = kerkhof = cmentarz = кладбище
    ladugård = barn = grange = fienile = schuur = stodoła = амбар
    vindkraftverk = wind turbine = éolienne = turbina eolica = windmolen = turbina wiatrowa = ветряная турбина
    väderkvarn = windmill = moulin à vent = mulino a vento = molen = wiatrak = ветряная мельница
    vattenkvarn = watermill = moulin à eau = mulino ad acqua = watermolen = młyn wodny = водяная мельница
  `);
})();
