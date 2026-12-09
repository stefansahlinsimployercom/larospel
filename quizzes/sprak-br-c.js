// Brasiliansk portugisiska, del C: roliga, udda och målande uttryck (djur, mat, kropp, jeitinho, pengar, kärlek, fotboll, väder, ordspråk, unika ord).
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

  cat('br3-djur', '🇧🇷 Djuruttryck', '🐒', `
    var och en på sin plats, var och en sköter sitt = each to their own, everyone in their place = cada macaco no seu galho
    falsk vän som sviker när det gäller = a false friend who lets you down = amigo da onça
    tvingas svälja en förolämpning = to swallow your pride = engolir sapo
    dra ut på tiden, prata runt saken = to stall, to beat around the bush = enrolar cobra
    göra en höna av en fjäder = to make a mountain out of a molehill = fazer tempestade em copo d'água
    vara kall som en groda, vara iskall = to be cool as a cucumber = estar frio como uma pedra
    bråka som hund och katt = to fight like cats and dogs = brigar como cão e gato
    ha en loppa bakom örat, vara misstänksam = to be suspicious = estar com a pulga atrás da orelha
    jobba som ett djur, slita hårt = to work like a dog = trabalhar feito um burro
    lura någon, dra någon vid näsan = to pull someone's leg = tirar sarro da cara de alguém
    vara en fet katt, ha gott om pengar = to be a fat cat = ser um peixe grande
    hoppa över staketet, vara otrogen = to cheat, to stray = pular a cerca
    fånga två flugor i en smäll = to kill two birds with one stone = matar dois coelhos com uma cajadada só
    spela dum, låtsas inte förstå = to play dumb = fazer cara de paisagem
    gå som katten kring het gröt = to beat around the bush = fazer rodeios
    bli en stor fisk i en liten damm = to be a big fish in a small pond = ser rei na terra de cego
    ge sig av i en fart som en kula = to dash off = sair como um raio
    sova som en stock, sova gott = to sleep like a log = dormir como uma pedra
    göra bort sig, trampa i klaveret = to put one's foot in it = dar mancada
    sätta tjuren vid hornen, ta tag i problemet = to take the bull by the horns = pegar o touro à unha
  `);

  cat('br3-mat', '🇧🇷 Mat-uttryck', '🥘', `
    snål, gnidig = stingy, tight-fisted = pão-duro
    flumma, vara helt ute och cykla = to daydream, to be spaced out = viajar na maionese
    ett problem, ett jobbigt läge (gurka) = a tough situation = o pepino
    ett pyspunka-problem, huvudbry (ananas) = a headache, a problem = abacaxi
    explodera av ilska, slå näven i bordet = to lose one's temper = chutar o pau da barraca
    den vanliga vardagen, standarden (bönor och ris) = the usual, the basics = o feijão com arroz
    aldrig i livet, inte ens om kon hostar = not in a million years = nem que a vaca tussa
    dra ut på tiden, fylla ut med fyllnad = to pad, to fill time = encher linguiça
    prata strunt, snacka smörja = to talk nonsense = falar abobrinha
    rädda sitt skinn, klara sig undan = to save one's skin = salvar a pele
    bli rädd, få kalla fötter = to get scared = ficar com o coração na boca
    köpa grisen i säcken = to buy a pig in a poke = comprar gato por lebre
    ingen bra idé, en dålig affär = a dud = uma furada
    gå åt som smör = to sell like hot cakes = vender como pão quente
    vara knäpp, ha en skruv lös = to be nuts = ser meio doido da cabeça
    tjata och gnälla, gnata = to nag = pegar no pé
    sluta äta och gå, sticka (tugga och dra) = to leave = vazar
    dra sig undan, hålla sig i bakgrunden = to lie low = ficar na moita
    bra person, en riktig skatt = a good person = gente boa
  `);

  cat('br3-kropp', '🇧🇷 Kropp-uttryck', '🦵', `
    göra bort sig, misslyckas rejält = to fail miserably = quebrar a cara
    ha knät mot strupen, vara i knipa = to be in a tight spot = estar com a corda no pescoço
    bli lämnad, få sparken av partnern = to be dumped = levar um pé na bunda
    ge någon på båten = to give someone the boot = dar um pé na bunda
    ha ögon i nacken = to have eyes in the back of one's head = ter olho nas costas
    hålla tummarna = to keep one's fingers crossed = cruzar os dedos
    bli sur, dra på munnen = to sulk = fazer beicinho
    vara närgången, trycka på = to be pushy = encher o saco
    vara jättetrött, slut i benen = to be dead tired = estar morto de cansaço
    vara kall om fötterna = to have cold feet = amarelar
    kosta en förmögenhet = to cost an arm and a leg = custar os olhos da cara
    gå till benet, vara öppenhjärtig = to get to the point = ir direto ao ponto
    ta saken i egna händer = to take matters into one's own hands = botar a mão na massa
    stå på tå, vara på helspänn = to be on edge = estar com os nervos à flor da pele
    vara tjock i skallen, envis = to be pigheaded = ser cabeça-dura
    vara ett gott huvud = to be smart = ter cabeça boa
    prata hål i huvudet på någon = to talk someone's ear off = falar pelos cotovelos
    sticka näsan i något = to stick one's nose in = meter o nariz
    sluta tjafsa, lägga band på sig = to hold one's tongue = morder a língua
    få gåshud = to get goosebumps = ficar arrepiado
    med hjärtat i halsgropen = with one's heart in one's mouth = com o coração na mão
  `);

  cat('br3-jeitinho', '🇧🇷 Jeitinho och byråkrati', '📎', `
    hitta en kreativ genväg, lösa det på ett smidigt sätt = to find a clever workaround = dar um jeitinho
    en mellanhand som fixar papper åt dig = a paperwork fixer = despachante
    få vänta länge på en tjänsteman = to be kept waiting = tomar um chá de cadeira
    hjälpa någon ur knipan, göra en tjänst = to do someone a favor = quebrar um galho
    ge någon en hjälpande hand, dra i trådar = to pull strings = puxar uns pauzinhos
    stå i kö i evigheter = to queue endlessly = pegar uma fila enorme
    papperskrig, byråkratisk röra = red tape = a papelada
    skicka en man till nästa lucka = to be passed around = ser empurrado de guichê em guichê
    gör det på en gång, annars blir det ingenting = do it now or never = é agora ou nunca
    någon som alltid hittar en lösning = a resourceful person = pessoa que se vira
    klara sig med det man har, improvisera = to make do, to improvise = se virar
    fixa fram, trolla fram = to conjure up = arrumar um jeito
    ett litet bidrag för besväret = a small tip for the trouble = uma gorjetinha
    att lämna det till sista minuten = to leave it to the last minute = deixar para a última hora
    skjuta upp tills i morgon = to put off until tomorrow = deixar para amanhã
    göra på minuten, med flit = to do on purpose = fazer de propósito
    vi ses sen, lovar inget = see you later, no promises = a gente se fala
    det löser sig alltid, ta det lugnt = it'll work out = vai dar tudo certo
    ta det som det kommer = to go with the flow = deixar a vida levar
  `);

  cat('br3-pengar', '🇧🇷 Pengar och arbete', '💸', `
    vara pank, vara barskrapad = to be broke = estar duro
    tjäna sitt uppehälle, dra in till brödfödan = to earn a living = ganhar o pão
    köpa något för en spottstyver = to buy something dirt cheap = comprar por uma bagatela
    kosta skjortan = to cost a fortune = custar uma nota
    vara på ruinens brant = to be on the brink = estar na pindaíba
    leva på nudlar, spara in = to scrimp = apertar o cinto
    betala med blod, svett och tårar = to pay dearly = pagar o pato
    bära skulden för andras fel = to take the fall = pagar o pato pelos outros
    fånga en chans, passa på = to seize the chance = aproveitar a deixa
    jobba svart, extrajobb vid sidan = to moonlight = fazer um bico
    få en extrainkomst, ta ett tillfälligt jobb = a side gig = um bico
    jobba hårt utan att få betalt = to work for nothing = trabalhar de graça
    sluta jobba för dagen, gå hem = to knock off = bater o ponto e sair
    vara chef, ha rodret = to be in charge = estar no comando
    göra något halvdant, slarva = to do a sloppy job = fazer nas coxas
    få sparken, bli avskedad = to get fired = ser mandado embora
    ta semester, koppla av = to take time off = tirar uns dias
    pengar på fickan, en slant över = money on hand = grana no bolso
    pengar som rinner mellan fingrarna = money slipping through = dinheiro escorrendo pelos dedos
    ett fynd, ett kap = a bargain = uma pechincha
    kämpa för brödfödan, slita för brödet = to struggle to get by = batalhar o pão de cada dia
    vända på slantarna = to count every penny = contar os centavos
  `);

  cat('br3-karlek', '🇧🇷 Kärlek och relationer', '💘', `
    vara hopplöst förälskad = to be head over heels = estar de quatro por
    göra slut = to break up = dar o fora
    dumpa någon = to dump someone = dar um fora em alguém
    ha något lättsamt, bara hångla (ficar) = to hook up, casual thing = ficar
    vara ihop, gå tillsammans = to date seriously = namorar
    flirta på, ragga = to flirt, to hit on = azarar
    flirta, jaga = to flirt, to chase = paquerar
    raggningsreplik = pick-up line = cantada
    hångla = to make out = pegar
    få en utebliven chans, bli blåst = to be stood up = levar um bolo
    vara ett tredje hjul = to be a third wheel = ser vela
    ha en tjej eller kille på sidan = to have someone on the side = ter um caso
    gå i kompiskänslan, bara vänner = to be just friends = ser só amigos
    bli kär upp över öronen = to fall head over heels = apaixonar-se perdidamente
    vara svartsjuk = to be jealous = ter ciúmes
    älskling, gullet = honey = meu bem
    min själsfrände, mitt hjärtas utvalde = my soulmate = minha cara-metade
    min andra hälft = my better half = minha metade da laranja
    någon man har ögonen på = someone you have your eye on = estar de olho em alguém
    ha tur i kärlek = to be lucky in love = ter sorte no amor
  `);

  cat('br3-fotboll', '🇧🇷 Fotboll i vardagen', '⚽', `
    ställa någon i skampålen, sätta under lupp = to put someone in the hot seat = colocar na berlinda
    ge upp, dra sig ur = to pull out, to give up = tirar o time de campo
    kasta in handduken = to throw in the towel = jogar a toalha
    trampa i klaveret, svika = to drop the ball = pisar na bola
    träffa rätt, göra bra ifrån sig = to score a good move = bola dentro
    göra fel, missa målet = to miss the mark = bola fora
    smita snyggt undan, runda någon = to dodge someone neatly = dar um drible
    ta ledningen, ta täten = to take the lead = sair na frente
    mitt i prick, rakt i mål = right on target = bem no ângulo
    ta en straff = to take a penalty = bater um pênalti
    göra självmål = to score an own goal = fazer gol contra
    gå på överträffen, ge allt = to give 110% = dar o sangue
    sitta på bänken, vara avstängd = to be benched = ficar no banco
    spela för galleriet = to play to the crowd = jogar para a torcida
    vara en dribbler, listig person = to be a slippery customer = ser um craque
    gå på reservbänken, vänta på chansen = to wait for the chance = esperar a vez no banco
    vända matchen, vända det till seger = to turn it around = virar o jogo
    sluta spela i andra halvlek = the second half = o segundo tempo
    någon som aldrig ger upp = never-give-up type = não entregar o jogo
    tappa greppet, tappa taget = to lose the plot = perder o jogo
  `);

  cat('br3-vader', '🇧🇷 Väder och tid', '🌦️', `
    tjata om det självklara, upprepa det man redan vet = to state the obvious = chover no molhado
    då och då, ibland = from time to time = de vez em quando
    om en liten stund, nu snart = in a little while = uma hora dessas
    aldrig i livet, absolut inte = no way, never = nem a pau
    regna småspik, ösregna = to rain cats and dogs = chover canivete
    vara i molnen, vara frånvarande = to have one's head in the clouds = estar no mundo da lua
    en solig dag, strålande dag = a lovely sunny day = dia de sol
    efter regn kommer solsken = after the rain comes the sun = depois da tempestade vem a bonança
    lugnet före stormen = calm before the storm = a calmaria antes da tempestade
    storm i ett vattenglas = tempest in a teapot = tempestade em copo d'água
    på ett ögonblick, ruskigt snabbt = in a flash = num piscar de olhos
    fortare än blixten = quick as lightning = rápido como um raio
    när det gäller = when push comes to shove = na hora H
    i rättan tid, precis i tid = in the nick of time = na hora certa
    när helst, när som = at any time = a qualquer hora
    förr eller senare = sooner or later = mais cedo ou mais tarde
    för en evighet sedan = ages ago = faz um tempão
    en gång i tiden = once upon a time = era uma vez
    det var en gång (i en blå måne) = once in a blue moon = uma vez na vida, outra na morte
    glömma tiden = to lose track of time = perder a noção do tempo
    dag ut och dag in = day in, day out = dia sim, dia não
    på stört, genast = right away = já, já
  `);

  cat('br3-ordsprak', '🇧🇷 Ordspråk och talesätt', '📜', `
    morgonstund har guld i mun = the early bird catches the worm = Deus ajuda quem cedo madruga
    sten på sten, litet blir mycket = little by little = de grão em grão a galinha enche o papo
    den som frågar kommer långt = he who asks gets far = quem tem boca vai a Roma
    bättre sent än aldrig = better late than never = antes tarde do que nunca
    man ska inte sälja skinnet förrän björnen är skjuten = don't count your chickens = não venda a pele do urso antes de caçá-lo
    skrik inte förrän du är ute ur skogen = don't count chickens = não conte com o ovo na barriga da galinha
    ont skall med ont fördrivas = fight fire with fire = quem planta vento colhe tempestade
    den som sår vind får skörda storm = you reap what you sow = quem semeia vento colhe tempestade
    tala är silver, tiga är guld = silence is golden = em boca fechada não entra mosca
    vem som helst kan ha fel = anyone can be wrong = errar é humano
    hellre en fågel i handen än tio i skogen = a bird in the hand = mais vale um pássaro na mão do que dois voando
    skratta bäst som skrattar sist = he who laughs last = quem ri por último ri melhor
    där det finns rök finns det eld = no smoke without fire = onde há fumaça há fogo
    alla vägar bär till Rom = all roads lead to Rome = todos os caminhos levam a Roma
    vattnet stillar sig = still waters run deep = água mole em pedra dura tanto bate até que fura
    kärlek är blind = love is blind = o amor é cego
    det finns inget ont som inte har något gott med sig = every cloud has a silver lining = há males que vêm para bem
    pengar växer inte på träd = money doesn't grow on trees = dinheiro não dá em árvore
    den som väntar på något gott väntar aldrig för länge = good things come to those who wait = quem espera sempre alcança
    ögon som ser, hjärta som sörjer inte = out of sight, out of mind = o que os olhos não veem o coração não sente
    ensam är stark = alone is strong = antes só do que mal acompanhado
    en svala gör ingen sommar = one swallow does not make a summer = uma andorinha só não faz verão
    man får vad man förtjänar = you get what you deserve = cada um colhe o que planta
  `);

  cat('br3-unika', '🇧🇷 Unika ord som bara portugisiskan har', '💛', `
    saknad och längtan efter någon eller något som är borta = nostalgic longing = saudade
    smeka någons hår, hårklapp = to stroke someone's hair = cafuné
    klara sig på ett eller annat sätt, tänka om = to muddle through = desenrascar
    ett särskilt smeknamn, ögonsten = pet, darling = xodó
    hej då, ha det = bye = tchau
    var är? (vart tog det vägen?) = where is? = cadê?
    otäck handling, rackartyg = dirty trick, shenanigans = sacanagem
    skvaller = gossip = fofoca
    jobbigt läge, strul = hassle, rough patch = perrengue
    knipa, trångt läge = tight spot = sufoco
    gåva, present som man får bara för att = a freebie = brinde
    någonting som bara kommer av sig självt = something that happens by itself = de graça
    stämning, känsla på ett ställe = vibe = clima
    stor, välkomnande omfamning = bear hug = abraço apertado
    brasiliansk höjdare (med charm) = a charming rogue = malandro
    det svåra att uttrycka, ordlös känsla = a hard-to-say feeling = sei lá
    åh, vad underbart, helt fantastiskt = wow, how wonderful = nossa, que beleza
    ok, glöm det, strunta i det = forget it = deixa pra lá
    öm, mjukt hjärta, kärleksfull = tender, soft = carinhoso
    att leva loppan, att ha kul = to live it up = curtir a vida
  `);
})();
