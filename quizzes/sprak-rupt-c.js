// Ca 260 nya ord på svenska, engelska, portugisiska och ryska – vetenskap, teknik och samhälle.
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

  cat('rp3-astro', 'Astronomi och rymden', '🔭', `
    galax = galaxy = galáxia = галактика
    stjärnbild = constellation = constelação = созвездие
    planet = planet = planeta = планета
    komet = comet = cometa = комета
    asteroid = asteroid = asteroide = астероид
    meteor = meteor = meteoro = метеор
    solsystem = solar system = sistema solar = Солнечная система
    omloppsbana = orbit = órbita = орбита
    teleskop = telescope = telescópio = телескоп
    raket = rocket = foguetão/foguete = ракета
    satellit = satellite = satélite = спутник
    astronaut = astronaut = astronauta = космонавт
    rymdstation = space station = estação espacial = космическая станция
    svart hål = black hole = buraco negro = чёрная дыра
    supernova = supernova = supernova = сверхновая
    nebulosa = nebula = nebulosa = туманность
    förmörkelse = eclipse = eclipse = затмение
    ljusår = light year = ano-luz = световой год
    tyngdkraft = gravity = gravidade = гравитация
    universum = universe = universo = Вселенная
    stjärnskott = shooting star = estrela cadente = падающая звезда
    krater = crater = cratera = кратер
  `);

  cat('rp3-geo', 'Geologi och mineraler', '🪨', `
    bergart = rock type = rocha = горная порода
    mineral = mineral = mineral = минерал
    kristall = crystal = cristal = кристалл
    jordskorpa = earth's crust = crosta terrestre = земная кора
    mantel = mantle = manto = мантия
    tektonisk platta = tectonic plate = placa tectónica/placa tectônica = тектоническая плита
    jordskalv = earthquake = sismo/terremoto = землетрясение
    vulkanutbrott = volcanic eruption = erupção vulcânica = извержение вулкана
    lava = lava = lava = лава
    magma = magma = magma = магма
    granit = granite = granito = гранит
    kalksten = limestone = calcário = известняк
    sandsten = sandstone = arenito = песчаник
    marmor = marble = mármore = мрамор
    kvarts = quartz = quartzo = кварц
    diamant = diamond = diamante = алмаз
    malm = ore = minério = руда
    fossil = fossil = fóssil = окаменелость
    erosion = erosion = erosão = эрозия
    sediment = sediment = sedimento = осадок
    istid = ice age = era glaciar/era glacial = ледниковый период
    gruva = mine = mina = шахта
  `);

  cat('rp3-kemi', 'Kemi och ämnen', '⚗️', `
    atom = atom = átomo = атом
    molekyl = molecule = molécula = молекула
    grundämne = chemical element = elemento químico = химический элемент
    förening = compound = composto = соединение
    blandning = mixture = mistura = смесь
    lösning = solution = solução = раствор
    syra = acid = ácido = кислота
    bas = base = base = основание
    salt = salt compound = sal = соль
    reaktion = reaction = reação = реакция
    katalysator = catalyst = catalisador = катализатор
    oxidation = oxidation = oxidação = окисление
    elektron = electron = eletrão/elétron = электрон
    proton = proton = protão/próton = протон
    neutron = neutron = neutrão/nêutron = нейтрон
    jon = ion = ião/íon = ион
    legering = alloy = liga = сплав
    väte = hydrogen = hidrogénio/hidrogênio = водород
    syre = oxygen = oxigénio/oxigênio = кислород
    kväve = nitrogen = azoto/nitrogênio = азот
    kol = carbon = carbono = углерод
    järn = iron = ferro = железо
    koldioxid = carbon dioxide = dióxido de carbono = углекислый газ
  `);

  cat('rp3-fysik', 'Fysik och mätning', '📏', `
    kraft = force = força = сила
    massa = mass = massa = масса
    hastighet = speed = velocidade = скорость
    acceleration = acceleration = aceleração = ускорение
    energi = energy = energia = энергия
    effekt = power = potência = мощность
    tryck = pressure = pressão = давление
    temperatur = temperature = temperatura = температура
    våglängd = wavelength = comprimento de onda = длина волны
    frekvens = frequency = frequência = частота
    friktion = friction = atrito = трение
    magnetism = magnetism = magnetismo = магнетизм
    densitet = density = densidade = плотность
    volym = volume = volume = объём
    längd = length = comprimento = длина
    vikt = weight = peso = вес
    kilogram = kilogram = quilograma = килограмм
    meter = metre = metro = метр
    sekund = second = segundo = секунда
    mätning = measurement = medição = измерение
    noggrannhet = accuracy = exatidão = точность
    experiment = experiment = experiência/experimento = эксперимент
  `);

  cat('rp3-bio', 'Biologi och celler', '🧬', `
    cell = cell = célula = клетка
    cellkärna = nucleus = núcleo = ядро
    cellvägg = cell wall = parede celular = клеточная стенка
    DNA = DNA = ADN = ДНК
    gen = gene = gene = ген
    kromosom = chromosome = cromossoma/cromossomo = хромосома
    protein = protein = proteína = белок
    enzym = enzyme = enzima = фермент
    bakterie = bacterium = bactéria = бактерия
    virus = virus = vírus = вирус
    organism = organism = organismo = организм
    art = species = espécie = вид
    evolution = evolution = evolução = эволюция
    mutation = mutation = mutação = мутация
    fotosyntes = photosynthesis = fotossíntese = фотосинтез
    ekosystem = ecosystem = ecossistema = экосистема
    näringskedja = food chain = cadeia alimentar = пищевая цепь
    växtätare = herbivore = herbívoro = травоядное
    köttätare = carnivore = carnívoro = хищник
    arv = heredity = hereditariedade = наследственность
    foster = foetus = feto = плод
    vävnad = tissue = tecido = ткань
  `);

  cat('rp3-med', 'Medicin och sjukdomar', '🩺', `
    sjukdom = disease = doença = болезнь
    infektion = infection = infeção/infecção = инфекция
    inflammation = inflammation = inflamação = воспаление
    feber = fever = febre = лихорадка
    hosta = cough = tosse = кашель
    förkylning = cold = constipação/resfriado = простуда
    influensa = flu = gripe = грипп
    vaccin = vaccine = vacina = вакцина
    antibiotika = antibiotics = antibióticos = антибиотики
    diagnos = diagnosis = diagnóstico = диагноз
    symptom = symptom = sintoma = симптом
    behandling = treatment = tratamento = лечение
    operation = surgery = cirurgia = операция
    recept = prescription = receita médica = рецепт
    allergi = allergy = alergia = аллергия
    diabetes = diabetes = diabetes = диабет
    cancer = cancer = cancro/câncer = рак
    blodtryck = blood pressure = tensão arterial/pressão arterial = кровяное давление
    puls = pulse = pulso = пульс
    smitta = contagion = contágio = заражение
    epidemi = epidemic = epidemia = эпидемия
    återhämtning = recovery = recuperação = выздоровление
  `);

  cat('rp3-data', 'Datorer och programmering', '💻', `
    dator = computer = computador = компьютер
    program = program = programa = программа
    programmering = programming = programação = программирование
    kod = code = código = код
    algoritm = algorithm = algoritmo = алгоритм
    variabel = variable = variável = переменная
    funktion = function = função = функция
    slinga = loop = ciclo/laço = цикл
    villkor = condition = condição = условие
    fel = bug = erro = ошибка
    felsökning = debugging = depuração = отладка
    databas = database = base de dados/banco de dados = база данных
    minne = memory = memória = память
    processor = processor = processador = процессор
    hårddisk = hard drive = disco rígido = жёсткий диск
    operativsystem = operating system = sistema operativo/sistema operacional = операционная система
    fil = file = ficheiro/arquivo = файл
    mapp = folder = pasta = папка
    skärm = screen = ecrã/tela = экран
    tangentbord = keyboard = teclado = клавиатура
    mus = mouse = rato/mouse = мышь
    skrivare = printer = impressora = принтер
  `);

  cat('rp3-net', 'Internet och AI', '🌐', `
    internet = internet = internet = интернет
    webbplats = website = sítio web/site = веб-сайт
    webbläsare = browser = navegador = браузер
    länk = link = ligação/link = ссылка
    lösenord = password = palavra-passe/senha = пароль
    användarnamn = username = nome de utilizador/nome de usuário = имя пользователя
    e-post = email = correio eletrónico/e-mail = электронная почта
    nätverk = network = rede = сеть
    server = server = servidor = сервер
    moln = cloud = nuvem = облако
    sökmotor = search engine = motor de busca/mecanismo de busca = поисковая система
    ladda ner = to download = descarregar/baixar = скачивать/скачать
    ladda upp = to upload = carregar/enviar = загружать/загрузить
    uppdatering = update = atualização = обновление
    säkerhet = security = segurança = безопасность
    virusskydd = antivirus = antivírus = антивирус
    hackare = hacker = pirata informático/hacker = хакер
    sociala medier = social media = redes sociais = социальные сети
    artificiell intelligens = artificial intelligence = inteligência artificial = искусственный интеллект
    maskininlärning = machine learning = aprendizagem automática/aprendizado de máquina = машинное обучение
    chattbot = chatbot = chatbot = чат-бот
    språkmodell = language model = modelo de linguagem = языковая модель
  `);

  cat('rp3-elek', 'Elektronik och prylar', '🔌', `
    batteri = battery = bateria/pilha = батарея
    laddare = charger = carregador = зарядное устройство
    sladd = cord = cabo/fio = шнур
    kontakt = socket = tomada = розетка
    strömbrytare = switch = interruptor = выключатель
    ström = electric current = corrente elétrica = электрический ток
    spänning = voltage = tensão = напряжение
    krets = circuit = circuito = цепь
    glödlampa = light bulb = lâmpada = лампочка
    sensor = sensor = sensor = датчик
    mikrofon = microphone = microfone = микрофон
    högtalare = speaker = altifalante/alto-falante = динамик
    hörlurar = headphones = auscultadores/fones de ouvido = наушники
    kamera = camera = câmara/câmera = камера
    fjärrkontroll = remote control = telecomando/controle remoto = пульт
    surfplatta = tablet = tablet = планшет
    smartklocka = smartwatch = relógio inteligente/smartwatch = умные часы
    drönare = drone = drone = дрон
    antenn = antenna = antena = антенна
    skrivbordslampa = desk lamp = candeeiro de secretária/luminária = настольная лампа
    mikrovågsugn = microwave oven = micro-ondas = микроволновая печь
    dammsugare = vacuum cleaner = aspirador = пылесос
  `);

  cat('rp3-miljo', 'Energi och miljö', '🌱', `
    energikälla = energy source = fonte de energia = источник энергии
    vindkraft = wind power = energia eólica = ветроэнергетика
    solenergi = solar energy = energia solar = солнечная энергия
    vattenkraft = hydropower = energia hidroelétrica = гидроэнергетика
    kärnkraft = nuclear power = energia nuclear = атомная энергетика
    fossilt bränsle = fossil fuel = combustível fóssil = ископаемое топливо
    olja = oil = petróleo = нефть
    kolkraft = coal power = energia a carvão = угольная энергетика
    förnybar = renewable = renovável = возобновляемый
    utsläpp = emission = emissão = выброс
    växthuseffekt = greenhouse effect = efeito de estufa = парниковый эффект
    klimatförändring = climate change = alterações climáticas/mudança climática = изменение климата
    global uppvärmning = global warming = aquecimento global = глобальное потепление
    förorening = pollution = poluição = загрязнение
    återvinning = recycling = reciclagem = переработка
    avfall = waste = resíduos/lixo = отходы
    biologisk mångfald = biodiversity = biodiversidade = биоразнообразие
    naturskydd = nature conservation = conservação da natureza = охрана природы
    hållbarhet = sustainability = sustentabilidade = устойчивость
    skogsavverkning = deforestation = desflorestação/desmatamento = вырубка леса
    elbil = electric car = carro elétrico = электромобиль
    energibesparing = energy saving = poupança de energia/economia de energia = энергосбережение
  `);

  cat('rp3-trafik', 'Trafik och vägar', '🚦', `
    väg = road = estrada = дорога
    motorväg = motorway = autoestrada/rodovia = автомагистраль
    korsning = junction = cruzamento = перекрёсток
    rondell = roundabout = rotunda = круговое движение
    trafikljus = traffic light = semáforo = светофор
    övergångsställe = pedestrian crossing = passadeira/faixa de pedestres = пешеходный переход
    körfält = lane = faixa de rodagem/faixa = полоса движения
    vägskylt = road sign = sinal de trânsito/placa de trânsito = дорожный знак
    hastighetsbegränsning = speed limit = limite de velocidade = ограничение скорости
    trafikstockning = traffic jam = engarrafamento = пробка
    bilist = motorist = automobilista/motorista = автомобилист
    fotgängare = pedestrian = peão/pedestre = пешеход
    cyklist = cyclist = ciclista = велосипедист
    körkort = driving licence = carta de condução/carteira de motorista = водительские права
    parkering = parking = estacionamento = парковка
    bötesbelopp = fine = multa = штраф
    olycka = accident = acidente = авария
    bensinstation = petrol station = posto de abastecimento/posto de gasolina = заправка
    broavgift = toll = portagem/pedágio = плата за проезд
    omkörning = overtaking = ultrapassagem = обгон
    cykelbana = cycle path = ciclovia = велодорожка
    avfart = exit = saída = съезд
  `);

  cat('rp3-ekonomi', 'Ekonomiska begrepp', '📈', `
    inflation = inflation = inflação = инфляция
    ränta = interest rate = taxa de juro/taxa de juros = процентная ставка
    skatt = tax = imposto = налог
    moms = VAT = IVA = НДС
    inkomstskatt = income tax = imposto sobre o rendimento/imposto de renda = подоходный налог
    ekonomi = economy = economia = экономика
    tillväxt = growth = crescimento = рост
    lågkonjunktur = recession = recessão = рецессия
    arbetslöshet = unemployment = desemprego = безработица
    budget = budget = orçamento = бюджет
    underskott = deficit = défice/déficit = дефицит
    överskott = surplus = excedente/superávit = профицит
    statsskuld = national debt = dívida pública = государственный долг
    centralbank = central bank = banco central = центральный банк
    valuta = currency = moeda = валюта
    växelkurs = exchange rate = taxa de câmbio = обменный курс
    aktie = share = ação = акция
    utdelning = dividend = dividendo = дивиденд
    lån = loan = empréstimo = кредит
    sparande = savings = poupança = сбережения
    konkurs = bankruptcy = falência = банкротство
    efterfrågan = demand = procura/demanda = спрос
    utbud = supply = oferta = предложение
  `);
})();
//
