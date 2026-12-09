// Ryska för samtal: konversationens mekanik – hälsa, be om hjälp att förstå, instämma, reagera, bjuda in, gäst, nöd, resor, pengar, tid.
// Format per rad: svenska = engelska = ryska ("/" = flera godkända svar, det första visas). Informellt "ты" som standard.
// Ett ord vars svenska redan finns någonstans i Språk hoppas över.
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

  cat('rs1-halsa', 'Hälsningar och småprat 🇷🇺', '👋', `
    Hej! (informellt) = Hi! = Привет!
    God dag (artigt) = Hello (polite) = Здравствуйте!
    God morgon = Good morning = Доброе утро!
    God kväll = Good evening = Добрый вечер!
    God natt = Good night = Спокойной ночи!
    Hur mår du? = How are you? = Как дела?
    Hur mår ni? = How are you? (polite) = Как ваши дела?
    Bra, tack! = Good, thanks! = Хорошо, спасибо!
    Det är okej = Not bad = Нормально
    Som vanligt = As usual = Как обычно
    Och du? = And you? = А у тебя?
    Vad är nytt? = What's new? = Что нового?
    Inget särskilt = Nothing special = Ничего особенного
    Länge sedan sist! = Long time no see! = Давно не виделись!
    Trevligt att träffas = Nice to meet you = Приятно познакомиться
    Vad roligt att se dig! = Great to see you! = Как я рад тебя видеть!
    Vi ses! = See you! = Увидимся!
    Hej då! = Bye! = Пока!
    Adjö (artigt) = Goodbye (polite) = До свидания!
    Vi ses i morgon = See you tomorrow = Увидимся завтра
    Ha det bra! = Take care! = Всего хорошего!
    Hälsa din familj = Say hi to your family = Передавай привет семье
  `);

  cat('rs1-presentera', 'Presentera sig och var man kommer från 🇷🇺', '🙋', `
    Jag heter Anna = My name is Anna = Меня зовут Анна
    Vad heter du? = What's your name? = Как тебя зовут?
    Vad heter ni? = What's your name? (polite) = Как вас зовут?
    Låt mig presentera mig = Let me introduce myself = Позвольте представиться
    Jag kommer från Sverige = I'm from Sweden = Я из Швеции
    Var kommer du ifrån? = Where are you from? = Откуда ты?
    Jag är svensk = I am Swedish = Я швед
    Jag är svenska (kvinna) = I am Swedish (woman) = Я шведка
    Jag bor i Stockholm = I live in Stockholm = Я живу в Стокгольме
    Jag är här på semester = I'm here on holiday = Я здесь в отпуске
    Jag är här på jobbet = I'm here for work = Я здесь по работе
    Första gången i Ryssland = First time in Russia = Я в России в первый раз
    Jag lär mig ryska = I'm learning Russian = Я учу русский язык
    Jag talar lite ryska = I speak a little Russian = Я немного говорю по-русски
    Jag talar inte bra ryska = I don't speak Russian well = Я плохо говорю по-русски
    Jag är student = I'm a student = Я студент
    Jag är gift = I'm married = Я женат
    Jag är ogift = I'm single = Я не женат
    Jag är hans vän = I'm his friend = Я его друг
    Det här är min vän = This is my friend = Это мой друг
    Jag är 30 år gammal = I'm 30 years old = Мне тридцать лет
  `);

  cat('rs1-forstaelse', 'Be om upprepning och förklaring 🇷🇺', '🔁', `
    Förlåt, vad sa du? = Sorry, what did you say? = Извини, что ты сказал?
    Kan ni upprepa? = Could you repeat? = Повторите, пожалуйста
    Kan du upprepa? = Can you repeat? = Повтори, пожалуйста
    Prata långsammare = Speak more slowly = Говорите медленнее
    Jag förstår inte = I don't understand = Я не понимаю
    Jag förstod inte = I didn't understand = Я не понял
    Nu förstår jag = Now I understand = Теперь понятно
    Jag förstår lite = I understand a little = Я немного понимаю
    Vad betyder det? = What does that mean? = Что это значит?
    Hur säger man det på ryska? = How do you say it in Russian? = Как это по-русски?
    Hur stavas det? = How do you spell it? = Как это пишется?
    Kan du skriva det? = Can you write it down? = Напиши это, пожалуйста
    Hur uttalas det? = How is it pronounced? = Как это произносится?
    Pratar du engelska? = Do you speak English? = Ты говоришь по-английски?
    Pratar ni engelska? = Do you speak English? (polite) = Вы говорите по-английски?
    Vad heter det här? = What is this called? = Как это называется?
    Förklara på ett annat sätt = Explain it another way = Объясни по-другому
    Kan du säga det enklare? = Can you put it simpler? = Скажи проще, пожалуйста
    Jag hörde inte = I didn't hear = Я не расслышал
    Lite högre, tack = A bit louder, please = Погромче, пожалуйста
    Rätta mig gärna = Please correct me = Поправь меня, пожалуйста
  `);

  cat('rs1-tycka', 'Instämma, protestera och tveka 🇷🇺', '🤷', `
    Jag håller med = I agree = Согласен
    Absolut = Absolutely = Конечно
    Precis = Exactly = Точно
    Du har rätt = You're right = Ты прав
    Visst = Sure = Ладно
    Okej = Okay = Хорошо
    Det stämmer = That's correct = Всё верно
    Aldrig i livet = No way = Ни за что
    Tvärtom = On the contrary = Наоборот
    Det är fel = That's wrong = Это неправда
    Det tror jag inte = I don't think so = Не думаю
    Jag vet inte = I don't know = Не знаю
    Kanske = Maybe = Может быть
    Det beror på = It depends = Это зависит от обстоятельств
    Jag är inte säker = I'm not sure = Я не уверен
    Nåja, okej = Well, fine = Ну ладно
    Det spelar ingen roll = It doesn't matter = Неважно
    Som du vill = As you wish = Как хочешь
    Jag har ingen åsikt = I have no opinion = Мне всё равно
    Det är sant = It's true = Это правда
    Skojar du? = Are you kidding? = Ты шутишь?
  `);

  cat('rs1-fyll', 'Fyllnadsord och svarsljud 🇷🇺', '💬', `
    nåväl (ну) = well = ну
    alltså/så att säga = so, meaning = значит
    liksom (som fyllnad) = like, sort of = как бы
    typ = like, kind of = типа
    i allmänhet/kort sagt = in general, in short = в общем
    förresten = by the way = кстати
    där ser du/se där = there you go = вот
    jösses/attans = damn (mild) = блин
    egentligen = actually = вообще-то
    det vill säga = that is = то есть
    jag menar = I mean = я имею в виду
    till exempel = for example = например
    på sätt och vis = in a way = в каком-то смысле
    kort och gott = simply put = короче
    ärligt talat = frankly = честно говоря
    jaha = oh, I see = понятно
    aha = aha = ага
    mm, ja (ja-ljud) = yeah = угу
    nä = nope = не-а
    eh, vänta = uh, wait = э-э, подожди
    hör du = listen = слушай
    vet du = you know = знаешь
    på riktigt = for real = по-настоящему
    verkligen = really = правда
  `);

  cat('rs1-reaktion', 'Reaktioner 🇷🇺', '😮', `
    Oj, vad bra! = Wow! = Ничего себе!
    Häftigt! = Cool! = Круто!
    Vad fint! = How nice! = Как здорово!
    Vad synd! = What a pity! = Жаль!
    Så tråkigt! = How sad! = Как грустно!
    Grattis! = Congratulations! = Поздравляю!
    Lycka till! = Good luck! = Удачи!
    Ingen fara! = No worries! = Ничего страшного!
    Det kan inte vara sant! = No way! = Не может быть!
    Verkligen? = Really? = Правда?
    Är det sant? = Is that true? = Неужели?
    Vad kul! = How fun! = Как весело!
    Vad otäckt! = How scary! = Как страшно!
    Fy! = Yuck! = Фу!
    Äntligen! = Finally! = Наконец-то!
    Tack och lov! = Thank God! = Слава богу!
    Vilken tur! = What luck! = Как повезло!
    Skynda på! = Hurry up! = Быстрее!
    Vänta lite! = Wait a bit! = Подожди!
    Jättebra! = Excellent! = Отлично!
    Hoppas att det går bra = Hope it goes well = Надеюсь, всё будет хорошо
  `);

  cat('rs1-artig', 'Tacka, be om ursäkt, artighet 🇷🇺', '🙏', `
    Tack = Thanks = Спасибо
    Tack så mycket = Thank you very much = Большое спасибо
    Varsågod = You're welcome = Пожалуйста
    Ingen orsak = Don't mention it = Не за что
    Tack för hjälpen = Thanks for the help = Спасибо за помощь
    Tack för maten = Thanks for the meal = Спасибо за угощение
    Tack för allt = Thanks for everything = Спасибо за всё
    Förlåt (artigt) = Excuse me = Извините
    Förlåt mig (artigt) = Forgive me = Простите
    Förlåt (informellt) = Sorry = Прости
    Det var mitt fel = It was my fault = Это моя вина
    Det gör ingenting = It's nothing = Ничего
    Ursäkta att jag stör = Sorry to bother you = Извините за беспокойство
    Med ursäkt sagt = With respect = С вашего позволения
    Får jag fråga något? = May I ask something? = Можно у вас спросить?
    Får jag? = May I? = Можно?
    Var så god (räcker över) = Here you are = Вот, пожалуйста
    Skulle ni kunna hjälpa mig? = Could you help me? = Не могли бы вы мне помочь?
    Tack, detsamma = Thanks, same to you = Спасибо, и вам тоже
    Ha en trevlig dag = Have a nice day = Хорошего дня
    Beklagar sorgen = My condolences = Соболезную
  `);

  cat('rs1-kompliment', 'Komplimanger 🇷🇺', '😊', `
    Du ser bra ut = You look great = Ты хорошо выглядишь
    Vad snygg du är = You look nice = Ты очень красивая
    Fin klänning = Nice dress = Красивое платье
    Du pratar bra ryska = You speak good Russian = Ты хорошо говоришь по-русски
    Vad duktig du är! = Well done! = Молодец!
    Du är väldigt snäll = You're very kind = Ты очень добрый
    Du är rolig = You're funny = Ты смешной
    Vilket fint hem! = What a lovely home! = Какой уютный дом!
    Det smakar underbart = It tastes wonderful = Это безумно вкусно
    Vilken fin utsikt! = What a nice view! = Какой красивый вид!
    Jag gillar din stad = I like your city = Мне нравится твой город
    Du är en bra vän = You're a good friend = Ты хороший друг
    Du har goda manér = You have good manners = Ты очень воспитанный
    Det är en stor ära = It's an honor = Это большая честь
    Du är väldigt klok = You're very wise = Ты очень умный
    Vad söt hon är! = How cute she is! = Какая она милая!
    Bra jobbat! = Good job! = Хорошая работа!
    Du är min favorit = You're my favorite = Ты мой любимчик
    Tack för komplimangen = Thanks for the compliment = Спасибо за комплимент
  `);

  cat('rs1-bjud', 'Bjuda in och planera en träff 🇷🇺', '📅', `
    Ska vi ses? = Shall we meet? = Давай встретимся?
    Ska vi gå? = Shall we go? = Пойдём?
    Har du tid i helgen? = Are you free this weekend? = Ты свободен на выходных?
    Vad gör du ikväll? = What are you doing tonight? = Что делаешь вечером?
    Vill du följa med? = Do you want to come along? = Хочешь пойти с нами?
    Jag bjuder dig på middag = I invite you to dinner = Я приглашаю тебя на ужин
    Gärna! = With pleasure! = С удовольствием!
    Tyvärr kan jag inte = Unfortunately I can't = К сожалению, не могу
    Jag har tyvärr andra planer = I have other plans = У меня другие планы
    Kanske en annan gång = Maybe another time = Может быть, в другой раз
    Var ska vi ses? = Where shall we meet? = Где встретимся?
    När passar det dig? = When suits you? = Когда тебе удобно?
    Klockan sju passar bra = Seven o'clock works = В семь часов подходит
    Jag hämtar dig = I'll pick you up = Я за тобой заеду
    Jag kommer lite sent = I'll be a bit late = Я немного опоздаю
    Jag är på väg = I'm on my way = Я уже еду
    Jag står utanför = I'm outside = Я стою у входа
    Avbokat, jag är sjuk = Cancelled, I'm sick = Отменяется, я заболел
    Ge mig ditt nummer = Give me your number = Дай мне свой номер
    Skriv till mig = Message me = Напиши мне
    Ring mig = Call me = Позвони мне
    Hör av dig! = Keep in touch! = Не пропадай!
  `);

  cat('rs1-fest', 'På fest, bar, restaurang och dacha 🇷🇺', '🥂', `
    Skål! = Cheers! = Ваше здоровье!
    Skål för mötet! = To our meeting! = За встречу!
    Skål för vänskapen! = To friendship! = За дружбу!
    Skål för värden! = To the host! = За хозяина!
    Botten upp! = Bottoms up! = До дна!
    Notan, tack = The bill, please = Счёт, пожалуйста
    Jag bjuder = It's on me = Я угощаю
    Vi delar på notan = We split the bill = Разделим счёт
    Menyn, tack = The menu, please = Меню, пожалуйста
    Jag tar det här = I'll have this = Я возьму это
    Vad rekommenderar du? = What do you recommend? = Что вы посоветуете?
    Ett bord för två = A table for two = Столик на двоих
    Vi har bokat = We have a reservation = Мы заказывали столик
    Utan alkohol, tack = Without alcohol, please = Без алкоголя, пожалуйста
    Jag kör bil = I'm driving = Я за рулём
    Jag dricker inte = I don't drink = Я не пью
    Mer vatten, tack = More water, please = Ещё воды, пожалуйста
    Kan vi börja använda du? = Can we use "ty"? = Давайте на «ты»
    Vi åker till dachan = Let's go to the dacha = Поедем на дачу
    Grilla kebab (shashlik) = Grill shashlik = Жарим шашлыки
    Vi sjunger tillsammans = We sing together = Давай споём вместе
  `);

  cat('rs1-amnen', 'Samtalsämnen: familj och jobb 🇷🇺', '👨‍👩‍👧', `
    Har du syskon? = Do you have siblings? = У тебя есть братья или сёстры?
    Har du barn? = Do you have children? = У тебя есть дети?
    Jag har en dotter = I have a daughter = У меня есть дочь
    Jag har två söner = I have two sons = У меня два сына
    Mina föräldrar bor långt bort = My parents live far away = Мои родители живут далеко
    Vad jobbar du med? = What do you do? = Чем ты занимаешься?
    Vad arbetar ni med? = What do you do for work? = Кем вы работаете?
    Jag jobbar som lärare = I work as a teacher = Я работаю учителем
    Jag jobbar på kontor = I work in an office = Я работаю в офисе
    Jag är pensionär = I'm retired = Я на пенсии
    Jag är arbetslös = I'm unemployed = Я безработный
    Jag har egen firma = I have my own business = У меня свой бизнес
    Var bor du? = Where do you live? = Где ты живёшь?
    Vilken stad kommer ni ifrån? = Which city are you from? = Из какого вы города?
    Vad gör du på fritiden? = What do you do in your free time? = Чем ты увлекаешься?
    Jag gillar att resa = I like to travel = Я люблю путешествовать
    Hur är vädret hos er? = What's the weather like there? = Какая у вас погода?
    Det är kallt i Sverige = It's cold in Sweden = В Швеции холодно
    Hur är det i Ryssland? = How is it in Russia? = Как в России?
    Jag älskar din stad = I love your city = Я обожаю твой город
    Vad tycker du om det? = What do you think of it? = Что ты об этом думаешь?
  `);

  cat('rs1-gast', 'Gäst hos någon 🇷🇺', '🏠', `
    Kom in! = Come in! = Проходите!
    Ta av skorna = Take off your shoes = Снимите обувь
    Här är tofflor = Here are slippers = Вот тапочки
    Var så god och sitt = Please sit down = Присаживайтесь
    Känn dig som hemma = Make yourself at home = Чувствуй себя как дома
    Ta för dig! = Help yourself! = Угощайтесь!
    Smaka på det här = Try this = Попробуй это
    Det smakar väldigt gott = It's very tasty = Очень вкусно
    Vill du ha mer? = Would you like more? = Добавки?
    Ja tack, gärna = Yes please = Да, пожалуйста
    Nej tack, jag är mätt = No thanks, I'm full = Нет, спасибо, я наелся
    Lite till, tack = A little more, please = Ещё немного, пожалуйста
    Vill du ha te? = Would you like tea? = Хочешь чаю?
    Vem lagade maten? = Who cooked? = Кто это приготовил?
    Jag har med mig en present = I brought a gift = Я принёс подарок
    Det här är till dig = This is for you = Это тебе
    Vad snällt av dig! = How kind of you! = Как мило с твоей стороны!
    Tack för i kväll = Thanks for tonight = Спасибо за вечер
    Var ligger toaletten? = Where is the toilet? = Где туалет?
    Får jag tvätta händerna? = May I wash my hands? = Можно помыть руки?
    Kom snart igen! = Come again soon! = Приходи ещё!
    Vi ska nog gå nu = We should go now = Нам пора идти
  `);

  cat('rs1-nod', 'Hjälp och nödsituationer 🇷🇺', '🚨', `
    Hjälp! = Help! = Помогите!
    Jag är vilse = I'm lost = Я потерялся
    Jag har tappat bort min väska = I lost my bag = Я потерял сумку
    Någon har stulit min plånbok = Someone stole my wallet = У меня украли кошелёк
    Ring polisen! = Call the police! = Вызовите полицию!
    Ring ambulans! = Call an ambulance! = Вызовите скорую!
    Hämta en läkare! = Get a doctor! = Вызовите врача!
    Jag mår dåligt = I feel unwell = Мне плохо
    Det gör ont här = It hurts here = Здесь болит
    Jag är allergisk mot nötter = I'm allergic to nuts = У меня аллергия на орехи
    Jag behöver mediciner = I need medicine = Мне нужны лекарства
    Var finns apoteket? = Where's the pharmacy? = Где аптека?
    Var är sjukhuset? = Where's the hospital? = Где больница?
    Det brinner! = Fire! = Пожар!
    Det har hänt en olycka = There's been an accident = Произошла авария
    Min telefon är död = My phone is dead = Мой телефон разрядился
    Kan jag låna din telefon? = Can I borrow your phone? = Можно позвонить с твоего телефона?
    Jag har tappat mitt pass = I lost my passport = Я потерял паспорт
    Var ligger svenska ambassaden? = Where's the Swedish embassy? = Где шведское посольство?
    Lämna mig ifred! = Leave me alone! = Оставьте меня в покое!
    Jag behöver tolk = I need an interpreter = Мне нужен переводчик
  `);

  cat('rs1-resa', 'Resor och transport 🇷🇺', '🚇', `
    Hur kommer jag till...? = How do I get to...? = Как пройти до...?
    Var ligger tunnelbanan? = Where's the metro? = Где метро?
    Var är närmaste hållplats? = Where's the nearest stop? = Где ближайшая остановка?
    Vilken buss går till centrum? = Which bus goes to the centre? = Какой автобус идёт в центр?
    Går tåget till Moskva? = Does the train go to Moscow? = Этот поезд идёт до Москвы?
    En biljett till Sankt Petersburg = One ticket to St Petersburg = Один билет до Санкт-Петербурга
    Hur mycket kostar biljetten? = How much is the ticket? = Сколько стоит билет?
    Från vilken plattform går det? = Which platform? = С какой платформы отправление?
    Nästa station? = Next station? = Следующая станция?
    Jag ska av här = I'm getting off here = Я выхожу на следующей
    Rakt fram = Straight ahead = Прямо
    Sväng vänster = Turn left = Поверните налево
    Sväng höger = Turn right = Поверните направо
    Det är nära = It's close = Это близко
    Det är långt härifrån = It's far from here = Это далеко отсюда
    Taxi, tack = A taxi, please = Такси, пожалуйста
    Till den här adressen = To this address = По этому адресу
    Stanna här, tack = Stop here, please = Остановите здесь, пожалуйста
    Jag har en bokning = I have a booking = У меня бронь
    Vi är försenade = We're delayed = Мы опаздываем
    Var är flygplatsen? = Where's the airport? = Где аэропорт?
  `);

  cat('rs1-pengar', 'Pengar och handla 🇷🇺', '💰', `
    Hur mycket kostar det? = How much is it? = Сколько стоит?
    Det är för dyrt = It's too expensive = Это слишком дорого
    Kan jag få rabatt? = Can I get a discount? = Можно скидку?
    Kan jag betala med kort? = Can I pay by card? = Можно картой?
    Jag betalar kontant = I'll pay in cash = Я заплачу наличными
    Har ni växel? = Do you have change? = У вас есть сдача?
    Behåll växeln = Keep the change = Сдачи не надо
    Jag tittar bara = Just looking = Я просто смотрю
    Jag tar den = I'll take it = Я возьму это
    Har ni den i större storlek? = Do you have it in a bigger size? = Есть больший размер?
    Kan jag prova den? = Can I try it on? = Можно примерить?
    Kvittot, tack = The receipt, please = Чек, пожалуйста
    Var finns bankomaten? = Where's the ATM? = Где банкомат?
    Behöver jag betala extra? = Do I pay extra? = Нужно доплатить?
    Är det inkluderat? = Is it included? = Это включено в цену?
    Ett kilo, tack = A kilo, please = Килограмм, пожалуйста
    Ni har fel i kvittot = Your receipt is wrong = В чеке ошибка
    Jag vill byta ut den = I want to exchange it = Я хочу обменять
    Det är billigt = That's cheap = Это дёшево
    Det är öppet till nio = Open until nine = Открыто до девяти
  `);

  cat('rs1-tid', 'Tid och planer 🇷🇺', '⏰', `
    idag = today = сегодня
    i morgon = tomorrow = завтра
    i går = yesterday = вчера
    i övermorgon = day after tomorrow = послезавтра
    ikväll = tonight = сегодня вечером
    på helgen = at the weekend = на выходных
    nästa vecka = next week = на следующей неделе
    snart = soon = скоро
    om en timme = in an hour = через час
    om tio minuter = in ten minutes = через десять минут
    för en timme sedan = an hour ago = час назад
    just nu = right now = сейчас
    senare = later = позже
    redan = already = уже
    ännu inte = not yet = ещё нет
    alltid = always = всегда
    ibland = sometimes = иногда
    aldrig = never = никогда
    Vad är klockan? = What time is it? = Который час?
    Klockan är tre = It's three = Сейчас три часа
    Vilken dag är det? = What day is it? = Какой сегодня день?
    Jag har inte tid = I have no time = У меня нет времени
    Vi har gott om tid = We have plenty of time = У нас много времени
    Jag kommer i tid = I'll be on time = Я приду вовремя
  `);
})();
