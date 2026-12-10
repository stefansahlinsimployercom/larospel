// Ca 260 nya ord på svenska, engelska, portugisiska och ryska – mellannivå, abstrakt, kultur, arbete och vetenskap.
// Format per rad: svenska = engelska = portugisiska = ryska ("/" = flera godkända svar, det första visas).
// Portugisiska: europeisk först, brasiliansk efter "/". Ryska: substantiv nominativ, verb imperfektiv/perfektiv, adjektiv maskulinum.
// Ett ord vars svenska redan finns någonstans i Språk hoppas över.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const seenPt = new Set(), seenRu = new Set();
    const words = rows.trim().split('\n').map(r => { const [sv, en, pt, ru] = r.split('=').map(s => s.trim()); return { sv, en, pt, ru }; })
      .filter(w => {
        if (!w.sv || !w.en || !w.pt || !w.ru) return false;
        const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false;
        const p = key(w.pt.split('/')[0]), q = key(w.ru.split('/')[0]);
        if (seenPt.has(p) || seenRu.has(q)) return false;
        seenPt.add(p); seenRu.add(q); k.forEach(x => have.add(x)); return true;
      });
    sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'pt', 'ru'], words });
  };

  cat('rp4-rorelse-tanke', 'Verb: rörelse, tänkande, kommunikation', '🚶', `
    smyga = to sneak = esgueirar-se = красться
    krypa = to crawl = rastejar = ползти
    klättra = to climb = trepar/escalar = лазить/залезть
    hoppa = to jump = saltar/pular = прыгать/прыгнуть
    snubbla = to trip = tropeçar = спотыкаться/споткнуться
    vandra = to hike = caminhar = бродить
    följa = to follow = seguir = следовать/последовать
    undvika = to avoid = evitar = избегать/избежать
    fundera = to ponder = refletir = размышлять/поразмыслить
    anta = to assume = presumir/supor = предполагать/предположить
    föreställa sig = to imagine = imaginar = воображать/вообразить
    betvivla = to doubt = duvidar = сомневаться
    tvivla = to be unsure = hesitar = колебаться/поколебаться
    erkänna = to admit = admitir = признавать/признать
    förklara = to explain = explicar = объяснять/объяснить
    antyda = to hint = insinuar = намекать/намекнуть
    protestera = to protest = protestar = протестовать
    viska = to whisper = sussurrar = шептать/прошептать
    skrika = to shout = gritar = кричать/крикнуть
    förhandla = to negotiate = negociar = вести переговоры
    övertyga = to convince = convencer = убеждать/убедить
    avbryta = to interrupt = interromper = прерывать/прервать
  `);

  cat('rp4-arbetsverb', 'Verb: arbete och vardagsjobb', '🛠️', `
    anställa = to hire = contratar = нанимать/нанять
    avskeda = to dismiss = despedir = увольнять/уволить
    leda = to lead = liderar/dirigir = руководить
    delegera = to delegate = delegar = делегировать
    samarbeta = to cooperate = colaborar = сотрудничать
    genomföra = to carry out = realizar/executar = осуществлять/осуществить
    slutföra = to complete = concluir = завершать/завершить
    skjuta upp = to postpone = adiar = откладывать/отложить
    prioritera = to prioritize = priorizar = приоритизировать
    granska = to review = rever/revisar = проверять/проверить
    godkänna = to approve = aprovar = одобрять/одобрить
    avslå = to reject = recusar = отклонять/отклонить
    rapportera = to report = reportar/relatar = докладывать/доложить
    sammanfatta = to summarize = resumir = обобщать/обобщить
    övervaka = to supervise = supervisionar/supervisar = контролировать
    utbilda = to train = formar/treinar = обучать/обучить
    underhålla = to maintain = manter = обслуживать/обслужить
    reparera = to repair = reparar/consertar = ремонтировать/отремонтировать
    tillverka = to manufacture = fabricar = изготавливать/изготовить
    leverera = to deliver = entregar = доставлять/доставить
    beställa = to order = encomendar/pedir = заказывать/заказать
  `);

  cat('rp4-adj-egenskaper', 'Adjektiv: egenskaper', '🧩', `
    uppenbar = obvious = óbvio/evidente = очевидный
    tydlig = clear = claro = ясный
    otydlig = vague = vago = расплывчатый
    avsiktlig = deliberate = deliberado = намеренный
    slumpmässig = random = aleatório = случайный
    nödvändig = necessary = necessário = необходимый
    onödig = unnecessary = desnecessário = ненужный
    möjlig = possible = possível = возможный
    omöjlig = impossible = impossível = невозможный
    vanlig = ordinary = comum = обычный
    ovanlig = unusual = invulgar/incomum = необычный
    sällsynt = rare = raro = редкий
    pålitlig = reliable = fiável/confiável = надёжный
    farlig = dangerous = perigoso = опасный
    säker = safe = seguro = безопасный
    skör = fragile = frágil = хрупкий
    hållbar = durable = durável/duradouro = прочный
    flexibel = flexible = flexível = гибкий
    stel = rigid = rígido = жёсткий
    genomskinlig = transparent = transparente = прозрачный
    grov = coarse = grosseiro = грубый
    fin = fine = fino = тонкий
  `);

  cat('rp4-adj-utseende-matt', 'Adjektiv: utseende och mått', '📏', `
    vacker = beautiful = belo/bonito = красивый
    söt = cute = fofo = милый
    snygg = good-looking = bem-parecido = привлекательный
    ful = ugly = feio = уродливый
    elegant = elegant = elegante = элегантный
    slarvig = sloppy = desleixado = неряшливый
    rynkig = wrinkled = enrugado = морщинистый
    kal = bald = calvo = лысый
    lockig = curly = encaracolado/cacheado = кудрявый
    rak = straight = reto = прямой
    böjd = bent = curvo = изогнутый
    rund = round = redondo = круглый
    fyrkantig = square = quadrado = квадратный
    bred = wide = largo = широкий
    smal = narrow = estreito = узкий
    djup = deep = profundo = глубокий
    grund = shallow = raso = мелкий
    tjock = thick = grosso = толстый
    tunn = thin = fino/delgado = тонкий
    lång = long = comprido/longo = длинный
    kort = short = curto = короткий
    kompakt = compact = compacto = компактный
  `);

  cat('rp4-abstrakta', 'Abstrakta ord', '💭', `
    frihet = freedom = liberdade = свобода
    ansvar = responsibility = responsabilidade = ответственность
    orsak = cause = causa = причина
    följd = consequence = consequência = последствие
    möjlighet = opportunity = oportunidade = возможность
    chans = chance = hipótese = шанс
    risk = risk = risco = риск
    syfte = purpose = propósito/finalidade = цель
    mening = meaning = sentido = смысл
    värde = value = valor = ценность
    rättighet = right = direito = право
    skyldighet = duty = dever = обязанность
    förtroende = trust = confiança = доверие
    rättvisa = justice = justiça = справедливость
    jämlikhet = equality = igualdade = равенство
    sanning = truth = verdade = истина
    lögn = lie = mentira = ложь
    betydelse = significance = importância = значение
    skillnad = difference = diferença = различие
    likhet = similarity = semelhança = сходство
    framsteg = progress = progresso = прогресс
    utmaning = challenge = desafio = вызов
  `);

  cat('rp4-tid-ordning', 'Tid och ordningsföljd', '⏳', `
    förr = formerly = antigamente = раньше
    sedan = then = depois = затем
    medan = while = enquanto = пока
    tillfälle = occasion = ocasião = случай
    först = first = primeiro = сначала
    slutligen = finally = finalmente = наконец
    därefter = thereafter = a seguir = после этого
    tidigare = earlier = anteriormente = ранее
    senare = later = mais tarde = позже
    förut = before = dantes/antes = прежде
    nyligen = recently = recentemente = недавно
    snart = soon = em breve/logo = скоро
    ibland = sometimes = às vezes = иногда
    sällan = rarely = raramente = редко
    alltid = always = sempre = всегда
    aldrig = never = nunca = никогда
    plötsligt = suddenly = de repente = внезапно
    gradvis = gradually = gradualmente = постепенно
    omedelbart = immediately = imediatamente = немедленно
    samtidigt = simultaneously = simultaneamente = одновременно
    emellanåt = occasionally = de vez em quando = время от времени
    förrän = until = até que = пока не
  `);

  cat('rp4-konst-litteratur', 'Konst och litteratur', '🎨', `
    målning = painting = pintura = картина
    skulptur = sculpture = escultura = скульптура
    porträtt = portrait = retrato = портрет
    landskap = landscape = paisagem = пейзаж
    stilleben = still life = natureza-morta = натюрморт
    utställning = exhibition = exposição = выставка
    konstnär = artist = artista = художник
    galleri = gallery = galeria = галерея
    pensel = brush = pincel = кисть
    duk = canvas = tela = холст
    roman = novel = romance = роман
    novell = short story = conto = рассказ
    dikt = poem = poema = стихотворение
    författare = author = autor/escritor = писатель
    förlag = publisher = editora = издательство
    kapitel = chapter = capítulo = глава
    huvudperson = protagonist = protagonista = главный герой
    berättare = narrator = narrador = рассказчик
    metafor = metaphor = metáfora = метафора
    deckare = detective novel = romance policial = детектив
    självbiografi = autobiography = autobiografia = автобиография
    recension = review = crítica = рецензия
  `);

  cat('rp4-film-teater-musik', 'Film, teater och musikgenrer', '🎬', `
    regissör = director = realizador/diretor = режиссёр
    manus = screenplay = guião/roteiro = сценарий
    skådespelare = actor = ator = актёр
    biljett = ticket = bilhete/ingresso = билет
    föreställning = performance = espetáculo = представление
    scen = stage = palco = сцена
    ridå = curtain = cortina = занавес
    publik = audience = público = публика
    komedi = comedy = comédia = комедия
    skräckfilm = horror film = filme de terror = фильм ужасов
    dokumentär = documentary = documentário = документальный фильм
    tecknad film = cartoon = desenho animado = мультфильм
    repetition = rehearsal = ensaio = репетиция
    applåd = applause = aplauso = аплодисменты
    jazz = jazz = jazz = джаз
    klassisk musik = classical music = música clássica = классическая музыка
    folkmusik = folk music = música folclórica/folk = народная музыка
    hiphop = hip hop = hip hop = хип-хоп
    popmusik = pop music = música pop = поп-музыка
    rock = rock = rock = рок
    opera = opera = ópera = опера
    konsert = concert = concerto/show = концерт
  `);

  cat('rp4-psykologi', 'Psykologi och beteende', '🧠', `
    beteende = behavior = comportamento = поведение
    vana = habit = hábito = привычка
    minne = memory = memória = память
    uppmärksamhet = attention = atenção = внимание
    motivation = motivation = motivação = мотивация
    stress = stress = stresse/estresse = стресс
    ångest = anxiety = ansiedade = тревога
    självkänsla = self-esteem = autoestima = самооценка
    personlighet = personality = personalidade = личность
    känsla = feeling = sentimento = чувство
    instinkt = instinct = instinto = инстинкт
    omedveten = unconscious = inconsciente = бессознательный
    fördom = prejudice = preconceito = предубеждение
    påverkan = influence = influência = влияние
    trauma = trauma = trauma = травма
    terapi = therapy = terapia = терапия
    empati = empathy = empatia = эмпатия
    hämning = inhibition = inibição = заторможенность
    tvång = compulsion = compulsão = навязчивость
    belöning = reward = recompensa = награда
    drift = drive = impulso = побуждение
    sömnbrist = sleep deprivation = privação de sono = недосып
  `);

  cat('rp4-foretag-marknad', 'Företag och marknadsföring', '📈', `
    varumärke = brand = marca = бренд
    marknadsföring = marketing = marketing = маркетинг
    reklam = advertising = publicidade = реклама
    kampanj = campaign = campanha = кампания
    målgrupp = target group = público-alvo = целевая аудитория
    konkurrent = competitor = concorrente = конкурент
    marknadsandel = market share = quota de mercado/participação de mercado = доля рынка
    omsättning = turnover = volume de negócios/faturamento = оборот
    vinstmarginal = profit margin = margem de lucro = рентабельность
    aktieägare = shareholder = acionista = акционер
    ledning = management = gestão/administração = руководство
    styrelse = board = conselho de administração = совет директоров
    strategi = strategy = estratégia = стратегия
    avtal = agreement = acordo = соглашение
    offert = quotation = orçamento = коммерческое предложение
    kundnöjdhet = customer satisfaction = satisfação do cliente = удовлетворённость клиентов
    försäljning = sales = vendas = продажи
    lansering = launch = lançamento = запуск
    grundare = founder = fundador = основатель
    startup = startup = startup = стартап
    leverantör = supplier = fornecedor = поставщик
    tillväxt = growth = crescimento = рост
  `);

  cat('rp4-jordbruk-landsbygd', 'Jordbruk och landsbygd', '🌾', `
    skörd = harvest = colheita = урожай
    åker = field = campo = поле
    gård = farm = quinta/fazenda = ферма
    bonde = farmer = agricultor/fazendeiro = фермер
    traktor = tractor = trator = трактор
    plog = plough = arado = плуг
    ladugård = barn = celeiro = амбар
    stall = stable = estábulo = конюшня
    betesmark = pasture = pastagem = пастбище
    gödsel = manure = estrume/esterco = навоз
    utsäde = seed grain = semente = семена
    vete = wheat = trigo = пшеница
    korn = barley = cevada = ячмень
    majs = corn = milho = кукуруза
    boskap = livestock = gado = скот
    ko = cow = vaca = корова
    får = sheep = ovelha = овца
    gris = pig = porco = свинья
    höna = hen = galinha = курица
    bevattning = irrigation = irrigação = орошение
    skördetid = harvest time = época da colheita = пора жатвы
    by = village = aldeia = деревня
  `);

  cat('rp4-militar-sakerhet', 'Militär och säkerhet', '🛡️', `
    armé = army = exército = армия
    flotta = navy = marinha = флот
    flygvapen = air force = força aérea = военно-воздушные силы
    soldat = soldier = soldado = солдат
    officer = officer = oficial = офицер
    värnplikt = conscription = serviço militar obrigatório = призыв
    försvar = defence = defesa = оборона
    övning = exercise = exercício = учения
    uniform = uniform = uniforme/farda = форма
    fredsbevarande = peacekeeping = manutenção da paz = миротворчество
    allians = alliance = aliança = альянс
    gräns = border = fronteira = граница
    bevakning = surveillance = vigilância = наблюдение
    beredskap = preparedness = prontidão = готовность
    skyddsrum = shelter = abrigo = убежище
    larm = alarm = alarme = тревога
    säkerhetskontroll = security check = controlo de segurança/controle de segurança = досмотр
    kryptering = encryption = encriptação/criptografia = шифрование
    underrättelse = intelligence = informações = разведка
    räddningstjänst = rescue service = serviço de resgate = спасательная служба
    veteran = veteran = veterano = ветеран
  `);

  cat('rp4-mode-skonhet', 'Mode och skönhet', '👗', `
    mode = fashion = moda = мода
    stil = style = estilo = стиль
    trend = trend = tendência = тренд
    kollektion = collection = coleção = коллекция
    modell = model = modelo = манекенщица
    designer = designer = estilista = дизайнер
    tyg = fabric = tecido = ткань
    sidenet = silk = seda = шёлк
    bomull = cotton = algodão = хлопок
    ull = wool = lã = шерсть
    läder = leather = couro = кожа
    spets = lace = renda = кружево
    mönster = pattern = padrão = узор
    knapp = button = botão = пуговица
    dragkedja = zipper = fecho/zíper = молния
    parfym = perfume = perfume = духи
    smink = makeup = maquilhagem/maquiagem = макияж
    läppstift = lipstick = batom = помада
    nagellack = nail polish = verniz = лак для ногтей
    hudvård = skincare = cuidados da pele = уход за кожей
    frisyr = hairstyle = penteado = причёска
    accessoar = accessory = acessório = аксессуар
  `);

  cat('rp4-vetenskaplig-metod', 'Vetenskaplig metod och forskning', '🔬', `
    hypotes = hypothesis = hipótese = гипотеза
    teori = theory = teoria = теория
    experiment = experiment = experiência/experimento = эксперимент
    observation = observation = observação = наблюдение
    bevis = evidence = prova = доказательство
    slutsats = conclusion = conclusão = вывод
    resultat = result = resultado = результат
    data = data = dados = данные
    urval = sample = amostra = выборка
    kontrollgrupp = control group = grupo de controlo/grupo de controle = контрольная группа
    variabel = variable = variável = переменная
    mätning = measurement = medição = измерение
    felmarginal = margin of error = margem de erro = погрешность
    statistik = statistics = estatística = статистика
    korrelation = correlation = correlação = корреляция
    replikering = replication = replicação = воспроизведение
    publicering = publication = publicação = публикация
    forskare = researcher = investigador/pesquisador = исследователь
    forskningsfråga = research question = pergunta de investigação/pergunta de pesquisa = исследовательский вопрос
    källkritik = source criticism = crítica de fontes = критика источников
    metod = method = método = метод
    avhandling = thesis = tese = диссертация
  `);
})();
