// Ca 150 nya ord på svenska, engelska, portugisiska och ryska – resor, vård, skola, arbete, samhälle och geografi.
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

  cat('rp6-restaurang', 'Restaurang och hotell i detalj', '🍽️', `
    förrätt = starter = entrada = закуска
    varmrätt = main course = prato principal = горячее блюдо
    efterrätt = dessert = sobremesa = десерт
    dagens rätt = dish of the day = prato do dia = блюдо дня
    vinlista = wine list = carta de vinhos = винная карта
    dricks = tip = gorjeta = чаевые
    bordsbokning = table reservation = reserva de mesa = бронь столика
    servitris = waitress = empregada de mesa/garçonete = официантка
    uteservering = outdoor seating = esplanada/área externa = летняя веранда
    tillbehör = side dish = acompanhamento = гарнир
    allergiker = allergy sufferer = alérgico = аллергик
    nota = bill = conta = счёт
    hotellrum = hotel room = quarto de hotel = номер в отеле
    dubbelrum = double room = quarto duplo = двухместный номер
    enkelrum = single room = quarto individual = одноместный номер
    receptionist = receptionist = rececionista/recepcionista = администратор
    frukostbuffé = breakfast buffet = buffet de pequeno-almoço/buffet de café da manhã = шведский стол
    utcheckning = check-out = saída = выезд
    nyckelkort = key card = cartão-chave = ключ-карта
    minibar = minibar = minibar = минибар
    vandrarhem = hostel = hostel/albergue = хостел
    pensionat = guesthouse = pensão = пансион
    lunchmeny = lunch menu = menu de almoço = бизнес-ланч
    husets vin = house wine = vinho da casa = домашнее вино
    smakprov = tasting sample = prova = дегустационный образец
    matsedel = bill of fare = ementa/cardápio = меню блюд
    barnstol = high chair = cadeira de bebé/cadeirinha de bebê = детский стульчик
    vegetarisk rätt = vegetarian dish = prato vegetariano = вегетарианское блюдо
    bordsgranne = neighbouring diner = vizinho de mesa = сосед по столику
    kökschef = head chef = chefe de cozinha = шеф-повар
    kvittoblock = receipt pad = bloco de recibos = книжка квитанций
    rumsnummer = room number = número do quarto = номер комнаты
    extrasäng = extra bed = cama extra = дополнительная кровать
    städning = housekeeping = limpeza = уборка номера
    hotellgäst = hotel guest = hóspede = постоялец
    bagagehållare = luggage rack = porta-bagagem = багажная полка
    bokningsnummer = booking reference = número de reserva = номер бронирования
    tidig incheckning = early check-in = check-in antecipado = ранний заезд
    campingplats = campsite = parque de campismo/camping = кемпинг
    stugby = cabin village = aldeia de cabanas = коттеджный посёлок
  `);

  cat('rp6-flyg', 'Flygplats och gränskontroll', '🛂', `
    avgångshall = departures hall = sala de partidas = зал вылета
    ankomsthall = arrivals hall = sala de chegadas = зал прилёта
    incheckningsdisk = check-in desk = balcão de check-in = стойка регистрации
    handbagage = hand luggage = bagagem de mão = ручная кладь
    övervikt = excess weight = excesso de peso = перевес
    säkerhetskontroll = security check = controlo de segurança/controle de segurança = досмотр
    gate = gate = porta de embarque = выход на посадку
    försening = delay = atraso = задержка
    inställd flygning = cancelled flight = voo cancelado = отменённый рейс
    bagageband = baggage carousel = tapete de bagagem/esteira de bagagem = багажная лента
    borttappat bagage = lost luggage = bagagem extraviada = утерянный багаж
    passkontroll = passport control = controlo de passaportes/controle de passaportes = паспортный контроль
    tulldeklaration = customs declaration = declaração aduaneira = таможенная декларация
    visum = visa = visto = виза
    uppehållstillstånd = residence permit = autorização de residência = вид на жительство
    mellanlandning = layover = escala = пересадка
    transfer = transfer = transfer = трансфер
    taxfree = duty-free = duty free/free shop = дьюти-фри
    flygbolag = airline = companhia aérea = авиакомпания
    gångbro = jet bridge = manga de embarque = телетрап
    turbulens = turbulence = turbulência = турбулентность
    flygplatsbuss = airport shuttle = autocarro do aeroporto/ônibus do aeroporto = аэропортовый автобус
    boardingkort = boarding pass = cartão de embarque = посадочный талон
    flygkapten = captain = comandante = командир экипажа
    kabinpersonal = cabin crew = tripulação de cabine = бортпроводники
    nödutgång = emergency exit = saída de emergência = аварийный выход
    flygrädsla = fear of flying = medo de voar = боязнь полётов
    tidszon = time zone = fuso horário = часовой пояс
    jetlag = jet lag = jet lag = смена часовых поясов
    start = take-off = descolagem/decolagem = взлёт
    landning = landing = aterragem/pouso = посадка
    rullbana = taxiway = pista de circulação = рулёжная дорожка
    landningsbana = runway = pista = взлётно-посадочная полоса
    flygledare = air traffic controller = controlador aéreo = авиадиспетчер
    gränsövergång = border crossing = passagem de fronteira = пограничный переход
    gränsvakt = border guard = guarda fronteiriço/guarda de fronteira = пограничник
    inresetillstånd = entry permit = autorização de entrada = разрешение на въезд
    karantän = quarantine = quarentena = карантин
    reseförsäkring = travel insurance = seguro de viagem = туристическая страховка
    reseledare = tour guide = guia turístico = гид
  `);

  cat('rp6-bil', 'Bilreparation och trafikregler', '🔧', `
    bilverkstad = car repair shop = oficina = автосервис
    besiktning = vehicle inspection = inspeção = техосмотр
    bromsbelägg = brake pads = pastilhas de travão/pastilhas de freio = тормозные колодки
    avgassystem = exhaust system = sistema de escape = выхлопная система
    kylvätska = coolant = líquido de arrefecimento/líquido de arrefecimento = охлаждающая жидкость
    startmotor = starter motor = motor de arranque = стартер
    generator = alternator = alternador = генератор
    tändstift = spark plug = vela de ignição = свеча зажигания
    oljebyte = oil change = mudança de óleo/troca de óleo = замена масла
    vindrutetorkare = windscreen wiper = limpa-para-brisas/limpador de para-brisa = дворник
    sladdbana = skid = derrapagem = занос
    punktering = puncture = furo = прокол
    bogsera = to tow = rebocar = буксировать
    parkeringsbot = parking fine = multa de estacionamento = штраф за парковку
    hastighetsbegränsning = speed limit = limite de velocidade = ограничение скорости
    väjningsplikt = duty to give way = obrigação de ceder passagem = обязанность уступить дорогу
    omkörning = overtaking = ultrapassagem = обгон
    körfält = traffic lane = faixa de rodagem/faixa = полоса движения
    rondell = roundabout = rotunda = круговое движение
    körkortsprov = driving test = exame de condução/exame de direção = экзамен на права
    nödbroms = emergency brake = travão de emergência/freio de emergência = аварийный тормоз
    växellåda = gearbox = caixa de velocidades/câmbio = коробка передач
    koppling = clutch = embraiagem/embreagem = сцепление
    fälg = rim = jante/roda = диск колеса
    däckbyte = tyre change = troca de pneus = замена шин
    dubbdäck = studded tyre = pneu com pregos = шипованная шина
    batteriladdare = battery charger = carregador de bateria = зарядное устройство
    startkablar = jump leads = cabos de ligação = провода для прикуривания
    stötdämpare = shock absorber = amortecedor = амортизатор
    kamrem = timing belt = correia de distribuição = ремень ГРМ
    kylare = radiator = radiador = радиатор
    dragkrok = tow bar = engate de reboque = фаркоп
    taklast = roof load = carga no tejadilho/bagageiro = груз на крыше
    varningstriangel = warning triangle = triângulo de sinalização = знак аварийной остановки
    reflexväst = high-visibility vest = colete refletor = светоотражающий жилет
    vägkant = roadside = berma = обочина
    gångfält = pedestrian crossing = passadeira/faixa de pedestres = пешеходный переход
    körriktningsvisare = indicator = pisca/seta = указатель поворота
    helljus = full beam = máximos = дальний свет
    blinkers = turn signal = pisca-pisca = поворотник
  `);

  cat('rp6-vard', 'Sjukhus och läkarbesök i detalj', '🏥', `
    remiss = referral = encaminhamento = направление
    journal = medical record = ficha clínica/prontuário = медицинская карта
    receptbelagd = prescription-only = sujeito a receita médica = рецептурный
    akutmottagning = emergency room = urgência/pronto-socorro = приёмный покой
    vårdcentral = health centre = centro de saúde = поликлиника
    operationssal = operating theatre = sala de operações/sala de cirurgia = операционная
    narkos = anaesthesia = anestesia = наркоз
    provtagning = sampling = colheita de amostras/coleta de amostras = взятие анализов
    röntgen = X-ray = raio-x/radiografia = рентген
    magnetröntgen = MRI scan = ressonância magnética = МРТ
    blodtryck = blood pressure = tensão arterial/pressão arterial = кровяное давление
    ordination = prescription of treatment = prescrição = назначение
    biverkning = side effect = efeito secundário/efeito colateral = побочный эффект
    sjukskrivning = sick leave certificate = baixa médica/atestado médico = больничный лист
    undersökningsrum = examination room = sala de exames = смотровой кабинет
    barnmorska = midwife = parteira/obstetra = акушерка
    specialistläkare = specialist doctor = médico especialista = врач-специалист
    återbesök = follow-up visit = consulta de seguimento/retorno = повторный приём
    gipsa = to put in a cast = engessar = накладывать гипс
    kryckor = crutches = muletas = костыли
    droppställ = IV stand = suporte de soro = стойка для капельницы
    ryggskott = lumbago = lumbago = прострел в пояснице
    stukning = sprain = entorse = растяжение
    sårtvätt = wound cleaning = limpeza de feridas = обработка раны
    stygn = stitch = ponto = шов
    tandläkarstol = dentist's chair = cadeira de dentista = стоматологическое кресло
    plomb = filling = obturação = пломба
    ögonläkare = eye doctor = oftalmologista = окулист
    öronläkare = ENT doctor = otorrinolaringologista = отоларинголог
    hudläkare = dermatologist = dermatologista = дерматолог
    barnläkare = paediatrician = pediatra = педиатр
    patientavgift = patient fee = taxa moderadora/taxa do paciente = плата за приём
    sjukhussäng = hospital bed = cama de hospital = больничная койка
    uppvakningsrum = recovery room = sala de recobro/sala de recuperação = палата пробуждения
    smärtstillande = painkiller = analgésico = обезболивающее
    antibiotika = antibiotics = antibióticos = антибиотики
    vaccinationskort = vaccination card = boletim de vacinas/carteira de vacinação = прививочная карта
    livmoder = womb = útero = матка
    förlossning = childbirth = parto = роды
    ultraljud = ultrasound = ecografia/ultrassom = УЗИ
  `);

  cat('rp6-skola', 'Skola och universitet i detalj', '🎓', `
    betygsättning = grading = atribuição de notas = выставление оценок
    kursplan = syllabus = plano de curso = учебная программа
    föreläsningssal = lecture hall = anfiteatro = лекционная аудитория
    seminarium = seminar = seminário = семинар
    uppsats = essay = ensaio/redação = сочинение
    examinator = examiner = examinador = экзаменатор
    omtenta = resit exam = exame de recurso/segunda chamada = пересдача
    terminsavgift = semester fee = propina = плата за семестр
    studielån = student loan = empréstimo estudantil = студенческий кредит
    studentbostad = student housing = residência universitária = студенческое общежитие
    handledare = supervisor = orientador = научный руководитель
    avhandling = dissertation = dissertação = диссертация
    forskarutbildning = doctoral studies = doutoramento = аспирантура
    behörighet = eligibility = elegibilidade = право на поступление
    antagning = admission = admissão = приём
    rast = break = intervalo = перемена
    skolgård = schoolyard = recreio/pátio da escola = школьный двор
    föräldramöte = parents' meeting = reunião de pais = родительское собрание
    mentor = mentor = mentor = наставник
    läxförhör = homework quiz = teste de trabalhos de casa = проверка домашнего задания
    stipendium = scholarship = bolsa de estudo = стипендия
    klassrum = classroom = sala de aula = класс
    klasslärare = class teacher = professor titular = классный руководитель
    rektor = headteacher = diretor = директор школы
    skolbuss = school bus = autocarro escolar/ônibus escolar = школьный автобус
    skolmåltid = school meal = refeição escolar = школьный обед
    gymnastiksal = gym hall = ginásio = спортзал
    elevråd = student council = conselho de alunos = ученический совет
    terminsbetyg = term report = boletim = табель
    nationellt prov = national test = exame nacional = государственный экзамен
    campus = campus = campus = кампус
    studentkår = student union = associação de estudantes = студенческий союз
    tentamen = written exam = exame escrito = письменный экзамен
    kursbok = course book = manual = учебное пособие
    utbytesstudent = exchange student = estudante de intercâmbio = студент по обмену
    doktorand = doctoral student = doutorando = аспирант
    professor = professor = catedrático/professor titular = профессор
    studiebesök = field trip = visita de estudo = экскурсия
    kurskamrat = course mate = colega de curso = однокурсник
  `);

  cat('rp6-kontor', 'Kontor, möten och e-post', '💼', `
    dagordning = agenda = ordem de trabalhos/pauta = повестка дня
    protokoll = minutes = ata = протокол
    mötesrum = meeting room = sala de reuniões = переговорная
    bilaga = attachment = anexo = вложение
    kopia = carbon copy = cópia = копия
    skrivbord = desk = secretária/escrivaninha = рабочий стол
    projektor = projector = projetor = проектор
    videomöte = video meeting = videoconferência = видеоконференция
    deadline = deadline = prazo final = крайний срок
    avtal = contract = contrato = договор
    offert = quotation = orçamento/cotação = коммерческое предложение
    faktura = invoice = fatura/nota fiscal = счёт-фактура
    arbetsgivare = employer = empregador = работодатель
    anställd = employee = funcionário = сотрудник
    semester = holiday leave = férias = отпуск
    uppsägning = notice of termination = demissão = увольнение
    förhandling = negotiation = negociação = переговоры
    avdelningschef = department head = chefe de departamento = начальник отдела
    skrivare = printer = impressora = принтер
    kontorsmaterial = office supplies = material de escritório = канцтовары
    lösenord = password = palavra-passe/senha = пароль
    sammanträde = formal meeting = sessão = заседание
    mötesinbjudan = meeting invitation = convite para reunião = приглашение на встречу
    kalenderbokning = calendar entry = marcação na agenda = запись в календаре
    ämnesrad = subject line = assunto = тема письма
    svara alla = reply all = responder a todos = ответить всем
    vidarebefordra = to forward = reencaminhar/encaminhar = пересылать
    mottagare = recipient = destinatário = получатель
    skräppost = spam = lixo eletrónico/spam = спам
    inkorg = inbox = caixa de entrada = входящие
    gruppchatt = group chat = chat de grupo = групповой чат
    kaffemaskin = coffee machine = máquina de café = кофемашина
    konferensanläggning = conference centre = centro de conferências = конференц-центр
    flipchart = flip chart = quadro de papel = флипчарт
    whiteboard = whiteboard = quadro branco = маркерная доска
    nyckelperson = key person = pessoa-chave = ключевой сотрудник
    kollega = colleague = colega = коллега
    löneförhöjning = pay rise = aumento salarial = повышение зарплаты
    pensionsavgång = retirement = reforma/aposentadoria = выход на пенсию
    praktikant = intern = estagiário = стажёр
  `);

  cat('rp6-politik', 'Politik, lag och religion', '⚖️', `
    lagstiftning = legislation = legislação = законодательство
    lagförslag = bill = projeto de lei = законопроект
    riksdagsledamot = member of parliament = deputado = депутат
    omröstning = vote = votação = голосование
    folkomröstning = referendum = referendo/plebiscito = референдум
    regeringsbildning = forming a government = formação do governo = формирование правительства
    opposition = opposition = oposição = оппозиция
    grundlag = constitution = constituição = конституция
    domstol = court = tribunal = суд
    åklagare = prosecutor = procurador = прокурор
    vittne = witness = testemunha = свидетель
    straff = punishment = pena = наказание
    frikännande = acquittal = absolvição = оправдание
    överklaga = to appeal = recorrer = обжаловать
    medborgarskap = citizenship = cidadania = гражданство
    kyrkogård = cemetery = cemitério = кладбище
    bön = prayer = oração = молитва
    pilgrim = pilgrim = peregrino = паломник
    fasta = fasting = jejum = пост
    påsk = Easter = Páscoa = Пасха
    julafton = Christmas Eve = véspera de Natal = сочельник
    nyårsafton = New Year's Eve = passagem de ano/réveillon = канун Нового года
    valkrets = constituency = círculo eleitoral = избирательный округ
    valsedel = ballot paper = boletim de voto/cédula = избирательный бюллетень
    valurna = ballot box = urna = урна для голосования
    valdeltagande = turnout = participação eleitoral = явка избирателей
    koalition = coalition = coligação/coalizão = коалиция
    misstroendevotum = vote of no confidence = moção de censura = вотум недоверия
    statsminister = prime minister = primeiro-ministro = премьер-министр
    kommunfullmäktige = municipal council = câmara municipal = муниципальный совет
    motion = parliamentary motion = moção = законодательная инициатива
    skattelagstiftning = tax law = lei fiscal = налоговое право
    rättegång = trial = julgamento = судебный процесс
    försvarsadvokat = defence lawyer = advogado de defesa = адвокат защиты
    dom = judgment = sentença = приговор
    böter = fine = coima/multa = штраф
    villkorlig dom = suspended sentence = pena suspensa = условный приговор
    präst = priest = padre = священник
    rabbin = rabbi = rabino = раввин
    imam = imam = imame/imã = имам
    gudstjänst = church service = culto/missa = богослужение
    ramadan = Ramadan = Ramadão = Рамадан
    midsommar = Midsummer = solstício de verão = праздник середины лета
    allhelgonahelg = All Saints' weekend = Dia de Todos os Santos = День всех святых
  `);

  cat('rp6-geo', 'Media, geografi och matematik', '🌍', `
    nyhetsankare = news anchor = pivô/âncora = ведущий новостей
    rubrik = headline = título = заголовок
    tidning = newspaper = jornal = газета
    reporter = reporter = repórter = репортёр
    intervju = interview = entrevista = интервью
    pressmeddelande = press release = comunicado de imprensa = пресс-релиз
    sändning = broadcast = emissão/transmissão = трансляция
    insändare = letter to the editor = carta ao diretor = письмо в редакцию
    dalgång = valley floor = vale = долина
    platå = plateau = planalto = плато
    ravin = ravine = ravina = овраг
    delta = river delta = delta = дельта
    fjord = fjord = fiorde = фьорд
    sund = strait = estreito = пролив
    kustlinje = coastline = linha costeira = береговая линия
    bergskedja = mountain range = cordilheira = горный хребет
    ödemark = wilderness = ermo/região selvagem = глушь
    areal = area = área = площадь
    omkrets = circumference = circunferência = окружность
    diameter = diameter = diâmetro = диаметр
    kvadratrot = square root = raiz quadrada = квадратный корень
    ekvation = equation = equação = уравнение
    parallellogram = parallelogram = paralelogramo = параллелограмм
    nyhetsflash = news flash = notícia de última hora = срочная новость
    pressfotograf = press photographer = fotojornalista = фотокорреспондент
    korrespondent = correspondent = correspondente = корреспондент
    ledare = editorial = editorial = передовая статья
    nyhetsbyrå = news agency = agência de notícias = информационное агентство
    pressfrihet = freedom of the press = liberdade de imprensa = свобода печати
    kolumnist = columnist = colunista = обозреватель
    atoll = atoll = atol = атолл
    klyfta = gorge = desfiladeiro = ущелье
    kratersjö = crater lake = lago de cratera = кратерное озеро
    isthmus = isthmus = istmo = перешеек
    landtunga = spit of land = língua de terra = коса
    skärgård = archipelago = arquipélago = архипелаг
    lagun = lagoon = lagoa = лагуна
    tundra = tundra = tundra = тундра
    stäpp = steppe = estepe = степь
    hypotenusa = hypotenuse = hipotenusa = гипотенуза
    kateter = legs of a right triangle = catetos = катеты
    vinkelrät = perpendicular = perpendicular = перпендикулярный
    parallell = parallel = paralelo = параллельный
    sannolikhet = probability = probabilidade = вероятность
    exponent = exponent = expoente = показатель степени
    täljare = numerator = numerador = числитель
    nämnare = denominator = denominador = знаменатель
  `);
})();
