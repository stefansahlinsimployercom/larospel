// 240 nya ord på svenska, engelska och portugisiska – 12 nya ämnen med 20 ord var under Språk › Välj ämne.
// Portugisiska: europeisk portugisiska först, brasiliansk variant efter "/" där den skiljer sig.
// Format per rad: svenska = engelska = portugisiska ("/" = flera godkända svar, det första visas).
// Ett ord vars svenska redan finns någonstans i Språk hoppas över, så att inga dubbletter uppstår.
// Måste laddas efter sprak.js, sprak-mer.js, sprak-nlpl.js, sprak-svenpt*.js och sprak-pt500*.js.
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

  cat('pt7-moten', 'Möten och arbetsliv', '📊', `
    dagordning = agenda = ordem de trabalhos/pauta
    protokoll = minutes = ata
    presentation = presentation = apresentação
    sammanträde = meeting = reunião
    uppdrag = assignment/task = tarefa/incumbência
    arbetsbelastning = workload = carga de trabalho
    arbetskamrat = co-worker = companheiro de trabalho/colega de trabalho
    lönebesked = payslip = recibo de vencimento/contracheque
    löneförhöjning = pay rise/raise = aumento salarial/aumento
    avskedande = dismissal/firing = despedimento/demissão
    tjänstledighet = leave of absence = licença
    föräldraledighet = parental leave = licença parental
    övertid = overtime = horas extraordinárias/hora extra
    anställningsavtal = employment contract = contrato de trabalho
    praktikant = intern/trainee = estagiário
    team = team = equipa/equipe
    leverans = delivery = entrega
    konkurrent = competitor = concorrente
    avtal = contract/agreement = contrato/acordo
    kaffepaus = coffee break = pausa para café`);

  cat('pt7-ratten', 'Juridik och rättegång', '⚖️', `
    rättssal = courtroom = sala de audiências/sala do tribunal
    förundersökning = preliminary investigation = inquérito
    rättshjälp = legal aid = apoio judiciário/assistência jurídica
    åklagare = prosecutor = procurador/promotor
    alibi = alibi = álibi
    åtalad = defendant = arguido/réu
    dom = verdict/sentence = sentença/veredicto
    åtal = indictment/charge = acusação
    stämning = lawsuit/summons = ação judicial/processo
    häkte = custody/remand = prisão preventiva
    villkorlig dom = suspended sentence = pena suspensa
    frikänna = to acquit = absolver
    döma = to sentence = condenar
    överklaga = to appeal = recorrer/apelar
    målsägande = plaintiff/injured party = queixoso/vítima
    jury = jury = júri
    förhör = interrogation = interrogatório
    lagstiftning = legislation = legislação
    skadestånd = damages/compensation = indemnização/indenização
    försvar = defence = defesa`);

  cat('pt7-historia', 'Historia och krig', '🏰', `
    slaveri = slavery = escravatura/escravidão
    korståg = crusade = cruzada
    slag = battle = batalha
    adel = nobility = nobreza
    bondeuppror = peasant revolt = revolta camponesa
    gravhög = burial mound = túmulo
    pest = plague = peste
    kejsare = emperor = imperador
    revolution = revolution = revolução
    imperium = empire = império
    medeltiden = Middle Ages = Idade Média
    upptäcktsresande = explorer = explorador
    erövring = conquest = conquista
    renässans = renaissance = renascimento/renascença
    riddare = knight = cavaleiro
    vapenvila = ceasefire/truce = cessar-fogo/trégua
    fästning = fortress = fortaleza
    uppror = rebellion/uprising = revolta/rebelião
    kolonialism = colonialism = colonialismo
    arkeologi = archaeology = arqueologia`);

  cat('pt7-matte', 'Matematik och mått', '📐', `
    addition = addition = adição
    subtraktion = subtraction = subtração
    multiplikation = multiplication = multiplicação
    division = division = divisão
    bråk = fraction = fração
    procent = percent = por cento/percentagem
    kvadrat = square = quadrado
    diameter = diameter = diâmetro
    decimal = decimal = decimal
    vinkel = angle = ângulo
    medelvärde = average/mean = média
    ekvation = equation = equação
    summa = sum = soma
    produkt = product = produto
    potens = power/exponent = potência
    omkrets = perimeter/circumference = perímetro
    yta = area/surface = área/superfície
    volym = volume = volume
    diagonal = diagonal = diagonal
    bredd = width = largura`);

  cat('pt7-fotboll', 'Fotboll', '⚽', `
    stolpe = goalpost = poste/trave
    målvakt = goalkeeper = guarda-redes/goleiro
    anfallare = striker/forward = avançado/atacante
    försvarare = defender = defesa/zagueiro
    mittfältare = midfielder = médio/meio-campista
    linjedomare = linesman/assistant referee = bandeirinha/árbitro assistente
    straffläggning = penalty shootout = desempate por penáltis/disputa de pênaltis
    hörna = corner = canto/escanteio
    frispark = free kick = livre/falta
    offside = offside = fora de jogo/impedimento
    gult kort = yellow card = cartão amarelo
    rött kort = red card = cartão vermelho
    halvlek = half = parte/tempo
    lagkapten = captain = capitão
    supporter = fan/supporter = adepto/torcedor
    läktare = stand/terrace = bancada/arquibancada
    transfer = transfer = transferência
    avspark = kick-off = pontapé de saída
    passning = pass = passe
    skott = shot = remate/chute`);

  cat('pt7-karneval', 'Karneval och brasiliansk kultur', '🎭', `
    karneval = carnival = carnaval
    samba = samba = samba
    dräkt = outfit/garb = traje
    dansare = dancer = dançarino/bailarino
    paraden = parade = desfile
    sambaskola = samba school = escola de samba
    slagverk = percussion = percussão
    festival = festival = festival
    mask = mask = máscara
    rytm = rhythm = ritmo
    trumma = drum = tambor
    glitter = glitter = purpurina/glitter
    vagn = float/wagon = carro alegórico
    konfetti = confetti = confete
    serpentin = streamer = serpentina
    favela = favela = favela
    bossa nova = bossa nova = bossa nova
    capoeira = capoeira = capoeira
    caipirinha = caipirinha = caipirinha
    feijoada = feijoada = feijoada`);

  cat('pt7-aktier', 'Ekonomi och aktier', '📈', `
    aktie = share/stock = ação
    börs = stock exchange = bolsa de valores/bolsa
    investerare = investor = investidor
    utdelning = dividend = dividendo
    vinst = profit = lucro
    förlust = loss = prejuízo/perda
    inflation = inflation = inflação
    aktieägare = shareholder = acionista
    obligation = bond = obrigação
    riskkapital = venture capital = capital de risco
    kapital = capital = capital
    sparande = savings = poupança
    räntesänkning = rate cut = corte das taxas de juro/corte de juros
    konkurs = bankruptcy = falência
    tillväxt = growth = crescimento
    konkurrens = competition = concorrência
    omsättning = turnover/revenue = faturação/faturamento
    fond = fund = fundo
    kris = crisis = crise
    låg konjunktur = recession = recessão`);

  cat('pt7-val', 'Val och demokrati', '🗳️', `
    valkrets = constituency = círculo eleitoral
    röst = vote = voto
    valdeltagande = turnout = participação eleitoral/comparecimento
    valsedel = ballot = boletim de voto/cédula
    kandidat = candidate = candidato
    koalition = coalition = coligação/coalizão
    ledamot = member = deputado
    valbar = eligible = elegível
    talman = speaker = presidente da assembleia
    grundlag = constitution = constituição
    minister = minister = ministro
    opposition = opposition = oposição
    majoritet = majority = maioria
    valkampanj = election campaign = campanha eleitoral
    folkomröstning = referendum = referendo/referendo popular
    diktatur = dictatorship = ditadura
    valresultat = election result = resultado eleitoral
    väljare = voter = eleitor
    lagförslag = bill = projeto de lei
    protest = protest = protesto`);

  cat('pt7-traning', 'Hälsa och träning', '🏋️', `
    träna = to work out/train = treinar
    träningspass = workout = treino/sessão de treino
    cykling = cycling = ciclismo
    styrketräning = strength training = treino de força/musculação
    träningsvärk = muscle soreness = dores musculares/dor muscular
    uthållighet = endurance/stamina = resistência
    uppvärmning = warm-up = aquecimento
    stretcha = to stretch = alongar
    kondition = fitness = condição física
    viktminskning = weight loss = perda de peso
    kost = diet = dieta/alimentação
    protein = protein = proteína
    vila = rest = descanso
    vätska = fluid = líquido
    ork = energy/vigour = energia/vigor
    skada = injury = lesão
    hantel = dumbbell = haltere
    yoga = yoga = ioga/yoga
    maraton = marathon = maratona
    stegräknare = pedometer/step counter = pedómetro/podômetro`);

  cat('pt7-stadning', 'Hushåll och städning', '🧹', `
    damsuga = to vacuum = aspirar
    dammtrasa = duster = pano do pó/flanela
    moppa = to mop = esfregar
    mopp = mop = esfregão
    skurhink = bucket = balde
    sopa = to sweep = varrer
    skurborste = scrubbing brush = escova de esfregar/escova
    sopskyffel = dustpan = pá do lixo
    damma = to dust = limpar o pó/tirar o pó
    disktrasa = dishcloth = pano da loiça/pano de prato
    diskmedel = washing-up liquid = detergente da loiça/detergente
    tvättmedel = laundry detergent = detergente da roupa/sabão em pó
    strykjärn = iron = ferro de engomar/ferro de passar
    stryka = to iron = engomar/passar
    tvättkorg = laundry basket = cesto da roupa/cesto de roupa suja
    skurmedel = scouring agent = produto de limpeza
    sopsäck = rubbish bag = saco do lixo
    torktumlare = tumble dryer = máquina de secar roupa/secadora
    klädnypa = clothes peg = mola da roupa/pregador de roupa
    fönsterputsa = to clean windows = limpar os vidros/limpar as janelas`);

  cat('pt7-bostad', 'Bostad och hyra', '🔑', `
    månadshyra = monthly rent = renda mensal/aluguel mensal
    hyresvärd = landlord = senhorio/locador
    hyresgäst = tenant = inquilino
    hyreskontrakt = rental contract = contrato de arrendamento/contrato de aluguel
    depositionsavgift = deposit = caução/depósito
    inflyttning = moving in = mudança para casa nova/mudança
    flyttlåda = moving box = caixa de mudança
    hyresavi = rent notice = aviso de renda/boleto de aluguel
    trappuppgång = stairwell = escadas/escadaria
    bostadsområde = residential area = zona residencial/bairro residencial
    fastighet = property = imóvel
    källare = basement = cave/porão
    andrahandskontrakt = sublet = subarrendamento
    lägenhet = flat/apartment = apartamento
    våning = floor/storey = andar
    bostadsrätt = condominium = propriedade
    bolån = mortgage = crédito habitação/financiamento imobiliário
    mäklare = estate agent = agente imobiliário/corretor
    visning = viewing = visita/visitação
    möblerad = furnished = mobilado/mobiliado`);

  cat('pt7-myndighet', 'Post och myndigheter', '📮', `
    postfack = PO box = apartado/caixa postal
    brev = letter = carta
    paket = parcel = encomenda/pacote
    brevbärare = postman = carteiro
    rekommenderat brev = registered letter = carta registada/carta registrada
    adress = address = morada/endereço
    postnummer = postcode/zip code = código postal/CEP
    avsändare = sender = remetente
    mottagare = recipient = destinatário
    blankett = form = formulário
    följesedel = delivery note = guia de remessa
    underskrift = signature = assinatura
    ärende = case/matter = assunto/processo
    ID-kort = ID card = cartão de cidadão/carteira de identidade
    kö = queue = fila
    lapp = ticket/slip = senha
    stämpel = stamp (official) = carimbo
    kopia = copy = cópia
    skatteverket = tax authority = finanças/receita federal
    medborgarskap = citizenship = cidadania`);
})();
