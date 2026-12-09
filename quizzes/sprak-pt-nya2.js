// Nya portugisiska ord: människor och samhälle. Format: svenska = engelska = portugisiska ("/" = flera godkända svar).
// Europeisk portugisiska först, brasiliansk variant efter "/". Ord vars svenska redan finns hoppas över.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const words = rows.trim().split('\n').map(r => { const [sv, en, pt] = r.split('=').map(s => s.trim()); return { sv, en, pt }; })
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false; k.forEach(x => have.add(x)); return true; });
    sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'pt'], words });
  };

  cat('pt8-drag', 'Personlighetsdrag och beteende', '🧑‍🎭', `
    blyg = shy = tímido
    envis = stubborn = teimoso
    generös = generous = generoso
    snål = stingy = forreta/sovina/mão-de-vaca
    ärlig = honest = honesto
    lat = lazy = preguiçoso
    flitig = hardworking/diligent = trabalhador/diligente
    nyfiken = curious = curioso
    blygsam = modest = modesto
    arrogant = arrogant = arrogante
    tålmodig = patient = paciente
    otålig = impatient = impaciente
    lojal = loyal = leal
    vänlig = friendly/kind = amável/simpático
    ouppfostrad = rude/ill-mannered = malcriado/mal-educado
    skvallrig = gossipy = mexeriqueiro/fofoqueiro
    envisheten = stubbornness = teimosia
    skrytsam = boastful = gabarola/pretensioso
    hövlig = polite/courteous = cortês/educado
    pessimistisk = pessimistic = pessimista
    optimistisk = optimistic = otimista
    självsäker = self-confident = confiante/seguro de si
    avundsjuk = jealous/envious = invejoso
    ansvarsfull = responsible = responsável
    slarvig = sloppy/careless = desleixado/descuidado`);

  cat('pt8-slakt', 'Släkt och familjeuttryck', '👨‍👩‍👧‍👦', `
    svärmor = mother-in-law = sogra
    svärfar = father-in-law = sogro
    svärson = son-in-law = genro
    svärdotter = daughter-in-law = nora
    svåger = brother-in-law = cunhado
    svägerska = sister-in-law = cunhada
    styvfar = stepfather = padrasto
    styvmor = stepmother = madrasta
    styvbarn = stepchild = enteado
    gudfar = godfather = padrinho
    gudmor = godmother = madrinha
    gudbarn = godchild = afilhado
    kusin = cousin = primo
    brorson = nephew = sobrinho
    systerdotter = niece = sobrinha
    barnbarn = grandchild = neto
    barnbarnsbarn = great-grandchild = bisneto
    farfar = paternal grandfather = avô paterno
    släkting = relative = parente
    förfäder = ancestors = antepassados
    släktträd = family tree = árvore genealógica
    ensamstående förälder = single parent = pai solteiro/mãe solteira
    adoptivbarn = adopted child = filho adotivo
    tvillingar = twins = gémeos/gêmeos
    föräldrar = parents = pais`);

  cat('pt8-kansloutryck', 'Känsloutryck', '😮', `
    skratta = to laugh = rir
    gråta = to cry = chorar
    le = to smile = sorrir
    suckar = to sigh = suspirar
    rodna = to blush = corar
    skrika = to shout = gritar
    viska = to whisper = sussurrar
    darra = to tremble = tremer
    rysa = to shiver = arrepiar-se
    gråt = crying = choro/pranto
    skratt = laughter = riso/gargalhada
    suck = sigh = suspiro
    tårar = tears = lágrimas
    frustration = frustration = frustração
    lättnad = relief = alívio
    besvikelse = disappointment = desilusão/decepção
    förvåning = surprise = surpresa
    skam = shame = vergonha
    stolthet = pride = orgulho
    avund = envy = inveja
    sorg = grief/sorrow = luto/tristeza
    längtan = longing = saudade
    hopp = hope = esperança
    ånger = regret = arrependimento
    oro = worry = preocupação`);

  cat('pt8-symptom', 'Hälsa och symptom', '🤒', `
    feber = fever = febre
    hosta = cough = tosse
    snuva = runny nose/cold = constipação/resfriado
    huvudvärk = headache = dor de cabeça
    magont = stomach ache = dor de barriga/dor de estômago
    illamående = nausea = náusea/enjoo
    kräkas = to vomit = vomitar
    diarré = diarrhoea/diarrhea = diarreia
    förstoppning = constipation = prisão de ventre/constipação
    yrsel = dizziness = tontura
    svimma = to faint = desmaiar
    trötthet = fatigue/tiredness = cansaço
    halsont = sore throat = dor de garganta
    värk = pain/ache = dor
    klåda = itch = comichão/coceira
    utslag = rash = erupção cutânea/alergia
    svullnad = swelling = inchaço
    blåmärke = bruise = nódoa negra/hematoma
    blödning = bleeding = hemorragia
    puls = pulse = pulso
    blodtryck = blood pressure = tensão arterial/pressão arterial
    andfåddhet = shortness of breath = falta de ar
    sömnlöshet = insomnia = insónia/insônia
    allergi = allergy = alergia
    smitta = infection/contagion = contágio`);

  cat('pt8-tandvard', 'Tandläkare och sjukvård', '🦷', `
    tandläkare = dentist = dentista
    tandvärk = toothache = dor de dentes
    hål i tanden = cavity = cárie
    fyllning = filling = chumbo/obturação
    tandställning = braces = aparelho dentário/aparelho ortodôntico
    tandkött = gums = gengivas
    visdomstand = wisdom tooth = dente do siso
    tandsten = tartar = tártaro
    tandborste = toothbrush = escova de dentes
    tandkräm = toothpaste = pasta de dentes/pasta de dente
    tandtråd = dental floss = fio dentário/fio dental
    krona = crown = coroa
    tandprotes = denture = prótese dentária
    röntgen = X-ray = radiografia/raio-X
    sjuksköterska = nurse = enfermeiro
    kirurg = surgeon = cirurgião
    operation = surgery/operation = operação/cirurgia
    narkos = anaesthesia/anesthesia = anestesia
    recept = prescription = receita
    remiss = referral = encaminhamento
    sjukhus = hospital = hospital
    sjukhussäng = hospital bed = cama de hospital
    blodprov = blood test = análise ao sangue/exame de sangue
    sprutor = syringe = seringa
    förband = bandage/dressing = penso/curativo`);

  cat('pt8-yrken', 'Yrken och arbetsliv', '👷', `
    advokat = lawyer = advogado
    revisor = auditor = auditor
    bokhållare = bookkeeper = contabilista/contador
    arkitekt = architect = arquiteto
    ingenjör = engineer = engenheiro
    elektriker = electrician = eletricista
    rörmokare = plumber = canalizador/encanador
    snickare = carpenter = carpinteiro/marceneiro
    murare = bricklayer = pedreiro
    målare = painter = pintor
    frisör = hairdresser = cabeleireiro
    bagare = baker = padeiro
    slaktare = butcher = talhante/açougueiro
    fiskare = fisherman = pescador
    lantbrukare = farmer = agricultor/fazendeiro
    brandman = firefighter = bombeiro
    pilot = pilot = piloto
    jurist = legal expert/jurist = jurista
    översättare = translator = tradutor
    tolk = interpreter = intérprete
    chef = boss/manager = chefe
    kollega = colleague = colega
    lön = salary/wage = salário/ordenado
    semester = holiday/vacation = férias
    arbetslös = unemployed = desempregado
    pension = pension/retirement = reforma/aposentadoria
    uppsägning = dismissal/notice = despedimento/demissão
    kontrakt = contract = contrato
    strejk = strike = greve
    fackförbund = trade union = sindicato`);

  cat('pt8-ekonomi', 'Ekonomi och privatekonomi', '💶', `
    sparande = savings = poupança
    spara = to save = poupar
    budget = budget = orçamento
    skuld = debt = dívida
    lån = loan = empréstimo
    ränta = interest = juros
    inflation = inflation = inflação
    skatt = tax = imposto
    avgift = fee = taxa
    kvitto = receipt = recibo/talão
    faktura = invoice = fatura
    hyra = rent = renda/aluguel
    inkomst = income = rendimento/renda
    utgift = expense = despesa
    förmögenhet = fortune/wealth = fortuna
    konkurs = bankruptcy = falência
    investering = investment = investimento
    aktie = share/stock = ação
    värdepapper = security = título
    kreditkort = credit card = cartão de crédito
    bankomat = ATM/cash machine = multibanco/caixa eletrônico
    överföring = transfer = transferência
    kontoutdrag = bank statement = extrato bancário
    bidrag = allowance/grant = subsídio/benefício
    deklaration = tax return = declaração de impostos/declaração de imposto de renda`);

  cat('pt8-juridik', 'Juridik och brott', '⚖️', `
    lag = law = lei
    domstol = court = tribunal
    domare = judge = juiz
    åklagare = prosecutor = procurador/promotor
    vittne = witness = testemunha
    åtal = indictment/prosecution = acusação
    dom = verdict/sentence = sentença
    fängelse = prison = prisão
    böter = fine = multa
    stöld = theft = roubo/furto
    inbrott = burglary = assalto/arrombamento
    mord = murder = homicídio/assassinato
    bedrägeri = fraud = fraude
    mutor = bribe = suborno
    misstänkt = suspect = suspeito
    skyldig = guilty = culpado
    oskyldig = innocent = inocente
    bevis = evidence/proof = prova
    brottsling = criminal = criminoso
    polisanmälan = police report = queixa-crime/boletim de ocorrência
    tvist = dispute = litígio
    rättegång = trial = julgamento
    straff = punishment = castigo/pena
    överklaga = to appeal = recorrer/apelar
    fri från ansvar = acquitted = absolvido`);

  cat('pt8-politik', 'Politik, val och EU', '🗳️', `
    regering = government = governo
    riksdag = parliament = parlamento
    statsminister = prime minister = primeiro-ministro
    president = president = presidente
    minister = minister = ministro
    parti = party = partido
    kandidat = candidate = candidato
    valkampanj = election campaign = campanha eleitoral
    röstlokal = polling station = assembleia de voto/seção eleitoral
    valsedel = ballot paper = boletim de voto/cédula
    folkomröstning = referendum = referendo/plebiscito
    opposition = opposition = oposição
    koalition = coalition = coligação/coalizão
    lagförslag = bill = projeto de lei
    Europeiska unionen = European Union = União Europeia
    Europaparlamentet = European Parliament = Parlamento Europeu
    medlemsland = member state = Estado-Membro/país-membro
    euro = euro = euro
    gränskontroll = border control = controlo de fronteiras/controle de fronteiras
    diktatur = dictatorship = ditadura
    demokrati = democracy = democracia
    medborgare = citizen = cidadão
    medborgarskap = citizenship = cidadania
    korruption = corruption = corrupção
    ambassad = embassy = embaixada
    skattehöjning = tax increase = aumento de impostos`);

  cat('pt8-religion', 'Religion och filosofi', '🕊️', `
    Gud = God = Deus
    kyrka = church = igreja
    moské = mosque = mesquita
    synagoga = synagogue = sinagoga
    präst = priest = padre
    nunna = nun = freira
    munk = monk = monge
    bön = prayer = oração
    be = to pray = rezar
    bibel = Bible = Bíblia
    själ = soul = alma
    himmel = heaven = céu
    helvete = hell = inferno
    ängel = angel = anjo
    synd = sin = pecado
    tro = faith/belief = fé
    ateist = atheist = ateu
    helgon = saint = santo
    mirakel = miracle = milagre
    pilgrim = pilgrim = peregrino
    filosof = philosopher = filósofo
    filosofi = philosophy = filosofia
    etik = ethics = ética
    sanning = truth = verdade
    mening med livet = meaning of life = sentido da vida
    frihet = freedom = liberdade`);

  cat('pt8-historia', 'Historia och epoker', '🏺', `
    forntiden = antiquity = antiguidade
    medeltiden = Middle Ages = Idade Média
    renässansen = Renaissance = Renascimento
    upplysningen = Enlightenment = Iluminismo
    stenåldern = Stone Age = Idade da Pedra
    bronsåldern = Bronze Age = Idade do Bronze
    järnåldern = Iron Age = Idade do Ferro
    vikingatiden = Viking Age = Era Viking
    romarriket = Roman Empire = Império Romano
    imperium = empire = império
    kung = king = rei
    drottning = queen = rainha
    revolution = revolution = revolução
    kolonialism = colonialism = colonialismo
    upptäcktsresa = voyage of discovery = viagem de descoberta
    sjöfarare = navigator/seafarer = navegador
    slaveri = slavery = escravatura/escravidão
    världskrig = world war = guerra mundial
    kallt krig = Cold War = Guerra Fria
    diktator = dictator = ditador
    nejlikerevolutionen = Carnation Revolution = Revolução dos Cravos
    självständighet = independence = independência
    arkeolog = archaeologist = arqueólogo
    ruin = ruin = ruína
    sekel = century = século
    årtusende = millennium = milénio/milênio`);

  cat('pt8-skola', 'Skola och studier', '🎓', `
    lärare = teacher = professor
    elev = pupil = aluno
    klassrum = classroom = sala de aula
    läxa = homework = trabalho de casa/lição de casa
    prov = test/exam = teste
    betyg = grade/mark = nota
    rast = break = intervalo/recreio
    schema = timetable = horário
    lärobok = textbook = manual escolar/livro didático
    skrivbok = notebook/exercise book = caderno
    tavla = blackboard = quadro
    rektor = headteacher/principal = diretor
    förskola = preschool = pré-escola/jardim de infância
    grundskola = primary school = ensino básico/ensino fundamental
    gymnasium = upper secondary school = ensino secundário/ensino médio
    universitet = university = universidade
    student = student = estudante
    föreläsning = lecture = aula teórica/palestra
    uppsats = essay = redação/ensaio
    examen = degree/graduation = licenciatura/graduação
    stipendium = scholarship = bolsa de estudo/bolsa
    betygsätta = to grade = classificar/avaliar
    avhandling = thesis = tese/dissertação
    termin = term/semester = semestre
    ämne = subject = disciplina/matéria`);

  cat('pt8-media', 'Medier och journalistik', '📰', `
    tidning = newspaper = jornal
    journalist = journalist = jornalista
    redaktör = editor = editor
    rubrik = headline = manchete/título
    artikel = article = artigo
    nyhet = news item = notícia
    reportage = report/feature = reportagem
    intervju = interview = entrevista
    källa = source = fonte
    pressmeddelande = press release = comunicado de imprensa
    pressfrihet = freedom of the press = liberdade de imprensa
    krönika = column = crónica/crônica
    insändare = letter to the editor = carta ao diretor
    tv-program = TV programme/TV show = programa de televisão
    nyhetssändning = news broadcast = telejornal
    radio = radio = rádio
    reklam = advertising = publicidade
    annons = advertisement = anúncio
    prenumeration = subscription = assinatura
    falska nyheter = fake news = notícias falsas
    censur = censorship = censura
    upplaga = circulation/edition = tiragem
    korrespondent = correspondent = correspondente
    fotograf = photographer = fotógrafo
    sändning = broadcast = emissão/transmissão`);

  cat('pt8-sprak', 'Språk och kommunikation', '🗣️', `
    språk = language = língua/idioma
    modersmål = mother tongue = língua materna
    dialekt = dialect = dialeto
    accent = accent = sotaque
    ordbok = dictionary = dicionário
    grammatik = grammar = gramática
    uttal = pronunciation = pronúncia
    stavning = spelling = ortografia
    översättning = translation = tradução
    betydelse = meaning = significado
    synonym = synonym = sinónimo/sinônimo
    motsats = opposite = antónimo/antônimo
    ordspråk = proverb = provérbio
    talesätt = saying = ditado
    slang = slang = gíria
    ordlek = pun = jogo de palavras/trocadilho
    missförstånd = misunderstanding = mal-entendido
    samtal = conversation = conversa
    budskap = message = mensagem
    tonfall = tone = tom
    kroppsspråk = body language = linguagem corporal
    teckenspråk = sign language = língua gestual/língua de sinais
    tvåspråkig = bilingual = bilingue
    flytande = fluent = fluente
    föredrag = talk/lecture = palestra/conferência`);

  cat('pt8-dejting', 'Sociala relationer och dejting', '💞', `
    dejta = to date = namorar
    dejt = date = encontro
    flört = flirt = flerte
    förälskad = in love = apaixonado
    kärlek = love = amor
    kyss = kiss = beijo
    krama = to hug = abraçar
    fästman = fiancé = noivo
    fästmö = fiancée = noiva
    förlovning = engagement = noivado
    ex = ex = ex
    singel = single = solteiro
    sambo = partner/cohabitant = companheiro/parceiro
    bröllop = wedding = casamento
    skilsmässa = divorce = divórcio
    svartsjuka = jealousy = ciúme/ciúmes
    otrohet = infidelity = infidelidade
    vänskap = friendship = amizade
    bästa vän = best friend = melhor amigo
    bekant = acquaintance = conhecido
    granne = neighbour/neighbor = vizinho
    ensamhet = loneliness = solidão
    förtroende = trust = confiança
    bjuda ut = to ask out = convidar para sair
    förhållande = relationship = relação/relacionamento
    träffa = to meet = encontrar-se com/conhecer`);

  cat('pt8-sociala', 'Sociala medier', '📱', `
    inlägg = post = publicação/postagem
    följare = follower = seguidor
    gilla = to like = gostar/curtir
    dela = to share = partilhar/compartilhar
    kommentar = comment = comentário
    profilbild = profile picture = foto de perfil
    användarnamn = username = nome de utilizador/nome de usuário
    lösenord = password = palavra-passe/senha
    meddelande = message = mensagem
    story = story = story
    hashtagg = hashtag = hashtag
    influencer = influencer = influenciador/influencer
    trend = trend = tendência
    viral = viral = viral
    nätmobbning = cyberbullying = ciberbullying
    blockera = to block = bloquear
    avfölja = to unfollow = deixar de seguir
    notis = notification = notificação
    skärmdump = screenshot = captura de ecrã/captura de tela/print
    live = live = em direto/ao vivo
    emoji = emoji = emoji
    sekretess = privacy = privacidade
    konto = account = conta
    ladda upp = to upload = carregar/fazer upload
    ladda ner = to download = descarregar/baixar`);

  cat('pt8-aldrande', 'Åldrande och livets skeden', '🧓', `
    spädbarn = baby/infant = bebé/bebê
    småbarn = toddler = criança pequena
    barndom = childhood = infância
    tonåring = teenager = adolescente
    tonår = teenage years = adolescência
    ungdom = youth = juventude
    vuxen = adult = adulto
    medelålders = middle-aged = de meia-idade
    gammal = old = velho/idoso
    pensionär = pensioner = reformado/aposentado
    äldreboende = care home = lar de idosos/asilo
    ålderdom = old age = velhice
    rynka = wrinkle = ruga
    grått hår = grey hair = cabelo branco/cabelo grisalho
    minne = memory = memória
    glömska = forgetfulness = esquecimento
    födelse = birth = nascimento
    död = death = morte
    begravning = funeral = funeral/enterro
    arv = inheritance = herança
    testamente = will = testamento
    generation = generation = geração
    mognad = maturity = maturidade
    livserfarenhet = life experience = experiência de vida
    födelsedag = birthday = aniversário`);
})();
