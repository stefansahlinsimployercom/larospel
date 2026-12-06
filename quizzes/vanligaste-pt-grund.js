// 🔢 Portugisiska: bara grundformer bland de 1000 vanligaste orden.
// Böjda former (verbformer, femininum, plural, sammandragningar) tas bort ur frekvenslistan och spelas i stället
// i 🧩 Grammatik: "Vilket verb kommer formen från?", "-ar, -er eller -ir?" och "Vilken böjning?".
// Lediga platser fylls med vanliga grundformer (infinitiv, singular, maskulinum). Laddas efter vanligaste-pt2.js och grammatik.js.
(() => {
  const L = (window.FREQ_WORDS || {}).pt; if (!L) return;
  // form:grundform – "ser/ir" = samma form för båda verben (foi, fui, foram …)
  const VERB = Object.fromEntries('é:ser está:estar foi:ser/ir vamos:ir vai:ir tem:ter há:haver tenho:ter vou:ir sei:saber estás:estar era:ser são:ser quero:querer estava:estar sou:ser pode:poder posso:poder temos:ter tens:ter estão:estar acho:achar disse:dizer quer:querer és:ser sabes:saber estamos:estar vais:ir tinha:ter queres:querer sabe:saber parece:parecer preciso:precisar podes:poder faz:fazer espera:esperar vão:ir podemos:poder deve:dever queria:querer seja:ser olha:olhar vá:ir diz:dizer têm:ter volta:voltar aconteceu:acontecer passa:passar fez:fazer será:ser pensei:pensar achas:achar vem:vir fui:ser/ir anda:andar sabia:saber podem:poder gosto:gostar devia:dever podia:poder somos:ser fica:ficar tenha:ter fiz:fazer foram:ser/ir ia:ir sido:ser vi:ver seria:ser desculpe:desculpar fosse:ser/ir precisa:precisar sinto:sentir tive:ter espero:esperar precisamos:precisar feito:fazer lamento:lamentar acha:achar faço:fazer significa:significar acredito:acreditar querem:querer acabou:acabar disseste:dizer fala:falar procura:procurar sabemos:saber fizeste:fazer ouve:ouvir havia:haver sabem:saber eram:ser pára:parar teve:ter vê:ver ouvi:ouvir vejo:ver morreu:morrer fazes:fazer poderia:poder estavam:estar viu:ver devias:dever sai:sair precisas:precisar teria:ter foste:ser/ir estavas:estar faça:fazer penso:pensar tivesse:ter importa:importar veio:vir devo:dever possa:poder deixa:deixar espere:esperar pensa:pensar diga:dizer gostava:gostar ficou:ficar conheço:conhecer gosta:gostar passou:passar deu:dar digo:dizer consegues:conseguir dizem:dizer matou:matar fazem:fazer continua:continuar consegue:conseguir fico:ficar gostaria:gostar esteja:estar viste:ver chegou:chegar estive:estar irá:ir vim:vir quis:querer queremos:querer venha:vir esteve:estar toma:tomar houve:haver olhe:olhar fazemos:fazer encontrei:encontrar existe:existir tinhas:ter estávamos:estar vês:ver acontece:acontecer preocupes:preocupar devem:dever quiseres:querer quiser:querer adoro:adorar deves:dever começou:começar acabei:acabar fique:ficar entendo:entender entra:entrar consegui:conseguir tinham:ter devíamos:dever gostas:gostar peço:pedir deixou:deixar interessa:interessar estiver:estar dito:dizer deveria:dever devemos:dever fiquei:ficar faria:fazer iria:ir achei:achar faças:fazer chama:chamar dizes:dizer vale:valer pensava:pensar terá:ter vindo:vir acredita:acreditar fizeram:fazer pare:parar leva:levar percebo:perceber saiu:sair pensas:pensar conhece:conhecer estivesse:estar fazia:fazer veja:ver fomos:ser/ir amo:amar trouxe:trazer percebi:perceber volto:voltar digas:dizer deixe:deixar disseram:dizer conseguimos:conseguir podias:poder soube:saber tenhas:ter creio:crer tínhamos:ter tentei:tentar eras:ser fizemos:fazer tivemos:ter teres:ter aposto:apostar esperem:esperar voltou:voltar precisam:precisar sabias:saber lembro:lembrar desapareceu:desaparecer ouviste:ouvir juro:jurar levou:levar funciona:funcionar parecia:parecer olhem:olhar começa:começar trabalha:trabalhar tenham:ter falei:falar diria:dizer ouça:ouvir sejas:ser escuta:escutar fazendo:fazer encontrou:encontrar querias:querer esquece:esquecer prometo:prometer saia:sair perdi:perder falou:falar tiver:ter pudesse:poder vejam:ver precisava:precisar entendido:entender visto:ver chamado:chamar estará:estar trata:tratar'.split(' ').map(x => x.split(':')));
  // form:grundform:böjning (f = femininum, p = plural, fp = femininum plural)
  const INFL = Object.fromEntries('os:o:p uma:um:f da:do:f dos:do:p as:o:fp na:no:f minha:meu:f à:ao:f esta:este:f sua:seu:f todos:todo:p tua:teu:f das:do:fp anos:ano:p boa:bom:f coisas:coisa:p pessoas:pessoa:p alguma:algum:f outra:outro:f essa:esse:f pela:pelo:f toda:todo:f meus:meu:p nossa:nosso:f às:ao:fp vezes:vez:p nas:no:fp seus:seu:p todas:todo:fp aos:ao:p obrigada:obrigado:f duas:dois:f homens:homem:p uns:um:p horas:hora:p amigos:amigo:p nova:novo:f suas:seu:fp alguns:algum:p primeira:primeiro:f minhas:meu:fp aquela:aquele:f minutos:minuto:p desta:deste:f estes:este:p teus:teu:p olhos:olho:p algumas:algum:fp última:último:f única:único:f mãos:mão:p nossos:nosso:p mesma:mesmo:f problemas:problema:p umas:um:fp muitas:muito:fp meses:mês:p mulheres:mulher:p nenhuma:nenhum:f muitos:muito:p nesta:neste:f rapazes:rapaz:p vossa:vosso:f tuas:teu:fp muita:muito:f outras:outro:fp nossas:nosso:fp pelos:pelo:p essas:esse:fp armas:arma:p semanas:semana:p próxima:próximo:f esses:esse:p estas:este:fp aqueles:aquele:p pequena:pequeno:f milhões:milhão:p boas:bom:fp certa:certo:f perguntas:pergunta:p grandes:grande:p própria:próprio:f sozinha:sozinho:f palavras:palavra:p tipos:tipo:p pelas:pelo:fp melhores:melhor:p mortos:morto:p má:mau:f provas:prova:p miúdos:miúdo:p morta:morto:f bons:bom:p linda:lindo:f bonita:bonito:f nessa:nesse:f dessa:desse:f senhores:senhor:p segunda:segundo:f quantos:quanto:p viva:vivo:f bela:belo:f passada:passado:f segundos:segundo:p vidas:vida:p ordens:ordem:p diferentes:diferente:p últimos:último:p raparigas:rapariga:p pés:pé:p pronta:pronto:f velha:velho:f regras:regra:p naquela:naquele:f dólares:dólar:p tempos:tempo:p negócios:negócio:p querida:querido:f outros:outro:p filhos:filho:p crianças:criança:p dias:dia:p numa:num:f'.split(' ').map(x => { const [f, l, k] = x.split(':'); return [f, [l, k]]; }));
  // Nya grundformer som fyller listan till 1000 (portugisiska = engelska = svenska)
  const NEW = `
achar = to think/to find/think/find = tycka/tro/hitta
dever = to owe/must/should = vara skyldig/borde/måste
desculpar = to excuse/to forgive/excuse = ursäkta/förlåta
lamentar = to regret/to be sorry = beklaga/ångra
significar = to mean/mean = betyda
importar = to matter/to import = spela roll/importera
existir = to exist/exist = finnas/existera
preocupar = to worry/worry = oroa
adorar = to adore/to love = älska/avguda
entender = to understand/understand = förstå
interessar = to interest/interest = intressera
valer = to be worth = vara värd
amar = to love/love = älska
crer = to believe/believe = tro
apostar = to bet/bet = slå vad/satsa
lembrar = to remember/to remind = komma ihåg/minnas/påminna
desaparecer = to disappear/disappear = försvinna
jurar = to swear/swear = svära
funcionar = to work/to function = fungera
escutar = to listen/listen = lyssna
esquecer = to forget/forget = glömma
prometer = to promise/promise = lova
milhão = million = miljon
belo = beautiful/fine = vacker/fin
regra = rule = regel
dólar = dollar = dollar
vender = to sell/sell = sälja
custar = to cost/cost = kosta
mandar = to send/to order = skicka/beordra
enviar = to send/send = skicka
responder = to answer/to reply/answer = svara
ensinar = to teach/teach = lära ut/undervisa
estudar = to study/study = studera/plugga
acordar = to wake up/wake up = vakna/väcka
levantar = to lift/to get up = lyfta/resa sig
sentar = to sit/sit = sätta sig/sitta
lavar = to wash/wash = tvätta/diska
limpar = to clean/clean = städa/rengöra
cozinhar = to cook/cook = laga mat
cantar = to sing/sing = sjunga
dançar = to dance/dance = dansa
nadar = to swim/swim = simma
viajar = to travel/travel = resa
visitar = to visit/visit = besöka/hälsa på
morar = to live [reside]/live = bo
nascer = to be born = födas
crescer = to grow/grow = växa
beijar = to kiss/kiss = kyssa/pussa
chorar = to cry/cry = gråta
rir = to laugh/laugh = skratta
sorrir = to smile/smile = le
gritar = to shout/to scream = skrika/ropa
segurar = to hold/hold = hålla i/hålla fast
puxar = to pull/pull = dra
empurrar = to push/push = knuffa/trycka
cortar = to cut/cut = skära/klippa
partilhar = to share/share = dela
construir = to build/build = bygga
criar = to create/to raise = skapa/uppfostra
pintar = to paint/paint = måla
vencer = to win/to beat = vinna/besegra
esconder = to hide/hide = gömma
roubar = to steal/to rob = stjäla/råna
prender = to arrest/to fasten = gripa/fästa
cuidar = to take care/care = ta hand om/sköta
sofrer = to suffer/suffer = lida
descansar = to rest/rest = vila
terminar = to finish/to end = avsluta/sluta
decidir = to decide/decide = bestämma/besluta
escolher = to choose/choose = välja
preferir = to prefer/prefer = föredra
desejar = to wish/to desire = önska
sonhar = to dream/dream = drömma
imaginar = to imagine/imagine = föreställa sig/tänka sig
reconhecer = to recognize/recognise = känna igen/erkänna
aceitar = to accept/accept = acceptera/ta emot
permitir = to allow/allow = tillåta
convidar = to invite/invite = bjuda in
agradecer = to thank/thank = tacka
oferecer = to offer/to give = erbjuda/ge
emprestar = to lend/lend = låna ut
devolver = to give back/to return = lämna tillbaka
guardar = to keep/to put away = spara/förvara
colocar = to put/to place = sätta/placera/lägga
meter = to put [in] = stoppa in/lägga i
carregar = to carry/to load/to charge = bära/lasta/ladda
subir = to go up/to climb = gå upp/klättra
descer = to go down = gå ner
saltar = to jump/jump = hoppa
caminhar = to walk/walk = gå/vandra
conduzir = to drive/drive = köra
voar = to fly/fly = flyga
servir = to serve/serve = servera/tjäna
depender = to depend/depend = bero på
faltar = to be missing/to lack = fattas/saknas
caber = to fit/fit = få plats
pertencer = to belong/belong = tillhöra
tornar = to become/to turn = bli/göra till
acender = to light/to turn on = tända/sätta på
apagar = to turn off/to erase = släcka/radera
desligar = to turn off/to hang up = stänga av/lägga på
fechar = to close/to shut/close = stänga
encher = to fill/fill = fylla
almoçar = to have lunch = äta lunch
odiar = to hate/hate = hata
temer = to fear/fear = frukta
assustar = to scare/to frighten = skrämma
notar = to notice/notice = märka/lägga märke till
reparar = to notice/to repair = lägga märke till/laga
preparar = to prepare/prepare = förbereda/laga till
falhar = to fail/fail = misslyckas
corrigir = to correct/correct = rätta/korrigera
compreender = to understand/to comprehend = förstå/begripa
duvidar = to doubt/doubt = tvivla
concordar = to agree/agree = hålla med
discutir = to discuss/to argue = diskutera/gräla
juntar = to join/to gather = samla/foga ihop
dividir = to divide/to split = dela
acompanhar = to accompany/to follow = följa med
telefonar = to phone/to call = ringa
assinar = to sign/sign = skriva under
pão = bread = bröd
leite = milk = mjölk
carne = meat = kött
peixe = fish = fisk
fruta = fruit = frukt
maçã = apple = äpple
laranja = orange = apelsin
ovo = egg = ägg
queijo = cheese = ost
arroz = rice = ris
batata = potato = potatis
sopa = soup = soppa
sal = salt = salt
açúcar = sugar = socker
vinho = wine = vin
cerveja = beer = öl
chá = tea = te
sumo = juice = juice/saft
bolo = cake = kaka/tårta
almoço = lunch = lunch
pequeno-almoço = breakfast = frukost
cozinha = kitchen/cuisine = kök
janela = window = fönster
parede = wall = vägg
cadeira = chair = stol
jardim = garden = trädgård
árvore = tree = träd
flor = flower = blomma
rio = river = flod/älv
mar = sea = hav
praia = beach = strand
montanha = mountain = berg
ilha = island = ö
lago = lake = sjö
floresta = forest = skog
nuvem = cloud = moln
chuva = rain = regn
neve = snow = snö
vento = wind = vind
estrela = star = stjärna
lua = moon = måne
primavera = spring = vår
verão = summer = sommar
outono = autumn/fall = höst
inverno = winter = vinter
domingo = Sunday = söndag
sábado = Saturday = lördag
cor = colour/color = färg
letra = letter [of alphabet]/handwriting = bokstav/handstil
jornal = newspaper = tidning
caneta = pen = penna [bläck]
computador = computer = dator
televisão = television/TV = tv/television
fotografia = photograph/photo = fotografi/foto
canção = song = sång/visa
bola = ball = boll
futebol = football/soccer = fotboll
gato = cat = katt
cavalo = horse = häst
pássaro = bird = fågel
vaca = cow = ko
porco = pig = gris
rato = mouse/rat = mus/råtta
animal = animal = djur
nariz = nose = näsa
orelha = ear = öra
dente = tooth = tand
pescoço = neck = hals/nacke
braço = arm = arm
perna = leg = ben [kroppsdel]
dedo = finger/toe = finger/tå
pele = skin = hud
osso = bone = ben [skelett]
doença = illness/disease = sjukdom
remédio = medicine/remedy = medicin/botemedel
aldeia = village = by
praça = square [town] = torg
ponte = bridge = bro
estação = station/season = station/årstid
comboio = train = tåg
autocarro = bus = buss
bicicleta = bicycle/bike = cykel
bilhete = ticket = biljett
mapa = map = karta
mala = suitcase/bag = resväska/väska
aeroporto = airport = flygplats
igreja = church = kyrka
universidade = university = universitet
aula = class/lesson = lektion
aluno = pupil/student = elev
estudante = student = student
exame = exam/test = prov/tenta
salário = salary/wage = lön
preço = price = pris
mercado = market = marknad/torg
supermercado = supermarket = mataffär/stormarknad
restaurante = restaurant = restaurang
cliente = customer/client = kund
soldado = soldier = soldat
juiz = judge = domare
ladrão = thief = tjuv
mentira = lie [untruth] = lögn
opinião = opinion = åsikt
solução = solution = lösning
exemplo = example = exempel
começo = beginning/start = början
canto = corner/singing = hörn/sång
aniversário = birthday/anniversary = födelsedag/årsdag
prenda = gift/present = present
férias = holidays/vacation = semester/lov
relógio = clock/watch = klocka
século = century = århundrade/sekel
raiva = anger/rage = ilska
alegria = joy/happiness = glädje
tristeza = sadness = sorg/ledsenhet
azar = bad luck = otur
euro = euro = euro
camisa = shirt = skjorta
calças = trousers/pants = byxor
sapato = shoe = sko
casaco = coat/jacket = rock/jacka
chapéu = hat = hatt
bolso = pocket = ficka
óculos = glasses = glasögon
avô = grandfather = farfar/morfar
neto = grandson/grandchild = barnbarn/sonson
primo = cousin [m.] = kusin
tia = aunt = faster/moster
vizinho = neighbour/neighbor = granne
colega = colleague/classmate = kollega/klasskamrat
rainha = queen = drottning
príncipe = prince = prins
gordo = fat = tjock/fet
magro = thin/slim = smal/mager
rico = rich = rik
pobre = poor = fattig
cansado = tired = trött
triste = sad = ledsen
zangado = angry = arg
nervoso = nervous = nervös
calmo = calm = lugn
seco = dry = torr
molhado = wet = våt/blöt
limpo = clean = ren
sujo = dirty = smutsig
vazio = empty = tom
aberto = open = öppen
fechado = closed/shut = stängd
caro = expensive/dear = dyr/kär
barato = cheap = billig
lento = slow = långsam
fraco = weak = svag
doce = sweet = söt
salgado = salty = salt [smak]
branco = white = vit
preto = black = svart
vermelho = red = röd
azul = blue = blå
verde = green = grön
amarelo = yellow = gul
escuro = dark = mörk
comprido = long = lång
curto = short = kort
pesado = heavy = tung
leve = light [weight] = lätt
duro = hard = hård
antigo = old/ancient/former = gammal/forntida/före detta
feio = ugly = ful
simpático = nice/friendly = trevlig/snäll
esperto = clever/smart = smart/klipsk
ocupado = busy = upptagen
famoso = famous = berömd/känd
estrangeiro = foreign/foreigner = utländsk/utlänning
português = Portuguese = portugisisk/portugis
inglês = English = engelsk/engelska
sueco = Swedish/Swede = svensk/svenska
brasileiro = Brazilian = brasiliansk/brasilianare
falso = false/fake = falsk/oäkta
necessário = necessary = nödvändig
comum = common/ordinary = vanlig/gemensam
raro = rare = sällsynt/ovanlig
aborrecido = boring/annoyed = tråkig/irriterad
chato = boring/annoying = tråkig/jobbig
enorme = huge/enormous = enorm/jättestor
profundo = deep = djup
cheiro = smell = lukt/doft
silêncio = silence = tystnad
barulho = noise = oljud/buller
gelado = ice cream = glass
manteiga = butter = smör
garrafa = bottle = flaska
copo = glass [for drinking] = glas
prato = plate/dish = tallrik/rätt
garfo = fork = gaffel
faca = knife = kniv
colher = spoon = sked
frigorífico = fridge/refrigerator = kylskåp
chuveiro = shower = dusch
espelho = mirror = spegel
toalha = towel = handduk
escada = stairs/ladder = trappa/stege
telhado = roof = tak
madeira = wood = trä
pedra = stone = sten
ferro = iron = järn
vidro = glass [material] = glas [material]
fumo = smoke = rök
gelo = ice = is
calor = heat = värme
temperatura = temperature = temperatur
clima = climate = klimat
natureza = nature = natur
ambiente = environment/atmosphere = miljö/stämning
desporto = sport = sport/idrott
corrida = race/run = lopp/löpning
vitória = victory = seger
derrota = defeat = nederlag
prémio = prize/award = pris/utmärkelse
arte = art = konst
quadro = painting/board = tavla
museu = museum = museum
teatro = theatre/theater = teater
cinema = cinema = bio
concerto = concert = konsert
livraria = bookshop = bokhandel
biblioteca = library = bibliotek
farmácia = pharmacy/chemist = apotek
padaria = bakery = bageri
correio = post/mail/post office = post
bairro = neighbourhood = stadsdel/kvarter
vila = small town/villa = småstad/villa
semáforo = traffic light = trafikljus
gasolina = petrol/gasoline = bensin
motor = engine = motor
roda = wheel = hjul
navio = ship = fartyg
fronteira = border = gräns
língua = language/tongue = språk/tunga
conhecimento = knowledge = kunskap
ciência = science = vetenskap
investigação = research/investigation = forskning/utredning
experiência = experience/experiment = erfarenhet/experiment
resultado = result = resultat
diferença = difference = skillnad
mudança = change = förändring
crise = crisis = kris
sociedade = society = samhälle
cultura = culture = kultur
religião = religion = religion
política = politics/policy = politik
eleição = election = val [politik]
liberdade = freedom = frihet
justiça = justice = rättvisa
igualdade = equality = jämlikhet
saco = bag/sack = påse/säck
tesoura = scissors = sax
dúvida = doubt/question = tvivel/fråga
alegre = cheerful/happy = glad/munter
tranquilo = calm/quiet = lugn/stilla
`;
  const rows = L.rows.trim().split('\n'), forms = [];
  const keep = rows.filter(r => { const [pt, en, sv] = r.split('=').map(s => s.trim()); if (VERB[pt] || INFL[pt]) { forms.push({ pt, en, sv }); return false; } return true; });
  const have = new Set(keep.map(r => r.split('=')[0].trim()));
  NEW.trim().split('\n').forEach(r => { const k = r.split('=')[0].trim(); if (k && !have.has(k) && keep.length < 1000) { have.add(k); keep.push(r); } });
  L.rows = '\n' + keep.join('\n') + '\n';
  delete L.parsed;

  // ---- Grammatik: de böjda formerna ----
  const g = (window.TRACKS || []).find(t => t.id === 'grammatik'); if (!g) return;
  const gl = f => f.sv.replace(/\s*\[[^\]]*\]/g, '').split('/')[0].trim();
  const V = { ser: 'vara (permanent)', estar: 'vara (tillfälligt)', ter: 'ha', ir: 'gå/åka', 'ser/ir': 'ser eller ir – samma form!', fazer: 'göra', dizer: 'säga', querer: 'vilja', poder: 'kunna', dever: 'borde/måste', ver: 'se',
    saber: 'veta', precisar: 'behöva', pensar: 'tänka', vir: 'komma', gostar: 'tycka om', ficar: 'stanna/bli', achar: 'tycka', esperar: 'vänta/hoppas', ouvir: 'höra', conseguir: 'lyckas/klara', haver: 'finnas', olhar: 'titta' };
  const bid = l => l.replace('/', '-');
  const vb = (id, name, lemmas) => {
    const items = forms.filter(f => lemmas.includes(VERB[f.pt])).map(f => ({ n: f.pt, e: '🔤', b: bid(VERB[f.pt]),
      why: `${f.pt} = ${gl(f)} – ${VERB[f.pt] === 'ser/ir' ? 'en form som både ser (vara) och ir (gå) har' : 'en form av ' + VERB[f.pt]}.` }));
    g.sets.push({ id, name, icon: '🇵🇹', speed: 0.35, defTitle: 'Verben',
      desc: 'Portugisiska verb böjs mycket – ordet du ser i en text är sällan grundformen (infinitiven). Vilket verb kommer formen från?',
      baskets: lemmas.map(l => ({ id: bid(l), name: l, icon: '▶️', def: V[l] || '' })), items });
  };
  const SETS = [
    ['pt-verb1', ['ser', 'estar', 'ter', 'ir', 'ser/ir']],
    ['pt-verb2', ['fazer', 'dizer', 'querer', 'poder', 'dever', 'ver']],
    ['pt-verb3', ['saber', 'precisar', 'pensar', 'vir', 'gostar', 'ficar']],
    ['pt-verb4', ['achar', 'esperar', 'ouvir', 'conseguir', 'haver', 'olhar']],
  ];
  SETS.forEach(([id, ls]) => vb(id, `Portugisiska: vilket verb? (${ls.filter(l => l !== 'ser/ir').join(', ')})`, ls));
  // Övriga verb: vilken verbgrupp?
  const big = SETS.flatMap(s => s[1]);
  g.sets.push({ id: 'pt-verbgrupp', name: 'Portugisiska: -ar, -er eller -ir?', icon: '🇵🇹', speed: 0.35, defTitle: 'Verbgrupperna',
    desc: 'Portugisiska verb delas in efter hur infinitiven slutar: -ar (falar), -er (comer) eller -ir (partir). Varje grupp böjs på sitt sätt. Vilken grupp kommer formen från?',
    baskets: [{ id: 'ar', name: '-ar', icon: '🅰️', def: 'Största gruppen, nästan alltid regelbunden: falar – falo, falas, fala, falamos, falam.' },
      { id: 'er', name: '-er', icon: '🇪', def: 'comer – como, comes, come, comemos, comem.' },
      { id: 'ir', name: '-ir', icon: 'ℹ️', def: 'partir – parto, partes, parte, partimos, partem.' }],
    items: forms.filter(f => VERB[f.pt] && !big.includes(VERB[f.pt])).map(f => ({ n: f.pt, e: '🔤', b: VERB[f.pt].slice(-2),
      why: `${f.pt} = ${gl(f)} – en form av ${VERB[f.pt]}.` })) });
  // Femininum och plural
  const K = { f: 'femininum', p: 'plural', fp: 'femininum plural' };
  g.sets.push({ id: 'pt-bojning', name: 'Portugisiska: vilken böjning? (femininum och plural)', icon: '🇵🇹', speed: 0.35, defTitle: 'Böjningarna',
    desc: 'Adjektiv, artiklar och pronomen böjs efter ordet de hör till: o livro novo, a casa nova, os livros novos, as casas novas. Vilken böjning är ordet?',
    baskets: [{ id: 'f', name: 'Femininum', icon: '♀️', def: 'Oftast -o → -a: novo → nova, meu → minha.' },
      { id: 'p', name: 'Plural', icon: '➕', def: 'Lägg till -s (-ns, -es efter vissa ändelser): dia → dias, homem → homens, mês → meses.' },
      { id: 'fp', name: 'Femininum plural', icon: '👭', def: 'Båda på en gång: novo → novas, meu → minhas.' }],
    items: forms.filter(f => INFL[f.pt]).map(f => ({ n: f.pt, e: '🔤', b: INFL[f.pt][1],
      why: `${f.pt} = ${gl(f)} – ${K[INFL[f.pt][1]]} av ${INFL[f.pt][0]}.` })) });
})();
