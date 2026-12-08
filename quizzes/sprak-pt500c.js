// Ännu fler ord på svenska, engelska och portugisiska – 12 ämnen under Språk › Välj ämne (fyller ut sprak-pt500b.js).
// Format per rad: svenska = engelska = portugisiska ("/" = flera godkända svar, europeisk portugisiska först).
// Ord vars svenska redan finns i Språk hoppas över. Måste laddas efter sprak-pt500b.js.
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

  cat('pt6-koket', 'I köket', '🍳', `
    kastrull = saucepan = panela/tacho
    stekpanna = frying pan = frigideira
    ugn = oven = forno
    spis = cooker = fogão
    kyl = fridge = frigorífico/geladeira
    frys = freezer = congelador/freezer
    diskmaskin = dishwasher = máquina de lavar loiça/máquina de lavar louça
    skärbräda = chopping board = tábua de cortar
    kniv = knife = faca
    gaffel = fork = garfo
    sked = spoon = colher
    tallrik = plate = prato
    djup tallrik = bowl = tigela/prato fundo
    visp = whisk = batedor de ovos
    durkslag = colander = escorredor
    mixerskål = mixing bowl = taça de mistura/tigela
    mikrovågsugn = microwave = micro-ondas
    brödrost = toaster = torradeira
    vattenkokare = kettle = chaleira elétrica
    skafferi = pantry = despensa
    köksbänk = counter = bancada
    diskho = sink = pia/lava-loiça`);

  cat('pt6-badrum', 'Badrummet och hygien', '🛁', `
    badkar = bathtub = banheira
    dusch = shower = duche/chuveiro
    handfat = washbasin = lavatório/pia
    toalett = toilet = sanita/vaso sanitário
    spegel = mirror = espelho
    tvål = soap = sabonete
    schampo = shampoo = champô/xampu
    tandborste = toothbrush = escova de dentes
    tandkräm = toothpaste = pasta de dentes/creme dental
    kam = comb = pente
    borste = brush = escova
    rakhyvel = razor = lâmina de barbear
    deodorant = deodorant = desodorizante/desodorante
    toalettpapper = toilet paper = papel higiénico/papel higiênico
    tvättmaskin = washing machine = máquina de lavar roupa
    tvätta = to wash = lavar
    torka av = to wipe = limpar/enxugar
    badrock = bathrobe = roupão
    hårtork = hairdryer = secador de cabelo
    kallt vatten = cold water = água fria
    varmt vatten = hot water = água quente`);

  cat('pt6-ratter', 'Rätter och mat', '🍝', `
    soppa = soup = sopa
    sallad = salad = salada
    pasta = pasta = massa
    ris = rice = arroz
    pizza = pizza = pizza
    hamburgare = hamburger = hambúrguer
    smörgås = sandwich = sanduíche/sandes
    omelett = omelette = omelete
    gryta = stew = guisado/ensopado
    fisk = fish = peixe
    kyckling = chicken = frango
    nötkött = beef = carne de vaca/carne bovina
    fläsk = pork = carne de porco
    lamm = lamb = borrego/cordeiro
    skinka = ham = fiambre/presunto
    korv = sausage = salsicha/chouriço
    ost = cheese = queijo
    bröd = bread = pão
    smör = butter = manteiga
    glass = ice cream = gelado/sorvete
    efterrätt = dessert = sobremesa
    förrätt = starter = entrada`);

  cat('pt6-havsdjur', 'Havsdjur', '🐙', `
    val = whale = baleia
    delfin = dolphin = golfinho
    haj = shark = tubarão
    säl = seal = foca
    bläckfisk = octopus = polvo
    manet = jellyfish = alforreca/água-viva
    krabba = crab = caranguejo
    hummer = lobster = lagosta
    räka = shrimp = camarão
    mussla = mussel = mexilhão
    ostron = oyster = ostra
    torsk = cod = bacalhau
    lax = salmon = salmão
    sill = herring = arenque
    tonfisk = tuna = atum
    sardin = sardine = sardinha
    ål = eel = enguia
    sköldpadda = turtle = tartaruga
    korall = coral = coral
    fiskenät = fishing net = rede de pesca
    akvarium = aquarium = aquário`);

  cat('pt6-vilda', 'Vilda djur', '🦁', `
    lejon = lion = leão
    tiger = tiger = tigre
    elefant = elephant = elefante
    giraff = giraffe = girafa
    zebra = zebra = zebra
    noshörning = rhinoceros = rinoceronte
    flodhäst = hippopotamus = hipopótamo
    krokodil = crocodile = crocodilo
    apa = monkey = macaco
    gorilla = gorilla = gorila
    känguru = kangaroo = canguru
    björn = bear = urso
    varg = wolf = lobo
    räv = fox = raposa
    hjort = deer = veado
    älg = moose = alce
    vildsvin = wild boar = javali
    ekorre = squirrel = esquilo
    igelkott = hedgehog = ouriço
    kamel = camel = camelo
    isbjörn = polar bear = urso-polar
    orm = snake = cobra`);

  cat('pt6-nation', 'Nationaliteter', '🌍', `
    svensk = Swedish = sueco
    norrman = Norwegian = norueguês
    dansk = Danish = dinamarquês
    finländare = Finn = finlandês
    tysk = German = alemão
    fransman = Frenchman = francês
    italienare = Italian = italiano
    spanjor = Spaniard = espanhol
    portugis = Portuguese person = português
    engelsman = Englishman = inglês
    amerikan = American = americano
    brasilianare = Brazilian = brasileiro
    kines = Chinese person = chinês
    japanier = Japanese person = japonês
    ryss = Russian = russo
    greke = Greek = grego
    turk = Turk = turco
    polack = Pole = polaco
    irländare = Irishman = irlandês
    holländare = Dutchman = holandês
    schweizare = Swiss person = suíço
    afrikan = African = africano`);

  cat('pt6-verb4', 'Vanliga verb 4', '🏃', `
    bära = to carry = carregar/levar
    hålla = to hold = segurar
    kasta = to throw = atirar/lançar
    fånga = to catch = apanhar/pegar
    dra = to pull = puxar
    trycka = to push = empurrar
    öppna = to open = abrir
    stänga = to close = fechar
    tänka = to think = pensar
    minnas = to remember = lembrar-se
    glömma = to forget = esquecer
    förstå = to understand = compreender/entender
    försöka = to try = tentar
    hjälpa = to help = ajudar
    visa = to show = mostrar
    leta = to look for = procurar
    hitta = to find = encontrar
    behöva = to need = precisar
    tycka om = to like = gostar de
    älska = to love = amar
    hata = to hate = odiar
    vänta = to wait = esperar`);

  cat('pt6-adj4', 'Vanliga adjektiv 4', '🎯', `
    ny = new = novo
    gammal = old = velho
    ung = young = jovem
    snabb = fast = rápido
    långsam = slow = lento
    lätt = easy/light = fácil/leve
    svår = difficult = difícil
    tung = heavy = pesado
    ren = clean = limpo
    smutsig = dirty = sujo
    full = full = cheio
    tom = empty = vazio
    rik = rich = rico
    fattig = poor = pobre
    stark = strong = forte
    svag = weak = fraco
    varm = warm = quente
    kall = cold = frio
    mjuk = soft = macio
    hård = hard = duro
    viktig = important = importante
    farlig = dangerous = perigoso`);

  cat('pt6-geografi', 'Geografi och natur', '🗺️', `
    land = country = país
    stad = city = cidade
    by = village = aldeia
    huvudstad = capital = capital
    gräns = border = fronteira
    flod = river = rio
    sjö = lake = lago
    öken = desert = deserto
    slätt = plain = planície
    kontinent = continent = continente
    halvö = peninsula = península
    vulkan = volcano = vulcão
    jordbävning = earthquake = sismo/terremoto
    ekvator = equator = equador
    norr = north = norte
    söder = south = sul
    öster = east = leste/este
    väster = west = oeste
    landsbygd = countryside = campo/interior
    invånare = inhabitant = habitante
    befolkning = population = população`);

  cat('pt6-resfraser', 'Resa – fler ord', '🧳', `
    resväska = suitcase = mala
    pass = passport = passaporte
    visum = visa = visto
    tull = customs = alfândega
    bagage = luggage = bagagem
    incheckning = check-in = check-in/registo
    gate = gate = porta de embarque
    boardingkort = boarding pass = cartão de embarque
    försenad = delayed = atrasado
    inställd = cancelled = cancelado
    direktflyg = direct flight = voo direto
    mellanlandning = layover = escala
    turist = tourist = turista
    sevärdhet = sight = ponto turístico/atração turística
    guide = guide = guia
    reseförsäkring = travel insurance = seguro de viagem
    valuta = currency = moeda
    växla pengar = to change money = trocar dinheiro/câmbio
    boka = to book = reservar
    avboka = to cancel = cancelar
    hyra = to rent = alugar
    packa = to pack = fazer as malas`);

  cat('pt6-natur2', 'Natur och växter', '🌿', `
    blomma = flower = flor
    ros = rose = rosa
    tulpan = tulip = tulipa
    gräs = grass = relva/grama
    buske = bush = arbusto
    ek = oak = carvalho
    tall = pine = pinheiro
    gran = spruce = abeto
    björk = birch = bétula
    frö = seed = semente
    knopp = bud = botão
    kärr = marsh = pântano
    äng = meadow = prado
    ängsblomma = wildflower = flor silvestre
    jord = soil = terra/solo
    gödsel = fertiliser = adubo/fertilizante
    plantera = to plant = plantar
    vattna = to water = regar
    skörda = to harvest = colher
    ogräs = weed = erva daninha
    kaktus = cactus = cato/cacto
    bambu = bamboo = bambu`);
})();
