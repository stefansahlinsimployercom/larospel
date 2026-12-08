// Fler ord på fem språk i taget (franska, italienska, holländska, polska, ryska) – fyra ämnen till under Språk › Välj ämne.
// Samma format som sprak-fem-sprak.js: svenska = engelska = franska = italienska = holländska = polska = ryska. Dubbletter hoppas över.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const words = rows.trim().split('\n').map(r => { const [sv, en, fr, it, nl, pl, ru] = r.split('=').map(s => s.trim()); return { sv, en, fr, it, nl, pl, ru }; })
      .filter(w => w.sv && w.en && w.fr && w.it && w.nl && w.pl && w.ru)
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false; k.forEach(x => have.add(x)); return true; });
    if (words.length >= 5) sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'fr', 'it', 'nl', 'pl', 'ru'], words });
  };

  cat('fl5-hem', 'Hem och vardagsting (fem språk)', '🛋️', `
    tvättstuga = laundry room = buanderie = lavanderia = wasruimte = pralnia = прачечная
    gardin = curtain = rideau = tenda = gordijn = zasłona = занавеска
    matta = carpet = tapis = tappeto = tapijt = dywan = ковёр
    kudde = pillow = oreiller = cuscino = kussen = poduszka = подушка
    filt = blanket = couverture = coperta = deken = koc = одеяло
    lakan = sheet = drap = lenzuolo = laken = prześcieradło = простыня
    byrå = chest of drawers = commode = comò = commode = komoda = комод
    garderob = wardrobe = armoire = armadio = kledingkast = szafa = шкаф
    hylla = shelf = étagère = scaffale = plank = półka = полка
    spegel = mirror = miroir = specchio = spiegel = lustro = зеркало
    tavla = painting = tableau = quadro = schilderij = obraz = картина
    ljusstake = candlestick = chandelier = candelabro = kandelaar = świecznik = подсвечник
    vas = vase = vase = vaso = vaas = wazon = ваза
    klocka = clock = horloge = orologio = klok = zegar = часы
    paraply = umbrella = parapluie = ombrello = paraplu = parasol = зонт
    ficklampa = flashlight = lampe de poche = torcia = zaklamp = latarka = фонарик
    batteri = battery = pile = batteria = batterij = bateria = батарейка
    kuvert = envelope = enveloppe = busta = envelop = koperta = конверт
    frimärke = stamp = timbre = francobollo = postzegel = znaczek = марка
    plånbok = wallet = portefeuille = portafoglio = portemonnee = portfel = кошелёк
    ryggsäck = backpack = sac à dos = zaino = rugzak = plecak = рюкзак
    nyckelring = key ring = porte-clés = portachiavi = sleutelhanger = breloczek = брелок
    sax = scissors = ciseaux = forbici = schaar = nożyczki = ножницы
    hammare = hammer = marteau = martello = hamer = młotek = молоток
    spik = nail = clou = chiodo = spijker = gwóźdź = гвоздь
    skruv = screw = vis = vite = schroef = śruba = винт
    borr = drill = perceuse = trapano = boor = wiertarka = дрель
    stege = ladder = échelle = scala = ladder = drabina = лестница
    hink = bucket = seau = secchio = emmer = wiadro = ведро
    disksvamp = sponge = éponge = spugna = spons = gąbka = губка
    dammsugare = vacuum cleaner = aspirateur = aspirapolvere = stofzuiger = odkurzacz = пылесос
    kylskåp = refrigerator = réfrigérateur = frigorifero = koelkast = lodówka = холодильник`);

  cat('fl5-kropp', 'Kropp, hälsa och kläder (fem språk)', '🧍', `
    axel = shoulder = épaule = spalla = schouder = bark = плечо
    armbåge = elbow = coude = gomito = elleboog = łokieć = локоть
    knä = knee = genou = ginocchio = knie = kolano = колено
    fotled = ankle = cheville = caviglia = enkel = kostka = лодыжка
    nacke = neck (back) = nuque = nuca = nek = kark = затылок
    panna = forehead = front = fronte = voorhoofd = czoło = лоб
    haka = chin = menton = mento = kin = broda = подбородок
    tunga = tongue = langue = lingua = tong = język = язык
    läpp = lip = lèvre = labbro = lip = warga = губа
    ögonbryn = eyebrow = sourcil = sopracciglio = wenkbrauw = brew = бровь
    ögonfrans = eyelash = cil = ciglio = wimper = rzęsa = ресница
    skelett = skeleton = squelette = scheletro = skelet = szkielet = скелет
    muskel = muscle = muscle = muscolo = spier = mięsień = мышца
    lunga = lung = poumon = polmone = long = płuco = лёгкое
    lever = liver = foie = fegato = lever = wątroba = печень
    njure = kidney = rein = rene = nier = nerka = почка
    blod = blood = sang = sangue = bloed = krew = кровь
    puls = pulse = pouls = polso = pols = puls = пульс
    hosta = to cough = tousser = tossire = hoesten = kaszleć = кашлять
    nysa = to sneeze = éternuer = starnutire = niezen = kichać = чихать
    hicka = to hiccup = avoir le hoquet = avere il singhiozzo = hikken = mieć czkawkę = икать
    kräkas = to vomit = vomir = vomitare = overgeven = wymiotować = рвать
    yrsel = dizziness = vertige = vertigine = duizeligheid = zawroty głowy = головокружение
    trötthet = tiredness = fatigue = stanchezza = vermoeidheid = zmęczenie = усталость
    sjukskriven = on sick leave = en arrêt maladie = in malattia = ziekgemeld = na zwolnieniu = на больничном
    handske = glove = gant = guanto = handschoen = rękawiczka = перчатка
    halsduk = scarf = écharpe = sciarpa = sjaal = szalik = шарф
    mössa = hat/cap = bonnet = berretto = muts = czapka = шапка
    kjol = skirt = jupe = gonna = rok = spódnica = юбка
    klänning = dress = robe = vestito = jurk = sukienka = платье
    kostym = suit = costume = abito = pak = garnitur = костюм
    slips = tie = cravate = cravatta = stropdas = krawat = галстук
    strumpa = sock = chaussette = calzino = sok = skarpetka = носок
    bälte = belt = ceinture = cintura = riem = pasek = ремень
    ficka = pocket = poche = tasca = zak = kieszeń = карман`);

  cat('fl5-jobb', 'Yrken, skola och arbete (fem språk)', '💼', `
    bagare = baker = boulanger = fornaio = bakker = piekarz = пекарь
    slaktare = butcher = boucher = macellaio = slager = rzeźnik = мясник
    frisör = hairdresser = coiffeur = parrucchiere = kapper = fryzjer = парикмахер
    rörmokare = plumber = plombier = idraulico = loodgieter = hydraulik = сантехник
    elektriker = electrician = électricien = elettricista = elektricien = elektryk = электрик
    snickare = carpenter = menuisier = falegname = timmerman = stolarz = плотник
    bonde = farmer = agriculteur = agricoltore = boer = rolnik = фермер
    fiskare = fisherman = pêcheur = pescatore = visser = rybak = рыбак
    sjuksköterska = nurse = infirmière = infermiera = verpleegkundige = pielęgniarka = медсестра
    advokat = lawyer = avocat = avvocato = advocaat = adwokat = адвокат
    domare = judge = juge = giudice = rechter = sędzia = судья
    arkitekt = architect = architecte = architetto = architect = architekt = архитектор
    ingenjör = engineer = ingénieur = ingegnere = ingenieur = inżynier = инженер
    journalist = journalist = journaliste = giornalista = journalist = dziennikarz = журналист
    författare = author = auteur = autore = schrijver = pisarz = писатель
    konstnär = artist = artiste = artista = kunstenaar = artysta = художник
    musiker = musician = musicien = musicista = muzikant = muzyk = музыкант
    skådespelare = actor = acteur = attore = acteur = aktor = актёр
    präst = priest = prêtre = prete = priester = ksiądz = священник
    soldat = soldier = soldat = soldato = soldaat = żołnierz = солдат
    pilot = pilot = pilote = pilota = piloot = pilot = пилот
    chaufför = driver = chauffeur = autista = chauffeur = kierowca = водитель
    städare = cleaner = agent d'entretien = addetto alle pulizie = schoonmaker = sprzątacz = уборщик
    vaktmästare = caretaker = concierge = custode = huismeester = dozorca = завхоз/смотритель
    kassör = cashier = caissier = cassiere = kassier = kasjer = кассир
    säljare = salesperson = vendeur = venditore = verkoper = sprzedawca = продавец
    anställd = employee = employé = dipendente = werknemer = pracownik = сотрудник
    arbetsgivare = employer = employeur = datore di lavoro = werkgever = pracodawca = работодатель
    lön = salary = salaire = stipendio = salaris = pensja = зарплата
    ansökan = application = candidature = candidatura = sollicitatie = podanie = заявление
    anställningsintervju = job interview = entretien d'embauche = colloquio di lavoro = sollicitatiegesprek = rozmowa kwalifikacyjna = собеседование
    kollega = colleague = collègue = collega = collega = kolega = коллега
    semester = holiday = vacances = vacanza = vakantie = urlop = отпуск
    uppsägning = notice = licenciement = licenziamento = ontslag = wypowiedzenie = увольнение
    betyg = grade = note = voto = cijfer = ocena = оценка
    klassrum = classroom = salle de classe = aula = klaslokaal = sala lekcyjna = класс
    skolbänk = school desk = pupitre = banco = schoolbank = ławka = парта
    rektor = headteacher = directeur = preside = directeur = dyrektor = директор`);

  cat('fl5-fraser', 'Små ord och uttryck (fem språk)', '🗨️', `
    kanske = maybe = peut-être = forse = misschien = może = может быть
    förlåt = sorry = pardon = scusa = sorry = przepraszam = извините
    ursäkta = excuse me = excusez-moi = mi scusi = pardon = przepraszam = простите
    varsågod = here you are = voilà = prego = alstublieft = proszę = пожалуйста
    tack så mycket = thank you very much = merci beaucoup = grazie mille = hartelijk bedankt = dziękuję bardzo = большое спасибо
    ingen orsak = you are welcome = de rien = di niente = graag gedaan = nie ma za co = не за что
    god morgon = good morning = bonjour = buongiorno = goedemorgen = dzień dobry = доброе утро
    god natt = good night = bonne nuit = buonanotte = goedenacht = dobranoc = спокойной ночи
    vi ses = see you = à bientôt = ci vediamo = tot ziens = do zobaczenia = увидимся
    välkommen = welcome = bienvenue = benvenuto = welkom = witaj = добро пожаловать
    lycka till = good luck = bonne chance = buona fortuna = veel succes = powodzenia = удачи
    grattis = congratulations = félicitations = congratulazioni = gefeliciteerd = gratulacje = поздравляю
    skål = cheers = santé = salute = proost = na zdrowie = за здоровье
    smaklig måltid = enjoy your meal = bon appétit = buon appetito = smakelijk eten = smacznego = приятного аппетита
    jag förstår inte = I do not understand = je ne comprends pas = non capisco = ik begrijp het niet = nie rozumiem = я не понимаю
    kan du hjälpa mig? = can you help me? = pouvez-vous m'aider ? = può aiutarmi? = kunt u mij helpen? = czy możesz mi pomóc? = вы можете мне помочь?
    var är toaletten? = where is the toilet? = où sont les toilettes ? = dov'è il bagno? = waar is het toilet? = gdzie jest toaleta? = где туалет?
    hur mycket kostar det? = how much does it cost? = combien ça coûte ? = quanto costa? = hoeveel kost het? = ile to kosztuje? = сколько это стоит?
    jag heter = my name is = je m'appelle = mi chiamo = ik heet = nazywam się = меня зовут
    trevligt att träffas = nice to meet you = enchanté = piacere = aangenaam = miło mi cię poznać = приятно познакомиться
    jag är hungrig = I am hungry = j'ai faim = ho fame = ik heb honger = jestem głodny = я голоден
    jag är törstig = I am thirsty = j'ai soif = ho sete = ik heb dorst = chce mi się pić = я хочу пить
    jag är förkyld = I have a cold = je suis enrhumé = sono raffreddato = ik ben verkouden = jestem przeziębiony = я простудился
    hur mår du? = how are you? = comment vas-tu ? = come stai? = hoe gaat het? = jak się masz? = как дела?
    var kommer du ifrån? = where are you from? = d'où viens-tu ? = di dove sei? = waar kom je vandaan? = skąd jesteś? = откуда ты?
    pratar du engelska? = do you speak English? = parles-tu anglais ? = parli inglese? = spreek je Engels? = czy mówisz po angielsku? = ты говоришь по-английски?
    jag talar lite = I speak a little = je parle un peu = parlo un po' = ik spreek een beetje = mówię trochę = я говорю немного
    vänligen = please = s'il vous plaît = per favore = alstublieft = proszę = пожалуйста
    nödutgång = emergency exit = sortie de secours = uscita di emergenza = nooduitgang = wyjście ewakuacyjne = аварийный выход
    öppet = open = ouvert = aperto = open = otwarte = открыто
    stängt = closed = fermé = chiuso = gesloten = zamknięte = закрыто`);
})();
