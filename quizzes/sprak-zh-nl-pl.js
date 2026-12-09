// 300 nya ord i Språk: 100 kinesiska (zh), 100 holländska (nl) och 100 polska (pl) – 5 ämnen med 20 ord var per språk.
// Format per rad: svenska = engelska = ordet på målspråket ("/" = flera godkända svar, det första visas).
// Kinesiska skrivs tecken|pinyin (förenklade tecken). Holländska och polska står i grundform (infinitiv / nominativ singular).
// Ett ord vars svenska redan finns i en ämneslista med samma språk hoppas över, så att inga dubbletter uppstår.
// Måste laddas efter sprak.js, sprak-mer.js, sprak-nlpl.js och övriga sprak-*.js-listor.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const haveFor = lang => new Set(sprak.categories.filter(c => !c.langs || c.langs.includes(lang))
    .flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const have = { zh: haveFor('zh'), nl: haveFor('nl'), pl: haveFor('pl') };
  const cat = (lang, id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const words = rows.trim().split('\n').map(r => { const [sv, en, tr] = r.split('=').map(s => s.trim()); return { sv, en, [lang]: tr }; })
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => have[lang].has(x))) return false; k.forEach(x => have[lang].add(x)); return true; });
    sprak.categories.push({ id, name, icon, langs: ['sv', 'en', lang], words });
  };

  // ---------- Kinesiska ----------
  cat('zh', 'zh7-arbete', 'Arbete och kontor (kinesiska)', '💼', `
    chef = boss/manager = 老板|lǎobǎn/经理|jīnglǐ
    kollega = colleague = 同事|tóngshì
    företag = company = 公司|gōngsī
    kontor = office = 办公室|bàngōngshì
    möte = meeting = 会议|huìyì
    lön = salary/wages = 工资|gōngzī
    anställd = employee = 员工|yuángōng
    kund = customer/client = 客户|kèhù
    avtal = contract = 合同|hétong
    projekt = project = 项目|xiàngmù
    plan = plan = 计划|jìhuà
    rapport = report = 报告|bàogào
    semester = vacation/holiday = 假期|jiàqī
    tjäna pengar = to earn money = 赚钱|zhuànqián
    skrivare = printer = 打印机|dǎyìnjī
    e-post = email = 邮件|yóujiàn
    marknad = market = 市场|shìchǎng
    ansöka = to apply = 申请|shēnqǐng
    erfarenhet = experience = 经验|jīngyàn
    arbetslös = unemployed = 失业|shīyè`);

  cat('zh', 'zh7-resa', 'Resa och transport (kinesiska)', '✈️', `
    tågstation = train station = 火车站|huǒchēzhàn
    tunnelbana = subway = 地铁|dìtiě
    taxi = taxi = 出租车|chūzūchē
    pass = passport = 护照|hùzhào
    bagage = luggage = 行李|xíngli
    turist = tourist = 游客|yóukè
    resa = trip/travel = 旅行|lǚxíng
    visum = visa = 签证|qiānzhèng
    bokning = reservation/booking = 预订|yùdìng
    avgång = departure = 出发|chūfā
    ankomst = arrival = 到达|dàodá
    hamn = harbour/port = 港口|gǎngkǒu
    bro = bridge = 桥|qiáo
    motorväg = highway/motorway = 高速公路|gāosù gōnglù
    trafikljus = traffic light = 红绿灯|hónglǜdēng
    parkeringsplats = parking lot = 停车场|tíngchēchǎng
    väska = suitcase/bag = 行李箱|xínglixiāng
    sevärdhet = sight/attraction = 景点|jǐngdiǎn
    gräns = border = 边境|biānjìng
    tull = customs = 海关|hǎiguān`);

  cat('zh', 'zh7-verb', 'Vardagsverb (kinesiska)', '🏃', `
    tänka = to think = 想|xiǎng
    veta = to know = 知道|zhīdào
    förstå = to understand = 懂|dǒng/明白|míngbai
    glömma = to forget = 忘|wàng
    komma ihåg = to remember = 记得|jìde
    hjälpa = to help = 帮助|bāngzhù/帮|bāng
    leta = to look for = 找|zhǎo
    öppna = to open = 打开|dǎkāi
    stänga = to close = 关|guān
    börja = to begin/start = 开始|kāishǐ
    vänta = to wait = 等|děng
    ringa = to call/phone = 打电话|dǎ diànhuà
    svara = to answer = 回答|huídá
    försöka = to try = 试|shì
    välja = to choose = 选|xuǎn
    använda = to use = 用|yòng
    ändra = to change = 改变|gǎibiàn
    spara = to save = 保存|bǎocún
    betala = to pay = 付|fù
    lämna = to leave = 离开|líkāi`);

  cat('zh', 'zh7-adj', 'Adjektiv och egenskaper (kinesiska)', '🌟', `
    bekväm = comfortable = 舒服|shūfu
    viktig = important = 重要|zhòngyào
    svår = difficult = 难|nán
    lätt = easy = 容易|róngyì
    farlig = dangerous = 危险|wēixiǎn
    säker = safe = 安全|ānquán
    ren = clean = 干净|gānjìng
    smutsig = dirty = 脏|zāng
    tyst = quiet = 安静|ānjìng
    bullrig = noisy = 吵|chǎo
    rik = rich = 富|fù/有钱|yǒuqián
    fattig = poor = 穷|qióng
    snäll = kind = 善良|shànliáng/好心|hǎoxīn
    rolig = fun/interesting = 有趣|yǒuqù
    tråkig = boring = 无聊|wúliáo
    upptagen = busy = 忙|máng
    trött = tired = 累|lèi
    hungrig = hungry = 饿|è
    törstig = thirsty = 渴|kě
    nyfiken = curious = 好奇|hàoqí`);

  cat('zh', 'zh7-teknik', 'Teknik och samhälle (kinesiska)', '📱', `
    mobiltelefon = mobile phone = 手机|shǒujī
    internet = internet = 互联网|hùliánwǎng
    webbplats = website = 网站|wǎngzhàn
    lösenord = password = 密码|mìmǎ
    kamera = camera = 相机|xiàngjī
    foto = photo = 照片|zhàopiàn
    video = video = 视频|shìpín
    meddelande = message = 消息|xiāoxi
    app = app = 应用|yìngyòng
    laddare = charger = 充电器|chōngdiànqì
    batteri = battery = 电池|diànchí
    skärm = screen = 屏幕|píngmù
    tangentbord = keyboard = 键盘|jiànpán
    regering = government = 政府|zhèngfǔ
    lag = law = 法律|fǎlǜ
    val = election = 选举|xuǎnjǔ
    polis = police = 警察|jǐngchá
    sjukhus = hospital = 医院|yīyuàn
    läkare = doctor = 医生|yīshēng
    apotek = pharmacy = 药店|yàodiàn`);

  // ---------- Holländska ----------
  cat('nl', 'nl7-verb', 'Vardagsverb (holländska)', '🏃', `
    tänka = to think = denken
    veta = to know = weten
    förstå = to understand = begrijpen
    glömma = to forget = vergeten
    komma ihåg = to remember = onthouden
    hjälpa = to help = helpen
    leta = to look for = zoeken
    öppna = to open = openen
    stänga = to close = sluiten
    börja = to begin/start = beginnen
    vänta = to wait = wachten
    ringa = to call/phone = bellen
    svara = to answer = antwoorden
    försöka = to try = proberen
    välja = to choose = kiezen
    använda = to use = gebruiken
    ändra = to change = veranderen
    spara = to save = bewaren/sparen
    betala = to pay = betalen
    lämna = to leave = verlaten`);

  cat('nl', 'nl7-adj', 'Adjektiv och egenskaper (holländska)', '🌟', `
    bekväm = comfortable = comfortabel
    viktig = important = belangrijk
    svår = difficult = moeilijk
    lätt = easy = makkelijk
    farlig = dangerous = gevaarlijk
    säker = safe = veilig
    ren = clean = schoon
    smutsig = dirty = vies
    tyst = quiet = stil
    bullrig = noisy = luidruchtig
    rik = rich = rijk
    fattig = poor = arm
    snäll = kind/nice = aardig
    rolig = fun = leuk
    tråkig = boring = saai
    upptagen = busy = druk
    trött = tired = moe
    hungrig = hungry = hongerig
    törstig = thirsty = dorstig
    nyfiken = curious = nieuwsgierig`);

  cat('nl', 'nl7-resa', 'Resa och trafik (holländska)', '✈️', `
    tågstation = train station = treinstation
    tunnelbana = subway = metro
    taxi = taxi = taxi
    pass = passport = paspoort
    bagage = luggage = bagage
    turist = tourist = toerist
    visum = visa = visum
    bokning = reservation = reservering
    avgång = departure = vertrek
    ankomst = arrival = aankomst
    hamn = harbour/port = haven
    bro = bridge = brug
    motorväg = highway/motorway = snelweg
    trafikljus = traffic light = stoplicht
    parkeringsplats = parking space = parkeerplaats
    körkort = driving licence = rijbewijs
    väska = suitcase = koffer
    sevärdhet = sight/attraction = bezienswaardigheid
    gräns = border = grens
    tull = customs = douane`);

  cat('nl', 'nl7-arbete', 'Arbete och kontor (holländska)', '💼', `
    chef = boss = baas
    kollega = colleague = collega
    företag = company = bedrijf
    kontor = office = kantoor
    möte = meeting = vergadering
    lön = salary/wages = salaris/loon
    anställd = employee = werknemer
    kund = customer/client = klant
    avtal = contract = contract
    projekt = project = project
    plan = plan = plan
    rapport = report = verslag/rapport
    semester = vacation/holiday = vakantie
    tjäna pengar = to earn money = geld verdienen
    skrivare = printer = printer
    e-post = email = e-mail
    marknad = market = markt
    ansöka = to apply = solliciteren
    erfarenhet = experience = ervaring
    pension = retirement/pension = pensioen`);

  cat('nl', 'nl7-ord', 'Småord och bindeord (holländska)', '🔗', `
    eftersom = because = omdat
    fastän = although = hoewel
    medan = while = terwijl
    så = so/therefore = dus
    då = then = toen
    bara = only/just = alleen/maar
    fortfarande = still = nog
    redan = already = al/reeds
    kanske = maybe = misschien
    säkert = certainly/surely = zeker
    nästan = almost = bijna
    ibland = sometimes = soms
    ofta = often = vaak
    aldrig = never = nooit
    någonstans = somewhere = ergens
    ingenstans = nowhere = nergens
    överallt = everywhere = overal
    något = something = iets
    ingenting = nothing = niets
    någon = someone = iemand`);

  // ---------- Polska ----------
  cat('pl', 'pl7-verb', 'Vardagsverb (polska)', '🏃', `
    tänka = to think = myśleć
    veta = to know = wiedzieć
    förstå = to understand = rozumieć
    glömma = to forget = zapominać
    komma ihåg = to remember = pamiętać
    hjälpa = to help = pomagać
    leta = to look for = szukać
    öppna = to open = otwierać
    stänga = to close = zamykać
    börja = to begin/start = zaczynać
    vänta = to wait = czekać
    ringa = to call/phone = dzwonić
    svara = to answer = odpowiadać
    försöka = to try = próbować
    välja = to choose = wybierać
    använda = to use = używać
    ändra = to change = zmieniać
    spara = to save = oszczędzać/zapisywać
    betala = to pay = płacić
    lämna = to leave = opuszczać`);

  cat('pl', 'pl7-adj', 'Adjektiv och egenskaper (polska)', '🌟', `
    bekväm = comfortable = wygodny
    viktig = important = ważny
    svår = difficult = trudny
    lätt = easy = łatwy
    farlig = dangerous = niebezpieczny
    säker = safe = bezpieczny
    ren = clean = czysty
    smutsig = dirty = brudny
    tyst = quiet = cichy
    bullrig = noisy = hałaśliwy
    rik = rich = bogaty
    fattig = poor = biedny
    snäll = kind/nice = miły
    rolig = fun/funny = zabawny
    tråkig = boring = nudny
    upptagen = busy = zajęty
    trött = tired = zmęczony
    hungrig = hungry = głodny
    törstig = thirsty = spragniony
    nyfiken = curious = ciekawy`);

  cat('pl', 'pl7-resa', 'Resa och trafik (polska)', '✈️', `
    tågstation = train station = dworzec kolejowy
    tunnelbana = subway = metro
    taxi = taxi = taksówka
    pass = passport = paszport
    bagage = luggage = bagaż
    turist = tourist = turysta
    visum = visa = wiza
    bokning = reservation = rezerwacja
    avgång = departure = odjazd
    ankomst = arrival = przyjazd
    hamn = harbour/port = port
    bro = bridge = most
    motorväg = highway/motorway = autostrada
    trafikljus = traffic light = sygnalizacja świetlna/światła
    parkeringsplats = parking space = parking
    körkort = driving licence = prawo jazdy
    väska = suitcase/bag = walizka
    sevärdhet = sight/attraction = atrakcja turystyczna/zabytek
    gräns = border = granica
    tull = customs = urząd celny/cło`);

  cat('pl', 'pl7-arbete', 'Arbete och kontor (polska)', '💼', `
    chef = boss = szef
    kollega = colleague = współpracownik/kolega z pracy
    företag = company = firma
    kontor = office = biuro
    möte = meeting = spotkanie/zebranie
    lön = salary/wages = pensja/wypłata
    anställd = employee = pracownik
    kund = customer/client = klient
    avtal = contract = umowa
    projekt = project = projekt
    plan = plan = plan
    rapport = report = raport
    semester = vacation/holiday = urlop
    tjäna pengar = to earn money = zarabiać pieniądze
    skrivare = printer = drukarka
    e-post = email = e-mail
    marknad = market = rynek
    ansöka = to apply = aplikować
    erfarenhet = experience = doświadczenie
    pension = retirement/pension = emerytura`);

  cat('pl', 'pl7-teknik', 'Teknik och samhälle (polska)', '📱', `
    mobiltelefon = mobile phone = telefon komórkowy/komórka
    internet = internet = internet
    webbplats = website = strona internetowa
    lösenord = password = hasło
    kamera = camera = aparat/kamera
    foto = photo = zdjęcie
    video = video = film/wideo
    meddelande = message = wiadomość
    app = app = aplikacja
    laddare = charger = ładowarka
    batteri = battery = bateria
    skärm = screen = ekran
    tangentbord = keyboard = klawiatura
    regering = government = rząd
    lag = law = prawo
    val = election = wybory
    polis = police = policja
    sjukhus = hospital = szpital
    läkare = doctor = lekarz
    apotek = pharmacy = apteka`);
})();
