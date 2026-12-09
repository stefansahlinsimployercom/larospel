// ca 250 nya ord på svenska, engelska och portugisiska – Vardag och praktiska situationer.
// Portugisiska: europeisk portugisiska först, brasiliansk variant efter "/" där den skiljer sig.
// Format per rad: svenska = engelska = portugisiska ("/" = flera godkända svar, det första visas).
// Ett ord vars svenska redan finns någonstans i Språk hoppas över.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const words = rows.trim().split('\n').map(r => { const [sv, en, pt] = r.split('=').map(s => s.trim()); return { sv, en, pt }; })
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false; k.forEach(x => have.add(x)); return true; });
    sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'pt'], words });
  };

  cat('pt10-bank', 'Bankärenden och post', '🏦', `
    bankkonto = bank account = conta bancária
    kontonummer = account number = número de conta
    insättning = deposit = depósito
    uttag = withdrawal = levantamento/saque
    överföring = transfer = transferência
    kontoutdrag = bank statement = extrato
    saldo = balance = saldo
    kreditkort = credit card = cartão de crédito
    bankomat = cash machine = multibanco/caixa eletrônico
    PIN-kod = PIN code = código PIN
    räntesats = interest rate = taxa de juro
    bolån = mortgage = crédito habitação/financiamento
    autogiro = direct debit = débito direto
    faktura = invoice = fatura
    kvitto = receipt = recibo
    paket = parcel = encomenda
    brevlåda = mailbox = caixa de correio
    frimärke = stamp = selo
    postkontor = post office = correios
    rekommenderat brev = registered letter = carta registada
    avsändare = sender = remetente
    mottagare = recipient = destinatário
    postnummer = postcode = código postal
    spårningsnummer = tracking number = número de rastreio
  `);

  cat('pt10-mobil', 'Mobilen och appar', '📱', `
    app = app = aplicação/aplicativo
    skärmdump = screenshot = captura de ecrã/captura de tela
    uppdatering = update = atualização
    notis = notification = notificação
    batteri = battery = bateria
    laddare = charger = carregador
    hörlurar = headphones = auscultadores/fones de ouvido
    wifi = wifi = wifi
    mobildata = mobile data = dados móveis
    täckning = coverage = cobertura
    ringsignal = ringtone = toque
    röstbrevlåda = voicemail = caixa de voz
    kontakt = contact = contacto/contato
    bakgrundsbild = wallpaper = papel de parede
    lösenord = password = palavra-passe/senha
    inloggning = login = início de sessão/login
    skärmlås = screen lock = bloqueio de ecrã
    fingeravtryck = fingerprint = impressão digital
    appbutik = app store = loja de aplicações
    ladda ner = to download = descarregar/baixar
    flygplansläge = airplane mode = modo de avião
    laddkabel = charging cable = cabo de carregamento
    skärmskydd = screen protector = película protetora
    delad plats = shared location = localização partilhada
  `);

  cat('pt10-verkstad', 'Bilprovning och verkstad', '🔧', `
    bilprovning = vehicle inspection = inspeção automóvel
    verkstad = garage = oficina
    mekaniker = mechanic = mecânico
    däckbyte = tyre change = troca de pneus
    oljebyte = oil change = mudança de óleo
    bromsbelägg = brake pads = pastilhas de travão/pastilhas de freio
    tändstift = spark plug = vela de ignição
    kylarvätska = coolant = líquido de arrefecimento
    vindrutetorkare = windscreen wiper = limpa-para-brisas
    avgasrör = exhaust pipe = tubo de escape
    ljuddämpare = silencer = silenciador
    koppling = clutch = embraiagem
    växellåda = gearbox = caixa de velocidades/câmbio
    handbroms = handbrake = travão de mão/freio de mão
    reservdäck = spare tyre = pneu sobresselente/estepe
    domkraft = jack = macaco
    startkablar = jump leads = cabos de bateria
    körkort = driving licence = carta de condução/carteira de motorista
    trafikskada = traffic accident damage = dano de acidente
    bensinmack = petrol station = posto de gasolina
    parkeringsböter = parking fine = multa de estacionamento
    reparation = repair = reparação/conserto
    reservdel = spare part = peça sobressalente
  `);

  cat('pt10-stad', 'Stadsmiljö och orientering', '🧭', `
    gatuhörn = street corner = esquina
    övergångsställe = pedestrian crossing = passadeira/faixa de pedestres
    trafikljus = traffic light = semáforo
    rondell = roundabout = rotunda
    trottoar = pavement = passeio/calçada
    cykelbana = cycle path = ciclovia/pista de bicicleta
    gågata = pedestrian street = rua pedonal/calçadão
    gränd = alley = beco
    bro = bridge = ponte
    tunnel = tunnel = túnel
    korsning = junction = cruzamento
    återvändsgränd = dead end = beco sem saída
    stadsdel = district = bairro
    förort = suburb = subúrbio
    centrum = city centre = centro
    busshållplats = bus stop = paragem de autocarro/ponto de ônibus
    gatlykta = street lamp = candeeiro de rua/poste de luz
    papperskorg = litter bin = caixote do lixo/lixeira
    torg = square = praça
    skyltfönster = shop window = montra/vitrine
    vägvisare = signpost = sinal de direção
    karta = map = mapa
    rakt fram = straight ahead = em frente/direto
    vänster = left = esquerda
  `);

  cat('pt10-marknad', 'Bageri, slakt och marknad', '🥖', `
    bagare = baker = padeiro
    bageri = bakery = padaria
    slaktare = butcher = talhante/açougueiro
    fiskhandlare = fishmonger = peixeiro
    grönsakshandlare = greengrocer = fruteiro
    marknad = market = mercado
    torghandel = market stall = banca
    färskt bröd = fresh bread = pão fresco
    formbröd = sliced loaf = pão de forma
    fralla = bread roll = pãozinho/papo-seco
    kex = biscuit = bolacha
    hackat kött = minced meat = carne picada/carne moída
    kotlett = chop = costeleta
    fläsk = pork = porco
    kyckling = chicken = frango
    korv = sausage = salsicha/linguiça
    skinka = ham = fiambre/presunto
    skiva = slice = fatia
    hundra gram = a hundred grams = cem gramas
    ett halvt kilo = half a kilo = meio quilo
    vikt = weight = peso
    kassa = checkout = caixa
    påse = bag = saco/sacola
    rea = sale = saldos/liquidação
  `);

  cat('pt10-apotek', 'Apotek och hälsovård', '💊', `
    apotek = pharmacy = farmácia
    recept = prescription = receita médica
    huvudvärkstablett = headache tablet = comprimido para a dor de cabeça
    värktablett = painkiller = analgésico
    hostmedicin = cough medicine = xarope para a tosse
    nässpray = nasal spray = spray nasal
    ögondroppar = eye drops = colírio
    salva = ointment = pomada
    plåster = plaster = penso rápido/curativo
    förband = bandage = ligadura/atadura
    termometer = thermometer = termómetro/termômetro
    febernedsättande = fever reducer = antipirético
    antibiotika = antibiotics = antibióticos
    vitamintillskott = vitamin supplement = suplemento vitamínico
    solskyddsfaktor = sun protection factor = fator de proteção solar
    myggmedel = mosquito repellent = repelente de mosquitos
    allergitablett = allergy tablet = antialérgico
    dos = dose = dose
    biverkning = side effect = efeito secundário/efeito colateral
    bipacksedel = patient leaflet = folheto informativo/bula
    receptfri = over the counter = sem receita
    munskydd = face mask = máscara
    kondom = condom = preservativo
    graviditetstest = pregnancy test = teste de gravidez
  `);

  cat('pt10-frisor', 'Frisör och skönhet', '💇', `
    frisör = hairdresser = cabeleireiro
    klippning = haircut = corte de cabelo
    färgning = hair dye = coloração
    slingor = highlights = madeixas/mechas
    lugg = fringe = franja
    kort hår = short hair = cabelo curto
    långt hår = long hair = cabelo comprido
    locks = curls = caracóis/cachos
    rakt hår = straight hair = cabelo liso
    schampo = shampoo = champô/xampu
    balsam = conditioner = amaciador
    hårspray = hairspray = laca/spray para cabelo
    hårborste = hairbrush = escova de cabelo
    kam = comb = pente
    fön = hairdryer = secador
    plattång = hair straightener = alisador
    rakapparat = razor = máquina de barbear
    skägg = beard = barba
    mustasch = moustache = bigode
    manikyr = manicure = manicure
    nagellack = nail polish = verniz/esmalte
    läppstift = lipstick = batom
    mascara = mascara = rímel/máscara de cílios
    ansiktskräm = face cream = creme facial
  `);

  cat('pt10-renovering', 'Renovering och byggmaterial', '🧱', `
    renovering = renovation = obras/reforma
    tegel = brick = tijolo
    cement = cement = cimento
    betong = concrete = betão/concreto
    murbruk = mortar = argamassa
    sand = sand = areia
    grus = gravel = cascalho
    kakel = tiles = azulejo
    klinker = floor tile = ladrilho
    spackel = filler = betume/massa corrida
    färgburk = paint can = lata de tinta
    pensel = paintbrush = pincel
    målarrulle = paint roller = rolo de pintura
    tapet = wallpaper = papel de parede
    plankor = planks = tábuas
    spik = nail = prego
    skruv = screw = parafuso
    mutter = nut = porca
    borrmaskin = drill = berbequim/furadeira
    stege = ladder = escada de mão
    rörmokare = plumber = canalizador/encanador
    elektriker = electrician = eletricista
    ställning = scaffolding = andaime
    isolering = insulation = isolamento
  `);

  cat('pt10-barn', 'Familjeliv, barn och förskola', '🧒', `
    barnvagn = pram = carrinho de bebé/carrinho de bebê
    nappflaska = baby bottle = biberão/mamadeira
    napp = dummy = chupeta
    blöja = nappy = fralda
    babysitter = babysitter = ama/babá
    förskola = nursery school = infantário/escola infantil
    fröken = teacher (female, infant) = professora
    lekplats = playground = parque infantil/parquinho
    sandlåda = sandpit = caixa de areia
    gunga = swing = baloiço/balanço
    rutschkana = slide = escorrega/escorregador
    nallebjörn = teddy bear = ursinho de peluche
    barnbok = children's book = livro infantil
    sagostund = story time = hora do conto
    godnattsaga = bedtime story = história de adormecer
    vaggvisa = lullaby = canção de embalar/cantiga de ninar
    skolväska = school bag = mochila escolar
    läxa = homework = trabalho de casa/dever de casa
    rast = break = recreio/intervalo
    skolbuss = school bus = autocarro escolar/ônibus escolar
    sovrumstofflor = slippers = pantufas
    tonåring = teenager = adolescente
    föräldramöte = parents' meeting = reunião de pais
    barnbidrag = child benefit = abono de família
  `);

  cat('pt10-husdjur', 'Husdjur och djurvård', '🐕', `
    husdjur = pet = animal de estimação
    koppel = lead = trela/coleira
    halsband = collar = coleira
    hundbur = dog crate = transportadora/caixa de transporte
    hundmat = dog food = ração para cães
    kattsand = cat litter = areia para gatos
    klösbräda = scratching post = arranhador
    hundkoja = kennel = casota
    fiskbur = fish tank = aquário
    fågelbur = birdcage = gaiola
    veterinär = vet = veterinário
    vaccination = vaccination = vacinação
    mikrochip = microchip = microchip
    valp = puppy = cachorro
    kattunge = kitten = gatinho
    hundpromenad = dog walk = passeio do cão
    hamster = hamster = hamster
    marsvin = guinea pig = porquinho-da-índia/porquinho-d'índia
    kanin = rabbit = coelho
    sköldpadda = tortoise = tartaruga
    tassar = paws = patas
    svans = tail = rabo/cauda
    päls = fur = pelo
  `);

  cat('pt10-djuruttryck', 'Djuruttryck och idiom', '🐒', `
    fånga fisken = to take the bait = morder o isco
    stoppa huvudet i sanden = to bury your head in the sand = enfiar a cabeça na areia
    tiga som en mussla = to keep quiet = ficar calado como um rato
    ha fjärilar i magen = to have butterflies = ter borboletas no estômago
    gå som katten kring het gröt = to beat around the bush = andar à volta do assunto
    ta tjuren vid hornen = to take the bull by the horns = pegar o touro pelos cornos
    slå två flugor i en smäll = to kill two birds with one stone = matar dois coelhos de uma cajadada
    sova som en stock = to sleep like a log = dormir como uma pedra
    ha öga för = to have an eye for = ter olho para
    gråta krokodiltårar = to cry crocodile tears = chorar lágrimas de crocodilo
    en björntjänst = a disservice = um desserviço
    en svart get = a black sheep = uma ovelha negra
    rädd som en hare = scared as a rabbit = medroso como um coelho
    envis som en åsna = stubborn as a donkey = teimoso como um burro
    stark som en björn = strong as a bear = forte como um touro
    glad som en lärka = happy as a lark = feliz como um passarinho
    hungrig som en varg = hungry as a wolf = esfomeado como um lobo
    sjunga för döva öron = to fall on deaf ears = pregar no deserto
    köpa grisen i säcken = to buy a pig in a poke = comprar gato por lebre
    leva som hund och katt = to fight like cat and dog = viver como cão e gato
  `);

  cat('pt10-fraser', 'Vardagsfraser och slang', '💬', `
    tudo bem = all good = tudo bem
    está combinado = it's a deal = está combinado
    não faz mal = no problem = não faz mal
    que giro = how cute = que giro
    estou a ver = I see = estou a ver
    nem pensar = no way = nem pensar
    de nada = you're welcome = de nada
    com certeza = certainly = com certeza
    pois = yeah right = pois
    fixe = cool = fixe/legal
    chato = boring = chato
    bué = loads = bué
    gajo = guy = gajo/cara
    miúdo = kid = miúdo/garoto
    bora = let's go = bora
    tá bom = okay = tá bom
    que pena = what a pity = que pena
    sem problema = not a problem = sem problema
    ainda bem = thank goodness = ainda bem
    à vontade = make yourself at home = à vontade
    até já = see you in a moment = até já
    deixa estar = never mind = deixa estar
    coitado = poor thing = coitado
    parabéns = congratulations = parabéns
  `);

  cat('pt10-siffror', 'Siffror, mått och mängder', '🔢', `
    en dussin = a dozen = uma dúzia
    ett par = a pair = um par
    hälften = half = metade
    en tredjedel = a third = um terço
    en fjärdedel = a quarter = um quarto
    dubbelt = double = o dobro
    tredubbelt = triple = o triplo
    några = a few = alguns
    flera = several = vários
    ingen = none = nenhum
    tillräckligt = enough = suficiente
    för mycket = too much = demais
    millimeter = millimetre = milímetro
    centimeter = centimetre = centímetro
    meter = metre = metro
    kilometer = kilometre = quilómetro/quilômetro
    gram = gram = grama
    kilogram = kilogram = quilograma
    liter = litre = litro
    deciliter = decilitre = decilitro
    procent = per cent = por cento
    miljon = million = milhão
    miljard = billion = mil milhões/bilhão
    hundrade = hundredth = centésimo
  `);

  cat('pt10-tid', 'Tidsuttryck', '⏰', `
    nyss = just now = agora mesmo
    nuförtiden = nowadays = hoje em dia/atualmente
    förut = before = antes
    senare = later = mais tarde
    tidigare = earlier = anteriormente
    fortfarande = still = ainda
    redan = already = já
    snart = soon = em breve
    ibland = sometimes = às vezes
    sällan = rarely = raramente
    aldrig = never = nunca
    alltid = always = sempre
    ofta = often = frequentemente
    förra veckan = last week = semana passada
    nästa månad = next month = próximo mês/mês que vem
    i förrgår = the day before yesterday = anteontem
    i övermorgon = the day after tomorrow = depois de amanhã
    varje dag = every day = todos os dias
    varannan dag = every other day = dia sim, dia não
    i morse = this morning = esta manhã
    i natt = tonight = esta noite
    kvart i = quarter to = menos um quarto
    halv = half past = e meia
    i tid = on time = a tempo
  `);
})();
