// Ryska till de 12 pt7-ämnena (Språk). Samma format som sprak-ru.js: svenska = ryska ("/" = flera godkända svar, det första visas).
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const fill = (id, rows) => {
    const c = sprak.categories.find(x => x.id === id); if (!c) return;
    const ru = {};
    rows.trim().split('\n').forEach(r => { const i = r.indexOf('='); if (i > 0) ru[r.slice(0, i).trim()] = r.slice(i + 1).trim(); });
    c.words.forEach(w => { if (!w.ru && ru[w.sv]) w.ru = ru[w.sv]; });
    if (c.langs && !c.langs.includes('ru') && c.words.every(w => w.ru)) c.langs.push('ru');
  };

  fill('pt7-moten', `
    dagordning = повестка дня
    protokoll = протокол
    presentation = презентация
    sammanträde = заседание/совещание
    uppdrag = задание/поручение
    arbetsbelastning = рабочая нагрузка/загруженность
    arbetskamrat = коллега/сослуживец
    lönebesked = расчётный листок
    löneförhöjning = повышение зарплаты/прибавка к зарплате
    avskedande = увольнение
    tjänstledighet = отпуск без сохранения содержания/административный отпуск
    föräldraledighet = декретный отпуск/отпуск по уходу за ребёнком
    övertid = сверхурочная работа/сверхурочные
    anställningsavtal = трудовой договор
    praktikant = стажёр/практикант
    team = команда
    leverans = поставка/доставка
    konkurrent = конкурент
    avtal = договор/соглашение
    kaffepaus = кофе-брейк/перерыв на кофе`);

  fill('pt7-ratten', `
    rättssal = зал суда/зал судебных заседаний
    förundersökning = предварительное следствие
    rättshjälp = юридическая помощь
    åklagare = прокурор
    alibi = алиби
    åtalad = подсудимый/обвиняемый
    dom = приговор/решение суда
    åtal = обвинение
    stämning = иск/повестка в суд
    häkte = следственный изолятор/предварительное заключение
    villkorlig dom = условный приговор/условное наказание
    frikänna = оправдать
    döma = осудить/судить
    överklaga = обжаловать/подавать апелляцию
    målsägande = потерпевший/истец
    jury = присяжные/жюри
    förhör = допрос
    lagstiftning = законодательство
    skadestånd = возмещение ущерба/компенсация
    försvar = защита`);

  fill('pt7-historia', `
    slaveri = рабство
    korståg = крестовый поход
    slag = битва/сражение
    adel = дворянство/знать
    bondeuppror = крестьянское восстание
    gravhög = курган/могильный холм
    pest = чума
    kejsare = император
    revolution = революция
    imperium = империя
    medeltiden = Средневековье/средние века
    upptäcktsresande = исследователь/первооткрыватель
    erövring = завоевание
    renässans = Ренессанс/Возрождение
    riddare = рыцарь
    vapenvila = перемирие
    fästning = крепость
    uppror = восстание/мятеж
    kolonialism = колониализм
    arkeologi = археология`);

  fill('pt7-matte', `
    addition = сложение
    subtraktion = вычитание
    multiplikation = умножение
    division = деление
    bråk = дробь
    procent = процент
    kvadrat = квадрат
    diameter = диаметр
    decimal = десятичная дробь
    vinkel = угол
    medelvärde = среднее значение/среднее арифметическое
    ekvation = уравнение
    summa = сумма
    produkt = произведение
    potens = степень
    omkrets = периметр/окружность
    yta = площадь/поверхность
    volym = объём
    diagonal = диагональ
    bredd = ширина`);

  fill('pt7-fotboll', `
    stolpe = штанга/стойка ворот
    målvakt = вратарь
    anfallare = нападающий
    försvarare = защитник
    mittfältare = полузащитник
    linjedomare = боковой судья/судья на линии
    straffläggning = серия пенальти
    hörna = угловой удар/угловой
    frispark = штрафной удар/штрафной
    offside = офсайд/вне игры
    gult kort = жёлтая карточка
    rött kort = красная карточка
    halvlek = тайм
    lagkapten = капитан команды
    supporter = болельщик/фанат
    läktare = трибуна
    transfer = трансфер
    avspark = начальный удар/стартовый удар
    passning = пас/передача
    skott = удар/выстрел`);

  fill('pt7-karneval', `
    karneval = карнавал
    samba = самба
    dräkt = костюм/наряд
    dansare = танцор
    paraden = парад
    sambaskola = школа самбы
    slagverk = ударные инструменты/ударные
    festival = фестиваль
    mask = маска
    rytm = ритм
    trumma = барабан
    glitter = блёстки
    vagn = платформа/повозка/колесница
    konfetti = конфетти
    serpentin = серпантин
    favela = фавела
    bossa nova = босса-нова
    capoeira = капоэйра
    caipirinha = кайпиринья
    feijoada = фейжоада`);

  fill('pt7-aktier', `
    aktie = акция
    börs = биржа/фондовая биржа
    investerare = инвестор
    utdelning = дивиденд/дивиденды
    vinst = прибыль
    förlust = убыток/потеря
    inflation = инфляция
    aktieägare = акционер
    obligation = облигация
    riskkapital = венчурный капитал/рисковый капитал
    kapital = капитал
    sparande = сбережения/накопления
    räntesänkning = снижение процентной ставки/снижение ставки
    konkurs = банкротство
    tillväxt = рост
    konkurrens = конкуренция
    omsättning = оборот/выручка
    fond = фонд
    kris = кризис
    låg konjunktur = спад/рецессия`);

  fill('pt7-val', `
    valkrets = избирательный округ
    röst = голос
    valdeltagande = явка избирателей/явка
    valsedel = избирательный бюллетень/бюллетень
    kandidat = кандидат
    koalition = коалиция
    ledamot = член/депутат
    valbar = имеющий право быть избранным/правомочный
    talman = спикер/председатель парламента
    grundlag = конституция/основной закон
    minister = министр
    opposition = оппозиция
    majoritet = большинство
    valkampanj = избирательная кампания/предвыборная кампания
    folkomröstning = референдум
    diktatur = диктатура
    valresultat = результаты выборов/итоги выборов
    väljare = избиратель
    lagförslag = законопроект
    protest = протест`);

  fill('pt7-traning', `
    träna = тренироваться
    träningspass = тренировка
    cykling = езда на велосипеде/велоспорт
    styrketräning = силовая тренировка/силовые тренировки
    träningsvärk = мышечная боль после тренировки/крепатура
    uthållighet = выносливость
    uppvärmning = разминка
    stretcha = растягиваться/делать растяжку
    kondition = физическая форма/выносливость
    viktminskning = похудение/снижение веса
    kost = питание/диета
    protein = белок/протеин
    vila = отдых
    vätska = жидкость
    ork = силы/энергия
    skada = травма
    hantel = гантель
    yoga = йога
    maraton = марафон
    stegräknare = шагомер`);

  fill('pt7-stadning', `
    damsuga = пылесосить
    dammtrasa = тряпка для пыли
    moppa = мыть пол шваброй/протирать шваброй
    mopp = швабра
    skurhink = ведро
    sopa = подметать
    skurborste = щётка для мытья полов/щётка
    sopskyffel = совок
    damma = вытирать пыль
    disktrasa = тряпка для посуды/посудная тряпка
    diskmedel = средство для мытья посуды
    tvättmedel = стиральный порошок/моющее средство
    strykjärn = утюг
    stryka = гладить
    tvättkorg = корзина для белья
    skurmedel = чистящее средство
    sopsäck = мешок для мусора/мусорный пакет
    torktumlare = сушильная машина
    klädnypa = прищепка
    fönsterputsa = мыть окна`);

  fill('pt7-bostad', `
    månadshyra = ежемесячная арендная плата/арендная плата за месяц
    hyresvärd = арендодатель/хозяин квартиры
    hyresgäst = арендатор/квартирант/жилец
    hyreskontrakt = договор аренды
    depositionsavgift = залог/депозит
    inflyttning = въезд/заселение
    flyttlåda = коробка для переезда/коробка
    hyresavi = счёт за аренду/квитанция за аренду
    trappuppgång = лестничная клетка/подъезд
    bostadsområde = жилой район/жилой массив
    fastighet = недвижимость/недвижимое имущество
    källare = подвал
    andrahandskontrakt = договор субаренды/субаренда
    lägenhet = квартира
    våning = этаж
    bostadsrätt = жилищный кооператив/кооперативная квартира
    bolån = ипотека/ипотечный кредит
    mäklare = риелтор/агент по недвижимости
    visning = просмотр квартиры/показ
    möblerad = меблированный`);

  fill('pt7-myndighet', `
    postfack = абонентский ящик/почтовый ящик
    brev = письмо
    paket = посылка
    brevbärare = почтальон
    rekommenderat brev = заказное письмо
    adress = адрес
    postnummer = почтовый индекс/индекс
    avsändare = отправитель
    mottagare = получатель
    blankett = бланк/форма
    följesedel = накладная/товарная накладная
    underskrift = подпись
    ärende = дело/вопрос
    ID-kort = удостоверение личности
    kö = очередь
    lapp = талон/бумажка
    stämpel = печать/штамп
    kopia = копия
    skatteverket = налоговая служба/налоговое управление
    medborgarskap = гражданство`);
})();
