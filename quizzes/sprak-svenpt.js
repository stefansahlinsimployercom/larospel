// Fler ord – än så länge bara på svenska, engelska och portugisiska (prioriterade språk).
// langs talar om vilka språk listan finns på. Väljer man andra språk visas listan nedtonad ("Finns bara på …").
// Format per rad: svenska = engelska = portugisiska ("/" = flera godkända svar).
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const cat = (id, name, icon, rows) => sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'pt'],
    words: rows.trim().split('\n').map(r => { const [sv, en, pt] = r.split('=').map(s => s.trim()); return { sv, en, pt }; }) });
  cat('jobb', 'Jobb och skola', '💼', `
    kontor = office = escritório
    möte = meeting = reunião
    chef = boss = chefe
    kollega = colleague = colega
    lön = salary/wage = salário
    dator = computer = computador
    penna = pen = caneta
    papper = paper = papel
    lärare = teacher = professor/professora
    elev = student/pupil = aluno/aluna
    läxa = homework = lição de casa/dever de casa/trabalho de casa
    prov = test/exam = prova/exame
    skola = school = escola
    klassrum = classroom = sala de aula
    rast = break/recess = intervalo/recreio`);
  cat('kanslor', 'Känslor', '💗', `
    arg = angry = bravo/zangado/irritado
    rädd = afraid/scared = com medo/assustado
    trött = tired = cansado/cansada
    hungrig = hungry = com fome/faminto
    törstig = thirsty = com sede/sedento
    nervös = nervous = nervoso/nervosa
    stolt = proud = orgulhoso/orgulhosa
    besviken = disappointed = decepcionado/desapontado
    förvånad = surprised = surpreso/surpreendido
    uttråkad = bored = entediado/aborrecido
    orolig = worried = preocupado/preocupada
    lugn = calm = calmo/tranquilo
    sjuk = sick/ill = doente
    kär = in love = apaixonado/apaixonada
    avundsjuk = jealous/envious = com inveja/invejoso/ciumento`);
  cat('staden', 'I staden', '🏙️', `
    affär = shop/store = loja
    sjukhus = hospital = hospital
    kyrka = church = igreja
    bank = bank = banco
    apotek = pharmacy/chemist = farmácia
    bibliotek = library = biblioteca
    park = park = parque
    torg = square = praça
    bro = bridge = ponte
    restaurang = restaurant = restaurante
    kafé = café/coffee shop = cafeteria/café
    museum = museum = museu
    polis = police = polícia
    trafikljus = traffic light/traffic lights = semáforo
    hörn = corner = esquina`);
  cat('tid', 'Tid och hur ofta', '⏰', `
    timme = hour = hora
    minut = minute = minuto
    sekund = second = segundo
    klocka = clock/watch = relógio
    morgon = morning = manhã
    eftermiddag = afternoon = tarde
    kväll = evening = noite
    år = year = ano
    månad = month = mês
    alltid = always = sempre
    aldrig = never = nunca
    ofta = often = frequentemente/muitas vezes
    ibland = sometimes = às vezes/as vezes
    nu = now = agora
    tidigt = early = cedo`);
  cat('verb2', 'Fler verb', '🏃', `
    komma = come/to come = vir
    ge = give/to give = dar
    ta = take/to take = pegar/tomar
    göra = do/make/to do = fazer
    veta = know/to know = saber
    tänka = think/to think = pensar
    vilja = want/to want = querer
    kunna = can/be able to = poder
    hjälpa = help/to help = ajudar
    öppna = open/to open = abrir
    stänga = close/shut/to close = fechar
    börja = begin/start/to start = começar
    sluta = stop/quit/to stop = parar
    vänta = wait/to wait = esperar
    förstå = understand/to understand = entender/compreender
    älska = love/to love = amar
    köra = drive/to drive = dirigir/conduzir
    laga mat = cook/to cook = cozinhar
    simma = swim/to swim = nadar
    sjunga = sing/to sing = cantar`);
  cat('adjektiv', 'Fler adjektiv', '✨', `
    vacker = beautiful/pretty = bonito/lindo/bonita
    ful = ugly = feio/feia
    dyr = expensive = caro/cara
    billig = cheap = barato/barata
    lätt = easy = fácil
    svår = difficult/hard = difícil
    tung = heavy = pesado/pesada
    ren = clean = limpo/limpa
    smutsig = dirty = sujo/suja
    full = full = cheio/cheia
    tom = empty = vazio/vazia
    rik = rich = rico/rica
    fattig = poor = pobre
    stark = strong = forte
    svag = weak = fraco/fraca
    ung = young = jovem
    mörk = dark = escuro/escura
    ljus = light/bright = claro/clara
    tyst = quiet/silent = silencioso/quieto`);
  cat('mat2', 'Mat och dukning', '🍽️', `
    frukost = breakfast = café da manhã/pequeno-almoço
    lunch = lunch = almoço
    middag = dinner = jantar
    kyckling = chicken = frango
    grönsaker = vegetables = legumes/verduras
    frukt = fruit = fruta
    sallad = salad = salada
    vin = wine = vinho
    öl = beer = cerveja
    glass = ice cream = sorvete/gelado
    tårta = cake = bolo
    kaka = cookie/biscuit = biscoito/bolacha
    lök = onion = cebola
    vitlök = garlic = alho
    kniv = knife = faca
    gaffel = fork = garfo
    sked = spoon = colher
    tallrik = plate = prato
    glas = glass = copo
    kopp = cup = xícara/chávena`);
  cat('halsa', 'Hälsa och kroppen', '🩺', `
    läkare = doctor = médico/médica
    sjuksköterska = nurse = enfermeiro/enfermeira
    medicin = medicine = remédio/medicamento
    feber = fever = febre
    huvudvärk = headache = dor de cabeça
    förkylning = cold = resfriado/constipação
    hosta = cough = tosse
    smärta = pain = dor
    axel = shoulder = ombro
    knä = knee = joelho
    fot = foot = pé
    arm = arm = braço
    hals = neck/throat = pescoço/garganta
    ansikte = face = rosto/cara
    hud = skin = pele`);
})();
