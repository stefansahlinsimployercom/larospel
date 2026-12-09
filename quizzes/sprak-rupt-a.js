// Ca 330 nya ord på svenska, engelska, portugisiska och ryska – vardagsämnen.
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

  cat('rp1-verb', 'Viktiga vardagsverb', '🏃', `
    vara = to be = ser/estar = быть
    ha = to have = ter = иметь
    göra = to do = fazer = делать/сделать
    gå = to walk = andar = ходить/идти
    komma = to come = vir = приходить/прийти
    se = to see = ver = видеть/увидеть
    höra = to hear = ouvir = слышать/услышать
    säga = to say = dizer = говорить/сказать
    tala = to speak = falar = разговаривать/поговорить
    veta = to know = saber = знать
    förstå = to understand = compreender/entender = понимать/понять
    vilja = to want = querer = хотеть/захотеть
    kunna = to be able = poder = мочь/смочь
    ge = to give = dar = давать/дать
    ta = to take = pegar = брать/взять
    sätta = to put = pôr/colocar = класть/положить
    hitta = to find = encontrar = находить/найти
    leta = to look for = procurar = искать
    tänka = to think = pensar = думать/подумать
    tycka = to think (opinion) = achar = считать/счесть
    tro = to believe = acreditar = верить/поверить
    älska = to love = amar = любить/полюбить
    behöva = to need = precisar = нуждаться
    använda = to use = usar = использовать
    arbeta = to work = trabalhar = работать
    leva = to live = viver = жить
    bo = to reside = morar = проживать
    äta = to eat = comer = есть/съесть
    dricka = to drink = beber = пить/выпить
    sova = to sleep = dormir = спать
    köpa = to buy = comprar = покупать/купить
    sälja = to sell = vender = продавать/продать
    betala = to pay = pagar = платить/заплатить
    öppna = to open = abrir = открывать/открыть
    stänga = to close = fechar = закрывать/закрыть
    börja = to begin = começar = начинать/начать
    sluta = to stop = parar = прекращать/прекратить
    vänta = to wait = esperar = ждать/подождать
    fråga = to ask = perguntar = спрашивать/спросить
    svara = to answer = responder = отвечать/ответить
    läsa = to read = ler = читать/прочитать
    skriva = to write = escrever = писать/написать
    lära sig = to learn = aprender = учиться/научиться
    glömma = to forget = esquecer = забывать/забыть
    minnas = to remember = lembrar-se = помнить/вспомнить
    hjälpa = to help = ajudar = помогать/помочь
    visa = to show = mostrar = показывать/показать
    träffa = to meet = encontrar-se com = встречать/встретить
    ringa = to call = telefonar/ligar = звонить/позвонить
    tvätta = to wash = lavar = мыть/помыть
    laga mat = to cook = cozinhar = готовить/приготовить
    resa = to travel = viajar = путешествовать
  `);

  cat('rp1-adj', 'Adjektiv och motsatser', '↔️', `
    stor = big = grande = большой
    liten = small = pequeno = маленький
    lång = long = comprido = длинный
    kort = short = curto = короткий
    hög = high = alto = высокий
    låg = low = baixo = низкий
    bred = wide = largo = широкий
    smal = narrow = estreito = узкий
    tung = heavy = pesado = тяжёлый
    lätt = light = leve = лёгкий
    snabb = fast = rápido = быстрый
    långsam = slow = lento = медленный
    ny = new = novo = новый
    gammal = old = velho = старый
    ung = young = jovem = молодой
    het = hot = quente = горячий
    kall = cold = frio = холодный
    varm = warm = morno = тёплый
    ren = clean = limpo = чистый
    smutsig = dirty = sujo = грязный
    full = full = cheio = полный
    tom = empty = vazio = пустой
    hård = hard = duro = твёрдый
    mjuk = soft = macio = мягкий
    dyr = expensive = caro = дорогой
    billig = cheap = barato = дешёвый
    lätt att göra = easy = fácil = лёгкий
    svår = difficult = difícil = сложный
    rik = rich = rico = богатый
    fattig = poor = pobre = бедный
    stark = strong = forte = сильный
    svag = weak = fraco = слабый
    rolig = fun = divertido = весёлый
    tråkig = boring = aborrecido/chato = скучный
    glad = happy = feliz = счастливый
    ledsen = sad = triste = грустный
    sann = true = verdadeiro = верный
    falsk = false = falso = ложный
    mörk = dark = escuro = тёмный
    ljus = bright = claro = светлый
    tyst = quiet = silencioso = тихий
    högljudd = loud = barulhento = шумный
  `);

  cat('rp1-tid', 'Tid och datum', '📅', `
    sekund = second = segundo = секунда
    minut = minute = minuto = минута
    timme = hour = hora = час
    dygn = day and night = dia = сутки
    vecka = week = semana = неделя
    månad = month = mês = месяц
    år = year = ano = год
    århundrade = century = século = век
    årtionde = decade = década = десятилетие
    morgon = morning = manhã = утро
    förmiddag = late morning = fim da manhã = полдень
    eftermiddag = afternoon = tarde = день
    kväll = evening = noite = вечер
    midnatt = midnight = meia-noite = полночь
    middag (tid) = noon = meio-dia = обед
    gryning = dawn = madrugada = рассвет
    skymning = dusk = crepúsculo = сумерки
    måndag = Monday = segunda-feira = понедельник
    tisdag = Tuesday = terça-feira = вторник
    onsdag = Wednesday = quarta-feira = среда
    torsdag = Thursday = quinta-feira = четверг
    fredag = Friday = sexta-feira = пятница
    lördag = Saturday = sábado = суббота
    söndag = Sunday = domingo = воскресенье
    januari = January = janeiro = январь
    februari = February = fevereiro = февраль
    mars = March = março = март
    april = April = abril = апрель
    maj = May = maio = май
    juni = June = junho = июнь
    juli = July = julho = июль
    augusti = August = agosto = август
    september = September = setembro = сентябрь
    oktober = October = outubro = октябрь
    november = November = novembro = ноябрь
    december = December = dezembro = декабрь
    vår = spring = primavera = весна
    sommar = summer = verão = лето
    höst = autumn = outono = осень
    vinter = winter = inverno = зима
    datum = date = data = дата
    kalender = calendar = calendário = календарь
    helg = weekend = fim de semana = выходные
    födelsedag = birthday = aniversário = день рождения
  `);

  cat('rp1-slakt', 'Familj och släkt', '👪', `
    familj = family = família = семья
    föräldrar = parents = pais = родители
    mamma = mum = mãe = мама
    pappa = dad = pai = папа
    barn = child = criança = ребёнок
    son = son = filho = сын
    dotter = daughter = filha = дочь
    bror = brother = irmão = брат
    syster = sister = irmã = сестра
    syskon = siblings = irmãos = братья и сёстры
    farmor = paternal grandmother = avó paterna = бабушка
    farfar = paternal grandfather = avô paterno = дедушка
    barnbarn = grandchild = neto = внук
    farbror = paternal uncle = tio = дядя
    faster = paternal aunt = tia = тётя
    kusin = cousin = primo = двоюродный брат
    brorson = nephew = sobrinho = племянник
    systerdotter = niece = sobrinha = племянница
    make = husband = marido = муж
    fru = wife = mulher/esposa = жена
    svärmor = mother-in-law = sogra = свекровь
    svärfar = father-in-law = sogro = свёкор
    svåger = brother-in-law = cunhado = шурин
    styvmor = stepmother = madrasta = мачеха
    styvfar = stepfather = padrasto = отчим
    tvilling = twin = gémeo/gêmeo = близнец
    släkting = relative = parente = родственник
    fästman = fiancé = noivo = жених
    brud = bride = noiva = невеста
    änka = widow = viúva = вдова
    gudfar = godfather = padrinho = крёстный отец
    förfäder = ancestors = antepassados = предки
    släktträd = family tree = árvore genealógica = родословное древо
    ensamstående = single parent = monoparental = одинокий родитель
    adoption = adoption = adoção = усыновление
  `);

  cat('rp1-lakare', 'Hos läkaren', '🩺', `
    läkare = doctor = médico = врач
    sjuksköterska = nurse = enfermeiro = медсестра
    patient = patient = paciente = пациент
    vårdcentral = health centre = centro de saúde = поликлиника
    recept = prescription = receita = рецепт
    medicin = medicine = medicamento = лекарство
    tablett = tablet = comprimido = таблетка
    salva = ointment = pomada = мазь
    spruta = injection = injeção = укол
    symptom = symptom = sintoma = симптом
    feber = fever = febre = температура
    hosta = to cough = tossir = кашлять
    snuva = runny nose = nariz entupido/coriza = насморк
    ont i halsen = sore throat = dor de garganta = боль в горле
    huvudvärk = headache = dor de cabeça = головная боль
    magont = stomach ache = dor de barriga = боль в животе
    yrsel = dizziness = tontura = головокружение
    illamående = nausea = náusea = тошнота
    allergi = allergy = alergia = аллергия
    förkylning = cold = constipação/resfriado = простуда
    influensa = flu = gripe = грипп
    blodtryck = blood pressure = tensão arterial/pressão arterial = давление
    provtagning = sample taking = análise = анализ
    röntgen = X-ray = radiografia/raio-X = рентген
    operation = surgery = operação/cirurgia = операция
    gips = cast = gesso = гипс
    akuten = emergency room = urgência/pronto-socorro = скорая помощь
    ambulans = ambulance = ambulância = машина скорой помощи
    apotek = pharmacy = farmácia = аптека
    försäkring = insurance = seguro = страховка
    tandläkare = dentist = dentista = стоматолог
    sjukskriva = to sign off sick = dar baixa = выдать больничный
    bli frisk = to recover = recuperar = выздороветь
  `);

  cat('rp1-shopping', 'Shopping och pengar', '🛍️', `
    affär = shop = loja = магазин
    butik = boutique = boutique = бутик
    snabbköp = grocery store = supermercado = продуктовый магазин
    marknad = market = mercado = рынок
    köpcentrum = shopping mall = centro comercial/shopping = торговый центр
    kassa = checkout = caixa = касса
    kassör = cashier = caixa (pessoa) = кассир
    kund = customer = cliente = покупатель
    säljare = salesperson = vendedor = продавец
    pris = price = preço = цена
    rabatt = discount = desconto = скидка
    rea = sale = saldos/liquidação = распродажа
    kontanter = cash = dinheiro vivo = наличные
    växel = change = troco = сдача
    mynt = coin = moeda = монета
    sedel = banknote = nota = банкнота
    plånbok = wallet = carteira = кошелёк
    påse = bag = saco/sacola = пакет
    varukorg = shopping basket = cesto = корзина
    provrum = fitting room = gabinete de provas/provador = примерочная
    storlek = size = tamanho = размер
    garanti = warranty = garantia = гарантия
    byta = to exchange = trocar = обменивать/обменять
    returnera = to return = devolver = возвращать/вернуть
    spara pengar = to save money = poupar = экономить/сэкономить
    låna = to borrow = pedir emprestado = занимать/занять
    skuld = debt = dívida = долг
    skatt = tax = imposto = налог
    valuta = currency = moeda (divisa) = валюта
    växelkurs = exchange rate = taxa de câmbio = обменный курс
    presentkort = gift card = vale-presente = подарочная карта
    ha råd = to afford = ter dinheiro para = позволить себе
  `);

  cat('rp1-restaurang', 'Restaurang och beställning', '🍽️', `
    restaurang = restaurant = restaurante = ресторан
    kafé = café = café = кафе
    servitör = waiter = empregado de mesa/garçom = официант
    meny = menu = ementa/cardápio = меню
    bord = table (restaurant) = mesa = столик
    boka bord = to book a table = reservar mesa = забронировать столик
    beställa = to order = pedir = заказывать/заказать
    förrätt = starter = entrada = закуска
    huvudrätt = main course = prato principal = основное блюдо
    efterrätt = dessert = sobremesa = десерт
    dagens rätt = dish of the day = prato do dia = блюдо дня
    dryck = drink = bebida = напиток
    vegetarisk = vegetarian = vegetariano = вегетарианский
    glutenfri = gluten-free = sem glúten = безглютеновый
    nota = bill = conta = счёт
    dricks = tip = gorjeta = чаевые
    kniv = knife = faca = нож
    gaffel = fork = garfo = вилка
    sked = spoon = colher = ложка
    tallrik = plate = prato = тарелка
    glas = glass = copo = стакан
    servett = napkin = guardanapo = салфетка
    pinne = chopstick = pauzinho = палочка
    smaklig måltid = enjoy your meal = bom apetite = приятного аппетита
    hungrig = hungry = com fome = голодный
    mätt = full (satisfied) = satisfeito = сытый
    törstig = thirsty = com sede = жаждущий
    välsmakande = tasty = saboroso = вкусный
    stekt = fried = frito = жареный
    kokt = boiled = cozido = варёный
    grillad = grilled = grelhado = жареный на гриле
    nyttig = healthy = saudável = полезный
  `);

  cat('rp1-vader', 'Väder och natur', '🌦️', `
    väder = weather = tempo = погода
    sol = sun = sol = солнце
    regn = rain = chuva = дождь
    snö = snow = neve = снег
    vind = wind = vento = ветер
    moln = cloud = nuvem = облако
    dimma = fog = nevoeiro/neblina = туман
    åska = thunder = trovão = гром
    blixt = lightning = relâmpago = молния
    storm = storm = tempestade = буря
    hagel = hail = granizo = град
    is = ice = gelo = лёд
    frost = frost = geada = мороз
    temperatur = temperature = temperatura = температура
    grad = degree = grau = градус
    regnbåge = rainbow = arco-íris = радуга
    översvämning = flood = inundação = наводнение
    torka = drought = seca = засуха
    klimat = climate = clima = климат
    skog = forest = floresta = лес
    berg = mountain = montanha = гора
    dal = valley = vale = долина
    flod = river = rio = река
    sjö = lake = lago = озеро
    hav = sea = mar = море
    strand = beach = praia = пляж
    ö = island = ilha = остров
    öken = desert = deserto = пустыня
    äng = meadow = prado = луг
    träd = tree = árvore = дерево
    blomma = flower = flor = цветок
    gräs = grass = relva/grama = трава
    sten = stone = pedra = камень
    jord = soil = terra = земля
  `);

  cat('rp1-stad', 'Stad och vägbeskrivning', '🧭', `
    stad = city = cidade = город
    gata = street = rua = улица
    torg = square = praça = площадь
    kvarter = block = quarteirão = квартал
    hörn = corner = esquina = угол
    korsning = crossing = cruzamento = перекрёсток
    trafikljus = traffic light = semáforo = светофор
    övergångsställe = pedestrian crossing = passadeira/faixa de pedestres = пешеходный переход
    trottoar = pavement = passeio/calçada = тротуар
    bro = bridge = ponte = мост
    tunnel = tunnel = túnel = тоннель
    park = park = parque = парк
    kyrka = church = igreja = церковь
    museum = museum = museu = музей
    bibliotek = library = biblioteca = библиотека
    sjukhus = hospital = hospital = больница
    polisstation = police station = esquadra/delegacia = отделение полиции
    karta = map = mapa = карта
    adress = address = morada/endereço = адрес
    rakt fram = straight ahead = em frente = прямо
    till vänster = to the left = à esquerda = налево
    till höger = to the right = à direita = направо
    runt hörnet = around the corner = ao virar da esquina = за углом
    nära = near = perto = близко
    långt borta = far away = longe = далеко
    mittemot = opposite = em frente de = напротив
    bredvid = next to = ao lado de = рядом
    bakom = behind = atrás de = за
    framför = in front of = à frente de = перед
    vilsegången = lost = perdido = потерянный
    sväng = turn = curva/virada = поворот
    centrum = city centre = centro = центр
    förort = suburb = subúrbio = пригород
  `);

  cat('rp1-resa', 'Transport och resa', '🧳', `
    resa = trip = viagem = поездка
    bagage = luggage = bagagem = багаж
    resväska = suitcase = mala = чемодан
    ryggsäck = backpack = mochila = рюкзак
    pass = passport = passaporte = паспорт
    visum = visa = visto = виза
    biljett = ticket = bilhete/passagem = билет
    tåg = train = comboio/trem = поезд
    buss = bus = autocarro/ônibus = автобус
    spårvagn = tram = elétrico/bonde = трамвай
    tunnelbana = underground = metro/metrô = метро
    taxi = taxi = táxi = такси
    flygplan = aeroplane = avião = самолёт
    flygplats = airport = aeroporto = аэропорт
    flygning = flight = voo = рейс
    avgång = departure = partida = отправление
    ankomst = arrival = chegada = прибытие
    förseningen = delay = atraso = задержка
    perrong = platform = cais/plataforma = платформа
    station = station = estação = станция
    hållplats = stop = paragem/ponto de ônibus = остановка
    hamn = port = porto = порт
    färja = ferry = ferry/balsa = паром
    båt = boat = barco = лодка
    cykel = bicycle = bicicleta = велосипед
    hyrbil = rental car = carro de aluguer/carro alugado = прокатная машина
    körkort = driving licence = carta de condução/carteira de motorista = водительские права
    bensin = petrol = gasolina = бензин
    motorväg = motorway = autoestrada/rodovia = автомагистраль
    hotell = hotel = hotel = гостиница
    hotellrum = hotel room = quarto = номер
    turist = tourist = turista = турист
    sevärdhet = sight = ponto de interesse/atração = достопримечательность
    reseguide = guidebook = guia de viagem = путеводитель
  `);

  cat('rp1-jobb', 'Jobb och kontor', '💼', `
    anställd = employee = empregado/funcionário = сотрудник
    arbetsgivare = employer = empregador = работодатель
    arbetsplats = workplace = local de trabalho = рабочее место
    företag = company = empresa = компания
    direktör = director = diretor = директор
    vd = CEO = diretor-geral/CEO = генеральный директор
    avdelning = department = departamento = отдел
    sammanträde = meeting = reunião = заседание
    uppgift = task = tarefa = задача
    projekt = project = projeto = проект
    rapport = report = relatório = отчёт
    avtal = contract = contrato = договор
    anställningsintervju = job interview = entrevista de emprego = собеседование
    ansökan = application = candidatura = заявление
    meritförteckning = CV = currículo = резюме
    arbetslös = unemployed = desempregado = безработный
    semester = holiday = férias = отпуск
    pension = pension = reforma/aposentadoria = пенсия
    övertid = overtime = horas extra = сверхурочные
    deadline = deadline = prazo = крайний срок
    skrivare = printer = impressora = принтер
    mapp = folder = pasta = папка
    e-post = email = correio eletrónico/e-mail = электронная почта
    bilaga = attachment = anexo = вложение
    lösenord = password = palavra-passe/senha = пароль
    kundtjänst = customer service = apoio ao cliente/atendimento = служба поддержки
    praktikant = intern = estagiário = стажёр
    befordran = promotion = promoção = повышение
    uppsägning = notice = demissão = увольнение
    arbetstid = working hours = horário de trabalho = рабочее время
  `);

  cat('rp1-skola', 'Skola och studier', '🎓', `
    skola = school = escola = школа
    klass = class = turma = класс
    klassrum = classroom = sala de aula = класс (комната)
    lektion = lesson = aula = урок
    rast = break = intervalo = перемена
    läxa = homework = trabalho de casa/lição de casa = домашнее задание
    prov = test = teste = контрольная работа
    examen = exam = exame = экзамен
    betyg = grade = nota (escolar) = оценка
    ämne = subject = disciplina = предмет
    schema = timetable = horário = расписание
    tavla = blackboard = quadro = доска
    skrivbok = notebook = caderno = тетрадь
    radergummi = rubber = borracha = ластик
    linjal = ruler = régua = линейка
    skolväska = school bag = mochila escolar = портфель
    skolbok = textbook = manual escolar/livro didático = учебник
    rektor = headteacher = diretor da escola = директор школы
    universitet = university = universidade = университет
    högskola = college = instituto superior/faculdade = институт
    student = student = estudante = студент
    föreläsning = lecture = palestra/aula magna = лекция
    kurs = course = curso = курс
    uppsats = essay = redação/ensaio = сочинение
    avhandling = thesis = tese = диссертация
    stipendium = scholarship = bolsa = стипендия
    diplom = diploma = diploma = диплом
    gymnasium = upper secondary school = ensino secundário = старшая школа
    förskola = preschool = pré-escola/jardim de infância = детский сад
    studera = to study = estudar = изучать/изучить
    plugga = to cram = marrar/estudar muito = зубрить/вызубрить
    underkänd = failed = reprovado = не сдавший
  `);

  cat('rp1-hem', 'Hem och möbler', '🛋️', `
    hem = home = lar = дом (домашний очаг)
    lägenhet = flat = apartamento = квартира
    hus = house = casa = дом
    rum = room = divisão/quarto = комната
    vardagsrum = living room = sala de estar = гостиная
    sovrum = bedroom = quarto de dormir = спальня
    kök = kitchen = cozinha = кухня
    badrum = bathroom = casa de banho/banheiro = ванная
    toalett = toilet = sanita/vaso sanitário = туалет
    hall = hall = vestíbulo/hall = прихожая
    balkong = balcony = varanda = балкон
    trädgård = garden = jardim = сад
    källare = basement = cave/porão = подвал
    vind = attic = sótão = чердак
    trappa = stairs = escadas = лестница
    dörr = door = porta = дверь
    fönster = window = janela = окно
    tak = ceiling = teto = потолок
    golv = floor = chão = пол
    vägg = wall = parede = стена
    soffa = sofa = sofá = диван
    fåtölj = armchair = poltrona = кресло
    stol = chair = cadeira = стул
    skrivbord = desk = secretária/escrivaninha = письменный стол
    bokhylla = bookshelf = estante = книжная полка
    garderob = wardrobe = guarda-fatos/guarda-roupa = шкаф
    säng = bed = cama = кровать
    madrass = mattress = colchão = матрас
    kudde = pillow = almofada = подушка
    täcke = duvet = edredão/edredom = одеяло
    matta = rug = tapete = ковёр
    gardin = curtain = cortina = штора
    spegel = mirror = espelho = зеркало
    lampa = lamp = candeeiro/luminária = лампа
    kylskåp = fridge = frigorífico/geladeira = холодильник
    spis = cooker = fogão = плита
    diskmaskin = dishwasher = máquina de lavar loiça/lava-louças = посудомоечная машина
    tvättmaskin = washing machine = máquina de lavar roupa = стиральная машина
    hyra = rent = renda/aluguel = аренда
    granne = neighbour = vizinho = сосед
  `);

  cat('rp1-klader', 'Kläder', '👗', `
    kläder = clothes = roupa = одежда
    tröja = jumper = camisola/suéter = свитер
    skjorta = shirt = camisa = рубашка
    t-shirt = T-shirt = t-shirt/camiseta = футболка
    blus = blouse = blusa = блузка
    byxor = trousers = calças = брюки
    jeans = jeans = jeans = джинсы
    shorts = shorts = calções/bermuda = шорты
    kjol = skirt = saia = юбка
    klänning = dress = vestido = платье
    kostym = suit = fato/terno = костюм
    slips = tie = gravata = галстук
    jacka = jacket = casaco/jaqueta = куртка
    kappa = coat = sobretudo/casaco comprido = пальто
    regnjacka = raincoat = gabardina/capa de chuva = плащ
    mössa = hat (woolly) = gorro = шапка
    halsduk = scarf = cachecol = шарф
    handskar = gloves = luvas = перчатки
    vantar = mittens = luvas sem dedos = варежки
    strumpor = socks = peúgas/meias = носки
    underkläder = underwear = roupa interior = нижнее бельё
    skor = shoes = sapatos = туфли
    stövlar = boots = botas = сапоги
    sandaler = sandals = sandálias = сандалии
    gympaskor = trainers = ténis/tênis = кроссовки
    bälte = belt = cinto = ремень
    väska = handbag = mala de mão/bolsa = сумка
    paraply = umbrella = guarda-chuva = зонт
    ficka = pocket = bolso = карман
    knapp = button = botão = пуговица
    dragkedja = zip = fecho de correr/zíper = молния (застёжка)
    ärm = sleeve = manga = рукав
    krage = collar = gola = воротник
    pyjamas = pyjamas = pijama = пижама
    badkläder = swimwear = fato de banho/roupa de banho = купальник
    glasögon = glasses = óculos = очки
    smycke = jewellery = joia/jóia = украшение
    ring = ring = anel = кольцо
    örhänge = earring = brinco = серьга
  `);

  cat('rp1-kropp', 'Kroppen', '🫀', `
    kropp = body = corpo = тело
    huvud = head = cabeça = голова
    ansikte = face = cara/rosto = лицо
    hår = hair = cabelo = волосы
    panna = forehead = testa = лоб
    öga = eye = olho = глаз
    öra = ear = orelha = ухо
    näsa = nose = nariz = нос
    mun = mouth = boca = рот
    tand = tooth = dente = зуб
    tunga = tongue = língua = язык
    läpp = lip = lábio = губа
    haka = chin = queixo = подбородок
    kind = cheek = bochecha = щека
    hals = neck = pescoço = шея
    axel = shoulder = ombro = плечо
    arm = arm = braço = рука
    armbåge = elbow = cotovelo = локоть
    hand = hand = mão = кисть
    finger = finger = dedo = палец
    nagel = nail = unha = ноготь
    bröst = chest = peito = грудь
    rygg = back = costas = спина
    mage = stomach = barriga = живот
    höft = hip = anca/quadril = бедро
    ben = leg = perna = нога
    knä = knee = joelho = колено
    fot = foot = pé = ступня
    häl = heel = calcanhar = пятка
    tå = toe = dedo do pé = палец ноги
    hud = skin = pele = кожа
    ben (skelett) = bone = osso = кость
    muskel = muscle = músculo = мышца
    hjärta = heart = coração = сердце
    lunga = lung = pulmão = лёгкое
    lever = liver = fígado = печень
    blod = blood = sangue = кровь
    hjärna = brain = cérebro = мозг
    ögonbryn = eyebrow = sobrancelha = бровь
    skägg = beard = barba = борода
  `);

  cat('rp1-kanslor', 'Känslor och personlighet', '😊', `
    känsla = feeling = sentimento = чувство
    glädje = joy = alegria = радость
    sorg = sorrow = tristeza = печаль
    ilska = anger = raiva = гнев
    rädsla = fear = medo = страх
    överraskning = surprise = surpresa = удивление
    avund = envy = inveja = зависть
    stolthet = pride = orgulho = гордость
    skam = shame = vergonha = стыд
    kärlek = love = amor = любовь
    hat = hatred = ódio = ненависть
    hopp = hope = esperança = надежда
    oro = worry = preocupação = беспокойство
    ensamhet = loneliness = solidão = одиночество
    nyfikenhet = curiosity = curiosidade = любопытство
    trött = tired = cansado = усталый
    arg = angry = zangado/bravo = сердитый
    rädd = afraid = assustado = испуганный
    nervös = nervous = nervoso = нервный
    förvånad = surprised = surpreendido = удивлённый
    besviken = disappointed = desiludido/decepcionado = разочарованный
    avundsjuk = jealous = ciumento = ревнивый
    snäll = kind = simpático/gentil = добрый
    elak = mean = mau = злой
    modig = brave = corajoso = смелый
    blyg = shy = tímido = застенчивый
    envis = stubborn = teimoso = упрямый
    ärlig = honest = honesto = честный
    generös = generous = generoso = щедрый
    snål = stingy = forreta/mesquinho = скупой
    lat = lazy = preguiçoso = ленивый
    flitig = diligent = diligente/aplicado = трудолюбивый
    klok = wise = sábio = мудрый
    dum = stupid = estúpido/burro = глупый
    artig = polite = educado = вежливый
    otålig = impatient = impaciente = нетерпеливый
    lugn = calm = calmo = спокойный
    självsäker = confident = confiante = уверенный
    tålmodig = patient = paciente (calmo) = терпеливый
    pratsam = talkative = faladora/falador = разговорчивый
  `);
})();
