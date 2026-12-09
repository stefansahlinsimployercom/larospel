// Brasiliansk portugisiska för spontan konversation, del A: konversationens mekanik.
// Format per rad: svenska = engelska = portugisiska.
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

  cat('br1-hej', 'Hälsa och småprat 🇧🇷', '👋', `
    Hur är läget? = How's it going? = Tudo bem?
    Allt bra! = All good! = Tudo ótimo!
    Tjena! = Hey there! = E aí?
    Läget? = What's up? = Beleza?
    Det är lugnt = It's all good = Tá tranquilo
    Hej hej = Hi there = Oi
    God morgon = Good morning = Bom dia
    God eftermiddag = Good afternoon = Boa tarde
    God kväll = Good evening = Boa noite
    Länge sedan! = Long time no see! = Quanto tempo!
    Vad gör du? = What are you up to? = O que você tá fazendo?
    Hur mår familjen? = How's the family? = Como vai a família?
    Vi ses! = See you! = A gente se vê!
    Vi ses sen = See you later = Até mais
    Vi ses imorgon = See you tomorrow = Até amanhã
    Hej då, ta hand om dig = Bye, take care = Tchau, se cuida
    Trevligt att träffas = Nice to meet you = Prazer em conhecer você
    Kul att se dig = Good to see you = Que bom te ver
    Och du då? = And you? = E você?
    Inte så mycket = Not much = Nada de mais
    Det går bra = Things are fine = Tô levando
    Hälsa till dem = Say hi to them = Dá um abraço neles
    Ha en bra dag = Have a nice day = Tenha um ótimo dia
    Trevlig helg = Have a nice weekend = Bom fim de semana
  `);

  cat('br1-presentera', 'Presentera sig och var man kommer ifrån 🇧🇷', '🙋', `
    Jag heter Anna = My name is Anna = Meu nome é Anna
    Jag är svensk = I'm Swedish (man) = Sou sueco
    Jag är svensk (kvinna) = I'm Swedish (woman) = Sou sueca
    Jag kommer från Sverige = I'm from Sweden = Eu sou da Suécia
    Var kommer du ifrån? = Where are you from? = De onde você é?
    Jag bor i Stockholm = I live in Stockholm = Moro em Estocolmo
    Jag är här på semester = I'm here on vacation = Estou aqui de férias
    Jag är här för jobbet = I'm here for work = Estou aqui a trabalho
    Det är första gången jag är i Brasilien = It's my first time in Brazil = É a minha primeira vez no Brasil
    Jag jobbar med IT = I work in IT = Trabalho com tecnologia
    Vad jobbar du med? = What do you do for a living? = Com o que você trabalha?
    Jag pluggar = I'm studying = Estou estudando
    Jag är gift = I'm married = Sou casado
    Jag har två barn = I have two kids = Tenho dois filhos
    Jag har en flickvän = I have a girlfriend = Tenho namorada
    Jag är singel = I'm single = Estou solteiro
    Hur gammal är du? = How old are you? = Quantos anos você tem?
    Jag är 40 år = I'm 40 years old = Tenho quarenta anos
    Jag lär mig portugisiska = I'm learning Portuguese = Estou aprendendo português
    Jag pratar lite portugisiska = I speak a little Portuguese = Falo um pouquinho de português
    Min portugisiska är dålig = My Portuguese is bad = Meu português é ruim
    Har du varit i Sverige? = Have you ever been to Sweden? = Você já foi à Suécia?
    Jag älskar Brasilien = I love Brazil = Eu amo o Brasil
    Det är kallt i Sverige = It's cold in Sweden = Faz frio na Suécia
  `);

  cat('br1-upprepa', 'Be om hjälp att förstå 🇧🇷', '🗣️', `
    Kan du upprepa? = Can you repeat that? = Pode repetir?
    Jag förstod inte = I didn't understand = Não entendi
    Jag förstår = I understand = Entendi
    Kan du prata långsammare? = Can you speak more slowly? = Pode falar mais devagar?
    Du pratar för fort = You speak too fast = Você fala muito rápido
    Vad betyder det? = What does that mean? = O que isso quer dizer?
    Hur säger man … på portugisiska? = How do you say … in Portuguese? = Como se diz … em português?
    Hur stavar man det? = How do you spell that? = Como se escreve isso?
    Kan du skriva det? = Can you write it down? = Pode escrever pra mim?
    Förlåt, vad sa du? = Sorry, what did you say? = Desculpa, o que você disse?
    Jag hängde inte med = I didn't follow = Não acompanhei
    Kan du förklara? = Can you explain? = Pode explicar?
    Förstår du engelska? = Do you speak English? = Você fala inglês?
    Kan vi prata engelska? = Can we speak English? = Podemos falar em inglês?
    Jag förstår men pratar dåligt = I understand but speak badly = Entendo, mas falo mal
    Vad heter det här? = What's this called? = Como se chama isso?
    Hur uttalar man det? = How do you pronounce it? = Como se pronuncia isso?
    Kan du säga det igen? = Can you say it again? = Fala de novo, por favor
    Jag har inte hört det ordet = I haven't heard that word = Nunca ouvi essa palavra
    Är det slang? = Is that slang? = Isso é gíria?
    Rätta mig gärna = Feel free to correct me = Pode me corrigir
    Är det rätt sagt? = Is that right? = Eu falei certo?
    Jag vet inte hur man säger det = I don't know how to say it = Não sei como se fala
    Jag letar efter ordet = I'm looking for the word = Tô procurando a palavra
  `);

  cat('br1-tycka', 'Instämma, protestera och tveka 🇧🇷', '🤔', `
    Jag håller med = I agree = Concordo
    Precis! = Exactly! = Exatamente!
    Visst = Sure = Com certeza
    Klart = Of course = Claro
    Absolut = Absolutely = Com certeza, absolutamente
    Så är det = That's right = É isso aí
    Det stämmer = That's true = É verdade
    Nej, inte alls = No, not at all = Que nada
    Aldrig i livet = No way = Nem pensar
    Jag håller inte med = I disagree = Não concordo
    Det tror jag inte = I don't think so = Acho que não
    Vet inte = No idea = Sei lá
    Kanske = Maybe = Talvez
    Det beror på = It depends = Depende
    Jag vet inte riktigt = I'm not really sure = Não tenho certeza
    Tja, så är det väl = Well, I guess so = Pois é
    Du har rätt = You're right = Você tem razão
    Du har fel = You're wrong = Você está errado
    Det är sant = It's true = É verdade mesmo
    Jag tänker så också = I think so too = Também acho
    Jag har ingen åsikt = I have no opinion = Não tenho opinião
    Jag ska tänka på saken = I'll think about it = Vou pensar
    Det låter bra = Sounds good = Parece ótimo
    Det spelar ingen roll = It doesn't matter = Tanto faz
  `);

  cat('br1-fyllnad', 'Fyllnadsord och svarsljud 🇧🇷', '💬', `
    eller hur? = right? = né?
    typ = like, kind of = tipo
    alltså = so, I mean = então
    sen = and then = aí
    okej = okay = tá
    jaha = oh, I see = ah, tá
    va? = huh? = hã?
    men hallå = hey, come on = pô
    oj = oops = opa
    usch = yuck = nossa, que nojo
    shit = wow, damn = nossa!
    jösses = good grief = meu Deus!
    herregud = oh my God = nossa senhora!
    verkligen = for real = de verdade
    på riktigt = seriously = sério
    ju = you know = né
    jo = well, yes = ué
    ja men = yeah but = é, mas
    ungefär = more or less = mais ou menos
    liksom = kind of = meio
    det vill säga = that is = quer dizer
    jag menar = I mean = quer dizer, assim
    vänta = hold on = peraí
    ursäkta mig, men = excuse me, but = ei, olha só
  `);

  cat('br1-reaktion', 'Reaktioner 🇧🇷', '😮', `
    Wow! = Wow! = Uau!
    Fantastiskt! = Awesome! = Que demais!
    Vad kul! = How fun! = Que legal!
    Vad snyggt! = How nice! = Que lindo!
    Vad synd! = What a pity! = Que pena!
    Vad tråkigt = That's too bad = Que chato
    Det är sorgligt = That's sad = Que triste
    Grattis! = Congratulations! = Parabéns!
    Gratulerar på födelsedagen = Happy birthday = Feliz aniversário
    Lycka till! = Good luck! = Boa sorte!
    Tyvärr = Unfortunately = Infelizmente
    Det är sant! = No kidding! = Sério?
    Det är inte sant! = You're kidding! = Não acredito!
    Så bra! = That's great! = Que bom!
    Skit också = Damn it = Droga
    Vilken tur! = What luck! = Que sorte!
    Vad otur = Bad luck = Que azar
    Äckligt = Gross = Que nojo
    Vad läskigt! = How scary! = Que medo!
    Jag blir rörd = I'm touched = Fiquei emocionado
    Det är helt galet = It's totally crazy = Isso é uma loucura
    Jag skrattar så jag gråter = I'm dying of laughter = Tô morrendo de rir
    Håll tummarna = Keep your fingers crossed = Torce por mim
    Ta det lugnt = Take it easy = Calma aí
  `);

  cat('br1-artig', 'Tacka, be om ursäkt och artighet 🇧🇷', '🙏', `
    Tack = Thanks = Obrigado
    Tack (kvinna) = Thanks (woman) = Obrigada
    Tack så mycket = Thank you very much = Muito obrigado
    Tackar! = Cheers! = Valeu!
    Varsågod = You're welcome = De nada
    Ingen orsak = No problem = Imagina
    Snälla = Please = Por favor
    Ursäkta mig = Excuse me = Com licença
    Förlåt = Sorry = Desculpa
    Förlåt för förseningen = Sorry I'm late = Desculpa o atraso
    Det var inte meningen = I didn't mean to = Foi sem querer
    Det är lugnt = It's fine = Tudo bem, relaxa
    Det gör inget = Never mind = Não tem problema
    Jag är tacksam = I'm grateful = Sou muito grato
    Tack för hjälpen = Thanks for your help = Obrigado pela ajuda
    Tack för i dag = Thanks for today = Obrigado por hoje
    Tack för inbjudan = Thanks for the invitation = Obrigado pelo convite
    Det var snällt av dig = That's kind of you = Que gentileza a sua
    Får jag förbi? = Can I get by? = Dá licença?
    Får jag fråga en sak? = May I ask something? = Posso perguntar uma coisa?
    Hoppas jag inte stör = Hope I'm not bothering you = Espero não estar incomodando
    Hälsningar = Regards = Abraços
    Saknar dig = Miss you = Tô com saudade
    Tack i förväg = Thanks in advance = Desde já agradeço
  `);

  cat('br1-flirt', 'Komplimanger och flirt 🇧🇷', '😊', `
    Du är jättesnygg = You look great = Você tá lindo
    Du är jättefin (kvinna) = You look beautiful = Você tá linda
    Fin klänning = Nice dress = Que vestido lindo
    Vilket vackert leende = What a beautiful smile = Que sorriso lindo
    Du är rolig = You're funny = Você é engraçado
    Du är sjukt trevlig = You're really nice = Você é muito simpática
    Jag gillar dig = I like you = Eu gosto de você
    Jag gillade ditt sällskap = I enjoyed your company = Gostei da sua companhia
    Får jag bjuda på en drink? = May I buy you a drink? = Posso te pagar uma bebida?
    Vill du dansa? = Do you want to dance? = Quer dançar?
    Får jag ditt nummer? = Can I get your number? = Me passa seu número?
    Vad är ditt Instagram? = What's your Instagram? = Qual é o seu Instagram?
    Kan jag få en kram? = Can I get a hug? = Posso te dar um abraço?
    Jag tycker om att prata med dig = I like talking to you = Adoro conversar com você
    Du är charmig = You're charming = Você é encantador
    Du har vackra ögon = You have beautiful eyes = Você tem olhos lindos
    Jag tänker på dig = I'm thinking of you = Tô pensando em você
    Du fick mig att skratta = You made me laugh = Você me fez rir
    Du är speciell = You're special = Você é especial
    Ska vi ses igen? = Shall we meet again? = A gente se vê de novo?
    Jag vill lära känna dig = I want to get to know you = Quero te conhecer melhor
    Vill du äta middag med mig? = Would you like to have dinner? = Quer jantar comigo?
    Det var en fin kväll = It was a lovely evening = Foi uma noite linda
    Hör av dig = Get in touch = Me chama
  `);

  cat('br1-bjuda', 'Bjuda in, tacka ja och nej, planera träff 🇧🇷', '📅', `
    Ska vi? = Shall we? = Bora?
    Är du på? = Are you in? = Topa?
    Jag är på = I'm in = Topo
    Visst, gärna = Sure, gladly = Claro, com prazer
    Vi bestämmer en tid = Let's set a time = Vamos marcar
    Vad ska du göra i helgen? = What are you doing this weekend? = O que você vai fazer no fim de semana?
    Har du planer i kväll? = Any plans tonight? = Tem planos pra hoje à noite?
    Jag har inga planer = I have no plans = Não tenho nada marcado
    Vill du hänga med? = Want to come along? = Quer vir junto?
    Kom förbi = Come by = Aparece lá
    Du är välkommen hem till oss = You're welcome at our place = Você é bem-vindo lá em casa
    Tyvärr, jag kan inte = Sorry, I can't = Infelizmente não posso
    Jag har en grej = I've got something on = Tenho um compromisso
    Kanske nästa gång = Maybe next time = Quem sabe da próxima
    Jag ska se om jag hinner = I'll see if I can make it = Vou ver se consigo ir
    Var ses vi? = Where shall we meet? = Onde a gente se encontra?
    Vilken tid passar? = What time works? = Que horas fica bom?
    Jag hör av mig = I'll get in touch = Eu te dou um toque
    Skicka plats på WhatsApp = Send the location on WhatsApp = Manda a localização no zap
    Jag är på väg = I'm on my way = Tô chegando
    Jag blir lite sen = I'll be a bit late = Vou me atrasar um pouco
    Jag är framme = I've arrived = Cheguei
    Var är du? = Where are you? = Cadê você?
    Det blir av = It's a go = Fechado
  `);

  cat('br1-boteco', 'Fest, bar, boteco och churrasco 🇧🇷', '🍻', `
    en kall öl = a cold beer = uma cerveja gelada
    ett fatöl = a draft beer = um chopp
    en caipirinha = a caipirinha = uma caipirinha
    en till, tack = another one, please = mais uma, por favor
    den sista = the last round = a saideira
    Skål! = Cheers! = Saúde!
    Vad finns att äta? = What is there to eat? = O que tem pra comer?
    en förrätt till ölen = a snack with the beer = um petisco
    en portion pommes = a portion of fries = uma porção de batata frita
    Notan, tack = The check, please = A conta, por favor
    Vi delar på notan = We split the bill = Vamos rachar a conta
    Jag bjuder = It's on me = Essa é por minha conta
    Vem bjuder? = Whose treat is it? = Quem paga?
    Är serviceavgiften med? = Is the service charge included? = A gorjeta já tá inclusa?
    Kan jag få en vatten? = Can I get some water? = Pode trazer uma água?
    Inga isbitar = No ice = Sem gelo
    Grillning = barbecue = churrasco
    Köttspett = meat skewer = espetinho
    Vad ska jag ta med? = What should I bring? = O que eu levo?
    Det är bra musik = The music is good = A música tá boa
    Jag är full = I'm drunk = Tô bêbado
    Jag dricker inte alkohol = I don't drink alcohol = Eu não bebo
    Jag ska köra = I'm driving = Eu vou dirigir
    Fest hos någon = house party = festa na casa de alguém
  `);

  cat('br1-fotboll', 'Fotboll och samtalsämnen 🇧🇷', '⚽', `
    Vilket lag håller du på? = Which team do you support? = Pra que time você torce?
    Jag håller på Flamengo = I support Flamengo = Eu torço pro Flamengo
    Jag håller inte på något lag = I don't follow any team = Não torço pra nenhum time
    Vem vann igår? = Who won yesterday? = Quem ganhou ontem?
    Det blev oavgjort = It was a draw = Deu empate
    Vi förlorade = We lost = A gente perdeu
    Mål! = Goal! = Gol!
    Vilken match! = What a match! = Que jogão!
    Domaren är hemsk = The referee is awful = O juiz é horrível
    Straff = penalty = pênalti
    Mästerskap = championship = campeonato
    Världsmästerskapet = World Cup = Copa do Mundo
    landslaget = national team = a seleção
    Brasilien är bäst = Brazil is the best = O Brasil é o melhor
    Jag älskar Neymar = I love Neymar = Eu amo o Neymar
    Ska vi se matchen? = Shall we watch the match? = Vamos assistir ao jogo?
    Det är derby = It's a derby = É clássico
    stadion = stadium = estádio
    supporter = fan = torcedor
    Hur går det för laget? = How's the team doing? = Como tá o time?
    Vad tycker du om presidenten? = What do you think of the president? = O que você acha do presidente?
    Hur är vädret hos er? = How's the weather there? = Como tá o tempo aí?
    Har du sett serien? = Have you seen the series? = Você viu a série?
    Vad lyssnar du på? = What do you listen to? = O que você escuta?
  `);

  cat('br1-familj', 'Hos någon: familj och mat 🇧🇷', '🍽️', `
    Det var jättegott = It was delicious = Estava uma delícia
    Det doftar gott = It smells good = Tá cheiroso
    Vill du ha mer? = Do you want more? = Quer mais?
    Ja tack, gärna = Yes please = Aceito, sim
    Nej tack, jag är mätt = No thanks, I'm full = Não, obrigado, já estou satisfeito
    Bara lite = Just a little = Só um pouquinho
    Vad är det här? = What is this? = O que é isso?
    Vad heter rätten? = What's the dish called? = Como se chama esse prato?
    Kan jag få receptet? = Can I get the recipe? = Pode me passar a receita?
    Vem lagade maten? = Who cooked? = Quem fez a comida?
    Du är en fantastisk kock = You're a great cook = Você cozinha muito bem
    Jag är allergisk mot nötter = I'm allergic to nuts = Sou alérgico a amendoim
    Jag äter inte kött = I don't eat meat = Não como carne
    Kan jag hjälpa till? = Can I help? = Posso ajudar?
    Får jag duka av? = May I clear the table? = Posso tirar a mesa?
    Var är toaletten? = Where's the bathroom? = Cadê o banheiro?
    Jag är tacksam för välkomnandet = Thanks for having me = Obrigado por me receber
    Vad fint hem ni har = What a lovely home you have = Que casa linda vocês têm
    Detta är min fru = This is my wife = Essa é minha esposa
    Det här är min man = This is my husband = Esse é meu marido
    Mormor lagar bäst mat = Grandma cooks best = A vó faz a melhor comida
    Hälsa din mamma = Say hi to your mom = Dá um beijo na sua mãe
    kaffe efter maten = coffee after the meal = um cafezinho depois da comida
    Vi hörs! = We'll talk! = A gente se fala!
  `);

  cat('br1-hjalp', 'Hjälp och nödsituationer 🇧🇷', '🚨', `
    Hjälp! = Help! = Socorro!
    Jag är vilse = I'm lost = Estou perdido
    Kan du hjälpa mig? = Can you help me? = Pode me ajudar?
    Ring polisen = Call the police = Chama a polícia
    Ring en ambulans = Call an ambulance = Chama uma ambulância
    Jag behöver en läkare = I need a doctor = Preciso de um médico
    Jag mår dåligt = I feel sick = Não tô me sentindo bem
    Det gör ont här = It hurts here = Dói aqui
    Jag har ont i magen = I have a stomachache = Tô com dor de barriga
    Var är sjukhuset? = Where's the hospital? = Onde fica o hospital?
    Var är apoteket? = Where's the pharmacy? = Onde fica a farmácia?
    Jag har blivit bestulen = I've been robbed = Fui roubado
    Min plånbok är borta = My wallet is gone = Sumiu minha carteira
    Min telefon blev stulen = My phone was stolen = Roubaram meu celular
    Jag har tappat passet = I lost my passport = Perdi meu passaporte
    Jag vill anmäla en stöld = I want to report a theft = Quero registrar um roubo
    Ta det lugnt, jag hjälper dig = Easy, I'll help you = Calma, eu te ajudo
    Det är akut = It's urgent = É urgente
    Det är en olycka = There's been an accident = Houve um acidente
    Det brinner! = Fire! = Fogo!
    Akta dig! = Watch out! = Cuidado!
    Jag har inga pengar = I have no money = Estou sem dinheiro
    Min vän är sjuk = My friend is sick = Meu amigo está doente
    Jag behöver låna en telefon = I need to borrow a phone = Preciso usar um telefone
  `);

  cat('br1-resa', 'Resor och transport i Brasilien 🇧🇷', '🚌', `
    Ska vi ta en Uber? = Shall we take an Uber? = Vamos de Uber?
    Förare = driver = motorista
    Var är busshållplatsen? = Where's the bus stop? = Onde fica o ponto de ônibus?
    Vilken buss går till centrum? = Which bus goes downtown? = Qual ônibus vai pro centro?
    Biljett = ticket = passagem
    Var köper jag biljett? = Where do I buy a ticket? = Onde compro a passagem?
    Hur mycket kostar biljetten? = How much is the ticket? = Quanto custa a passagem?
    byte = connection = baldeação
    Måste jag byta? = Do I have to change? = Tenho que fazer baldeação?
    Är det långt? = Is it far? = É longe?
    Hur lång tid tar det? = How long does it take? = Quanto tempo demora?
    Kan du släppa av mig här? = Can you drop me here? = Pode me deixar aqui?
    Stanna här, tack = Stop here, please = Para aqui, por favor
    Rakt fram = straight ahead = em frente
    Till höger = to the right = à direita
    Till vänster = to the left = à esquerda
    Det är runt hörnet = It's around the corner = É logo ali
    tunnelbana = subway = metrô
    busstation = bus terminal = rodoviária
    flygplats = airport = aeroporto
    taxi = taxi = táxi
    Var är nästa station? = Where's the next stop? = Qual é a próxima parada?
    Jag har missat bussen = I missed the bus = Perdi o ônibus
    Är bussen försenad? = Is the bus late? = O ônibus atrasou?
  `);

  cat('br1-pengar', 'Pengar och prutande 🇧🇷', '💸', `
    Hur mycket kostar det? = How much is it? = Quanto custa?
    Vad blir det? = What does it come to? = Quanto fica?
    Det är dyrt = It's expensive = Tá caro
    Det är billigt = It's cheap = Tá barato
    Finns det rabatt? = Is there a discount? = Tem desconto?
    Kan du sänka priset? = Can you lower the price? = Faz por quanto?
    Gör ett bättre pris = Give me a better price = Faz um preço melhor
    Om jag tar två? = If I take two? = E se eu levar dois?
    Jag tar den = I'll take it = Vou levar
    Jag tänker på saken = I'll think about it = Vou dar uma olhada
    Kan jag betala med PIX? = Can I pay with PIX? = Posso pagar no PIX?
    Tar ni kort? = Do you take cards? = Vocês aceitam cartão?
    Bara kontanter = cash only = só dinheiro
    Kan jag få kvitto? = Can I get a receipt? = Pode dar o recibo?
    Debet eller kredit? = Debit or credit? = Débito ou crédito?
    Kan jag dela upp betalningen? = Can I pay in installments? = Dá pra parcelar?
    Har du växel? = Do you have change? = Tem troco?
    Jag har inga småpengar = I have no small change = Não tenho trocado
    Var finns en bankomat? = Where's an ATM? = Onde tem um caixa eletrônico?
    Det stämmer inte = That's not right = Isso não tá certo
    Jag har betalat redan = I've already paid = Já paguei
    Vad är växelkursen? = What's the exchange rate? = Qual é a cotação do dólar?
    Skicka din PIX-nyckel = Send your PIX key = Manda sua chave PIX
    Pengarna är på väg = The money is on its way = O dinheiro tá a caminho
  `);

  cat('br1-tid', 'Tid och planer 🇧🇷', '⏰', `
    om en liten stund = in a little while = daqui a pouco
    på direkten = right away = já já
    nu direkt = right now = agora mesmo
    tidigt i morgon = early tomorrow = amanhã cedo
    i morgon bitti = tomorrow morning = amanhã de manhã
    i kväll = tonight = hoje à noite
    i helgen = this weekend = no fim de semana
    nästa vecka = next week = semana que vem
    förra veckan = last week = semana passada
    en av dagarna = one of these days = qualquer dia desses
    inom kort = soon = em breve
    en annan gång = another time = outra hora
    Vad är klockan? = What time is it? = Que horas são?
    Klockan är tre = It's three o'clock = São três horas
    halv fyra = half past three = três e meia
    Jag har bråttom = I'm in a hurry = Tô com pressa
    Ingen brådska = No rush = Sem pressa
    Hur dags? = What time? = A que horas?
    På måndag = On Monday = Na segunda
    Varje dag = every day = todo dia
    Ibland = sometimes = às vezes
    Aldrig = never = nunca
    Redan = already = já
    Än så länge inte = not yet = ainda não
  `);
})();
