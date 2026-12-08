// Ytterligare 500+ ord på svenska, engelska och portugisiska – 25 nya ämnen under Språk › Välj ämne.
// Samma format som sprak-pt500.js: svenska = engelska = portugisiska ("/" = flera godkända svar, europeisk först).
// Ord vars svenska redan finns i Språk hoppas över. Måste laddas efter sprak-pt500.js.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const words = rows.trim().split('\n').map(r => { const [sv, en, pt] = r.split('=').map(s => s.trim()); return { sv, en, pt }; })
      .filter(w => w.sv && w.en && w.pt)
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false; k.forEach(x => have.add(x)); return true; });
    if (words.length >= 5) sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'pt'], words });
  };

  cat('pt6-sport', 'Sport och motion', '⚽', `
    lag = team = equipa/time
    match = match/game = jogo/partida
    mål = goal = golo/gol
    domare = referee = árbitro
    tränare = coach = treinador/técnico
    spelare = player = jogador
    boll = ball = bola
    vinna = to win = ganhar/vencer
    förlora = to lose = perder
    oavgjort = draw/tie = empate
    poäng = point = ponto
    träning = training = treino
    löpning = running = corrida
    simning = swimming = natação
    stadion = stadium = estádio
    publik = crowd/audience = público/torcida
    mästare = champion = campeão
    förlorare = loser = perdedor
    gymnastik = gymnastics = ginástica
    lopp = race = corrida/prova
    medalj = medal = medalha
    sträcka = distance = distância`);

  cat('pt6-musik', 'Musik', '🎵', `
    sång = song = canção/música
    sångare = singer = cantor
    gitarr = guitar = guitarra/violão
    piano = piano = piano
    trummor = drums = bateria
    fiol = violin = violino
    orkester = orchestra = orquestra
    kör = choir = coro
    konsert = concert = concerto/show
    melodi = melody = melodia
    text = lyrics = letra
    takt = beat/bar = compasso/batida
    scen = stage = palco
    artist = artist = artista
    låt = track/tune = faixa/tema
    skiva = record/album = disco
    hörlurar = headphones = auscultadores/fones de ouvido
    högtalare = speaker = altifalante/caixa de som
    dansa = to dance = dançar
    spela in = to record = gravar
    ackord = chord = acorde
    trumpet = trumpet = trompete`);

  cat('pt6-skolan', 'Skolan', '🏫', `
    lärare = teacher = professor/professora
    elev = pupil/student = aluno
    klassrum = classroom = sala de aula
    skolbänk = school desk = carteira
    tavla = blackboard = quadro
    läxa = homework = trabalho de casa/dever de casa
    prov = test/exam = teste/prova
    betyg = grade = nota
    rast = break = intervalo/recreio
    lektion = lesson = aula
    ämne = subject = disciplina/matéria
    matematik = mathematics = matemática
    historia = history = história
    idrottslektion = gym class = educação física
    bibliotek = library = biblioteca
    rektor = headteacher/principal = diretor
    skolväska = school bag = mochila
    penna = pen/pencil = caneta/lápis
    radergummi = eraser = borracha
    anteckning = note = apontamento/anotação
    skriva = to write = escrever
    läsa = to read = ler`);

  cat('pt6-universitet', 'Universitet och studier', '🎓', `
    universitet = university = universidade
    student = student = estudante
    professor = professor = professor catedrático/professor
    examen = degree = licenciatura/diploma
    kurs = course = curso/disciplina
    föreläsning = lecture = aula/palestra
    uppsats = essay/thesis = ensaio/trabalho
    forskning = research = investigação/pesquisa
    stipendium = scholarship = bolsa de estudo
    ansökan = application = candidatura/inscrição
    avgift = fee = propina/taxa
    campus = campus = campus
    tentamen = exam = exame
    seminarium = seminar = seminário
    doktorand = doctoral student = doutorando
    studielån = student loan = empréstimo de estudos
    termin = semester/term = semestre
    avhandling = dissertation = dissertação/tese
    utbyte = exchange = intercâmbio
    inskrivning = enrolment = matrícula
    betygsätta = to grade = avaliar
    studera = to study = estudar`);

  cat('pt6-dator', 'Datorer och teknik', '💻', `
    dator = computer = computador
    skärm = screen = ecrã/tela
    tangentbord = keyboard = teclado
    mus = mouse = rato/mouse
    skrivare = printer = impressora
    laddare = charger = carregador
    kabel = cable = cabo
    batteri = battery = bateria
    program = program = programa
    appen = the app = a aplicação/o aplicativo
    fil = file = ficheiro/arquivo
    mapp = folder = pasta
    lösenord = password = palavra-passe/senha
    användare = user = utilizador/usuário
    nätverk = network = rede
    trådlös = wireless = sem fios/sem fio
    spara = to save = guardar/salvar
    ladda ner = to download = descarregar/baixar
    ladda upp = to upload = carregar/enviar
    uppdatera = to update = atualizar
    starta om = to restart = reiniciar
    säkerhetskopia = backup = cópia de segurança/backup`);

  cat('pt6-telefon', 'Mobilen och sociala medier', '📱', `
    mobiltelefon = mobile phone = telemóvel/celular
    samtal = call = chamada
    meddelande = message = mensagem
    ringa = to call = ligar/telefonar
    svara = to answer = atender/responder
    ringsignal = ringtone = toque
    uppkoppling = connection = ligação/conexão
    täckning = coverage/signal = cobertura/sinal
    kamera = camera = câmara/câmera
    bild = picture = imagem/foto
    följare = follower = seguidor
    inlägg = post = publicação/postagem
    gilla = to like = gostar/curtir
    dela = to share = partilhar/compartilhar
    kommentar = comment = comentário
    profil = profile = perfil
    videosamtal = video call = videochamada
    röstmeddelande = voice message = mensagem de voz
    skärmdump = screenshot = captura de ecrã/captura de tela
    notis = notification = notificação
    flygplansläge = airplane mode = modo de avião
    abonnemang = subscription/plan = subscrição/plano`);

  cat('pt6-bilen', 'Bilen och trafiken', '🚗', `
    bil = car = carro
    motor = engine = motor
    ratt = steering wheel = volante
    broms = brake = travão/freio
    gaspedal = accelerator = acelerador
    växel = gear = mudança/marcha
    hjul = wheel = roda
    däck = tyre = pneu
    bensin = petrol/gas = gasolina
    diesel = diesel = gasóleo/diesel
    körkort = driving licence = carta de condução/carteira de motorista
    trafikljus = traffic light = semáforo
    korsning = junction = cruzamento
    motorväg = motorway = autoestrada/rodovia
    parkering = parking = estacionamento
    olycka = accident = acidente
    bälte = seat belt = cinto de segurança
    hastighet = speed = velocidade
    köra = to drive = conduzir/dirigir
    tanka = to refuel = abastecer
    stå still = to stand still = parar
    trafikstockning = traffic jam = engarrafamento/congestionamento`);

  cat('pt6-kollektiv', 'Kollektivtrafik och cykel', '🚲', `
    cykel = bicycle = bicicleta
    cykelhjälm = bike helmet = capacete
    pedal = pedal = pedal
    kedja = chain = corrente
    spårvagn = tram = elétrico/bonde
    tunnelbana = metro = metro/metrô
    tåg = train = comboio/trem
    perrong = platform = plataforma/cais
    biljett = ticket = bilhete/passagem
    tidtabell = timetable = horário
    hållplats = stop = paragem/ponto
    byte = change/transfer = transbordo/baldeação
    förseningar = delays = atrasos
    avgång = departure = partida
    ankomst = arrival = chegada
    färja = ferry = ferry/barca
    taxi = taxi = táxi
    biluthyrning = car rental = aluguer de carros/aluguel de carros
    månadskort = monthly pass = passe mensal
    spärr = ticket gate = torniquete/catraca
    konduktör = conductor = revisor/cobrador
    rulltrappa = escalator = escada rolante`);

  cat('pt6-vader', 'Väder – fler ord', '⛅', `
    åska = thunder = trovão
    blixt = lightning = relâmpago/raio
    dimma = fog = nevoeiro/neblina
    dis = haze = bruma
    storm = storm = tempestade
    orkan = hurricane = furacão
    översvämning = flood = inundação/cheia
    torka = drought = seca
    hagel = hail = granizo
    snöstorm = blizzard = nevão/nevasca
    isbildning = ice formation = formação de gelo
    halka = slippery road = piso escorregadio
    regnbåge = rainbow = arco-íris
    molntäcke = cloud cover = nebulosidade
    nederbörd = precipitation = precipitação
    temperatur = temperature = temperatura
    fuktigt = humid = húmido/úmido
    torrt = dry = seco
    tryck = pressure = pressão
    prognos = forecast = previsão
    köldknäpp = cold snap = vaga de frio/onda de frio
    värmebölja = heatwave = onda de calor`);

  cat('pt6-havet', 'Havet och stranden', '🏖️', `
    hav = sea/ocean = mar/oceano
    våg = wave = onda
    sand = sand = areia
    strand = beach = praia
    kust = coast = costa
    klippa = rock/cliff = rocha/falésia
    snäcka = shell = concha
    fyr = lighthouse = farol
    hamn = harbour = porto
    segelbåt = sailboat = veleiro
    ö = island = ilha
    udde = cape/headland = cabo/ponta
    tidvatten = tide = maré
    ebb = low tide = maré baixa/vazante
    högvatten = high tide = maré alta/preia-mar
    badbyxor = swimming trunks = calções de banho/sunga
    solkräm = sun cream = protetor solar
    parasoll = parasol = guarda-sol
    handduk = towel = toalha
    dyka = to dive = mergulhar
    snorkel = snorkel = snorkel
    sjöstjärna = starfish = estrela-do-mar`);

  cat('pt6-berg', 'Berg och skog', '⛰️', `
    berg = mountain = montanha
    topp = summit/top = cume/topo
    dal = valley = vale
    skog = forest = floresta/bosque
    träd = tree = árvore
    gren = branch = ramo
    löv = leaf = folha
    rot = root = raiz
    mossa = moss = musgo
    svamp = mushroom = cogumelo
    stig = path = trilho/trilha
    vandring = hike = caminhada
    tält = tent = tenda/barraca
    sovsäck = sleeping bag = saco-cama/saco de dormir
    ryggsäck = backpack = mochila
    karta = map = mapa
    kompass = compass = bússola
    lägereld = campfire = fogueira
    glaciär = glacier = glaciar/geleira
    grotta = cave = gruta/caverna
    vattenfall = waterfall = cascata/cachoeira
    lavin = avalanche = avalanche`);

  cat('pt6-frukt', 'Frukt och grönsaker – fler', '🍓', `
    jordgubbe = strawberry = morango
    hallon = raspberry = framboesa
    blåbär = blueberry = mirtilo
    körsbär = cherry = cereja
    persika = peach = pêssego
    plommon = plum = ameixa
    päron = pear = pera
    druvor = grapes = uvas
    vattenmelon = watermelon = melancia
    ananas = pineapple = ananás/abacaxi
    mango = mango = manga
    kiwi = kiwi = kiwi
    granatäpple = pomegranate = romã
    fikon = fig = figo
    avokado = avocado = abacate
    paprika = pepper = pimento/pimentão
    gurka = cucumber = pepino
    spenat = spinach = espinafre
    broccoli = broccoli = brócolos/brócolis
    blomkål = cauliflower = couve-flor
    majs = corn = milho
    aubergine = aubergine = beringela`);

  cat('pt6-matlagning', 'Matlagning och kryddor', '🧂', `
    kryddor = spices = especiarias
    peppar = pepper = pimenta
    kanel = cinnamon = canela
    vitlök = garlic = alho
    lök = onion = cebola
    persilja = parsley = salsa
    basilika = basil = manjericão
    oregano = oregano = orégãos/orégano
    koriander = coriander = coentros/coentro
    lagerblad = bay leaf = louro
    olja = oil = óleo
    vinäger = vinegar = vinagre
    mjöl = flour = farinha
    jäst = yeast = fermento
    steka = to fry = fritar
    koka = to boil = ferver/cozinhar
    grädda = to bake = assar/cozer
    skära = to cut = cortar
    hacka = to chop = picar
    röra = to stir = mexer
    smaksätta = to season = temperar
    recept = recipe = receita`);

  cat('pt6-dryck', 'Dryck och café', '☕', `
    kaffe = coffee = café
    te = tea = chá
    mjölk = milk = leite
    juice = juice = sumo/suco
    läsk = soft drink = refrigerante
    öl = beer = cerveja
    vin = wine = vinho
    rött vin = red wine = vinho tinto
    vitt vin = white wine = vinho branco
    champagne = champagne = champanhe
    skål = cheers = saúde/tim-tim
    socker = sugar = açúcar
    grädde = cream = natas/nata
    isbitar = ice cubes = cubos de gelo/pedras de gelo
    kopp = cup = chávena/xícara
    mugg = mug = caneca
    glas = glass = copo
    flaska = bottle = garrafa
    kanna = jug/pot = jarro/bule
    kall dryck = cold drink = bebida fria
    kolsyrat = fizzy = com gás
    vatten utan kolsyra = still water = água sem gás`);

  cat('pt6-sjukdom', 'Sjukdomar och apotek', '💊', `
    förkylning = cold = constipação/resfriado
    influensa = flu = gripe
    feber = fever = febre
    hosta = cough = tosse
    ont i halsen = sore throat = dor de garganta
    huvudvärk = headache = dor de cabeça
    magont = stomach ache = dor de barriga/dor de estômago
    illamående = nausea = náusea
    allergi = allergy = alergia
    smitta = infection = infeção/infecção
    virus = virus = vírus
    medicin = medicine = medicamento/remédio
    tablett = tablet = comprimido
    läkarrecept = prescription = receita médica
    apotek = pharmacy = farmácia
    plåster = plaster = penso/curativo
    förband = bandage = ligadura/atadura
    spruta = injection = injeção
    vaccin = vaccine = vacina
    sjukhus = hospital = hospital
    ambulans = ambulance = ambulância
    tillfriskna = to recover = recuperar`);

  cat('pt6-kanslor2', 'Känslor och humör – fler', '😊', `
    arg = angry = zangado/bravo
    rädd = afraid = com medo/assustado
    stolt = proud = orgulhoso
    avundsjuk = jealous = invejoso/com ciúmes
    nervös = nervous = nervoso
    lugn = calm = calmo
    trött = tired = cansado
    uttråkad = bored = aborrecido/entediado
    överraskad = surprised = surpreendido
    besviken = disappointed = desiludido/decepcionado
    tacksam = grateful = agradecido
    hoppfull = hopeful = esperançoso
    orolig = worried = preocupado
    spänd = tense = tenso
    nöjd = satisfied = satisfeito/contente
    lycklig = happy = feliz
    förtvivlad = desperate = desesperado
    skamsen = ashamed = envergonhado
    modig = brave = corajoso
    snäll = kind = simpático/gentil
    glädje = joy = alegria
    sorg = sorrow = tristeza`);

  cat('pt6-hobby', 'Hobbyer och fritid', '🎨', `
    hobby = hobby = passatempo
    fritid = free time = tempo livre
    måla = to paint = pintar
    teckna = to draw = desenhar
    sticka = to knit = tricotar
    sy = to sew = coser/costurar
    fotografera = to photograph = fotografar
    samla = to collect = colecionar
    fiska = to fish = pescar
    jaga = to hunt = caçar
    pyssla = to craft = fazer trabalhos manuais
    brädspel = board game = jogo de tabuleiro
    kortspel = card game = jogo de cartas
    pussel = puzzle = puzzle/quebra-cabeça
    schack = chess = xadrez
    trädgårdsarbete = gardening = jardinagem
    bakning = baking = pastelaria/confeitaria
    dans = dance = dança
    teater = theatre = teatro
    bio = cinema = cinema
    serie = series = série
    spelkonsol = games console = consola de jogos/console de videogame`);

  cat('pt6-fest', 'Fest och födelsedag', '🎂', `
    födelsedag = birthday = aniversário
    fest = party = festa
    present = gift = presente/prenda
    tårta = cake = bolo
    ljus = candle = vela
    ballong = balloon = balão/bexiga
    gäster = guests = convidados
    inbjudan = invitation = convite
    önskan = wish = desejo
    gratulera = to congratulate = dar os parabéns/parabenizar
    grattis = congratulations = parabéns
    sjunga = to sing = cantar
    dansgolv = dance floor = pista de dança
    överraskning = surprise = surpresa
    snacks = snacks = aperitivos/petiscos
    värd = host = anfitrião
    toast = toast = brinde
    maskerad = costume party = baile de máscaras
    fyrverkeri = fireworks = fogo de artifício
    nyårsafton = New Year’s Eve = passagem de ano/réveillon
    kalas = birthday party = festa de anos/festa de aniversário`);

  cat('pt6-brollop', 'Bröllop och livets stora händelser', '💍', `
    bröllop = wedding = casamento
    brud = bride = noiva
    brudgum = groom = noivo
    ring = ring = anel/aliança
    förlovning = engagement = noivado
    gifta sig = to get married = casar
    skilsmässa = divorce = divórcio
    barn = child = criança/filho
    bebis = baby = bebé/bebê
    födelse = birth = nascimento
    dop = christening = batizado
    begravning = funeral = funeral/enterro
    död = death = morte
    leva = to live = viver
    ålder = age = idade
    ungdom = youth = juventude
    pension = retirement = reforma/aposentadoria
    flytta = to move = mudar-se
    examensdag = graduation = formatura
    jubileum = anniversary = aniversário/jubileu
    gravid = pregnant = grávida
    svärmor = mother-in-law = sogra`);

  cat('pt6-yrken', 'Yrken – fler', '👷', `
    läkare = doctor = médico
    sjuksköterska = nurse = enfermeiro
    advokat = lawyer = advogado
    ingenjör = engineer = engenheiro
    arkitekt = architect = arquiteto
    kock = cook/chef = cozinheiro/chefe de cozinha
    servitör = waiter = empregado de mesa/garçom
    bagare = baker = padeiro
    slaktare = butcher = talhante/açougueiro
    frisör = hairdresser = cabeleireiro
    mekaniker = mechanic = mecânico
    elektriker = electrician = eletricista
    rörmokare = plumber = canalizador/encanador
    snickare = carpenter = carpinteiro
    målare = painter = pintor
    bonde = farmer = agricultor/fazendeiro
    fiskare = fisherman = pescador
    pilot = pilot = piloto
    polis = police officer = polícia
    brandman = firefighter = bombeiro
    journalist = journalist = jornalista
    programmerare = programmer = programador`);

  cat('pt6-affar', 'Shopping och affären', '🛍️', `
    affär = shop = loja
    kund = customer = cliente
    försäljare = shop assistant = vendedor/balconista
    kassa = checkout = caixa
    kvitto = receipt = recibo/talão
    pris = price = preço
    rea = sale = saldos/liquidação
    rabatt = discount = desconto
    dyr = expensive = caro
    billig = cheap = barato
    kontanter = cash = dinheiro
    kort = card = cartão
    växelpengar = change = troco
    påse = bag = saco/sacola
    korg = basket = cesto/cesta
    köpa = to buy = comprar
    sälja = to sell = vender
    prova = to try on = experimentar/provar
    storlek = size = tamanho
    returnera = to return = devolver
    öppettider = opening hours = horário de funcionamento
    stängd = closed = fechado`);

  cat('pt6-tid', 'Tid och kalender', '📅', `
    sekund = second = segundo
    minut = minute = minuto
    timme = hour = hora
    vecka = week = semana
    månad = month = mês
    år = year = ano
    århundrade = century = século
    igår = yesterday = ontem
    imorgon = tomorrow = amanhã
    idag = today = hoje
    nu = now = agora
    snart = soon = em breve/logo
    nyss = just now = há pouco
    tidigt = early = cedo
    sent = late = tarde
    förra veckan = last week = semana passada
    nästa månad = next month = mês que vem/próximo mês
    helg = weekend = fim de semana
    kväll = evening = noite/tarde
    midnatt = midnight = meia-noite
    kalender = calendar = calendário
    datum = date = data`);

  cat('pt6-form', 'Form, storlek och mått', '📐', `
    cirkel = circle = círculo
    fyrkant = square = quadrado
    triangel = triangle = triângulo
    rektangel = rectangle = retângulo
    linje = line = linha
    punkt = point/dot = ponto
    kub = cube = cubo
    klot = sphere = esfera
    stor = large = grande
    liten = small = pequeno
    lång = long/tall = comprido/alto
    bred = wide = largo
    smal = narrow = estreito
    tjock = thick = grosso
    tunn = thin = fino
    djup = deep = profundo
    grund = shallow = raso
    hög = high = alto
    låg = low = baixo
    längd = length = comprimento
    vikt = weight = peso
    höjd = height = altura`);

  cat('pt6-faglar', 'Fåglar och insekter', '🐦', `
    fågel = bird = pássaro/ave
    mås = seagull = gaivota
    uggla = owl = coruja
    örn = eagle = águia
    svan = swan = cisne
    anka = duck = pato
    gås = goose = ganso
    duva = pigeon = pombo
    kråka = crow = corvo
    skata = magpie = pega
    pingvin = penguin = pinguim
    papegoja = parrot = papagaio
    fjäder = feather = pena
    näbb = beak = bico
    vinge = wing = asa
    bo = nest = ninho
    ägg = egg = ovo
    fjäril = butterfly = borboleta
    bi = bee = abelha
    myra = ant = formiga
    fluga = fly = mosca
    mygga = mosquito = mosquito`);

  cat('pt6-rymden', 'Rymden och planeterna', '🪐', `
    rymd = space = espaço
    planet = planet = planeta
    stjärna = star = estrela
    måne = moon = lua
    solen = the sun = o sol
    jorden = Earth = Terra
    Mars = Mars = Marte
    Jupiter = Jupiter = Júpiter
    Saturnus = Saturn = Saturno
    Venus = Venus = Vénus/Vênus
    komet = comet = cometa
    galax = galaxy = galáxia
    teleskop = telescope = telescópio
    astronaut = astronaut = astronauta
    raket = rocket = foguetão/foguete
    satellit = satellite = satélite
    omloppsbana = orbit = órbita
    tyngdkraft = gravity = gravidade
    förmörkelse = eclipse = eclipse
    meteor = meteor = meteoro
    universum = universe = universo
    stjärnbild = constellation = constelação`);
})();
