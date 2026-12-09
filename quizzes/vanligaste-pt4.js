// 🔢 De vanligaste orden – portugisiska, del 4 (ungefär plats 1500–2800). Samma format som vanligaste-pt.js.
// Bara grundformer (infinitiv, singular, maskulinum). Själv-deduplicerande mot rader som redan finns.
(() => {
  const L = (window.FREQ_WORDS || {}).pt; if (!L) return;
  const add = `
dente = tooth = tand
noite = night/evening = natt/kväll
troca = exchange/swap = byte/utbyte
som = sound = ljud
desculpa = excuse/apology = ursäkt
aula = class/lesson = lektion
médico = doctor = läkare
cliente = customer/client = kund
chave = key = nyckel
estranho = strange/stranger = konstig/främling
história = story/history = historia
filme = film/movie = film
vítima = victim = offer
miúdo = kid = barn/unge
exceto/excepto = except = utom/förutom
espetáculo/espectáculo = show/spectacle = föreställning/show
velho = old = gammal
porreiro = cool/great [informal] = schysst/skön
majestade = majesty = majestät
flor = flower = blomma
malta = the guys/gang [informal] = gänget/killarna
estado = state = stat/tillstånd
polícia = police = polis
ponto = point/dot/stop = punkt/poäng
casa = house/home = hus/hem
jovem = young/young person = ung/ungdom
americano = American = amerikansk/amerikan
jogo = game = spel/match
cão = dog = hund
lugar = place = plats
vários = several/various = flera/olika
estrela = star = stjärna
obviamente = obviously = uppenbarligen/självklart
correto/correcto = correct = korrekt/rätt
braço = arm = arm
baixo = low/short = låg/kort
número = number = nummer/tal
força = strength/force = styrka/kraft
diretor/director = director/manager = direktör/regissör
caso = case = fall
fotografia = photograph = fotografi
sinal = sign/signal = tecken/signal
perfeito = perfect = perfekt
corpo = body = kropp
sentimento = feeling = känsla
cavalo = horse = häst
porta = door = dörr
dedo = finger/toe = finger/tå
depender = to depend = bero/vara beroende
luz = light = ljus
rua = street = gata
antigo = old/ancient/former = gammal/forntida/före detta
pequeno = small/little = liten
uso = use = användning
momento = moment = ögonblick
segredo = secret = hemlighet
ouvido = ear/hearing = öra/hörsel
registo = record/registration = register/registrering
boleia = lift/ride = skjuts
inimigo = enemy = fiende
controlo/controle = control = kontroll
corte = cut = snitt/klippning
menino = boy = pojke
resposta = answer/response = svar
aparentemente = apparently = tydligen/uppenbarligen
baile = ball/dance = bal/dans
pouco = little/few = lite/få
serviço = service/duty = tjänst/service
bocadinho = a little bit = lite grann
próprio = own/proper = egen/lämplig
interessado = interested = intresserad
nota = note/grade = anteckning/betyg
enfermeira = nurse = sjuksköterska
patrão = boss = chef
resultado = result = resultat
razão = reason/right = anledning/rätt
guarda = guard = vakt
direito = right/law/straight = rättighet/juridik/rak
instante = instant/moment = ögonblick
lar = home = hem
original = original = original/ursprunglig
familiar = family/familiar = familje-/bekant
parecido = similar = liknande
pressa = hurry/rush = brådska
ferido = injured/wounded = skadad/sårad
treinador = coach/trainer = tränare
anteriormente = previously = tidigare
chamada = call = samtal
crédito = credit = kredit
costa = coast = kust
projeto/projecto = project = projekt
importante = important = viktig
câmara = chamber/camera/council = kammare/kamera/kommun
cancro = cancer = cancer
cavalheiro = gentleman = gentleman/herre
objetivo/objectivo = goal/objective = mål/objektiv
parte = part = del
assunto = matter/subject = ärende/ämne
opção = option = alternativ/val
sexual = sexual = sexuell
reino = kingdom = kungarike
grave = serious/grave = allvarlig
aspeto/aspecto = appearance/aspect = utseende/aspekt
membro = member/limb = medlem/lem
fumar = to smoke = röka
hipótese = chance/hypothesis = chans/hypotes
ovo = egg = ägg
presença = presence = närvaro
melhorar = to improve = förbättra
imagem = image/picture = bild
pesquisa = search/research = sökning/forskning
centena = hundred (about) = hundratal
explosão = explosion = explosion
preso = arrested/stuck/prisoner = gripen/fast/fånge
giro = cute/nice [informal] = söt/rolig
útil = useful = användbar
massa = mass/dough/pasta = massa/deg/pasta
tempestade = storm = storm
forte = strong = stark
louco = crazy/mad = galen
proteção/protecção = protection = skydd
aviso = warning/notice = varning/meddelande
escrito = written = skriven
admitir = to admit = erkänna/medge
negro = black = svart
deus = god = gud
assalto = robbery/assault = rån/attack
alerta = alert = larm/varning
família = family = familj
completo = complete/full = komplett/full
tratamento = treatment = behandling
mau = bad/evil = dålig/ond
esquadra = police station = polisstation
farto = fed up/sick of = less/trött på
local = place/local = plats/lokal
impressão = impression = intryck
funeral = funeral = begravning
bebida = drink = dryck
osso = bone = ben
companheiro = companion/partner = följeslagare/kamrat
enfrentar = to face/confront = möta/konfrontera
testemunha = witness = vittne
quieto = quiet/still = tyst/stilla
discurso = speech = tal
liceu = secondary school = gymnasium
chocolate = chocolate = choklad
compra = purchase = köp/inköp
tentativa = attempt = försök
prédio = building = byggnad/hus
caça = hunt/hunting = jakt
equipamento = equipment = utrustning
bolsa = bag/purse/scholarship = väska/börs/stipendium
génio = genius = geni
primeiro = first = först/första
terceiro = third = tredje
colega = colleague/classmate = kollega/klasskamrat
crime = crime = brott
erro = mistake/error = misstag/fel
definitivamente = definitely = definitivt
violência = violence = våld
envolvido = involved = inblandad
condição = condition = villkor/skick
relação = relationship/relation = förhållande/relation
mensagem = message = meddelande
modelo = model = modell
topo = top = topp
anjo = angel = ängel
bêbado = drunk = full/berusad
venda = sale = försäljning
apaixonado = in love = förälskad
deitar = to lay down/to put to bed = lägga/lägga sig
bala = bullet = kula
cofre = safe/vault = kassaskåp/valv
comunidade = community = gemenskap/samhälle
pânico = panic = panik
detalhe = detail = detalj
social = social = social
casal = couple = par
orgulhoso = proud = stolt
consciência = conscience/consciousness = samvete/medvetande
comportamento = behaviour = beteende
arriscar = to risk = riskera
sarilho = trouble/mess = bråk/trassel
autorização = authorisation/permission = tillstånd
castelo = castle = slott
disposto = willing/prepared = villig
zero = zero = noll
assustador = scary = skrämmande
piloto = pilot = pilot
princípio = principle/beginning = princip/början
vírus = virus = virus
passeio = walk/trip/pavement = promenad/utflykt/trottoar
peça = piece/part/play = bit/del/pjäs
ideia = idea = idé
mundial = worldwide/world = världs-/global
intenção = intention = avsikt
curso = course = kurs
avisar = to warn/notify = varna/meddela
golpe = blow/stroke/coup = slag/kupp
entrevista = interview = intervju
armadilha = trap = fälla
marca = brand/mark = märke/spår
documento = document = dokument
cansado = tired = trött
trabalho = work/job = arbete/jobb
truque = trick = trick
roubo = theft/robbery = stöld/rån
francês = French = fransk/fransman
legenda = subtitle/caption = undertext/bildtext
duro = hard/tough = hård/tuff
imbecil = idiot/imbecile = idiot
honesto = honest = ärlig
necessidade = need = behov
maravilhoso = wonderful = underbar
particular = private/particular = privat/särskild
mentira = lie = lögn
sede = thirst/headquarters = törst/huvudkontor
torre = tower = torn
artigo = article = artikel
paciente = patient = patient/tålmodig
palco = stage = scen
diretamente/directamente = directly = direkt
extra = extra = extra
carga = cargo/load = last/frakt
lição = lesson = läxa/lektion
vigilância = surveillance = övervakning
fila = line/queue = kö/rad
vestir = to dress/wear = klä på/bära
claramente = clearly = tydligt
escondido = hidden = gömd/dold
parvo = silly/stupid/fool = dum/tok
humanidade = humanity = mänsklighet
superior = superior/upper = överlägsen/övre
geral = general = allmän/generell
fantástico = fantastic = fantastisk
piscina = swimming pool = simbassäng
federal = federal = federal
ferida = wound = sår
inútil = useless = värdelös/onyttig
escada = stairs/ladder = trappa/stege
basicamente = basically = i princip/egentligen
garantir = to guarantee/ensure = garantera/säkerställa
diversão = fun/entertainment = nöje/skoj
armário = cupboard/closet = skåp
privado = private = privat
deserto = desert = öken
possibilidade = possibility = möjlighet
incêndio = fire [blaze] = brand
cumprir = to fulfil/comply = uppfylla/följa
agência = agency = byrå/agentur
fábrica = factory = fabrik
felicidade = happiness = lycka
poderoso = powerful = mäktig
localização = location = plats/placering
mentiroso = liar/lying = lögnare
suicídio = suicide = självmord
mala = suitcase = resväska
corda = rope/string = rep/lina
menor = smaller/minor = mindre/minderårig
choque = shock/crash = chock/krock
especial = special = speciell
virar = to turn = vända/svänga
álcool = alcohol = alkohol
importância = importance = betydelse
fase = phase/stage = fas
adivinhar = to guess = gissa
carteira = wallet/desk = plånbok/skolbänk
bilhete = ticket = biljett
digital = digital = digital
dor = pain = smärta/värk
passagem = passage/fare = passage/biljettpris
cura = cure = bot
demónio = demon = demon
revisão = review/revision = granskning/revision
roubar = to steal = stjäla
vermelho = red = röd
quilómetro = kilometre = kilometer
esquisito = weird/odd = konstig/besynnerlig
talento = talent = talang
identidade = identity = identitet
forma = shape/form/way = form/sätt
proposta = proposal = förslag
campanha = campaign = kampanj
tiro = shot = skott
igual = equal/same = lika/samma
secreto = secret = hemlig
página = page = sida
ambulância = ambulance = ambulans
discussão = discussion/argument = diskussion/bråk
chateado = annoyed/upset = irriterad/sur
humor = mood/humour = humör/humor
assassino = murderer/killer = mördare
nojento = disgusting = äcklig
artista = artist = konstnär
bebé = baby = bebis
difícil = difficult = svår
mínimo = minimum/minimal = minimum/minimal
urso = bear = björn
dano = damage = skada
terreno = land/terrain = mark/terräng
experimentar = to try/experience = prova/uppleva
brincadeira = joke/game/play = skämt/lek
canal = channel/canal = kanal
quarto = room/bedroom/quarter = rum/sovrum/fjärdedel
atravessar = to cross = korsa/gå över
bruxa = witch = häxa
sinceramente = sincerely/honestly = uppriktigt/ärligt talat
sofá = sofa = soffa
episódio = episode = avsnitt
festa = party/festival = fest
fim de semana = weekend = helg
bando = gang/flock = gäng/flock
regresso = return = återkomst/hemresa
convidado = guest = gäst
disco = disc/record = skiva/disk
ilegal = illegal = olaglig
amizade = friendship = vänskap
governador = governor = guvernör
presente = present/gift = nuvarande/present
lado = side = sida
criminoso = criminal = brottsling
gigante = giant = jätte/jättestor
confortável = comfortable = bekväm
estragar = to spoil/ruin = förstöra
pesadelo = nightmare = mardröm
facilmente = easily = lätt/enkelt
defender = to defend = försvara
tripulação = crew = besättning
queda = fall = fall
alarme = alarm = larm
santo = saint/holy = helgon/helig
milagre = miracle = mirakel
cheque = cheque = check
jornal = newspaper = tidning
capacidade = capacity/ability = kapacitet/förmåga
entrega = delivery = leverans
período = period = period
estômago = stomach = mage
provável = probable/likely = sannolik
adorável = lovely/adorable = underbar/gullig
acampamento = camp = läger
moda = fashion = mode
enganar = to deceive/cheat = lura/bedra
garganta = throat = hals
acusação = accusation/charge = anklagelse/åtal
planear/planejar = to plan = planera
branco = white = vit
bravo = brave/angry = tapper/arg
garagem = garage = garage
assustado = scared = rädd
libertar = to free/release = befria/frige
montanha = mountain = berg
cave = cellar/basement = källare
advogado = lawyer = advokat
aumentar = to increase = öka/höja
aposta = bet = vad/satsning
casado = married = gift
reserva = reservation/reserve = bokning/reserv
retirar = to withdraw/remove = dra tillbaka/ta bort
promessa = promise = löfte
versão = version = version
sorriso = smile = leende
campeão = champion = mästare
gentil = kind/gentle = vänlig/snäll
seguro = safe/insurance/sure = säker/försäkring
vizinho = neighbour = granne
diário = daily/diary = daglig/dagbok
divisão = division = indelning/avdelning
praticamente = practically = praktiskt taget
júri = jury = jury
operação = operation = operation
tomate = tomato = tomat
limite = limit = gräns
rosa = pink/rose = rosa/ros
padrão = standard/pattern = standard/mönster
garoto = boy/kid = pojke/grabb
elevador = lift/elevator = hiss
tesouro = treasure = skatt
amante = lover = älskare/älskarinna
vantagem = advantage = fördel
obra = work/construction site = verk/byggarbetsplats
cometer = to commit = begå
marinha = navy = flotta/marin
corrente = current/chain = ström/kedja
pedra = stone/rock = sten
coincidência = coincidence = tillfällighet
veneno = poison = gift
paciência = patience = tålamod
atitude = attitude = attityd/inställning
confirmar = to confirm = bekräfta
comprimido = pill/tablet = tablett
memória = memory = minne
empregada = maid/waitress = hembiträde/servitris
decisão = decision = beslut
transporte = transport = transport
alternativa = alternative = alternativ
selvagem = wild/savage = vild
saudável = healthy = hälsosam/frisk
macaco = monkey = apa
quantidade = quantity/amount = mängd/kvantitet
educação = education/manners = utbildning/folkvett
judeu = Jew/Jewish = jude/judisk
tropa = troop = trupp/trupper
repetir = to repeat = upprepa
pensamento = thought = tanke
criatura = creature = varelse
confuso = confused = förvirrad
medida = measure/measurement = åtgärd/mått
joelho = knee = knä
nação = nation = nation
sofrimento = suffering = lidande
calado = quiet/silent = tyst
medicina = medicine = medicin
parede = wall = vägg
armazém = warehouse = lager
atraso = delay = försening
divórcio = divorce = skilsmässa
helicóptero = helicopter = helikopter
fortuna = fortune = förmögenhet
estudo = study = studie
papel = paper/role = papper/roll
território = territory = territorium
rico = rich = rik
escuridão = darkness = mörker
maneira = way/manner = sätt
sombra = shadow/shade = skugga
pobre = poor = fattig
motivo = reason/motive = skäl/motiv
cadáver = corpse = lik
falha = failure/fault = fel/brist
passo = step = steg
cópia = copy = kopia
inteligência = intelligence = intelligens
mel = honey = honung
prisioneiro = prisoner = fånge
queixa = complaint = klagomål/anmälan
lei = law = lag
jogador = player = spelare
botão = button = knapp
batata = potato = potatis
ministro = minister = minister
doce = sweet/candy = söt/godis
autoridade = authority = myndighet/auktoritet
reputação = reputation = rykte
esforço = effort = ansträngning
sono = sleep = sömn
oceano = ocean = hav
assumir = to assume/take on = anta/ta på sig
nervoso = nervous = nervös
treinar = to train = träna
motorista = driver = förare/chaufför
areia = sand = sand
tolo = fool/foolish = dåre/dum
fundo = bottom/deep/fund = botten/djup/fond
aluno = pupil/student = elev
medicamento = medicine/drug = läkemedel
desafio = challenge = utmaning
facto/fato = fact = faktum
ciúme = jealousy = svartsjuka
recurso = resource = resurs
clínica = clinic = klinik
superfície = surface = yta
sessão = session = session/föreställning
ponta = tip/end = spets/ände
paixão = passion = passion
alimentar = to feed = mata/äta
empregado = employee/waiter = anställd/servitör
alemão = German = tysk
estacionamento = parking = parkering
organização = organisation = organisation
lobo = wolf = varg
caixa = box/cash register = låda/kassa
máscara = mask = mask
prostituta = prostitute = prostituerad
caçar = to hunt = jaga
abandonar = to abandon = överge
interromper = to interrupt = avbryta
terra = earth/land = jord/land
russo = Russian = rysk/ryss
extremamente = extremely = extremt
inacreditável = unbelievable = otrolig
dívida = debt = skuld
mistério = mystery = mysterium/gåta
portão = gate = port
qualidade = quality = kvalitet
noivo = fiancé/groom = fästman/brudgum
feitiço = spell = trollformel
pausa = pause/break = paus
circunstância = circumstance = omständighet
tarefa = task = uppgift
abrigo = shelter = skydd/tillflykt
preocupação = worry/concern = oro
análise = analysis = analys
afastar = to move away/keep away = flytta bort/avlägsna
cigarro = cigarette = cigarett
ritmo = rhythm/pace = rytm/tempo
maravilha = wonder/marvel = under/underverk
sistema = system = system
ódio = hatred = hat
pagamento = payment = betalning
veículo = vehicle = fordon
comunicação = communication = kommunikation
negociar = to negotiate = förhandla
cruel = cruel = grym
dispositivo = device = enhet/anordning
exterior = outside/exterior = utsida/yttre
anúncio = advertisement/announcement = annons/tillkännagivande
fio = thread/wire = tråd/sladd
montar = to assemble/ride = montera/rida
exame = exam/examination = prov/undersökning
pizza = pizza = pizza
comissão = commission/committee = provision/kommitté
palhaço = clown = clown
amostra = sample = prov
cego = blind = blind
recompensa = reward = belöning
ataque = attack = attack
limpeza = cleaning = städning
produção = production = produktion
folga = day off/break = ledig dag/paus
rezar = to pray = be
raça = race/breed = ras
lábio = lip = läpp
mágico = magic/magical = magisk
declaração = statement/declaration = uttalande/deklaration
resistência = resistance = motstånd
militar = military/soldier = militär
civil = civil/civilian = civil
filmar = to film = filma
gerente = manager = chef/föreståndare
onda = wave = våg
curioso = curious = nyfiken
aliança = alliance/wedding ring = allians/vigselring
significado = meaning = betydelse
dragão = dragon = drake
cidade = city = stad
castigo = punishment = straff
desastre = disaster = katastrof
ficheiro = file = fil
arder = to burn = brinna
galinha = chicken/hen = kyckling/höna
palácio = palace = palats
paraíso = paradise = paradis
popular = popular = populär
resgate = rescue/ransom = räddning/lösensumma
barriga = belly = mage/buk
negativo = negative = negativ
metro = metre/subway = meter/tunnelbana
molho = sauce = sås
cobertura = cover/coverage = täckning/skydd
frango = chicken = kyckling
conjunto = set/group = uppsättning/grupp
lançar = to launch/throw = lansera/kasta
império = empire = imperium
convite = invitation = inbjudan
gravação = recording = inspelning
`;
  const have = new Set(L.rows.split('\n').filter(Boolean).flatMap(r => r.split('=')[0].split('/').map(x => x.trim().toLowerCase())));
  const out = [];
  for (const r of add.split('\n')) {
    if (!r.trim()) continue;
    const forms = r.split('=')[0].split('/').map(x => x.trim().toLowerCase());
    if (forms.some(f => have.has(f))) continue;
    forms.forEach(f => have.add(f));
    out.push(r);
  }
  L.rows = L.rows.trimEnd() + '\n' + out.join('\n') + '\n';
  delete L.parsed;
})();
