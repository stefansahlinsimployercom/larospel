// Påfyllning i Språks svensk–engelsk–portugisiska ordlistor (fem till sex ord var).
// Format per rad: svenska = engelska = portugisiska ("/" = flera godkända svar).
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const add = (id, rows) => {
    const c = sprak.categories.find(x => x.id === id); if (!c) return;
    const have = new Set(c.words.map(w => w.sv));
    rows.trim().split('\n').forEach(r => { const [sv, en, pt] = r.split('=').map(s => s.trim()); if (!have.has(sv)) c.words.push({ sv, en, pt }); });
  };
  add('jobb', `
    kontrakt = contract = contrato
    semester = holiday/vacation = férias
    lunchrast = lunch break = hora de almoço/intervalo de almoço
    anställd = employee = empregado/funcionário
    uppgift = task = tarefa
    företag = company = empresa`);
  add('kanslor', `
    glad = happy = feliz/contente
    ledsen = sad = triste
    generad = embarrassed = envergonhado
    ensam = lonely = sozinho/solitário
    upphetsad = excited = entusiasmado/animado
    förvirrad = confused = confuso`);
  add('staden', `
    gata = street = rua
    hotell = hotel = hotel
    busshållplats = bus stop = paragem de autocarro/ponto de ônibus
    tågstation = train station = estação de comboios/estação de trem
    skola = school = escola
    marknad = market = mercado`);
  add('tid', `
    vecka = week = semana
    dag = day = dia
    midnatt = midnight = meia-noite
    snart = soon = em breve/logo
    kvart = quarter of an hour = quarto de hora
    igår = yesterday = ontem`);
  add('verb2', `
    läsa = to read/read = ler
    skriva = to write/write = escrever
    springa = to run/run = correr
    sova = to sleep/sleep = dormir
    köpa = to buy/buy = comprar
    glömma = to forget/forget = esquecer`);
  add('adjektiv', `
    varm = warm/hot = quente
    kall = cold = frio
    snabb = fast/quick = rápido
    långsam = slow = lento
    rolig = funny/fun = engraçado/divertido
    trött = tired = cansado`);
  add('mat2', `
    bröd = bread = pão
    ost = cheese = queijo
    smör = butter = manteiga
    ägg = egg = ovo
    socker = sugar = açúcar
    salt = salt = sal`);
  add('halsa', `
    tand = tooth = dente
    öga = eye = olho
    hjärta = heart = coração
    blod = blood = sangue
    plåster = plaster/band-aid = penso/curativo
    tandläkare = dentist = dentista`);
  add('fritid', `
    cykel = bicycle/bike = bicicleta
    bok = book = livro
    teater = theatre/theater = teatro
    dans = dance = dança
    vandring = hike/hiking = caminhada
    strand = beach = praia`);
  add('teknik', `
    dator = computer = computador
    surfplatta = tablet = tablet
    skrivare = printer = impressora
    sladd = cable/cord = cabo/fio
    uppdatering = update = atualização
    sökning = search = pesquisa/busca`);
  add('pengar', `
    plånbok = wallet = carteira
    mynt = coin = moeda
    sedel = banknote/bill = nota
    dyr = expensive = caro
    billig = cheap = barato
    rabatt = discount = desconto`);
  add('smaord', `
    tyvärr = unfortunately = infelizmente
    verkligen = really = realmente
    också = also/too = também
    bara = only/just = só/apenas
    absolut = absolutely = absolutamente/com certeza`);
  add('natur2', `
    hund = dog = cão/cachorro
    katt = cat = gato
    fågel = bird = pássaro/ave
    träd = tree = árvore
    blomma = flower = flor
    flod = river = rio`);
})();
