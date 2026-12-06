// Ryska till Språks ordlistor som hittills saknade ryska (jobb, känslor, staden, tid, verb, adjektiv m.fl.).
// Fyller i w.ru för varje ord som saknar ryska, slaget på det svenska ordet (w.sv) – måste laddas efter sprak-svenpt3.js och sprak-adverb.js.
// Format per rad: svenska = ryska ("/" = flera godkända svar, det första visas). Grundform: substantiv i nominativ singular,
// verb i infinitiv (imperfektiv/perfektiv), adjektiv i maskulinum. När alla ord i en lista har ryska läggs 'ru' till i listans langs.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const fill = (id, rows) => {
    const c = sprak.categories.find(x => x.id === id); if (!c) return;
    const ru = {};
    rows.trim().split('\n').forEach(r => { const i = r.indexOf('='); if (i > 0) ru[r.slice(0, i).trim()] = r.slice(i + 1).trim(); });
    c.words.forEach(w => { if (!w.ru && ru[w.sv]) w.ru = ru[w.sv]; });
    if (c.langs && !c.langs.includes('ru') && c.words.every(w => w.ru)) c.langs.push('ru');
  };

  fill('jobb', `
    kontor = офис/контора
    möte = встреча/собрание/совещание
    chef = начальник/руководитель/шеф
    kollega = коллега
    lön = зарплата/заработная плата
    dator = компьютер
    penna = ручка/карандаш
    papper = бумага
    lärare = учитель/преподаватель
    elev = ученик/студент
    läxa = домашнее задание
    prov = экзамен/контрольная работа/тест
    skola = школа
    klassrum = класс/классная комната
    rast = перемена/перерыв
    kontrakt = контракт/договор
    semester = отпуск/каникулы
    lunchrast = обеденный перерыв/обед
    anställd = сотрудник/работник/служащий
    uppgift = задача/задание
    företag = компания/предприятие/фирма`);

  fill('kanslor', `
    arg = сердитый/злой
    rädd = испуганный
    trött = усталый
    hungrig = голодный
    törstig = хочет пить/испытывающий жажду
    nervös = нервный
    stolt = гордый
    besviken = разочарованный
    förvånad = удивлённый
    uttråkad = скучающий
    orolig = обеспокоенный/встревоженный
    lugn = спокойный
    sjuk = больной
    kär = влюблённый
    avundsjuk = завистливый/ревнивый
    glad = радостный/весёлый/счастливый
    ledsen = грустный/печальный
    generad = смущённый
    ensam = одинокий
    upphetsad = взволнованный/возбуждённый
    förvirrad = растерянный/сбитый с толку`);

  fill('staden', `
    affär = магазин
    sjukhus = больница
    kyrka = церковь
    bank = банк
    apotek = аптека
    bibliotek = библиотека
    park = парк
    torg = площадь
    bro = мост
    restaurang = ресторан
    kafé = кафе
    museum = музей
    polis = полиция
    trafikljus = светофор
    hörn = угол
    gata = улица
    hotell = гостиница/отель
    busshållplats = автобусная остановка/остановка
    tågstation = вокзал/железнодорожная станция
    skola = школа
    marknad = рынок`);

  fill('tid', `
    timme = час
    minut = минута
    sekund = секунда
    klocka = часы
    morgon = утро
    eftermiddag = вторая половина дня/день
    kväll = вечер
    år = год
    månad = месяц
    alltid = всегда
    aldrig = никогда
    ofta = часто
    ibland = иногда
    nu = сейчас/теперь
    tidigt = рано
    vecka = неделя
    dag = день
    midnatt = полночь
    snart = скоро
    kvart = четверть часа/пятнадцать минут
    igår = вчера`);

  fill('verb2', `
    komma = приходить/прийти/приезжать/приехать
    ge = давать/дать
    ta = брать/взять
    göra = делать/сделать
    veta = знать
    tänka = думать/подумать
    vilja = хотеть/захотеть
    kunna = мочь/смочь/уметь
    hjälpa = помогать/помочь
    öppna = открывать/открыть
    stänga = закрывать/закрыть
    börja = начинать/начать
    sluta = прекращать/прекратить/переставать/перестать
    vänta = ждать/подождать
    förstå = понимать/понять
    älska = любить
    köra = водить/вести
    laga mat = готовить/приготовить
    simma = плавать/плыть
    sjunga = петь/спеть
    läsa = читать/прочитать
    skriva = писать/написать
    springa = бегать/бежать
    sova = спать
    köpa = покупать/купить
    glömma = забывать/забыть`);

  fill('adjektiv', `
    vacker = красивый
    ful = некрасивый/уродливый
    dyr = дорогой
    billig = дешёвый
    lätt = лёгкий/простой
    svår = трудный/сложный
    tung = тяжёлый
    ren = чистый
    smutsig = грязный
    full = полный
    tom = пустой
    rik = богатый
    fattig = бедный
    stark = сильный
    svag = слабый
    ung = молодой
    mörk = тёмный
    ljus = светлый
    tyst = тихий
    varm = тёплый/горячий
    kall = холодный
    snabb = быстрый
    långsam = медленный
    rolig = весёлый/смешной/забавный
    trött = усталый`);

  fill('mat2', `
    frukost = завтрак
    lunch = обед/ланч
    middag = ужин/обед
    kyckling = курица/цыплёнок
    grönsaker = овощи
    frukt = фрукт/фрукты
    sallad = салат
    vin = вино
    öl = пиво
    glass = мороженое
    tårta = торт
    kaka = печенье
    lök = лук
    vitlök = чеснок
    kniv = нож
    gaffel = вилка
    sked = ложка
    tallrik = тарелка
    glas = стакан/бокал
    kopp = чашка
    bröd = хлеб
    ost = сыр
    smör = масло/сливочное масло
    ägg = яйцо
    socker = сахар
    salt = соль`);

  fill('halsa', `
    läkare = врач/доктор
    sjuksköterska = медсестра/медицинская сестра
    medicin = лекарство
    feber = температура/жар/лихорадка
    huvudvärk = головная боль
    förkylning = простуда
    hosta = кашель
    smärta = боль
    axel = плечо
    knä = колено
    fot = нога/ступня
    arm = рука
    hals = шея/горло
    ansikte = лицо
    hud = кожа
    tand = зуб
    öga = глаз
    hjärta = сердце
    blod = кровь
    plåster = пластырь
    tandläkare = стоматолог/зубной врач`);

  fill('fritid', `
    fotboll = футбол
    match = матч/игра
    lag = команда
    mål = гол/ворота
    boll = мяч
    spelare = игрок
    tränare = тренер
    simning = плавание
    löpning = бег
    gym = спортзал/тренажёрный зал
    film = фильм
    musik = музыка
    konsert = концерт
    spel = игра
    semester = отпуск/каникулы
    fest = вечеринка/праздник
    cykel = велосипед
    bok = книга
    teater = театр
    dans = танец/танцы
    vandring = поход/пеший туризм
    strand = пляж`);

  fill('teknik', `
    mobil = мобильный телефон/мобильник/телефон
    skärm = экран
    tangentbord = клавиатура
    datormus = мышь/мышка/компьютерная мышь
    lösenord = пароль
    nätet = интернет/сеть
    hemsida = сайт/веб-сайт
    mejl = электронная почта/электронное письмо/имейл
    ladda ner = скачивать/скачать/загружать/загрузить
    skicka = отправлять/отправить/посылать/послать
    batteri = батарея/аккумулятор/батарейка
    laddare = зарядное устройство/зарядка
    app = приложение
    bild = картинка/изображение/фото/фотография
    video = видео
    dator = компьютер
    surfplatta = планшет
    skrivare = принтер
    sladd = провод/кабель/шнур
    uppdatering = обновление
    sökning = поиск`);

  fill('pengar', `
    pengar = деньги
    pris = цена
    kvitto = чек/квитанция
    kontanter = наличные
    betalkort = банковская карта/карта/карточка
    rea = распродажа
    kassa = касса
    kund = клиент/покупатель
    betala = платить/заплатить
    sälja = продавать/продать
    låna = занимать/занять/брать взаймы
    spara = копить/накопить/экономить/сэкономить
    gratis = бесплатно/бесплатный
    växel = сдача/мелочь
    bank = банк
    plånbok = кошелёк/бумажник
    mynt = монета
    sedel = банкнота/купюра
    dyr = дорогой
    billig = дешёвый
    rabatt = скидка`);

  fill('smaord', `
    kanske = может быть/возможно
    alltså = значит/итак/то есть
    egentligen = на самом деле/вообще-то
    nästan = почти
    redan = уже
    fortfarande = всё ещё/до сих пор
    tillsammans = вместе
    ensam = один/одна/в одиночестве
    överallt = везде/всюду
    ingenting = ничего/ничто
    någon = кто-то/кто-нибудь
    ingen = никто
    allt = всё
    självklart = конечно/разумеется/само собой
    lycka till = удачи
    grattis = поздравляю/поздравляем
    ingen fara = ничего страшного/не беда/без проблем
    vad synd = как жаль/жаль
    tyvärr = к сожалению
    verkligen = действительно/правда
    också = тоже/также
    bara = только/просто
    absolut = абсолютно/безусловно/обязательно`);

  fill('natur2', `
    ekorre = белка
    uggla = сова
    orm = змея
    groda = лягушка
    fjäril = бабочка
    bi = пчела
    myra = муравей
    val = кит
    haj = акула
    apa = обезьяна
    lejon = лев
    elefant = слон
    gräs = трава
    sten = камень
    sand = песок
    ö = остров
    öken = пустыня
    vulkan = вулкан
    hund = собака
    katt = кошка/кот
    fågel = птица
    träd = дерево
    blomma = цветок
    flod = река`);

  fill('yrken', `
    lärare = учитель/преподаватель
    läkare = врач/доктор
    sjuksköterska = медсестра/медицинская сестра
    polis = полицейский
    kock = повар
    bonde = фермер/крестьянин
    snickare = плотник/столяр
    frisör = парикмахер
    advokat = адвокат/юрист
    ingenjör = инженер
    tandläkare = стоматолог/зубной врач
    brandman = пожарный
    pilot = пилот/лётчик
    författare = писатель/автор
    städare = уборщик/уборщица`);

  fill('vader', `
    väder = погода
    åska = гром/гроза
    blixt = молния
    dimma = туман
    storm = буря/шторм
    is = лёд
    frost = мороз/иней
    regnbåge = радуга
    hagel = град
    paraply = зонт/зонтик
    soligt = солнечно
    molnigt = облачно/пасмурно
    blåsigt = ветрено
    varmt = тепло/жарко
    kallt = холодно`);

  fill('koket', `
    stekpanna = сковорода/сковородка
    kastrull = кастрюля
    ugn = духовка/печь
    spis = плита
    diskmaskin = посудомоечная машина/посудомойка
    frys = морозильник/морозилка
    skärbräda = разделочная доска
    vispa = взбивать/взбить
    koka = варить/сварить/кипятить/вскипятить
    steka = жарить/пожарить
    baka = печь/испечь
    salt = соль
    peppar = перец
    mjöl = мука
    recept = рецепт`);

  fill('skolan', `
    skola = школа
    klassrum = класс/классная комната
    elev = ученик/школьник
    läxa = домашнее задание
    penna = ручка/карандаш
    sudd = ластик/резинка
    linjal = линейка
    bok = книга/учебник
    ryggsäck = рюкзак
    rast = перемена
    prov = контрольная работа/экзамен/тест
    bibliotek = библиотека
    tavla = доска
    matematik = математика
    lära sig = учиться/научиться/учить/выучить`);

  fill('sport', `
    fotboll = футбол
    boll = мяч
    mål = гол/ворота
    lag = команда
    domare = судья/арбитр
    simma = плавать/плыть
    springa = бегать/бежать
    cykla = кататься на велосипеде/ездить на велосипеде
    skidor = лыжи
    vinna = выигрывать/выиграть/побеждать/победить
    förlora = проигрывать/проиграть
    match = матч/игра
    träna = тренироваться/тренировать
    medalj = медаль
    spelare = игрок`);

  fill('musik', `
    musik = музыка
    sång = песня/пение
    sjunga = петь/спеть
    dansa = танцевать/станцевать
    gitarr = гитара
    piano = пианино/фортепиано/рояль
    trumma = барабан
    fiol = скрипка
    konsert = концерт
    kör = хор
    lyssna = слушать/послушать
    spela = играть/сыграть
    röst = голос
    ton = нота/тон/звук
    publik = публика/зрители/аудитория`);

  fill('vilda', `
    björn = медведь
    varg = волк
    räv = лиса
    älg = лось
    uggla = сова
    örn = орёл
    ekorre = белка
    igelkott = ёж
    fjäril = бабочка
    bi = пчела
    myra = муравей
    groda = лягушка
    orm = змея
    val = кит
    haj = акула`);

  fill('frukt', `
    äpple = яблоко
    päron = груша
    banan = банан
    apelsin = апельсин
    citron = лимон
    jordgubbe = клубника
    vindruva = виноград/виноградина
    körsbär = вишня/черешня
    morot = морковь/морковка
    potatis = картофель/картошка
    tomat = помидор/томат
    gurka = огурец
    lök = лук
    vitlök = чеснок
    sallad = салат/латук`);

  fill('vagen', `
    vänster = налево/слева/левый
    höger = направо/справа/правый
    rakt fram = прямо
    korsning = перекрёсток
    hörn = угол
    bro = мост
    gata = улица
    torg = площадь
    karta = карта
    nära = близко/рядом
    långt = далеко
    norr = север
    söder = юг
    öster = восток
    väster = запад`);

  fill('handla', `
    affär = магазин
    pris = цена
    dyr = дорогой
    billig = дешёвый
    köpa = покупать/купить
    sälja = продавать/продать
    betala = платить/заплатить
    kvitto = чек/квитанция
    kassa = касса
    kundvagn = тележка/тележка для покупок
    storlek = размер
    rea = распродажа
    pengar = деньги
    kort = карта/карточка
    öppet = открыто`);

  fill('havet', `
    hav = море/океан
    strand = пляж/берег
    våg = волна
    sand = песок
    snäcka = ракушка/раковина
    båt = лодка/катер
    hamn = порт/гавань
    fyr = маяк
    ö = остров
    kust = побережье/берег
    simma = плавать/плыть
    solkräm = солнцезащитный крем
    handduk = полотенце
    fisk = рыба
    mås = чайка`);

  fill('skogen', `
    skog = лес
    träd = дерево
    gren = ветка
    blad = лист
    rot = корень
    mossa = мох
    svamp = гриб
    bär = ягода
    sten = камень
    stig = тропа/тропинка
    bäck = ручей
    tält = палатка
    eld = огонь/костёр
    myra = муравей
    kotte = шишка`);

  fill('trafik', `
    bil = машина/автомобиль
    väg = дорога
    trafikljus = светофор
    parkering = парковка/стоянка
    körkort = водительские права/права
    bensin = бензин
    däck = шина
    ratt = руль
    bälte = ремень безопасности/ремень
    olycka = авария/несчастный случай
    kö = пробка/очередь
    köra = водить/ехать
    bromsa = тормозить/затормозить
    cykelbana = велодорожка
    övergångsställe = пешеходный переход/зебра`);

  fill('adverb', `
    nu = сейчас/теперь
    sedan = потом/затем/после
    snart = скоро
    redan = уже
    fortfarande = всё ещё/до сих пор
    alltid = всегда
    aldrig = никогда
    ofta = часто
    ibland = иногда
    sällan = редко
    idag/i dag = сегодня
    imorgon/i morgon = завтра
    igår/i går = вчера
    här = здесь/тут
    där = там
    överallt = везде/всюду
    ingenstans = нигде
    inne = внутри
    ute = снаружи/на улице
    upp = вверх/наверх
    ner/ned = вниз
    långt bort = далеко
    nära = близко/рядом
    mycket = очень/много
    lite = немного/чуть-чуть
    ganska = довольно
    för = слишком
    nästan = почти
    bara = только/просто
    också = тоже/также
    kanske = может быть/возможно
    säkert = наверняка/конечно
    verkligen = действительно/правда
    tyvärr = к сожалению
    lyckligtvis = к счастью
    snabbt = быстро
    långsamt = медленно
    tillsammans = вместе
    genast = сразу/немедленно
    plötsligt = вдруг/внезапно
    äntligen = наконец
    tidigt = рано
    sent = поздно
    bra = хорошо
    dåligt = плохо
    tillbaka = назад/обратно
    igen = снова/опять
    förmodligen = вероятно/наверное/скорее всего
    egentligen = на самом деле/вообще-то
    ungefär = примерно/приблизительно/около`);
})();
