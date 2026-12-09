// ca 330 nya ord på svenska, engelska, portugisiska och ryska – samhälle, ekonomi, teknik, kultur, natur, vetenskap m.m.
// Format per rad: svenska = engelska = portugisiska = ryska ("/" = flera godkända svar, det första visas).
// Portugisiska: europeisk först, brasiliansk efter "/". Ett ord vars svenska redan finns någonstans i Språk hoppas över.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const seenPt = new Set(), seenRu = new Set();
    const words = rows.trim().split('\n').map(r => { const [sv, en, pt, ru] = r.split('=').map(s => s.trim()); return { sv, en, pt, ru }; })
      .filter(w => {
        const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false;
        const p = key(w.pt.split('/')[0]), q = key(w.ru.split('/')[0]);
        if (seenPt.has(p) || seenRu.has(q)) return false;
        seenPt.add(p); seenRu.add(q); k.forEach(x => have.add(x)); return true;
      });
    sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'pt', 'ru'], words });
  };

  cat('rp2-politik', 'Politik och samhälle', '🏛️', `
    regering = government = governo = правительство
    parlament = parliament = parlamento = парламент
    president = president = presidente = президент
    statsminister = prime minister = primeiro-ministro = премьер-министр
    val = election = eleição = выборы
    röstning = voting = votação = голосование
    väljare = voter = eleitor = избиратель
    parti = party = partido = партия
    opposition = opposition = oposição = оппозиция
    lag = law = lei = закон
    medborgare = citizen = cidadão = гражданин
    demokrati = democracy = democracia = демократия
    diktatur = dictatorship = ditadura = диктатура
    republik = republic = república = республика
    monarki = monarchy = monarquia = монархия
    kung = king = rei = король
    drottning = queen = rainha = королева
    minister = minister = ministro = министр
    ambassadör = ambassador = embaixador = посол
    sändebud = envoy = enviado = посланник
    folkomröstning = referendum = referendo = референдум
    kandidat = candidate = candidato = кандидат
    skatt = tax = imposto = налог
    reform = reform = reforma = реформа
    protest = protest = protesto = протест
    strejk = strike = greve = забастовка
    fackförening = trade union = sindicato = профсоюз
    invånare = inhabitant = habitante = житель
    invandring = immigration = imigração = иммиграция
    flykting = refugee = refugiado = беженец
  `);

  cat('rp2-ekonomi', 'Ekonomi och bank', '💰', `
    ekonomi = economy = economia = экономика
    marknad = market = mercado = рынок
    inflation = inflation = inflação = инфляция
    ränta = interest = juro = процент
    lån = loan = empréstimo = кредит
    skuld = debt = dívida = долг
    sparande = savings = poupança = сбережения
    investering = investment = investimento = инвестиция
    aktie = share = ação = акция
    börs = stock exchange = bolsa = биржа
    vinst = profit = lucro = прибыль
    förlust = loss = perda = убыток
    konkurs = bankruptcy = falência = банкротство
    budget = budget = orçamento = бюджет
    pension = pension = pensão/aposentadoria = пенсия
    försäkring = insurance = seguro = страхование
    valuta = currency = moeda = валюта
    växelkurs = exchange rate = taxa de câmbio = обменный курс
    kris = crisis = crise = кризис
    handel = trade = comércio = торговля
    export = export = exportação = экспорт
    import = import = importação = импорт
    tillväxt = growth = crescimento = рост
    arbetslöshet = unemployment = desemprego = безработица
    konkurrent = competitor = concorrente = конкурент
    kund = customer = cliente = клиент
    pris = price = preço = цена
    kostnad = cost = custo = стоимость
  `);

  cat('rp2-teknik', 'Teknik och internet', '💻', `
    internet = internet = internet = интернет
    webbplats = website = site = сайт
    e-post = email = correio eletrónico/e-mail = электронная почта
    sökmotor = search engine = motor de busca = поисковик
    nedladdning = download = transferência/download = загрузка
    programvara = software = software/programa = программа
    maskinvara = hardware = hardware = оборудование
    tangentbord = keyboard = teclado = клавиатура
    skärm = screen = ecrã/tela = экран
    mus = mouse = rato/mouse = мышь
    skrivare = printer = impressora = принтер
    server = server = servidor = сервер
    nätverk = network = rede = сеть
    säkerhet = security = segurança = безопасность
    virus = virus = vírus = вирус
    kod = code = código = код
    databas = database = base de dados/banco de dados = база данных
    robot = robot = robô = робот
    artificiell intelligens = artificial intelligence = inteligência artificial = искусственный интеллект
    sensor = sensor = sensor = датчик
    motor = engine = motor = двигатель
    maskin = machine = máquina = машина
    kamera = camera = câmara/câmera = камера
    satellit = satellite = satélite = спутник
    teknik = technology = tecnologia = технология
    uppfinning = invention = invenção = изобретение
    fil = file = ficheiro/arquivo = файл
    mapp = folder = pasta = папка
  `);

  cat('rp2-medier', 'Medier och nyheter', '📰', `
    nyhet = news item = notícia = новость
    tidning = newspaper = jornal = газета
    tidskrift = magazine = revista = журнал
    journalist = journalist = jornalista = журналист
    reporter = reporter = repórter = репортёр
    intervju = interview = entrevista = интервью
    rubrik = headline = manchete = заголовок
    artikel = article = artigo = статья
    redaktör = editor = editor = редактор
    radio = radio = rádio = радио
    tv-program = TV programme = programa de televisão = телепередача
    kanal = channel = canal = канал
    reklam = advertisement = publicidade = реклама
    publik = audience = público = публика
    pressmeddelande = press release = comunicado de imprensa = пресс-релиз
    propaganda = propaganda = propaganda = пропаганда
    källa = source = fonte = источник
    rykte = rumour = boato/rumor = слух
    utsändning = broadcast = emissão/transmissão = трансляция
    prenumeration = subscription = assinatura = подписка
    ledare = editorial = editorial = передовица
    sändning = transmission = transmissão = передача
    folkmun = common talk = conversa popular = молва
    kommentar = comment = comentário = комментарий
  `);

  cat('rp2-juridik', 'Juridik och rättsväsen', '⚖️', `
    domstol = court = tribunal = суд
    domare = judge = juiz = судья
    advokat = lawyer = advogado = адвокат
    åklagare = prosecutor = procurador = прокурор
    vittne = witness = testemunha = свидетель
    brott = crime = crime = преступление
    brottsling = criminal = criminoso = преступник
    straff = punishment = castigo/pena = наказание
    fängelse = prison = prisão = тюрьма
    rättegång = trial = julgamento = судебный процесс
    dom = verdict = sentença = приговор
    bevis = evidence = prova = доказательство
    misstänkt = suspect = suspeito = подозреваемый
    skyldig = guilty = culpado = виновный
    oskyldig = innocent = inocente = невиновный
    stöld = theft = roubo/furto = кража
    mord = murder = homicídio/assassinato = убийство
    bötesstraff = fine = multa = штраф
    kontrakt = contract = contrato = контракт
    rättighet = right = direito = право
    skyldighet = duty = dever = обязанность
    vittnesmål = testimony = depoimento = показание
    överklagande = appeal = recurso/apelação = апелляция
    polis = police = polícia = полиция
    bedrägeri = fraud = fraude = мошенничество
    testamente = will = testamento = завещание
  `);

  cat('rp2-historia', 'Historia', '🏺', `
    historia = history = história = история
    forntid = antiquity = antiguidade = древность
    medeltid = Middle Ages = Idade Média = Средневековье
    renässans = Renaissance = Renascimento = Ренессанс
    revolution = revolution = revolução = революция
    imperium = empire = império = империя
    kejsare = emperor = imperador = император
    riddare = knight = cavaleiro = рыцарь
    slott = castle = castelo = замок
    krönika = chronicle = crónica/crônica = хроника
    arkeologi = archaeology = arqueologia = археология
    ruin = ruin = ruína = руины
    uppror = rebellion = revolta = восстание
    erövring = conquest = conquista = завоевание
    kolonie = colony = colónia/colônia = колония
    slaveri = slavery = escravatura/escravidão = рабство
    upptäcktsresa = voyage of discovery = viagem de descoberta = экспедиция
    dynasti = dynasty = dinastia = династия
    stenåldern = Stone Age = Idade da Pedra = каменный век
    arv = heritage = herança = наследие
    tron = throne = trono = трон
    krigsherre = warlord = senhor da guerra = полководец
    stam = tribe = tribo = племя
    uppfinnare = inventor = inventor = изобретатель
  `);

  cat('rp2-religion', 'Religion och tro', '⛪', `
    religion = religion = religião = религия
    gud = god = deus = бог
    kyrka = church = igreja = церковь
    moské = mosque = mesquita = мечеть
    synagoga = synagogue = sinagoga = синагога
    tempel = temple = templo = храм
    präst = priest = padre/sacerdote = священник
    bön = prayer = oração = молитва
    bibel = Bible = Bíblia = Библия
    själ = soul = alma = душа
    himmel = heaven = céu = небеса
    helvete = hell = inferno = ад
    ängel = angel = anjo = ангел
    djävul = devil = diabo = дьявол
    synd = sin = pecado = грех
    tro = faith = fé = вера
    kloster = monastery = mosteiro = монастырь
    munk = monk = monge = монах
    nunna = nun = freira = монахиня
    pilgrim = pilgrim = peregrino = паломник
    ritual = ritual = ritual = ритуал
    mirakel = miracle = milagre = чудо
    profet = prophet = profeta = пророк
    helgon = saint = santo = святой
    ateist = atheist = ateu = атеист
    julafton = Christmas Eve = véspera de Natal = сочельник
  `);

  cat('rp2-kultur', 'Kultur, konst och litteratur', '🎨', `
    konst = art = arte = искусство
    konstnär = artist = artista = художник
    målning = painting = pintura = картина
    skulptur = sculpture = escultura = скульптура
    museum = museum = museu = музей
    galleri = gallery = galeria = галерея
    utställning = exhibition = exposição = выставка
    roman = novel = romance = роман
    dikt = poem = poema = стихотворение
    poet = poet = poeta = поэт
    författare = author = autor/escritor = писатель
    bokhandel = bookshop = livraria = книжный магазин
    bibliotek = library = biblioteca = библиотека
    sagostund = story time = hora do conto = сказка
    novell = short story = conto = рассказ
    teckning = drawing = desenho = рисунок
    fotografi = photograph = fotografia = фотография
    arkitektur = architecture = arquitetura = архитектура
    tradition = tradition = tradição = традиция
    kultur = culture = cultura = культура
    folkdans = folk dance = dança popular = народный танец
    karikatyr = caricature = caricatura = карикатура
    pjäs = play = peça = пьеса
    klassiker = classic = clássico = классика
    översättare = translator = tradutor = переводчик
    sagoberättare = storyteller = contador de histórias = рассказчик
  `);

  cat('rp2-musik', 'Musik, film och teater', '🎭', `
    musik = music = música = музыка
    sång = song = canção = песня
    sångare = singer = cantor = певец
    låtskrivare = songwriter = compositor = автор песен
    kompositör = composer = compositor = композитор
    orkester = orchestra = orquestra = оркестр
    konsert = concert = concerto = концерт
    gitarr = guitar = guitarra = гитара
    piano = piano = piano = пианино
    fiol = violin = violino = скрипка
    trumma = drum = tambor/bateria = барабан
    flöjt = flute = flauta = флейта
    trumpet = trumpet = trompete = труба
    melodi = melody = melodia = мелодия
    text = lyrics = letra = слова
    refräng = chorus = refrão = припев
    film = film = filme = фильм
    skådespelare = actor = ator = актёр
    regissör = director = realizador/diretor = режиссёр
    biograf = cinema = cinema = кинотеатр
    teater = theatre = teatro = театр
    scen = stage = palco = сцена
    föreställning = performance = espetáculo = спектакль
    opera = opera = ópera = опера
    manus = script = guião/roteiro = сценарий
    dansare = dancer = bailarino = танцор
  `);

  cat('rp2-sport', 'Sport och tävling', '⚽', `
    sport = sport = desporto/esporte = спорт
    fotboll = football = futebol = футбол
    basket = basketball = basquetebol/basquete = баскетбол
    tennis = tennis = ténis/tênis = теннис
    simning = swimming = natação = плавание
    löpning = running = corrida = бег
    cykling = cycling = ciclismo = велоспорт
    skidåkning = skiing = esqui = катание на лыжах
    boxning = boxing = boxe = бокс
    gymnastik = gymnastics = ginástica = гимнастика
    lag = team = equipa/time = команда
    spelare = player = jogador = игрок
    tränare = coach = treinador = тренер
    domare = referee = árbitro = арбитр
    match = match = jogo/partida = матч
    mål = goal = golo/gol = гол
    poäng = point = ponto = очко
    seger = victory = vitória = победа
    nederlag = defeat = derrota = поражение
    oavgjort = draw = empate = ничья
    mästare = champion = campeão = чемпион
    mästerskap = championship = campeonato = чемпионат
    stadion = stadium = estádio = стадион
    rekord = record = recorde = рекорд
    medalj = medal = medalha = медаль
    tävling = competition = competição = соревнование
    träning = training = treino = тренировка
    supporter = supporter = adepto/torcedor = болельщик
  `);

  cat('rp2-djur', 'Djur', '🦊', `
    räv = fox = raposa = лиса
    varg = wolf = lobo = волк
    björn = bear = urso = медведь
    älg = elk = alce = лось
    hjort = deer = veado = олень
    hare = hare = lebre = заяц
    ekorre = squirrel = esquilo = белка
    igelkott = hedgehog = ouriço = ёж
    uggla = owl = coruja = сова
    örn = eagle = águia = орёл
    svan = swan = cisne = лебедь
    anka = duck = pato = утка
    gås = goose = ganso = гусь
    kråka = crow = corvo = ворона
    sparv = sparrow = pardal = воробей
    groda = frog = rã/sapo = лягушка
    orm = snake = cobra/serpente = змея
    sköldpadda = turtle = tartaruga = черепаха
    krokodil = crocodile = crocodilo = крокодил
    delfin = dolphin = golfinho = дельфин
    val = whale = baleia = кит
    haj = shark = tubarão = акула
    fisk = fish = peixe = рыба
    fjäril = butterfly = borboleta = бабочка
    bi = bee = abelha = пчела
    myra = ant = formiga = муравей
    spindel = spider = aranha = паук
    lejon = lion = leão = лев
    elefant = elephant = elefante = слон
    apa = monkey = macaco = обезьяна
  `);

  cat('rp2-vaxter', 'Växter och trädgård', '🌳', `
    träd = tree = árvore = дерево
    blomma = flower = flor = цветок
    ros = rose = rosa = роза
    gräs = grass = relva/grama = трава
    löv = leaf = folha = лист
    gren = branch = ramo/galho = ветка
    rot = root = raiz = корень
    frö = seed = semente = семя
    skog = forest = floresta = лес
    björk = birch = bétula = берёза
    gran = spruce = abeto = ель
    tall = pine = pinheiro = сосна
    ek = oak = carvalho = дуб
    buske = bush = arbusto = куст
    mossa = moss = musgo = мох
    svamp = mushroom = cogumelo = гриб
    trädgård = garden = jardim = сад
    trädgårdsmästare = gardener = jardineiro = садовник
    gräsmatta = lawn = relvado/gramado = газон
    kruka = flowerpot = vaso = горшок
    spade = spade = pá = лопата
    kratta = rake = ancinho = грабли
    skörd = harvest = colheita = урожай
    ogräs = weed = erva daninha = сорняк
    tulpan = tulip = tulipa = тюльпан
    solros = sunflower = girassol = подсолнух
    knopp = bud = botão = бутон
    kaktus = cactus = cato/cacto = кактус
  `);

  cat('rp2-mat2', 'Mat och dryck', '🍽️', `
    kålrot = swede = rutabaga = брюква
    palsternacka = parsnip = pastinaca = пастернак
    rödbeta = beetroot = beterraba = свёкла
    blomkål = cauliflower = couve-flor = цветная капуста
    broccoli = broccoli = brócolos/brócolis = брокколи
    sparris = asparagus = espargo/aspargo = спаржа
    aubergine = aubergine = beringela = баклажан
    paprika = bell pepper = pimento/pimentão = болгарский перец
    ärta = pea = ervilha = горох
    böna = bean = feijão = фасоль
    linser = lentils = lentilhas = чечевица
    hasselnöt = hazelnut = avelã = фундук
    valnöt = walnut = noz = грецкий орех
    mandel = almond = amêndoa = миндаль
    russin = raisin = passa de uva/uva-passa = изюм
    fikon = fig = figo = инжир
    dadel = date = tâmara = финик
    granatäpple = pomegranate = romã = гранат
    persika = peach = pêssego = персик
    plommon = plum = ameixa = слива
    körsbär = cherry = cereja = вишня
    blåbär = blueberry = mirtilo = черника
    hallon = raspberry = framboesa = малина
    vattenmelon = watermelon = melancia = арбуз
    ananas = pineapple = ananás/abacaxi = ананас
    kanel = cinnamon = canela = корица
    ingefära = ginger = gengibre = имбирь
    senap = mustard = mostarda = горчица
    ättika = vinegar = vinagre = уксус
    olja = oil = óleo/azeite = масло растительное
    grädde = cream = natas/creme de leite = сливки
    yoghurt = yoghurt = iogurte = йогурт
    kaviar = caviar = caviar = икра
    köttbulle = meatball = almôndega = фрикаделька
    pannkaka = pancake = panqueca = блин
    glass = ice cream = gelado/sorvete = мороженое
    choklad = chocolate = chocolate = шоколад
    kakao = cocoa = cacau = какао
    konjak = cognac = conhaque = коньяк
    champagne = champagne = champanhe = шампанское
    vodka = vodka = vodca/vodka = водка
  `);

  cat('rp2-vetenskap', 'Vetenskap och matematik', '🔬', `
    vetenskap = science = ciência = наука
    forskare = scientist = cientista = учёный
    forskning = research = investigação/pesquisa = исследование
    experiment = experiment = experiência/experimento = эксперимент
    teori = theory = teoria = теория
    hypotes = hypothesis = hipótese = гипотеза
    biologi = biology = biologia = биология
    kemi = chemistry = química = химия
    fysik = physics = física = физика
    matematik = mathematics = matemática = математика
    geometri = geometry = geometria = геометрия
    ekvation = equation = equação = уравнение
    formel = formula = fórmula = формула
    atom = atom = átomo = атом
    molekyl = molecule = molécula = молекула
    cell = cell = célula = клетка
    gen = gene = gene = ген
    energi = energy = energia = энергия
    kraft = force = força = сила
    hastighet = speed = velocidade = скорость
    tyngdkraft = gravity = gravidade = гравитация
    mikroskop = microscope = microscópio = микроскоп
    resultat = result = resultado = результат
    beräkning = calculation = cálculo = расчёт
    medelvärde = average = média = среднее
    procent = percent = percentagem/porcentagem = процент
    bråk = fraction = fração = дробь
    kvadrat = square = quadrado = квадрат
    cirkel = circle = círculo = круг
    triangel = triangle = triângulo = треугольник
  `);

  cat('rp2-rymden', 'Universum och rymden', '🚀', `
    universum = universe = universo = вселенная
    rymd = space = espaço = космос
    stjärna = star = estrela = звезда
    planet = planet = planeta = планета
    måne = moon = lua = луна
    sol = sun = sol = солнце
    galax = galaxy = galáxia = галактика
    komet = comet = cometa = комета
    asteroid = asteroid = asteroide = астероид
    solsystem = solar system = sistema solar = солнечная система
    omloppsbana = orbit = órbita = орбита
    raket = rocket = foguetão/foguete = ракета
    astronaut = astronaut = astronauta = космонавт
    teleskop = telescope = telescópio = телескоп
    svart hål = black hole = buraco negro = чёрная дыра
    solförmörkelse = solar eclipse = eclipse solar = солнечное затмение
    stjärnbild = constellation = constelação = созвездие
    Mars = Mars = Marte = Марс
    Jupiter = Jupiter = Júpiter = Юпитер
    Venus = Venus = Vénus/Vênus = Венера
    jorden = Earth = Terra = Земля
    ljusår = light year = ano-luz = световой год
    meteor = meteor = meteoro = метеор
    tyngdlöshet = weightlessness = ausência de gravidade = невесомость
    rymdstation = space station = estação espacial = космическая станция
  `);

  cat('rp2-krig', 'Krig och fred', '🕊️', `
    krig = war = guerra = война
    fred = peace = paz = мир
    armé = army = exército = армия
    soldat = soldier = soldado = солдат
    general = general = general = генерал
    vapen = weapon = arma = оружие
    gevär = rifle = espingarda = винтовка
    bomb = bomb = bomba = бомба
    attack = attack = ataque = нападение
    försvar = defence = defesa = оборона
    fiende = enemy = inimigo = враг
    allierad = ally = aliado = союзник
    slag = battle = batalha = сражение
    belägring = siege = cerco = осада
    fångenskap = captivity = cativeiro = плен
    vapenvila = ceasefire = cessar-fogo = перемирие
    fredsavtal = peace treaty = tratado de paz = мирный договор
    kapitulation = surrender = rendição = капитуляция
    offer = victim = vítima = жертва
    flotta = fleet = frota = флот
    ubåt = submarine = submarino = подводная лодка
    stridsflygplan = fighter plane = avião de combate = истребитель
    hjälte = hero = herói = герой
    terrorism = terrorism = terrorismo = терроризм
    ockupation = occupation = ocupação = оккупация
    mobilisering = mobilisation = mobilização = мобилизация
  `);

  cat('rp2-artighet', 'Vardagsuttryck och artighet', '🙏', `
    tack så mycket = thank you very much = muito obrigado = большое спасибо
    varsågod = here you are = aqui tem/tome = пожалуйста
    ingen orsak = you're welcome = de nada = не за что
    förlåt = sorry = desculpe = простите/извините
    ursäkta mig = excuse me = com licença = извините
    god morgon = good morning = bom dia = доброе утро
    god natt = good night = boa noite = спокойной ночи
    hej då = goodbye = adeus/tchau = до свидания/пока
    vi ses = see you = até logo = увидимся
    välkommen = welcome = bem-vindo = добро пожаловать
    skål = cheers = saúde = за здоровье
    grattis = congratulations = parabéns = поздравляю
    lycka till = good luck = boa sorte = удачи
    krya på dig = get well soon = as melhoras = выздоравливай
    trevlig helg = have a nice weekend = bom fim de semana = хороших выходных
    smaklig måltid = enjoy your meal = bom apetite = приятного аппетита
    trevligt att träffas = nice to meet you = prazer em conhecê-lo = приятно познакомиться
    hur mår du = how are you = como está = как дела
    jag förstår inte = I don't understand = não percebo/não entendo = я не понимаю
    kan du upprepa = can you repeat = pode repetir = повторите, пожалуйста
    jag vet inte = I don't know = não sei = я не знаю
    ingen fara = no worries = não faz mal = ничего страшного
    precis = exactly = exatamente = точно
    jag håller med = I agree = concordo = я согласен
    visst = sure = claro = конечно
    kanske = maybe = talvez = может быть
  `);

  cat('rp2-smaord', 'Konjunktioner och småord', '🔗', `
    och = and = e = и
    men = but = mas = но
    eller = or = ou = или
    eftersom = because = porque = потому что
    därför = therefore = por isso = поэтому
    ändå = still = mesmo assim = всё же
    trots = despite = apesar de = несмотря на
    medan = while = enquanto = пока
    dessutom = besides = além disso = кроме того
    således = thus = assim = таким образом
    emellertid = however = no entanto = однако
    om = if = se = если
    att = that = que = что
    när = when = quando = когда
    innan = before = antes de = до того как
    efter = after = depois de = после
    tills = until = até = пока не
    så att = so that = para que = чтобы
    antingen = either = ou = либо
    varken = neither = nem = ни
    även = also = também = также
    bara = only = só/apenas = только
    nästan = almost = quase = почти
    ganska = quite = bastante = довольно
    mycket = very = muito = очень
    nog = probably = provavelmente = наверное
    kanske inte = maybe not = talvez não = может быть, нет
    ju = after all = afinal = ведь
    alltså = so = portanto = итак
    liksom = like = tipo = как бы
  `);

  cat('rp2-pronomen', 'Pronomen och prepositioner', '👉', `
    jag = I = eu = я
    du = you = tu = ты
    han = he = ele = он
    hon = she = ela = она
    vi = we = nós = мы
    ni = you all = vocês = вы
    de = they = eles = они
    mig = me = me/mim = меня
    dig = you (object) = te/ti = тебя
    oss = us = nos = нас
    min = my = meu = мой
    din = your = teu/seu = твой
    vår = our = nosso = наш
    deras = their = deles = их
    själv = oneself = próprio = сам
    någon = someone = alguém = кто-то
    ingen = nobody = ninguém = никто
    allt = everything = tudo = всё
    ingenting = nothing = nada = ничего
    varje = every = cada = каждый
    varandra = each other = um ao outro = друг друга
    i = in = em = в
    på = on = sobre = на
    under = under = debaixo de = под
    över = over = sobre = над
    framför = in front of = à frente de = перед
    bakom = behind = atrás de = за
    mellan = between = entre = между
    genom = through = através de = через
    utan = without = sem = без
    med = with = com = с
    för = for = para = для
    mot = against = contra = против
    vid = at = junto a = у
  `);

  cat('rp2-siffror', 'Siffror och mått', '📏', `
    noll = zero = zero = ноль
    hundra = hundred = cem = сто
    tusen = thousand = mil = тысяча
    miljon = million = milhão = миллион
    miljard = billion = mil milhões/bilhão = миллиард
    första = first = primeiro = первый
    andra = second = segundo = второй
    tredje = third = terceiro = третий
    sista = last = último = последний
    halv = half = metade/meio = половина
    dubbel = double = duplo/dobro = двойной
    dussin = dozen = dúzia = дюжина
    par = pair = par = пара
    meter = metre = metro = метр
    centimeter = centimetre = centímetro = сантиметр
    kilometer = kilometre = quilómetro/quilômetro = километр
    gram = gram = grama = грамм
    kilo = kilogram = quilo = килограмм
    liter = litre = litro = литр
    tum = inch = polegada = дюйм
    mil = Swedish mile (10 km) = milha sueca = шведская миля
    grad = degree = grau = градус
    längd = length = comprimento = длина
    bredd = width = largura = ширина
    höjd = height = altura = высота
    djup = depth = profundidade = глубина
    vikt = weight = peso = вес
    volym = volume = volume = объём
    yta = area = área = площадь
    summa = sum = soma = сумма
  `);
})();
