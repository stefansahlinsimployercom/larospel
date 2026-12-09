// Ryska till de 25 'pt5-*'-ämnena i Språk (sprak-pt500*.js). Samma fill-mönster som sprak-ru.js.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const fill = (id, rows) => {
    const c = sprak.categories.find(x => x.id === id); if (!c) return;
    const ru = {};
    rows.trim().split('\n').forEach(r => { const i = r.indexOf('='); if (i > 0) ru[r.slice(0, i).trim()] = r.slice(i + 1).trim(); });
    c.words.forEach(w => { if (!w.ru && ru[w.sv]) w.ru = ru[w.sv]; });
    if (c.langs && !c.langs.includes('ru') && c.words.every(w => w.ru)) c.langs.push('ru');
  };

  fill('pt5-kontoret', `
    skrivbord = письменный стол/стол
    kontorsstol = офисный стул/офисное кресло
    häftapparat = степлер
    gem = скрепка
    sax = ножницы
    mapp = папка
    dokument = документ
    mötesrum = переговорная/зал заседаний
    kopiator = копир/копировальный аппарат/ксерокс
    rapport = отчёт/доклад
    projekt = проект
    tidsfrist = срок/крайний срок/дедлайн
    avdelning = отдел
    anställningsintervju = собеседование
    CV = резюме
    erfarenhet = опыт
    befordran = повышение
    anställa = нанимать/нанять
    heltid = полный рабочий день
    deltid = неполный рабочий день`);

  fill('pt5-lakaren', `
    patient = пациент
    vårdcentral = поликлиника
    akutmottagning = приёмное отделение/неотложная помощь
    ambulans = скорая помощь
    tablett = таблетка
    vaccin = вакцина
    spruta = шприц/укол
    allergi = аллергия
    infektion = инфекция
    influensa = грипп
    illamående = тошнота
    yrsel = головокружение
    sår = рана
    blåmärke = синяк
    gips = гипс
    blodtryck = кровяное давление/давление
    diagnos = диагноз
    behandling = лечение
    operation = операция
    symtom = симптом`);

  fill('pt5-banken', `
    konto = банковский счёт/счёт
    bankomat = банкомат
    lån = кредит/заём
    ränta = процент/процентная ставка
    skatt = налог
    skuld = долг
    räkning = счёт за услуги/квитанция
    överföring = перевод
    insättning = взнос/вклад
    uttag = снятие/снятие наличных
    kreditkort = кредитная карта/кредитка
    pinkod = пин-код
    saldo = остаток/баланс
    valuta = валюта
    växelkurs = обменный курс/курс валют
    budget = бюджет
    inkomst = доход
    utgift = расход/затраты
    försäkring = страховка/страхование
    avgift = плата/сбор/комиссия`);

  fill('pt5-flyget', `
    pass = паспорт
    visum = виза
    incheckning = регистрация
    boardingkort = посадочный талон
    gate = выход на посадку/гейт
    avgång = вылет/отправление
    ankomst = прибытие
    försening = задержка
    inställd = отменённый
    bagage = багаж
    handbagage = ручная кладь
    tull = таможня
    säkerhetskontroll = досмотр/контроль безопасности
    fönsterplats = место у окна
    flygvärdinna = стюардесса/бортпроводница
    landa = приземляться/приземлиться
    resenär = путешественник/пассажир
    turist = турист
    utomlands = за границей/за границу
    tur och retur = туда и обратно`);

  fill('pt5-hotell', `
    reception = стойка регистрации/ресепшн
    bokning = бронирование/бронь
    enkelrum = одноместный номер
    dubbelrum = двухместный номер
    hiss = лифт
    nyckelkort = карта-ключ/ключ-карта
    utcheckning = выезд/выписка
    gäst = гость
    rumsservice = обслуживание номеров/рум-сервис
    täcke = одеяло
    filt = плед/одеяло
    lakan = простыня
    örngott = наволочка
    luftkonditionering = кондиционер
    utsikt = вид
    vandrarhem = хостел
    pensionat = пансион/гостевой дом
    klagomål = жалоба
    pool = бассейн
    fullbokat = всё занято/мест нет`);

  fill('pt5-restaurang', `
    meny = меню
    servitör = официант
    servitris = официантка
    dricks = чаевые
    förrätt = закуска
    huvudrätt = основное блюдо/второе блюдо
    efterrätt = десерт
    servett = салфетка
    vegetarisk = вегетарианский
    beställa = заказывать/заказать
    smaka = пробовать/попробовать
    gott = вкусно
    kryddig = острый/пряный
    stekt = жареный
    grillad = жареный на гриле/гриль
    rå = сырой
    flaska = бутылка
    skaldjur = морепродукты
    biff = бифштекс/стейк
    smörgås = бутерброд`);

  fill('pt5-verktyg', `
    hammare = молоток
    spik = гвоздь
    skruv = шуруп/винт
    skruvmejsel = отвёртка
    borrmaskin = дрель
    såg = пила
    tång = плоскогубцы/клещи
    skiftnyckel = разводной ключ
    måttband = рулетка
    stege = лестница/стремянка
    pensel = кисть
    färg = краска
    lim = клей
    trä = дерево
    tegel = кирпич
    rör = труба
    verktyg = инструмент
    bygga = строить/построить
    reparera = ремонтировать/починить
    måla = красить/покрасить`);

  fill('pt5-tradgard', `
    trädgård = сад
    gräsmatta = газон
    gräsklippare = газонокосилка
    spade = лопата
    kratta = грабли
    vattenkanna = лейка
    slang = шланг
    frö = семя
    jord = земля/почва
    planta = растение/саженец
    buske = куст
    häck = живая изгородь
    ogräs = сорняк
    ros = роза
    tulpan = тюльпан
    solros = подсолнух
    vattna = поливать/полить
    plantera = сажать/посадить
    växthus = теплица/парник
    staket = забор`);

  fill('pt5-kroppen', `
    panna = лоб
    kind = щека
    haka = подбородок
    läpp = губа
    tunga = язык
    ögonbryn = бровь
    ögonfrans = ресница
    bröst = грудь
    armbåge = локоть
    handled = запястье
    tumme = большой палец
    nagel = ноготь
    höft = тазобедренный сустав/бедро
    lår = бедро
    fotled = лодыжка
    häl = пятка
    tå = палец ноги
    hjärna = мозг
    lunga = лёгкое
    muskel = мышца`);

  fill('pt5-personlighet', `
    snäll = добрый/милый
    elak = злой
    ärlig = честный
    lat = ленивый
    blyg = застенчивый/робкий
    modig = смелый/храбрый
    feg = трусливый
    klok = мудрый/умный
    dum = глупый
    envis = упрямый
    tålmodig = терпеливый
    artig = вежливый
    oförskämd = грубый/невежливый/наглый
    generös = щедрый
    snål = скупой/жадный
    självisk = эгоистичный/эгоистический
    pålitlig = надёжный
    nyfiken = любопытный
    pratsam = разговорчивый/болтливый
    noggrann = аккуратный/тщательный/точный`);

  fill('pt5-relationer', `
    pojkvän = парень/молодой человек
    flickvän = девушка/подруга
    granne = сосед
    bröllop = свадьба
    förlovning = помолвка
    gifta sig = жениться/пожениться/выйти замуж
    skilsmässa = развод
    kyss = поцелуй
    kram = объятие/обнимашки
    dejt = свидание
    kärlek = любовь
    vänskap = дружба
    föräldrar = родители
    svärmor = свекровь/тёща
    svärfar = свёкор/тесть
    barnbarn = внук/внучка
    tvilling = близнец
    änka = вдова
    gift = женатый/замужем
    singel = холостой/одинокий`);

  fill('pt5-samhalle', `
    regering = правительство
    parlament = парламент
    rösta = голосовать/проголосовать
    parti = партия
    statsminister = премьер-министр
    president = президент
    kung = король
    drottning = королева
    medborgare = гражданин
    demokrati = демократия
    land = страна
    kommun = муниципалитет/коммуна
    krig = война
    fred = мир
    armé = армия
    soldat = солдат
    gräns = граница
    flagga = флаг
    invandrare = иммигрант
    flykting = беженец`);

  fill('pt5-media', `
    tidning = газета
    tidskrift = журнал
    nyheter = новости
    artikel = статья
    rubrik = заголовок
    journalist = журналист
    reklam = реклама
    kanal = канал
    intervju = интервью
    sociala medier = социальные сети/соцсети
    inlägg = пост/публикация
    kommentar = комментарий
    länk = ссылка
    användare = пользователь
    logga in = входить/войти
    följare = подписчик
    dela = делиться/поделиться
    webbläsare = браузер
    fil = файл
    radera = удалять/удалить`);

  fill('pt5-miljo', `
    miljö = окружающая среда/среда
    klimat = климат
    klimatförändring = изменение климата
    föroreningar = загрязнение
    återvinning = переработка/рециклинг
    sopor = мусор
    soptunna = мусорный бак/мусорное ведро
    plast = пластик/пластмасса
    energi = энергия
    solenergi = солнечная энергия
    vindkraft = ветроэнергетика/энергия ветра
    kol = уголь
    olja = нефть
    utsläpp = выбросы
    luft = воздух
    utrotningshotad = находящийся под угрозой исчезновения/исчезающий
    översvämning = наводнение
    skogsbrand = лесной пожар
    jordbävning = землетрясение
    hållbar = устойчивый`);

  fill('pt5-lag', `
    brott = преступление
    brottsling = преступник
    tjuv = вор
    stöld = кража
    inbrott = взлом/кража со взломом
    mord = убийство
    mördare = убийца
    domstol = суд
    rättegång = судебный процесс/суд
    fängelse = тюрьма
    vittne = свидетель
    offer = жертва
    bevis = доказательство
    gripa = арестовывать/арестовать/задерживать/задержать
    skyldig = виновный
    oskyldig = невиновный
    böter = штраф
    straff = наказание
    misstänkt = подозреваемый
    vapen = оружие`);

  fill('pt5-hogtider', `
    jul = Рождество
    påsk = Пасха
    nyår = Новый год
    nyårsafton = канун Нового года/новогодняя ночь
    julafton = сочельник
    födelsedag = день рождения
    present = подарок
    tradition = традиция
    helgdag = праздник/праздничный день
    gud = бог
    religion = религия
    präst = священник
    moské = мечеть
    tempel = храм
    be = молиться/помолиться
    bön = молитва
    bibel = Библия
    ängel = ангел
    själ = душа
    fira = праздновать/отпраздновать`);

  fill('pt5-kultur', `
    konst = искусство
    konstnär = художник/артист
    målning = картина/живопись
    skulptur = скульптура
    statyn = статуя
    staty = статуя
    utställning = выставка
    galleri = галерея
    fotografi = фотография/фото
    poesi = поэзия
    dikt = стихотворение
    roman = роман
    berättelse = рассказ/история
    saga = сказка
    skådespelare = актёр
    regissör = режиссёр
    scen = сцена
    föreställning = спектакль/представление
    bio = кино/кинотеатр
    opera = опера
    serietidning = комикс`);

  fill('pt5-vetenskap', `
    vetenskap = наука
    forskare = учёный/исследователь
    forskning = исследование
    experiment = эксперимент/опыт
    labb = лаборатория
    teori = теория
    upptäckt = открытие
    uppfinning = изобретение
    fysik = физика
    kemi = химия
    biologi = биология
    atom = атом
    cell = клетка
    planet = планета
    rymden = космос
    universum = вселенная
    mikroskop = микроскоп
    temperatur = температура
    tyngdkraft = гравитация/сила тяжести
    elektricitet = электричество`);

  fill('pt5-djur', `
    tiger = тигр
    giraff = жираф
    zebra = зебра
    krokodil = крокодил
    sköldpadda = черепаха
    delfin = дельфин
    pingvin = пингвин
    kamel = верблюд
    flodhäst = бегемот/гиппопотам
    åsna = осёл
    anka = утка
    gås = гусь
    höna = курица
    tupp = петух
    duva = голубь
    papegoja = попугай
    råtta = крыса
    spindel = паук
    mygga = комар
    fluga = муха`);

  fill('pt5-klader', `
    kappa = пальто/плащ
    kostym = костюм
    slips = галстук
    jeans = джинсы
    shorts = шорты
    t-shirt = футболка
    underkläder = нижнее бельё
    pyjamas = пижама
    baddräkt = купальник
    stövlar = сапоги
    sandaler = сандалии
    gymnastikskor = кроссовки/кеды
    tofflor = тапочки
    keps = кепка/бейсболка
    hatt = шляпа
    glasögon = очки
    ficka = карман
    knapp = пуговица
    dragkedja = молния
    handväska = сумка/сумочка`);

  fill('pt5-hemmet', `
    fåtölj = кресло
    bokhylla = книжная полка/книжный шкаф
    garderob = шкаф/гардероб
    byrå = комод
    låda = ящик
    matta = ковёр
    vas = ваза
    stearinljus = свеча
    dammsugare = пылесос
    kvast = метла/веник
    hink = ведро
    strömbrytare = выключатель
    glödlampa = лампочка/лампа накаливания
    garage = гараж
    brevlåda = почтовый ящик
    hyra = снимать/арендовать
    flytta = переезжать/переехать
    städa = убирать/убрать
    diska = мыть посуду/помыть посуду
    tvätta = стирать/постирать`);

  fill('pt5-verb', `
    stå = стоять
    sitta = сидеть
    bo = жить/проживать
    leta = искать
    hitta = находить/найти
    bestämma = решать/решить
    välja = выбирать/выбрать
    försöka = пытаться/попытаться/пробовать/попробовать
    fråga = спрашивать/спросить
    svara = отвечать/ответить
    förklara = объяснять/объяснить
    visa = показывать/показать
    berätta = рассказывать/рассказать
    skratta = смеяться/засмеяться
    gråta = плакать/заплакать
    hoppa = прыгать/прыгнуть
    gilla = нравиться/любить
    behöva = нуждаться/требоваться
    använda = использовать/пользоваться
    bära = носить/нести`);

  fill('pt5-adjektiv', `
    hög = высокий
    låg = низкий
    bred = широкий
    smal = узкий
    tjock = толстый
    tunn = тонкий
    mjuk = мягкий
    hård = твёрдый/жёсткий
    våt = мокрый
    torr = сухой
    viktig = важный
    intressant = интересный
    tråkig = скучный
    konstig = странный
    farlig = опасный
    säker = безопасный/уверенный
    bekväm = удобный
    upptagen = занятой/занят
    rätt = правильный
    fel = неправильный/неверный`);

  fill('pt5-smaord', `
    i = в
    på = на
    under = под
    över = над
    bakom = за/позади
    framför = перед/впереди
    bredvid = рядом с/возле
    mellan = между
    med = с
    utan = без
    till = к/до
    från = из/от
    efter = после
    före = до/перед
    genom = через/сквозь
    mot = против/к
    eftersom = потому что/так как
    medan = пока/в то время как
    fastän = хотя/несмотря на то что
    trots = несмотря на`);

  fill('pt5-abstrakt', `
    frihet = свобода
    sanning = правда/истина
    lögn = ложь
    lycka = счастье
    sorg = горе/печаль
    rädsla = страх
    hopp = надежда
    dröm = мечта/сон
    minne = память/воспоминание
    idé = идея
    åsikt = мнение
    beslut = решение
    problem = проблема
    lösning = способ решения/выход
    möjlighet = возможность
    framtid = будущее
    anledning = причина/повод
    skillnad = разница/различие
    fördel = преимущество
    kunskap = знание/знания`);
})();
