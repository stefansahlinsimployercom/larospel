// Brasiliansk portugisiska, del B: vad folk faktiskt säger (slang, WhatsApp, idiom, mat, kultur, regioner).
// Format per rad: svenska = engelska = portugisiska (brasiliansk form).
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const seen = new Set();
    const words = rows.trim().split('\n').map(r => { const [sv, en, pt] = r.split('=').map(s => s.trim()); return { sv, en, pt }; })
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false; const p = key(w.pt.split('/')[0]); if (seen.has(p)) return false; seen.add(p); k.forEach(x => have.add(x)); return true; });
    sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'pt'], words });
  };

  cat('br2-girias', '🇧🇷 Gírias – brasiliansk slang', '🗣️', `
    häftigt, schysst (slang) = cool, awesome (slang) = massa
    snyggt, okej, fräckt = cool, nice = legal
    allt väl, det är lugnt = all good = firmeza
    trevlig, cool (om person eller sak) = nice, cool = bacana
    väldigt, jättemycket (slang) = super, really = mó
    typ, liksom = like, sort of = tipo
    snubbe, kille (tilltal) = dude, guy = cara
    kompis, bror (tilltal) = bro, mate = mano
    polare, kompis (mineiro/carioca) = buddy = véi
    kompis (Rio, informellt) = buddy (Rio) = parça
    grymt bra, toppen = awesome, great = show de bola
    superbra, ordentligt = badass, really good = maneiro
    kass, dålig (slang) = lame, bad = furado
    fest, skoj, kul = fun, a blast = divertido
    pengar (slang) = money (slang) = grana
    fånig, korkad (lindrigt) = silly, dumb (mild) = bobo
    snygg gubbe, snygging = good-looking guy = gatinho
    bråk, förvirring = mess, commotion = confusão
    fixa, ordna (slang) = to sort out = resolver
    visst!, självklart! = sure!, of course! = com certeza
    jag fattar = I get it = saquei
    tråkig sak, besvär = hassle = perrengue
    helt galet, vilt = crazy, wild = pirado
    skrytsam, mallig = show-off = convencido
  `);

  cat('br2-whatsapp', '🇧🇷 WhatsApp och förkortningar', '💬', `
    du (förkortat) = you (short) = vc
    okej, bra (förkortat) = ok, fine (short) = blz
    vi hörs, vi ses (förkortning) = we're together, see you = tmj
    för att, eftersom (förkortat) = because (short) = pq
    skrattar (hahaha) = lol = kkk
    skrattar (hihi) = giggling = rsrs
    skicka ett röstmeddelande = to send a voice message = mandar um áudio
    klistermärke (i chatten) = sticker = figurinha
    gruppchatt = group chat = grupo
    jag skriver sen = I'll message you later = te mando mensagem depois
    läst men inte besvarat = left on read = visualizou e não respondeu
    ring mig i stället = call me instead = me liga
    skicka plats = share location = mandar a localização
    skicka foto = send a photo = mandar uma foto
    bra, tack (förkortat) = good, thanks (short) = vlw
    snälla (förkortat) = please (short) = pfv
    inte (förkortat) = not (short) = n
    också (förkortat) = also, too (short) = tb
    kommer du? = are you coming? = vem?
    jag kommer = I'm on my way = tô indo
    jag är på väg = I'm almost there = tô chegando
    svarar du? = are you going to reply? = vai responder?
  `);

  cat('br2-idiom', '🇧🇷 Expressões e idiom', '🎭', `
    ta på sig skulden för andra = to take the blame for others = pagar o pato
    hitta en kreativ lösning = to find a creative workaround = dar um jeitinho
    sakna någon intensivt (stilla längtan) = to ease one's longing = matar a saudade
    svälja förtreten = to swallow one's pride = engolir sapo
    ligga lågt, vila sig = to lie low, rest up = ficar de molho
    sväva på moln = to be on cloud nine = estar nas nuvens
    göra en tjänst, hjälpa till = to do a favour = quebrar o galho
    det rör inte dig = it's none of your business = não é da minha conta
    slå två flugor i en smäll = to kill two birds with one stone = matar dois coelhos com uma cajadada só
    gå som katten kring het gröt = to beat around the bush = enrolar
    inte ha något intresse av = not to give a damn = estar nem aí
    ge upp = to give up = jogar a toalha
    lura någon (på ett skämt) = to pull someone's leg = tirar sarro de alguém
    ta ledigt, dra sig ur = to slack off = tirar o corpo fora
    hålla tummarna = to keep fingers crossed = torcer
    dra till med en historia = to tell a tall tale = contar vantagem
    se på med onda ögon = to give the evil eye = olho gordo
    kallt vatten på elden = a wet blanket = balde de água fria
    med näbbar och klor = tooth and nail = com unhas e dentes
    vara i trubbel = to be in a jam = estar numa fria
    sluta tjata = to stop nagging = parar de encher o saco
    köpa grisen i säcken = to buy a pig in a poke = comprar gato por lebre
    fånga på bar gärning = to catch red-handed = pegar no flagra
  `);

  cat('br2-saudade', '🇧🇷 Saudade och svåröversatta ord', '💛', `
    saudade, vemodig längtan = saudade, wistful longing = saudade
    smeka någon i håret = to run fingers through hair = cafuné
    hemgjord lösning, improvisation = improvised fix = gambiarra
    knepet att få saker att funka = knack for getting by = jeitinho
    rostat maniokmjöl (tillbehör) = toasted cassava flour = farofa
    att "ficka" = lära känna = to see casually = ficar
    tråkig, jobbig = boring, annoying = chato
    kompis som alltid hänger med = hanger-on = pendura
    kärlek mellan syskon eller vänner = deep affection = carinho
    ledig, avslappnad = easygoing = tranquilo
    stämning, känsla = vibe = clima
    rädda situationen = to save the day = dar um jeito
    jag är sugen på = I fancy = tô a fim de
    trött men glad = tired but happy = cansado mas feliz
    ha tur = to be lucky = ter sorte
    vänlighet och gästvänlighet = warm hospitality = hospitalidade
    kamratskap, sammanhållning = camaraderie = parceria
    sakna, längta efter = to miss = sentir falta
    bli förälskad snabbt = to fall for quickly = se apaixonar
    småprat, pladder = small talk = papo
  `);

  cat('br2-interj', '🇧🇷 Interjektioner och utrop', '❗', `
    wow!, oj! = wow! = Nossa!
    tusan!, hoppsan! = gosh! = Caramba!
    herregud! = oh my God! = Ai meu Deus!
    oj, sånt! = whoa! = Eita!
    hoppsan!, hej! = oops!, hey! = Opa!
    usch!, oj då! = yikes! = Xi!
    tyvärr!, suck! = oh dear! = Poxa!
    jösses! = good grief! = Nossa Senhora!
    sluta!, kom igen! = come on! = Para com isso!
    skärpning! = get a grip! = Ô!
    äntligen! = at last! = Até que enfim!
    precis! = exactly! = Isso aí!
    lugn! = calm down! = Calma!
    vilken tur! = what luck! = Que sorte!
    vilken skam! = what a pity! = Que pena!
    vilken lättnad! = what a relief! = Ufa!
    aj! = ouch! = Ai!
    mjau, söt! = aww! = Ai, que fofo!
    gratulerar! = congratulations! = Parabéns!
    skål! = cheers! = Saúde!
  `);

  cat('br2-ordskillnad', '🇧🇷 Brasilianska ord (vs Portugal)', '🔀', `
    buss = bus = ônibus
    tåg = train = trem
    kylskåp = fridge = geladeira
    mobiltelefon = mobile phone = celular
    frukost = breakfast = café da manhã
    toalett, badrum = bathroom = banheiro
    juice = juice = suco
    kö = queue = fila
    flicka = girl = menina
    glass = ice cream = sorvete
    pojke, grabb = boy = menino
    skärmdump = screenshot = captura de tela
    lastbil = truck = caminhão
    hiss = lift = elevador
    gatuhörn = street corner = esquina
    reservera, boka = to book = reservar
    dusch = shower = chuveiro
    kommer, skjuts = ride = carona
    cykel = bicycle = bicicleta
    fotboll = football = futebol
    bil = car = carro
    snabbtåg, tunnelbana = metro = metrô
    kopp = cup = xícara
    parkering = parking = estacionamento
  `);

  cat('br2-mat', '🇧🇷 Mat och dryck i Brasilien', '🍖', `
    feijoada, svartbönsgryta = feijoada = feijoada
    ostbröd (bolla av maniok) = cheese bread = pão de queijo
    chokladkula, brigadeiro = brigadeiro = brigadeiro
    guarana-läsk = guarana soda = guaraná
    limedrink med cachaça = caipirinha = caipirinha
    acaibär, açaí = açaí bowl = açaí
    friterad kycklingbulle = chicken croquette = coxinha
    friterad pirog = fried pastry = pastel
    dagens rätt, husman = plate of the day = prato feito
    buffé efter vikt = pay-by-weight buffet = por quilo
    liten stark kaffe = small black coffee = cafezinho
    sockerrörsbrännvin = cachaça (slang) = pinga
    fatöl, ljust = draft beer = chope
    köttspett grillat = barbecue = churrasco
    kokosvatten = coconut water = água de coco
    pizza med tillbehör = pizza = pizza
    bönor och ris = rice and beans = arroz com feijão
    majskaka = corn cake = pamonha
    grillspett = skewer = espetinho
    brödrost med skinka = toasted sandwich = misto quente
    bondkaka = cheesy tapioca = tapioca
    majsgröt = corn porridge = curau
    fiskgryta med kokosmjölk och dendeolja = Brazilian fish stew = moqueca
  `);

  cat('br2-vardag', '🇧🇷 Vardagskultur', '🏘️', `
    karneval = carnival = carnaval
    busstation = bus station = rodoviária
    slumområde, kulle = favela = favela
    bostadsrättsförening, flerbostadshus = gated housing complex = condomínio
    städerska = cleaner = faxineira
    portvakt = doorman = porteiro
    lotterikiosk = lottery shop = lotérica
    bageri = bakery = padaria
    enkel bar, krog = neighbourhood bar = boteco
    nattklubb, fest = party, club = balada
    marknad (gatumarknad) = street market = feira
    kioskbod = kiosk = banca
    motorcykeltaxi = motorbike taxi = mototáxi
    ledig dag mellan helger = bridge day = enforcado
    badstrand = beach = praia
    kvarterskiosk = corner shop = vendinha
    storstad = big city = metrópole
    barn som leker = kids playing = criançada
    byråkrati = red tape = burocracia
    fotbollsplan = football pitch = campinho
    motorcykel (vardagligt) = motorbike = moto
    privat busstjänst = minivan = lotação
    hängmatta = hammock = rede
  `);

  cat('br2-kanslor', '🇧🇷 Känslor och humör', '😌', `
    vara lugn, fin = to be chill = estar de boa
    vara förbannad = to be furious = estar P da vida
    skita i, bry sig noll = not to care = estar nem aí
    vara less på allt = to be fed up = estar de saco cheio
    bli sur eller ledsen = to get upset = ficar chateado
    sakna = to miss = sentir saudade
    vara stressad = to be stressed = estar estressado
    vara nervös = to be nervous = estar nervoso
    vara glad = to be happy = estar feliz
    vara orolig = to be worried = estar preocupado
    vara kär = to be in love = estar apaixonado
    vara trött = to be tired = estar cansado
    vara generad = to be embarrassed = estar com vergonha
    vara skraj = to be scared = estar com medo
    vara hungrig, svältfödd = to be starving = estar morrendo de fome
    vara dum i huvudet = to feel off = estar na pior
    vara på topp = to be on top form = estar bem
    ha dåligt samvete = to feel guilty = estar com culpa
    ha huvudvärk = to have a headache = estar com dor de cabeça
    vara på dåligt humör = to be in a bad mood = estar de mau humor
  `);

  cat('br2-personer', '🇧🇷 Personbeskrivningar', '🧑', `
    snygging, stilig = handsome guy = bonitão
    snygg kille = hot guy = gato
    snygg tjej = hot girl = gata
    hänsynslös, frispråkig = pushy = folgado
    slug, smart = clever = esperto
    snål = stingy = mão de vaca
    fräck, oförskämd = cheeky = cara de pau
    skvallerkärring = gossip = fofoqueiro
    arbetsnarkoman = workaholic = workaholic
    lat = lazy = preguiçoso
    stolt, mallig = stuck-up = metido
    envis = stubborn = teimoso
    snäll, ädel = kind = bonzinho
    glad och sprallig = bubbly = animado
    blyg = shy = tímido
    tråkmåns = bore = chato
    skrytmåns = braggart = exibido
    gnällspik = whiner = reclamão
    kramgo = affectionate = carinhoso
    skojare = joker = brincalhão
  `);

  cat('br2-svordomar', '🇧🇷 Milda svordomar (och vad man inte säger)', '🤐', `
    skit! (mild) = damn! (mild) = droga
    skräp, skit (mild) = crap (mild) = porcaria
    fan också (medelgrov) = shit (medium) = merda
    pust, äh = ugh = puxa vida
    jävla (kraftig) = bloody (strong) = porra
    ge fan i = to bugger off = deixar pra lá
    jag skiter i det (vulgärt) = I couldn't care less = tô pouco me lixando
    idiot (förolämpning) = idiot = idiota
    dumbom = fool = burro
    håll tyst (otrevligt) = shut up (rude) = cala a boca
    fy fan, vad skit = damn it = que droga
    skärp dig = pull yourself together = se liga
    bry dig inte = never mind = deixa pra lá
    var inte sån = don't be like that = não seja assim
    kom igen nu = come on now = ô, para com isso
    sköt dig själv = mind your own business = cuida da sua vida
    jag orkar inte = I can't be bothered = não aguento mais
    gå och lägg dig = get lost = vai à luta
    fan ta dig (grovt) = damn you (strong) = vai se danar
    ursäkta språket = pardon my language = desculpa o palavrão
  `);

  cat('br2-regional', '🇧🇷 Regionala uttryck', '🗺️', `
    invånare i Rio de Janeiro = from Rio = carioca
    invånare i São Paulo = from São Paulo = paulista
    invånare i Minas Gerais = from Minas Gerais = mineiro
    invånare i södra Brasilien = from Rio Grande do Sul = gaúcho
    invånare i nordöstra Brasilien = from the north-east = nordestino
    ju, så där (Minas) = you know (Minas) = uai
    oj då (nordöstra Brasilien) = gosh (north-east) = oxente
    wow (södra Brasilien) = wow (south) = bah
    kompis (södra Brasilien) = buddy (south) = tchê
    mamma (nordöstra Brasilien) = mum (north-east) = mainha
    pappa (nordöstra Brasilien) = dad (north-east) = painho
    paulistas accent = São Paulo accent = sotaque paulista
    sjungande accent = sing-song accent = sotaque cantado
    bonde, landsbygdsbo = country bumpkin = caipira
    saltat s i Rio = Rio "sh" sound = chiado
    kallt väder (södern) = cold weather (south) = frio de rachar
    jättemycket (nordöstra) = a lot (north-east) = pra caramba
    bra (Minas) = good (Minas) = bão
    tjej (södra Brasilien) = girl (south) = guria
    kille (södra Brasilien) = boy (south) = guri
  `);

  cat('br2-fragor', '🇧🇷 Frågor man får', '❓', `
    Varifrån kommer du? = Where are you from? = De onde você é?
    Gillar du Brasilien? = Do you like Brazil? = Você gosta do Brasil?
    Hur länge ska du stanna? = How long are you staying? = Quanto tempo vai ficar?
    Har du provat…? = Have you tried…? = Já provou…?
    Är du gift? = Are you married? = É casado?
    Vad jobbar du med? = What do you do? = Trabalha com o quê?
    Har du barn? = Do you have kids? = Tem filhos?
    Kommer du ensam? = Are you here alone? = Veio sozinho?
    Är det första gången här? = First time here? = É a primeira vez aqui?
    Vilket lag håller du på? = Which team do you support? = Pra que time você torce?
    Pratar du portugisiska? = Do you speak Portuguese? = Você fala português?
    Vad tycker du om maten? = What do you think of the food? = O que achou da comida?
    Var bor du? = Where do you live? = Onde você mora?
    Hur är vädret hos er? = How's the weather there? = Como é o clima aí?
    Är det kallt i Sverige? = Is it cold in Sweden? = É frio na Suécia?
    Varför Brasilien? = Why Brazil? = Por que o Brasil?
    Vad heter du? = What's your name? = Como você se chama?
    Vet du vart du ska? = Do you know where you're going? = Sabe pra onde vai?
    Har du Instagram? = Do you have Instagram? = Tem Instagram?
    Vill du ha kaffe? = Would you like coffee? = Aceita um cafezinho?
  `);

  cat('br2-undanflykter', '🇧🇷 Svar och artiga undanflykter', '🙅', `
    jag får se (mjukt nej) = I'll see (soft no) = vou ver
    vi hörs = we'll talk = a gente se fala
    vi bestämmer det senare = we'll arrange it later = depois a gente combina
    en annan gång = another time = outra hora
    jag återkommer = I'll get back to you = te dou um retorno
    vi får se hur det blir = we'll see how it goes = a gente vê como fica
    kanske, om det går = maybe, if possible = quem sabe
    jag ska försöka = I'll try = vou tentar
    jag har tyvärr ett annat åtagande = I have a prior commitment = tenho outro compromisso
    om Gud vill = God willing = se Deus quiser
    vi tar en kaffe någon gång = let's get coffee sometime = vamos tomar um café qualquer dia
    ingen brådska = no rush = sem pressa
    inga problem = no problem = sem problema
    det går bra = it's fine = tudo bem
    jag är lite upptagen nu = I'm a bit busy = tô meio ocupado agora
    låt mig tänka på det = let me think about it = deixa eu pensar
    jag ringer sen = I'll call later = te ligo depois
    jag glömde = I forgot = esqueci
    nästa vecka kanske = next week maybe = semana que vem, quem sabe
    jag ska kolla med någon = I'll check with someone = vou ver com alguém
  `);

  cat('br2-tid', '🇧🇷 Tider och siffror i tal', '🕛', `
    klockan tolv, mitt på dagen = noon = meio-dia
    midnatt = midnight = meia-noite
    kvart i ett = quarter to one = quarto pra uma
    halv ett (tolv trettio) = half past twelve = meio-dia e meia
    kvart över tre = quarter past three = três e quinze
    ungefär fem minuter = about five minutes = uns cinco minutos
    om en liten stund = in a little while = daqui a pouco
    precis nu, just nu = right now = agora mesmo
    på morgonen = in the morning = de manhã
    på eftermiddagen = in the afternoon = de tarde
    på kvällen = in the evening = de noite
    i går kväll = last night = ontem à noite
    i övermorgon = day after tomorrow = depois de amanhã
    en timme = an hour = uma hora
    en halvtimme = half an hour = meia hora
    ungefär klockan åtta = around eight o'clock = por volta das oito
    klockan är tre = it's three o'clock = são três horas
    i slutet av veckan = at the end of the week = no fim de semana
    en gång i veckan = once a week = uma vez por semana
    varje dag = every day = todo dia
  `);
})();
