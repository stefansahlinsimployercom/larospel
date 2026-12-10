// Ca 150 nya ord på svenska, engelska, portugisiska och ryska – djur, växter, kök, verktyg, kropp, känslor, kust, spel och bank.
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

  cat('rp5-djur', 'Fåglar och djur: arter', '🦉', `
    pilfink = tree sparrow = pardal-montês = полевой воробей
    steglits = goldfinch = pintassilgo = щегол
    gärdsmyg = wren = carriça = крапивник
    nötskrika = jay = gaio = сойка
    kungsfiskare = kingfisher = guarda-rios/martim-pescador = зимородок
    sparvhök = sparrowhawk = gavião = перепелятник
    fiskgjuse = osprey = águia-pescadora = скопа
    skarv = cormorant = corvo-marinho/biguá = баклан
    lunnefågel = puffin = papagaio-do-mar = тупик
    uttern = otter = lontra = выдра
    mullvad = mole = toupeira = крот
    hermelin = stoat = arminho = горностай
    snok = grass snake = cobra-de-água = уж
    huggorm = adder = víbora = гадюка
    vattenspindel = diving bell spider = aranha-de-água = серебрянка
    tofsvipa = lapwing = abibe = чибис
    strandskata = oystercatcher = ostraceiro = кулик-сорока
    rödhake = robin = pisco-de-peito-ruivo = зарянка
    talgoxe = great tit = chapim-real = большая синица
  `);
  cat('rp5-vaxt', 'Växter, bär och nötter', '🌿', `
    pistage = pistachio = pistácio = фисташка
    kastanj = chestnut = castanha = каштан
    björnbär = blackberry = amora silvestre = ежевика
    krusbär = gooseberry = groselha-espinhosa = крыжовник
    tranbär = cranberry = oxicoco/cranberry = клюква
    fläder = elder = sabugueiro = бузина
    mistel = mistletoe = visco = омела
    cashewnöt = cashew = caju = кешью
    paranöt = Brazil nut = castanha-do-pará = бразильский орех
    pekannöt = pecan = noz-pecã = пекан
    aprikos = apricot = damasco = абрикос
    papaya = papaya = papaia/mamão = папайя
    lönnen = maple = bordo = клён
    tallen = pine = pinheiro = сосна
    slånbär = sloe = abrunho = терновник
    brännässla = nettle = urtiga = крапива
    kardborre = burdock = bardana = лопух
  `);
  cat('rp5-kok', 'Kök och redskap i detalj', '🍴', `
    stekspade = spatula = espátula = лопатка
    ostyxa = cheese slicer = fatiador de queijo = нож для сыра
    ugnsform = baking dish = forma de forno/assadeira = форма для запекания
    sil = sieve = peneira = сито
    nötknäppare = nutcracker = quebra-nozes = щипцы для орехов
    flasköppnare = bottle opener = abre-garrafas = открывалка
    tesked = teaspoon = colher de chá = чайная ложка
    bricka = tray = tabuleiro/bandeja = поднос
    skumslev = skimmer = escumadeira = шумовка
    potatisskalare = peeler = descascador = овощечистка
    ostkupa = cheese dome = campânula de queijo = крышка для сыра
    mätkopp = measuring cup = copo medidor = мерный стакан
    degskrapa = dough scraper = raspador de massa = скребок для теста
    tillbringare = jug = jarro = кувшин
    ugnsvante = oven glove = luva de forno = прихватка
    kryddburk = spice jar = frasco de especiarias = банка для специй
    köttyxa = cleaver = cutelo/cutelo de carne = топорик для мяса
    brödkniv = bread knife = faca de pão = хлебный нож
    sockerskål = sugar bowl = açucareiro = сахарница
  `);
  cat('rp5-verktyg', 'Verktyg och byggmaterial', '🔨', `
    tumstock = folding ruler = metro articulado = складной метр
    puts = plaster = reboco = штукатурка
    kofot = crowbar = pé-de-cabra = лом
    fogsvans = handsaw = serrote = ножовка
    stämjärn = wood chisel = escopro = долото
    filen = file = lima = напильник
    skruvstycke = vice = torno de bancada/morsa = тиски
    hjulbör = wheelbarrow = carrinho de mão = тачка
    murslev = trowel = colher de pedreiro/pá = мастерок
    gängtapp = tap = macho de roscar = метчик
    blocktång = locking pliers = alicate de pressão = зажимные клещи
    sprejlack = spray paint = tinta em spray = аэрозольная краска
    masonit = hardboard = platex/aglomerado fino = оргалит
    kalkbruk = lime mortar = argamassa de cal = известковый раствор
    cementsäck = cement bag = saco de cimento = мешок цемента
    takpapp = roofing felt = feltro de telhado = рубероид
    plåt = sheet metal = chapa = листовой металл
    syll = sill beam = soleira = нижняя обвязка
    reglar = studs = montantes = стойки каркаса
  `);
  cat('rp5-kropp', 'Kroppens detaljer och skador', '🩹', `
    knuts = knuckle = nó do dedo = костяшка
    ländrygg = lower back = zona lombar = поясница
    skenben = shin = canela = голень
    hälsena = Achilles tendon = tendão de Aquiles = ахиллово сухожилие
    gom = palate = palato = нёбо
    drabbning = sprain = entorse = растяжение
    skavsår = blister = bolha = мозоль
    skråma = scratch = arranhão = царапина
    sprickan = fracture = fratura = перелом
    vrida = to twist = torcer = подвернуть
    brännskada = burn = queimadura = ожог
    ärr = scar = cicatriz = шрам
    skuldra = shoulder = ombro = плечо
    knäskål = kneecap = rótula = коленная чашечка
    hälen = heel = calcanhar = пятка
    nyckelben = collarbone = clavícula = ключица
    bröstkorg = chest = tórax/caixa torácica = грудная клетка
    ljumske = groin = virilha = пах
    hudavskavning = graze = esfoladela = ссадина
  `);
  cat('rp5-kanslor', 'Känslor och sinnestillstånd', '😌', `
    vemod = wistfulness = melancolia = светлая грусть
    förtjusning = delight = encanto = восторг
    bestörtning = dismay = consternação = смятение
    förlägenhet = embarrassment = embaraço/constrangimento = смущение
    missmod = despondency = desânimo = уныние
    vrede = wrath = ira = гнев
    ängslan = anxiety = apreensão = тревога
    förundran = wonder = assombro = изумление
    ömsint = tender = terno = нежный
    nedstämd = low = abatido = подавленный
    uppsluppen = exuberant = efusivo = беззаботный
    bitter = bitter = amargo = озлобленный
    belåten = content = satisfeito = довольный
    rastlös = restless = inquieto = беспокойный
    bävan = dread = receio = трепет
    hänförelse = rapture = enlevo = упоение
    harm = indignation = indignação = негодование
    saknad = yearning = falta = ощущение утраты
    undran = wondering = perplexidade = недоумение
  `);
  cat('rp5-kust', 'Väder, hav och kust', '🌊', `
    slask = slush = lama de neve = слякоть
    kuling = gale = vendaval = штормовой ветер
    byvind = gust = rajada = порыв
    dimbank = fog bank = banco de nevoeiro = полоса тумана
    undertow = undertow = corrente de retorno = обратное течение
    skär = skerry = ilhéu = шхера
    sandbank = sandbank = banco de areia = песчаная отмель
    lagun = lagoon = lagoa = лагуна
    drivved = driftwood = madeira flutuante = коряга
    rimfrost = hoarfrost = geada = иней
    åskskur = thunder shower = trovoada = гроза
    stiltje = calm = calmaria = штиль
    dyning = swell = ondulação = зыбь
    skvalpa = to lap = marulhar = плескаться
    strandkant = shoreline = beira-mar = береговая линия
    revel = sandbar = restinga = коса
    sjögång = rough sea = mar agitado = волнение
    kustlinje = coastline = litoral = линия побережья
    vågbrytare = breakwater = quebra-mar = волнолом
  `);
  cat('rp5-spel', 'Sällskapsspel och fritid', '🎲', `
    spelbräde = board = tabuleiro = игровая доска
    kortlek = deck of cards = baralho = колода карт
    schackmatt = checkmate = xeque-mate = мат
    bingo = bingo = bingo = лото
    charader = charades = mímica = шарады
    sudoku = sudoku = sudoku = судоку
    korsord = crossword = palavras cruzadas = кроссворд
    hopprep = skipping rope = corda de saltar/corda de pular = скакалка
    frisbee = frisbee = disco voador/frisbee = фрисби
    pilkastning = darts = dardos = дартс
    camping = camping = campismo/camping = кемпинг
    monopol = Monopoly = Monopólio = Монополия
    memory = memory game = jogo da memória = мемори
    spelkort = playing card = carta de jogar = игральная карта
    tärningsspel = dice game = jogo de dados = игра в кости
    skattjakt = treasure hunt = caça ao tesouro = поиск сокровищ
    gömmaleken = hide and seek = jogo das escondidas = прятки
    bollek = ball game = jogo de bola = игра в мяч
    kurragömma = hide-and-seek = esconde-esconde = прятки-догонялки
  `);
  cat('rp5-bank', 'Bank och betalning', '💳', `
    kontantlös = cashless = sem numerário/sem dinheiro vivo = безналичный
    överdrag = overdraft = descoberto = овердрафт
    amortering = repayment = amortização = погашение
    pantsätta = to pledge = penhorar/empenhar = закладывать/заложить
    borgenär = creditor = credor = кредитор
    gäldenär = debtor = devedor = должник
    inkassokrav = collection claim = cobrança = взыскание долга
    kontohavare = account holder = titular da conta = владелец счёта
    kontoavgift = account fee = comissão de conta = плата за обслуживание счёта
    swishbetalning = mobile payment = pagamento móvel = мобильный платёж
    betalningspåminnelse = payment reminder = lembrete de pagamento = напоминание об оплате
    förfallodag = due date = data de vencimento = срок платежа
    dröjsmålsränta = late interest = juros de mora = пеня
    bankfack = safe deposit box = cofre bancário = банковская ячейка
    bankdosa = security token = token bancário = токен
    clearingnummer = sort code = código de agência = код отделения
    kreditprövning = credit check = análise de crédito = проверка кредитоспособности
    betalningsanmärkning = payment default = incumprimento = запись о неплатеже
    kontantinsats = down payment = entrada = первоначальный взнос
  `);
})();
//
