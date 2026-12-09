// Vad ryssar faktiskt säger: slang, chattspråk, idiom, ordspråk, svåröversatta ord, interjektioner, kultur, tilltal m.m.
// Format per rad: svenska = engelska = ryska ("/" = flera godkända svar, det första visas). Ryska utan betoningstecken.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const seenRu = new Set();
    const words = rows.trim().split('\n').map(r => { const [sv, en, ru] = r.split('=').map(s => s.trim()); return { sv, en, ru }; })
      .filter(w => {
        if (!w.sv || !w.en || !w.ru) return false;
        const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false;
        const q = key(w.ru.split('/')[0]);
        if (seenRu.has(q)) return false;
        seenRu.add(q); k.forEach(x => have.add(x)); return true;
      });
    sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'ru'], words });
  };

  cat('rs2-slang', '🇷🇺 Slang och vardagsord', '😎', `
    häftigt, schysst (slang) = cool, awesome = круто
    jättebra, grymt = great, super = классно
    njutning, stor kick (slang) = bliss, a real kick = кайф
    fest, häng, krets av vänner = hangout, party, crowd = тусовка
    stålar, cash (slang) = dough, cash = бабки
    bil, åk (slang) = car, wheels = тачка
    snubbe, kille (slang) = dude, guy = чувак
    skämt, kul grej, rolig sak = joke, a funny thing = прикол
    fantastiskt, grymt bra = awesome, fantastic = зашибись
    bakslag, besvikelse, pannkaka (slang) = letdown, bummer = облом
    strunt, skit (milt) = nonsense, crap (mild) = фигня
    dumheter, struntprat = rubbish, nonsense = ерунда
    kompis, polare = buddy, mate = братан
    grej, sak, pryl = thing, stuff = штука
    sluta tjafsa, strunt samma = never mind, forget it = забей
    snyggt!, bra gjort! = nice one! = молодец!
    tråkigt, trist (slang) = boring, lame = скука
    knäpp, tokig (vardagligt) = crazy, nuts = чокнутый
    jättemycket, massor (slang) = tons, loads = куча
    mysigt, gemytligt = cosy, homely = уютно
    chans, möjlighet (vardagligt) = chance, shot = шанс
    ta det lugnt, slappna av = chill out = расслабься
    festa, ha kul = to party, to have fun = тусить
    lämna, dra, stick = to leave, to scram = смотаться
    ordna, fixa (slang) = to sort out, to fix up = замутить
    tjej, brud (slang) = chick, girl = телка
    kille, grabb (slang) = guy, bloke = парень
    kul typ, original = quirky person, character = прикольный
    helt tokigt, galet = wild, insane = жесть
    pinsamt, genant = cringe, embarrassing = кринж
    gratis = for free = бесплатно
    fusk, hjälpmedel vid prov = cheat sheet = шпаргалка
    plugga, hänga i böckerna = to cram = зубрить
    bli full (slang) = to get wasted = напиться
    baksmälla = hangover = похмелье
    snabbt, rappt (vardagligt) = quickly, pronto = мигом
    sjukt bra (slang) = insanely good = офигенно
    ta det lugnt, ingen fara = no worries, easy = не парься
  `);

  cat('rs2-chatt', '🇷🇺 Chatt och internetryska', '💬', `
    tack (förkortat) = thx = спс
    snälla (förkortat) = pls = пжлст
    skrattar högt (lol) = lol = лол
    skrattar (jag ryter) = I'm laughing = ржу
    är någon här? = anybody here? = кто здесь
    smileyikon = emoticon, emoji = смайлик
    röstmeddelande = voice message = голосовое
    meddelande = message = сообщение
    ring mig tillbaka = call me back = перезвони
    skriv till mig = text me = напиши мне
    jag är på väg (chatt) = on my way = еду
    jag är hemma = I'm home = я дома
    okej (chatt) = ok = ок
    ingen orsak (chatt) = np = не за что
    förlåt (kort) = sorry (short) = сорян
    förresten (chatt) = btw = кстати
    på riktigt, ärligt = seriously, for real = реально
    förstått, uppfattat = got it = понял
    helt rätt, jag håller med = agreed = согласен
    min åsikt, enligt mig = IMO = имхо
    långt inlägg, lång text = wall of text = простыня
    ghosta, inte svara = to ghost = игнорить
    gillamarkering = like = лайк
    prenumerera, följa = to subscribe, to follow = подписаться
    blockera = to block = заблокировать
    skicka foto = send a photo = скинь фото
    skicka plats = share location = скинь геолокацию
    skicka länk = send the link = скинь ссылку
    kommer snart (chatt) = brb = скоро буду
    god natt (chatt) = gn = спокойной ночи
    kram (chatt) = hug = обнимаю
    lösenord = password = пароль
    utan att läsa (inget svar) = read, no reply = прочитано
    vem är online? = who's online? = кто в сети
    snälla, snälla! (vädjande) = pretty please = пожалуйста-пожалуйста
    vad hände? (chatt) = what happened? = что случилось
    skratt (kort) = haha = хах
  `);

  cat('rs2-idiom', '🇷🇺 Idiom och bildliga uttryck', '🎭', `
    slöa, dra benen efter sig (bildl.: slå klubbor) = to idle, to loaf = бить баклуши
    föra bakom ljuset (leda i näsan) = to string someone along = водить за нос
    göra en höna av en fjäder (mygga till elefant) = to make a mountain out of a molehill = делать из мухи слона
    som en blixt från klar himmel (snö på huvudet) = out of the blue = как снег на голову
    en björntjänst = a disservice (bear's service) = медвежья услуга
    många kockar förstör soppan (sju barnflickor) = too many cooks spoil the broth = у семи нянек дитя без глазу
    bättre vänner än pengar (ha inte hundra rubel) = a friend in need = не имей сто рублей, а имей сто друзей
    det är ingen fara på taket (ingen brådska) = no hurry = не горит
    slå två flugor i en smäll = to kill two birds with one stone = убить двух зайцев
    gå som katten kring het gröt = to beat around the bush = ходить вокруг да около
    ta tjuren vid hornen = to take the bull by the horns = брать быка за рога
    hälla olja på elden = to add fuel to the fire = подливать масло в огонь
    ingenting alls (inte en tråd) = nothing at all = ни черта
    vara i samma båt = to be in the same boat = сидеть в одной лодке
    fånga två harar samtidigt = to chase two hares = за двумя зайцами погонишься
    ligga i lä, lugnt och tryggt = to be snug = как у Христа за пазухой
    ljuga lika bra som en grå hingst = to lie through one's teeth = врать как сивый мерин
    sitta i klistret = to be in a pickle = попасть впросак
    få skrattet i halsen, gapa av förvåning = to be flabbergasted = остолбенеть
    den som lever får se = time will tell = поживём увидим
    huvudet på spel = to put one's neck on the line = рисковать головой
    kasta pengar i sjön (ut genom fönstret) = to waste money = выбрасывать деньги на ветер
    helt ur led = in a total mess = вверх дном
    inte komma på tal = out of the question = и речи быть не может
    vara torr bakom öronen (inte) = to be green = молоко на губах не обсохло
    läsa rader (läxa) för någon = to give a talking-to = читать мораль
    göra sig till, hovera = to put on airs = задирать нос
    inte tro sina ögon = not to believe one's eyes = глазам своим не верить
  `);

  cat('rs2-ordsprak', '🇷🇺 Ryska ordspråk', '📜', `
    se upp, ingen fara när man tänker sig för = measure twice, cut once = семь раз отмерь, один раз отрежь
    gammal vän bättre än två nya = old friends are best = старый друг лучше новых двух
    lugna ner dig, tiden läker = time heals = время лечит
    mycket skrik, lite ull = much cry, little wool = много шума из ничего
    övning ger färdighet = practice makes perfect = повторение — мать учения
    man lär så länge man lever = live and learn = век живи, век учись
    kärlek kan inte köpas = money can't buy love = за деньги любви не купишь
    skynda långsamt = more haste, less speed = тише едешь, дальше будешь
    skratta bäst som skrattar sist = he who laughs last = хорошо смеётся тот, кто смеётся последним
    ingen rök utan eld = no smoke without fire = нет дыма без огня
    morgonstund har guld i mun = the early bird = кто рано встаёт, тому бог подаёт
    ögonen fruktar, händerna gör = eyes are afraid, hands do = глаза боятся, а руки делают
    ge inte upp, tålamod = patience and effort = терпение и труд всё перетрут
    gäster är en gåva = hospitality = гость в дом — бог в дом
    mod är halva striden = fortune favours the brave = смелость города берёт
    gör inte åt andra vad du ej vill själv = do as you would be done by = не рой другому яму
    ta inte upp gammalt = let sleeping dogs lie = что было, то прошло
    se dig om i huset = charity begins at home = своя рубашка ближе к телу
    ord är silver, tystnad guld = speech is silver = слово — серебро, молчание — золото
    räkna inte kycklingarna innan de kläckts = don't count chickens = цыплят по осени считают
    allt har sin tid = all in good time = всему своё время
    är man död, hjälper inte gråt = no use crying over spilt milk = слезами горю не поможешь
    bra start är halva jobbet = well begun is half done = хорошее начало — половина дела
    den som är rädd för vargar går inte i skogen = nothing ventured = волков бояться — в лес не ходить
    nöden har ingen lag = needs must = нужда закон не знает
  `);

  cat('rs2-svaroversatt', '🇷🇺 Svåröversatta ord', '💭', `
    djup längtan och själsvånda = yearning, melancholy = тоска
    kanske det går vägen, på lyckan = maybe, hoping for luck = авось
    absolut, garanterat (kommer att) = definitely, without fail = обязательно
    själ, innersta väsen = soul = душа
    banal vulgäritet, smaklös ytlighet = banality, vulgarity = пошлость
    själslig plåga, känslosam utbrott = emotional anguish = надрыв
    umgänge kring bordet, långa kvällar = informal evening gatherings = посиделки
    sommarstuga (rysk) = dacha, country house = дача
    något gratis, snålskjuts = freebie, something for nothing = халява
    köket (där de viktiga samtalen förs) = the kitchen (for heart-to-hearts) = кухня
    längtan hem, vemod = nostalgia, wistfulness = ностальгия
    tålamod, uthärda = to endure, patience = терпение
    skam, otäck känsla = shame, awkward feeling = стыд
    vanligt folk, folket = the common people = народ
    sanning (som rättvisa) = truth, justice = правда
    sanning (faktum) = truth, fact = истина
    nåd, förbarmande = pity, compassion = жалость
    vänlig själ, godhjärtad = kind soul = добрая душа
    ett glas (för att skåla) = a toast = тост
    ryskt gästfrihet, bjuda på = hospitality, treat = угощение
    att gnälla, jämra sig = to whine, to grumble = ныть
    kärva tider, svårigheter = hardship, trouble = беда
    lycka, tur (att hända) = luck, happiness = счастье
    vilja, frihet = will, freedom = воля
    liv, tillvaro (hård vardag) = way of life, daily grind = быт
    någon utan fast plats = (a) drifter = бродяга
    främmande, utomstående = alien, outsider = чужой
  `);

  cat('rs2-interj', '🇷🇺 Utrop och interjektioner', '❗', `
    Oj! = Oops! Oh! = Ой!
    Wow! Vilken grej! = Wow! = Ух ты!
    Äsch! Fan! (milt) = Darn! = Блин!
    Herregud! (milt) = Good grief! = Ё-моё!
    Det var som tusan! = No way! = Ничего себе!
    Aj! = Ouch! = Ай!
    Usch! = Yuck! Ugh! = Фу!
    Åh nej! = Oh no! = Ой-ой-ой!
    Hurra! = Hooray! = Ура!
    Jaså! Verkligen? = Oh really? = Ну надо же!
    Titta! = Look! = Смотри!
    Håll tyst! = Quiet! = Тише!
    Aha! = Aha! = Ага!
    Hm... = Hmm... = Хм...
    Pust! Suck! = Phew! = Уф!
    Nej men! = Well I never! = Вот это да!
    Jösses! = Gosh! = Боже мой!
    Åh! (förtjusning) = Aww! = Ах!
    Vad skönt! = What a relief! = Слава богу!
    Så synd! = What a pity! = Жалко!
    Hallå! (uppmärksamhet) = Hey! = Эй!
    Kom igen! = Come on! = Давай!
    Hoppsan! = Whoops! = Опа!
    Skål! = Cheers! = На здоровье!
    Aha, där ser man! = Well well! = Надо же!
  `);

  cat('rs2-krafts', '🇷🇺 Milda kraftuttryck och mat', '🙊', `
    mild svordom: fan! (vanligt, ofarligt) = darn! = блин
    djävul, fan (ordagrant, relativt mild) = damn, devil = чёрт
    strunt, skräp (mild) = rubbish (mild) = фигня
    skräp (något mer vardagligt) = junk, trash = хрень
    Skärpning! Vad är det med dig? = What's wrong with you? = Ты что?
    Fy tusan! = Damn it! = Чёрт побери!
    Vad i hela världen? = What on earth? = Что за чёрт?
    Dumbom (mild) = idiot, fool (mild) = дурак
    Tok, galning (mild) = nutcase, crazy = псих
    Fåntratt, fåne = silly person = балбес
    Dumskalle = blockhead = болван
    Skärp dig! = Get a grip! = Возьми себя в руки!
    Håll käften (oartigt) = shut up (rude) = заткнись
    Håll tyst (artigare) = be quiet (polite) = помолчи
    Stick! (ohövligt) = Get lost! (rude) = Отстань!
    Dra åt skogen! (hårt men inte mat) = Get lost! = Иди ты!
    ryskt grovt språk (grova svordomar) = obscene language = мат
    hur man ber om ursäkt för svordom = excuse my language = извините за выражение
    inte i ordnade sammanhang (obscent) = indecent = неприлично
    bra uttryck att ersätta svordomar = a good substitute for swearing = ёлки-палки
    obehagligt språkbruk = foul language = нецензурная лексика
    ohyfsat uppträdande = rude behaviour = хамство
    mat är mycket grovt = obscenity is very vulgar = мат очень грубый
    förbjudet i media = banned in media = запрещено в СМИ
  `);

  cat('rs2-kultur', '🇷🇺 Kultur och vardag', '🏠', `
    delad lägenhet (gammal sovjetisk) = communal flat = коммуналка
    trapphus, uppgång = stairwell, entrance = подъезд
    minibuss (taxi på fast rutt) = shared minibus = маршрутка
    pendeltåg på landet = suburban train = электричка
    degknyten med köttfyllning = meat dumplings = пельмени
    rödbetssoppa = borscht = борщ
    tunna pannkakor = thin pancakes = блины
    te med små kringlor = tea with bagel rings = чай с баранками
    rysk bastu = banya (sauna) = баня
    nyår (största högtiden) = New Year = Новый год
    kvinnodagen, 8 mars = Women's Day = 8 марта
    segerdagen, 9 maj = Victory Day = 9 мая
    julafton (ortodox, 7 januari) = Orthodox Christmas = Рождество
    pannkaksveckan (före fastan) = Maslenitsa = Масленица
    påsk = Easter = Пасха
    sovjetisk höghuslägenhet (för alla) = Soviet-era block flat = хрущёвка
    kolonilott, odlingslott = allotment, garden plot = огород
    fiskbullar, hemlagad mat = home-cooked meal = домашняя еда
    rysk saltgurka = pickled cucumber = солёный огурёк
    inlagd, syrad kål = sauerkraut = квашеная капуста
    tvaroggrädde = sour cream (smetana) = сметана
    gryta, fylld kålrulle = cabbage rolls = голубцы
    kall rysk soppa med kvass = cold kvass soup = окрошка
    pirog, bakverk = pie = пирог
    ryska salladen (Olivier) = Olivier salad = оливье
    sill under pälsrock = herring under a fur coat = селёдка под шубой
    vodka = vodka = водка
    samovar = samovar = самовар
    tofflor (gäster får på sig) = house slippers = тапочки
    ta av skorna vid dörren = take off shoes at door = снимать обувь
    köksbord = kitchen table = кухонный стол
    bubbelvatten, mineralvatten = sparkling water = газировка
    kvass (brödvätska) = kvass = квас
    sparsam, sovjetisk brist = shortage, deficit = дефицит
    stå i kö = to queue = стоять в очереди
    bostadsområde med höghus = housing estate = микрорайон
    parkett i gamla hus, golv = old floor = паркет
    nyårsgran = New Year tree = ёлка
    Farfar Frost = Grandfather Frost = Дед Мороз
    snöflicka, barnbarnet = Snow Maiden = Снегурочка
  `);

  cat('rs2-tilltal', '🇷🇺 Titlar och tilltal', '🗣️', `
    herr (formellt, historiskt) = sir, Mr = господин
    kamrat (sovjetiskt) = comrade = товарищ
    flicka! (ropa på servitris) = miss! (waitress) = девушка!
    herrn! (ropa på främmande man) = sir! = мужчина!
    farbror (äldre man, barn säger) = uncle = дядя
    moster, tant = auntie = тётя
    farmor, mormor, tant = granny = бабушка
    farfar, morfar = grandpa = дедушка
    namn + fadersnamn (Ivan Ivanovitj) = first name + patronymic = Иван Иванович
    fadersnamn (efter pappans namn) = patronymic = отчество
    efternamn = surname = фамилия
    förnamn = first name = имя
    Maria, kallad Masja = Masha (diminutive) = Маша
    Alexander, kallad Sasja = Sasha (diminutive) = Саша
    Ivan, Vanja = Vanya = Ваня
    fru (artigt, med efternamn) = Mrs = госпожа
    medborgare (officiellt) = citizen = гражданин
    unge man! = young man! = молодой человек!
    ung dam! = young lady! = барышня!
    kära du (vänligt) = dear = дорогой
    min kära, älskling = darling = милая
    chef, bossen = boss = начальник
    kollega = colleague = коллега
    granne = neighbour = сосед
    ni (artig tilltalsform) = you (formal) = вы
    du (informell) = you (informal) = ты
    gå över till "du" = to switch to "ty" = перейти на «ты»
    bror (kamratligt tilltal) = bro = брат
    pappa, farsan = dad = папа
    mamma, morsan = mum = мама
  `);

  cat('rs2-region', '🇷🇺 Regionala och språkliga skillnader', '🗺️', `
    entré i Sankt Petersburg = front door (Petersburg) = парадная
    vitt formbröd (St Petersburg) = loaf (Moscow: baton) = батон
    liten rund limpa (Moskva) = loaf (Moscow: bulka) = булка
    trottoarkant (Petersburg) = kerb (Petersburg) = поребрик
    trottoarkant (Moskva) = kerb (Moscow) = бордюр
    Moskvabo = Muscovite = москвич
    petersburgare = Petersburger = питерский
    plastpåse (ibland "mayka") = plastic bag = пакет
    pappkaffe (kaffe att ta med) = coffee to go = кофе с собой
    ryska i Ukraina = Russian in Ukraine = русский в Украине
    ryska i Kazakstan = Russian in Kazakhstan = русский в Казахстане
    ukrainska språket = Ukrainian = украинский
    kazakiska = Kazakh = казахский
    ryska som andra språk = Russian as a second language = русский как второй язык
    dialekt = dialect = диалект
    småstad, landsbygd = provincial town = провинция
    huvudstad = capital = столица
    Sibirien = Siberia = Сибирь
    byn, landsbygden = village = деревня
    kosack = Cossack = казак
    ryska federationen = Russian Federation = Российская Федерация
    CIS-länder = CIS countries = страны СНГ
    Sovjetunionen = Soviet Union = Советский Союз
    "ryss" (etniskt) = ethnic Russian = русский
    "rysk" (medborgare) = Russian citizen = россиянин
  `);

  cat('rs2-samtal', '🇷🇺 Samtal och artiga undanflykter', '💬', `
    Hur mår du? (vanligt) = How are you? = Как дела?
    Inte illa. = Not bad. = Нормально.
    Lite av varje. = So-so. = Так себе.
    Jag ska fundera på det. = I'll think about it. = Я подумаю.
    Vi får se. = We'll see. = Посмотрим.
    Jag är lite upptagen. = I'm a bit busy. = Я немного занят.
    Kanske en annan gång. = Maybe another time. = Может быть, в другой раз.
    Jag hinner tyvärr inte. = Sadly I don't have time. = К сожалению, не успеваю.
    Det går inte just nu. = Not right now. = Сейчас не получится.
    Jag ringer dig. = I'll call you. = Я тебе позвоню.
    Det är svårt att säga. = Hard to say. = Трудно сказать.
    Det beror på. = It depends. = Это зависит.
    Kanske. = Maybe. = Может быть.
    Inte alls. = Not at all. = Совсем нет.
    Tack, men jag ska inte. = Thanks, but I won't. = Спасибо, не буду.
    Jag kör bil. = I'm driving. = Я за рулём.
    Jag ska ge besked. = I'll let you know. = Я дам знать.
    Ingen orsak. = You're welcome. = Не за что.
    Ta det inte personligt. = Don't take it personally. = Не принимай на свой счёт.
    Det spelar ingen roll. = It doesn't matter. = Неважно.
    Jag förstår inte riktigt. = I don't quite get it. = Я не совсем понимаю.
    Kan du upprepa? = Can you repeat? = Повторите, пожалуйста.
    Talar du långsammare? = Could you speak slower? = Говорите медленнее.
    Vad menar du med det? = What do you mean? = Что вы имеете в виду?
    Hur säger man det på ryska? = How do you say it in Russian? = Как это сказать по-русски?
    Jag är svensk. = I'm Swedish. = Я швед.
    Jag lär mig ryska. = I'm learning Russian. = Я учу русский.
    Du talar bra svenska! = You speak good Swedish! = Вы хорошо говорите по-шведски!
    Slå dig ner. = Have a seat. = Присаживайтесь.
    Var så god, ta för dig. = Please, help yourself. = Угощайтесь.
    Jag är mätt, tack. = I'm full, thanks. = Я сыт, спасибо.
    Ät mer! = Eat more! = Кушайте!
    Till din hälsa! = To your health! = За ваше здоровье!
    Kom in! = Come in! = Заходите!
    Fint att ses! = Nice to see you! = Рад вас видеть!
    Hälsa hem! = Say hi at home! = Передавайте привет!
  `);

  cat('rs2-kanslor', '🇷🇺 Känslor och humör', '😊', `
    vara överlycklig = to be on cloud nine = быть на седьмом небе
    inte ha lust, känna sig motvillig = to not feel like it = душа не лежит
    tappa modet, bli uppgiven = to lose heart = руки опускаются
    ha fjärilar i magen = to be nervous = душа в пятки уходит
    vara förbannad = to be furious = выходить из себя
    vara glad som en lärka = to be happy as Larry = рад до ушей
    vara på dåligt humör = to be in a bad mood = быть не в духе
    vara på gott humör = to be in a good mood = быть в хорошем настроении
    ha ont i själen = to be heartsick = на душе кошки скребут
    vara ledsen = to be sad = грустить
    vara orolig = to worry = волноваться
    ha bråttom = to be in a hurry = спешить
    bli rörd = to be moved = растрогаться
    gråta = to cry = плакать
    skratta = to laugh = смеяться
    skämmas = to be ashamed = стыдиться
    längta efter = to long for = скучать
    avundas = to envy = завидовать
    ha ångest = to feel anxious = тревожиться
    vara trött på = to be fed up with = надоело
    jag har fått nog = I've had enough = с меня хватит
    bli förälskad = to fall in love = влюбиться
    må dåligt = to feel bad = плохо себя чувствовать
    hålla tummarna = to keep fingers crossed = держать кулачки
    inte veta var man ska göra av sig = to be restless = не находить себе места
    ta det lugnt = to keep calm = сохранять спокойствие
    vara besviken = to be disappointed = разочароваться
  `);

  cat('rs2-personer', '🇷🇺 Personbeskrivningar', '🧑', `
    snåljåp, girigbuk = miser, skinflint = жадина
    tråkmåns, gnällspik = bore, nitpicker = зануда
    slarver, rufsig person = slob, scatterbrain = раздолбай
    pratkvarn, skvallerbytta = chatterbox = болтун
    duktig, bra gjort = good for you, well done = молодец
    listig, slug = cunning, sly = хитрый
    snäll = kind = добрый
    elak = mean = злой
    envis = stubborn = упрямый
    lat = lazy = ленивый
    flitig = hardworking = трудолюбивый
    ärlig = honest = честный
    generös = generous = щедрый
    blyg = shy = застенчивый
    mån om sig själv, egoist = egoist = эгоист
    skrytmåns = show-off = хвастун
    lögnare = liar = лгун
    skvallerkärring = gossip = сплетник
    rolig typ = fun person = весельчак
    vis, klok = wise = мудрый
    korkad = silly, dim = глупый
    smart = clever = умный
    mes, fegis = coward = трус
    modig = brave = смелый
    drömmare = dreamer = мечтатель
    hjälte, kämpe = hero = герой
    pigg, kvick = lively, sharp = шустрый
    sur, butter = grumpy, sullen = угрюмый
    hövlig = polite = вежливый
    ouppfostrad = ill-mannered = невоспитанный
    förtjusande, charmig = charming = обаятельный
    tråkig människa = dull person = скучный человек
  `);
})();
