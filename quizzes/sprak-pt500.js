// 500 nya ord på svenska, engelska och portugisiska – 25 nya ämnen med 20 ord var under Språk › Välj ämne.
// Portugisiska: europeisk portugisiska först, brasiliansk variant efter "/" där den skiljer sig.
// Format per rad: svenska = engelska = portugisiska ("/" = flera godkända svar, det första visas).
// Ett ord vars svenska redan finns någonstans i Språk hoppas över, så att inga dubbletter uppstår.
// Måste laddas efter sprak.js, sprak-mer.js, sprak-nlpl.js och sprak-svenpt*.js.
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

  cat('pt5-kontoret', 'På kontoret', '🖇️', `
    skrivbord = desk = secretária/escrivaninha
    kontorsstol = office chair = cadeira de escritório
    häftapparat = stapler = agrafador/grampeador
    gem = paper clip = clipe
    sax = scissors = tesoura
    mapp = folder = pasta
    dokument = document = documento
    mötesrum = meeting room = sala de reuniões
    kopiator = photocopier/copier = fotocopiadora/copiadora
    rapport = report = relatório
    projekt = project = projeto
    tidsfrist = deadline = prazo
    avdelning = department = departamento
    anställningsintervju = job interview = entrevista de emprego
    CV = CV/résumé = currículo/CV
    erfarenhet = experience = experiência
    befordran = promotion = promoção
    anställa = to hire/hire = contratar
    heltid = full-time/full time = tempo inteiro/tempo integral
    deltid = part-time/part time = tempo parcial/meio período`);

  cat('pt5-lakaren', 'Hos läkaren', '🩺', `
    patient = patient = paciente
    vårdcentral = health centre/health center = centro de saúde/posto de saúde
    akutmottagning = emergency room/A&E = urgências/urgência/pronto-socorro
    ambulans = ambulance = ambulância
    tablett = pill/tablet = comprimido
    vaccin = vaccine = vacina
    spruta = injection/shot = injeção
    allergi = allergy = alergia
    infektion = infection = infeção/infecção
    influensa = flu/influenza = gripe
    illamående = nausea = náusea/enjoo
    yrsel = dizziness = tontura
    sår = wound = ferida
    blåmärke = bruise = nódoa negra/hematoma
    gips = cast/plaster cast = gesso
    blodtryck = blood pressure = tensão arterial/pressão arterial
    diagnos = diagnosis = diagnóstico
    behandling = treatment = tratamento
    operation = operation/surgery = operação/cirurgia
    symtom = symptom = sintoma`);

  cat('pt5-banken', 'Banken och ekonomi', '🏦', `
    konto = account = conta
    bankomat = ATM/cash machine = caixa automático/multibanco/caixa eletrônico
    lån = loan = empréstimo
    ränta = interest = juros/juro
    skatt = tax = imposto
    skuld = debt = dívida
    räkning = bill/invoice = fatura/conta
    överföring = transfer = transferência
    insättning = deposit = depósito
    uttag = withdrawal = levantamento/saque
    kreditkort = credit card = cartão de crédito
    pinkod = PIN/PIN code = código PIN/PIN/senha
    saldo = balance = saldo
    valuta = currency = moeda/divisa
    växelkurs = exchange rate = taxa de câmbio
    budget = budget = orçamento
    inkomst = income = rendimento/renda
    utgift = expense = despesa
    försäkring = insurance = seguro
    avgift = fee/charge = taxa/tarifa`);

  cat('pt5-flyget', 'Resa och flyget', '🛫', `
    pass = passport = passaporte
    visum = visa = visto
    incheckning = check-in = check-in
    boardingkort = boarding pass = cartão de embarque
    gate = gate = porta de embarque/portão de embarque
    avgång = departure = partida
    ankomst = arrival = chegada
    försening = delay = atraso
    inställd = cancelled/canceled = cancelado
    bagage = luggage/baggage = bagagem
    handbagage = hand luggage/carry-on = bagagem de mão
    tull = customs = alfândega
    säkerhetskontroll = security check = controlo de segurança/controle de segurança
    fönsterplats = window seat = lugar à janela/assento na janela
    flygvärdinna = flight attendant/stewardess = hospedeira de bordo/comissária de bordo
    landa = to land/land = aterrar/aterrissar
    resenär = traveller/traveler = viajante
    turist = tourist = turista
    utomlands = abroad = no estrangeiro/no exterior
    tur och retur = return/round trip = ida e volta`);

  cat('pt5-hotell', 'På hotellet', '🛎️', `
    reception = reception/front desk = receção/recepção
    bokning = booking/reservation = reserva
    enkelrum = single room = quarto individual/quarto de solteiro
    dubbelrum = double room = quarto duplo/quarto de casal
    hiss = lift/elevator = elevador
    nyckelkort = key card = cartão-chave
    utcheckning = check-out = check-out
    gäst = guest = hóspede
    rumsservice = room service = serviço de quartos
    täcke = duvet/quilt = edredão/edredom
    filt = blanket = cobertor/manta
    lakan = sheet = lençol
    örngott = pillowcase = fronha
    luftkonditionering = air conditioning = ar condicionado
    utsikt = view = vista
    vandrarhem = hostel = albergue/hostel
    pensionat = guesthouse = pensão/pousada
    klagomål = complaint = reclamação
    pool = swimming pool/pool = piscina
    fullbokat = fully booked = esgotado/lotado`);

  cat('pt5-restaurang', 'På restaurangen', '🍽️', `
    meny = menu = ementa/menu/cardápio
    servitör = waiter = empregado de mesa/garçom
    servitris = waitress = empregada de mesa/garçonete
    dricks = tip = gorjeta
    förrätt = starter/appetizer = entrada
    huvudrätt = main course = prato principal
    efterrätt = dessert = sobremesa
    servett = napkin = guardanapo
    vegetarisk = vegetarian = vegetariano
    beställa = to order/order = pedir/encomendar
    smaka = to taste/taste = provar
    gott = tasty/delicious = saboroso/delicioso/gostoso
    kryddig = spicy = picante
    stekt = fried = frito
    grillad = grilled = grelhado
    rå = raw = cru
    flaska = bottle = garrafa
    skaldjur = seafood/shellfish = marisco/frutos do mar
    biff = steak = bife
    smörgås = sandwich = sanduíche/sandes`);

  cat('pt5-verktyg', 'Bygg och verktyg', '🔨', `
    hammare = hammer = martelo
    spik = nail = prego
    skruv = screw = parafuso
    skruvmejsel = screwdriver = chave de fendas/chave de fenda
    borrmaskin = drill = berbequim/furadeira
    såg = saw = serra
    tång = pliers = alicate
    skiftnyckel = wrench/spanner = chave inglesa
    måttband = tape measure = fita métrica
    stege = ladder = escada
    pensel = paintbrush/brush = pincel
    färg = paint = tinta
    lim = glue = cola
    trä = wood = madeira
    tegel = brick = tijolo
    rör = pipe = cano/tubo
    verktyg = tool = ferramenta
    bygga = to build/build = construir
    reparera = to repair/repair/to fix = reparar/consertar
    måla = to paint/paint = pintar`);

  cat('pt5-tradgard', 'Trädgården', '🌻', `
    trädgård = garden = jardim
    gräsmatta = lawn = relvado/gramado
    gräsklippare = lawnmower = corta-relva/cortador de grama
    spade = spade/shovel = pá
    kratta = rake = ancinho
    vattenkanna = watering can = regador
    slang = hose = mangueira
    frö = seed = semente
    jord = soil/earth = terra
    planta = plant = planta
    buske = bush/shrub = arbusto
    häck = hedge = sebe/cerca viva
    ogräs = weed = erva daninha
    ros = rose = rosa
    tulpan = tulip = tulipa
    solros = sunflower = girassol
    vattna = to water/water = regar
    plantera = to plant/plant = plantar
    växthus = greenhouse = estufa
    staket = fence = vedação/cerca`);

  cat('pt5-kroppen', 'Kroppen – fler ord', '🦶', `
    panna = forehead = testa
    kind = cheek = bochecha
    haka = chin = queixo
    läpp = lip = lábio
    tunga = tongue = língua
    ögonbryn = eyebrow = sobrancelha
    ögonfrans = eyelash = pestana/cílio
    bröst = chest/breast = peito
    armbåge = elbow = cotovelo
    handled = wrist = pulso
    tumme = thumb = polegar
    nagel = nail/fingernail = unha
    höft = hip = anca/quadril
    lår = thigh = coxa
    fotled = ankle = tornozelo
    häl = heel = calcanhar
    tå = toe = dedo do pé
    hjärna = brain = cérebro
    lunga = lung = pulmão
    muskel = muscle = músculo`);

  cat('pt5-personlighet', 'Personlighet', '🧠', `
    snäll = kind/nice = bondoso/simpático/gentil
    elak = mean/nasty = mau/malvado
    ärlig = honest = honesto
    lat = lazy = preguiçoso
    blyg = shy = tímido
    modig = brave = corajoso
    feg = cowardly = cobarde/covarde
    klok = wise = sábio/sensato
    dum = stupid = estúpido/burro
    envis = stubborn = teimoso
    tålmodig = patient = paciente
    artig = polite = educado/cortês
    oförskämd = rude = mal-educado/malcriado
    generös = generous = generoso
    snål = stingy/mean = sovina/forreta/pão-duro
    självisk = selfish = egoísta
    pålitlig = reliable/trustworthy = de confiança/fiável/confiável
    nyfiken = curious = curioso
    pratsam = talkative = falador/falante
    noggrann = careful/thorough = cuidadoso/meticuloso`);

  cat('pt5-relationer', 'Relationer', '💞', `
    pojkvän = boyfriend = namorado
    flickvän = girlfriend = namorada
    granne = neighbour/neighbor = vizinho
    bröllop = wedding = casamento
    förlovning = engagement = noivado
    gifta sig = to get married/to marry/marry = casar-se/casar
    skilsmässa = divorce = divórcio
    kyss = kiss = beijo
    kram = hug = abraço
    dejt = date = encontro
    kärlek = love = amor
    vänskap = friendship = amizade
    föräldrar = parents = pais
    svärmor = mother-in-law = sogra
    svärfar = father-in-law = sogro
    barnbarn = grandchild = neto
    tvilling = twin = gémeo/gêmeo
    änka = widow = viúva
    gift = married = casado
    singel = single = solteiro`);

  cat('pt5-samhalle', 'Politik och samhälle', '🏛️', `
    regering = government = governo
    parlament = parliament = parlamento
    rösta = to vote/vote = votar
    parti = party/political party = partido
    statsminister = prime minister = primeiro-ministro
    president = president = presidente
    kung = king = rei
    drottning = queen = rainha
    medborgare = citizen = cidadão
    demokrati = democracy = democracia
    land = country = país
    kommun = municipality = município/concelho
    krig = war = guerra
    fred = peace = paz
    armé = army = exército
    soldat = soldier = soldado
    gräns = border = fronteira
    flagga = flag = bandeira
    invandrare = immigrant = imigrante
    flykting = refugee = refugiado`);

  cat('pt5-media', 'Media och internet', '📰', `
    tidning = newspaper = jornal
    tidskrift = magazine = revista
    nyheter = news = notícias
    artikel = article = artigo
    rubrik = headline = manchete/título
    journalist = journalist = jornalista
    reklam = advertising/advertisement/ad = publicidade/anúncio
    kanal = channel = canal
    intervju = interview = entrevista
    sociala medier = social media = redes sociais
    inlägg = post = publicação/post
    kommentar = comment = comentário
    länk = link = link/ligação
    användare = user = utilizador/usuário
    logga in = to log in/log in = iniciar sessão/entrar/fazer login
    följare = follower = seguidor
    dela = to share/share = partilhar/compartilhar
    webbläsare = browser/web browser = navegador/browser
    fil = file = ficheiro/arquivo
    radera = to delete/delete = apagar/eliminar/excluir`);

  cat('pt5-miljo', 'Miljö och klimat', '🌍', `
    miljö = environment = ambiente/meio ambiente
    klimat = climate = clima
    klimatförändring = climate change = alterações climáticas/mudanças climáticas
    föroreningar = pollution = poluição
    återvinning = recycling = reciclagem
    sopor = rubbish/garbage/trash = lixo
    soptunna = bin/rubbish bin/trash can = caixote do lixo/lata de lixo
    plast = plastic = plástico
    energi = energy = energia
    solenergi = solar energy/solar power = energia solar
    vindkraft = wind power = energia eólica
    kol = coal = carvão
    olja = oil = petróleo/óleo
    utsläpp = emissions = emissões
    luft = air = ar
    utrotningshotad = endangered = em perigo de extinção/ameaçado de extinção
    översvämning = flood = inundação/cheia/enchente
    skogsbrand = forest fire/wildfire = incêndio florestal
    jordbävning = earthquake = sismo/terramoto/terremoto
    hållbar = sustainable = sustentável`);

  cat('pt5-lag', 'Brott och lag', '⚖️', `
    brott = crime = crime
    brottsling = criminal = criminoso
    tjuv = thief = ladrão
    stöld = theft = roubo/furto
    inbrott = burglary/break-in = assalto/arrombamento
    mord = murder = homicídio/assassínio/assassinato
    mördare = murderer = assassino
    domstol = court = tribunal
    rättegång = trial = julgamento
    fängelse = prison/jail = prisão/cadeia
    vittne = witness = testemunha
    offer = victim = vítima
    bevis = evidence/proof = prova
    gripa = to arrest/arrest = prender/deter
    skyldig = guilty = culpado
    oskyldig = innocent = inocente
    böter = fine = multa
    straff = punishment/penalty/sentence = castigo/pena
    misstänkt = suspect = suspeito
    vapen = weapon = arma`);

  cat('pt5-hogtider', 'Religion och högtider', '🎄', `
    jul = Christmas = Natal
    påsk = Easter = Páscoa
    nyår = New Year = Ano Novo
    nyårsafton = New Year's Eve = passagem de ano/véspera de Ano Novo/réveillon
    julafton = Christmas Eve = véspera de Natal/consoada
    födelsedag = birthday = aniversário
    present = present/gift = presente
    tradition = tradition = tradição
    helgdag = public holiday/holiday = feriado
    gud = god = deus
    religion = religion = religião
    präst = priest = padre/sacerdote
    moské = mosque = mesquita
    tempel = temple = templo
    be = to pray/pray = rezar/orar
    bön = prayer = oração/reza
    bibel = Bible = Bíblia
    ängel = angel = anjo
    själ = soul = alma
    fira = to celebrate/celebrate = celebrar/festejar`);

  cat('pt5-kultur', 'Konst och kultur', '🎨', `
    konst = art = arte
    konstnär = artist = artista
    målning = painting = pintura/quadro
    skulptur = sculpture = escultura
    staty = statue = estátua
    utställning = exhibition = exposição
    galleri = gallery = galeria
    fotografi = photograph/photography = fotografia
    poesi = poetry = poesia
    dikt = poem = poema
    roman = novel = romance
    berättelse = story = história/conto
    saga = fairy tale = conto de fadas
    skådespelare = actor = ator
    regissör = director = realizador/diretor
    scen = stage = palco
    föreställning = performance/show = espetáculo/apresentação
    bio = cinema/movie theater = cinema
    opera = opera = ópera
    serietidning = comic/comic book = banda desenhada/história em quadrinhos/gibi`);

  cat('pt5-vetenskap', 'Vetenskap', '🔬', `
    vetenskap = science = ciência
    forskare = scientist/researcher = cientista/investigador/pesquisador
    forskning = research = investigação/pesquisa
    experiment = experiment = experiência/experimento
    labb = lab/laboratory = laboratório
    teori = theory = teoria
    upptäckt = discovery = descoberta
    uppfinning = invention = invenção
    fysik = physics = física
    kemi = chemistry = química
    biologi = biology = biologia
    atom = atom = átomo
    cell = cell = célula
    planet = planet = planeta
    rymden = space/outer space = espaço
    universum = universe = universo
    mikroskop = microscope = microscópio
    temperatur = temperature = temperatura
    tyngdkraft = gravity = gravidade
    elektricitet = electricity = eletricidade`);

  cat('pt5-djur', 'Djur – fler arter', '🦒', `
    tiger = tiger = tigre
    giraff = giraffe = girafa
    zebra = zebra = zebra
    krokodil = crocodile = crocodilo
    sköldpadda = turtle/tortoise = tartaruga
    delfin = dolphin = golfinho
    pingvin = penguin = pinguim
    kamel = camel = camelo
    flodhäst = hippopotamus/hippo = hipopótamo
    åsna = donkey = burro
    anka = duck = pato
    gås = goose = ganso
    höna = hen/chicken = galinha
    tupp = rooster/cock = galo
    duva = pigeon/dove = pombo/pomba
    papegoja = parrot = papagaio
    råtta = rat = ratazana/rato
    spindel = spider = aranha
    mygga = mosquito = mosquito
    fluga = fly = mosca`);

  cat('pt5-klader', 'Kläder och accessoarer', '👒', `
    kappa = coat = sobretudo/casaco
    kostym = suit = fato/terno
    slips = tie = gravata
    jeans = jeans = calças de ganga/calça jeans/jeans
    shorts = shorts = calções/bermuda/shorts
    t-shirt = T-shirt = t-shirt/camiseta
    underkläder = underwear = roupa interior/roupa íntima
    pyjamas = pyjamas/pajamas = pijama
    baddräkt = swimsuit = fato de banho/maiô
    stövlar = boots = botas
    sandaler = sandals = sandálias
    gymnastikskor = trainers/sneakers = ténis/tênis
    tofflor = slippers = chinelos/pantufas
    keps = cap = boné
    hatt = hat = chapéu
    glasögon = glasses = óculos
    ficka = pocket = bolso
    knapp = button = botão
    dragkedja = zip/zipper = fecho éclair/fecho/zíper
    handväska = handbag/purse = mala de mão/mala/bolsa`);

  cat('pt5-hemmet', 'Hus och hem – fler ord', '🛋️', `
    fåtölj = armchair = poltrona/cadeirão
    bokhylla = bookcase/bookshelf = estante
    garderob = wardrobe/closet = guarda-roupa/roupeiro
    byrå = chest of drawers/dresser = cómoda/cômoda
    låda = drawer = gaveta
    matta = rug/carpet = tapete
    vas = vase = jarra/vaso
    stearinljus = candle = vela
    dammsugare = vacuum cleaner = aspirador
    kvast = broom = vassoura
    hink = bucket = balde
    strömbrytare = light switch/switch = interruptor
    glödlampa = light bulb/bulb = lâmpada
    garage = garage = garagem
    brevlåda = letterbox/mailbox = caixa do correio/caixa de correio
    hyra = rent = renda/aluguel
    flytta = to move/move = mudar-se/mudar de casa
    städa = to clean/clean/to tidy = limpar/arrumar
    diska = to wash up/to do the dishes = lavar a loiça/lavar a louça
    tvätta = to wash/wash = lavar`);

  cat('pt5-verb', 'Vanliga verb 3', '🏃', `
    stå = to stand/stand = estar de pé/ficar de pé
    sitta = to sit/sit = estar sentado/sentar-se
    bo = to live/live = morar/viver
    leta = to look for/look for/to search = procurar
    hitta = to find/find = encontrar/achar
    bestämma = to decide/decide = decidir
    välja = to choose/choose = escolher
    försöka = to try/try = tentar
    fråga = to ask/ask = perguntar
    svara = to answer/answer/to reply = responder
    förklara = to explain/explain = explicar
    visa = to show/show = mostrar
    berätta = to tell/tell = contar
    skratta = to laugh/laugh = rir
    gråta = to cry/cry = chorar
    hoppa = to jump/jump = saltar/pular
    gilla = to like/like = gostar de/gostar
    behöva = to need/need = precisar de/precisar/necessitar
    använda = to use/use = usar/utilizar
    bära = to carry/carry = levar/carregar`);

  cat('pt5-adjektiv', 'Vanliga adjektiv 3', '✨', `
    hög = high/tall = alto
    låg = low = baixo
    bred = wide/broad = largo
    smal = slim/narrow/thin = magro/estreito
    tjock = thick/fat = grosso/gordo
    tunn = thin = fino
    mjuk = soft = macio/mole
    hård = hard = duro
    våt = wet = molhado
    torr = dry = seco
    viktig = important = importante
    intressant = interesting = interessante
    tråkig = boring = aborrecido/chato
    konstig = strange/weird = estranho
    farlig = dangerous = perigoso
    säker = safe/sure = seguro
    bekväm = comfortable = confortável
    upptagen = busy/occupied = ocupado
    rätt = right/correct = certo/correto
    fel = wrong = errado`);

  cat('pt5-smaord', 'Prepositioner och bindeord', '🔗', `
    i = in = em
    på = on = sobre/em cima de/em
    under = under/below = debaixo de/sob/embaixo de
    över = over/above = por cima de/sobre/acima de
    bakom = behind = atrás de
    framför = in front of = em frente de/à frente de/na frente de
    bredvid = next to/beside = ao lado de
    mellan = between = entre
    med = with = com
    utan = without = sem
    till = to = para/a
    från = from = de
    efter = after = depois de
    före = before = antes de
    genom = through = através de/por
    mot = towards/against = em direção a/contra
    eftersom = because/since = porque/já que/visto que
    medan = while = enquanto
    fastän = although/even though = embora
    trots = despite/in spite of = apesar de`);

  cat('pt5-abstrakt', 'Abstrakta ord', '💭', `
    frihet = freedom = liberdade
    sanning = truth = verdade
    lögn = lie = mentira
    lycka = happiness = felicidade
    sorg = sorrow/grief = tristeza/luto
    rädsla = fear = medo
    hopp = hope = esperança
    dröm = dream = sonho
    minne = memory = memória/lembrança
    idé = idea = ideia
    åsikt = opinion = opinião
    beslut = decision = decisão
    problem = problem = problema
    lösning = solution = solução
    möjlighet = opportunity/possibility = oportunidade/possibilidade
    framtid = future = futuro
    anledning = reason = razão/motivo
    skillnad = difference = diferença
    fördel = advantage = vantagem
    kunskap = knowledge = conhecimento`);
})();
