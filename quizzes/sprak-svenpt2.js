// Ännu fler ord på svenska, engelska och portugisiska. Format: svenska = engelska = portugisiska.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const cat = (id, name, icon, rows) => sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'pt'],
    words: rows.trim().split('\n').map(r => { const [sv, en, pt] = r.split('=').map(s => s.trim()); return { sv, en, pt }; }) });
  cat('fritid', 'Sport och fritid', '⚽', `
    fotboll = football/soccer = futebol
    match = match/game = partida/jogo
    lag = team = time/equipe/equipa
    mål = goal = gol/golo
    boll = ball = bola
    spelare = player = jogador/jogadora
    tränare = coach/trainer = treinador/treinadora
    simning = swimming = natação
    löpning = running = corrida
    gym = gym = academia/ginásio
    film = film/movie = filme
    musik = music = música
    konsert = concert = show/concerto
    spel = game = jogo/jogos
    semester = holiday/vacation = férias
    fest = party = festa`);
  cat('teknik', 'Teknik och internet', '💻', `
    mobil = mobile phone/cell phone/phone = celular/telemóvel
    skärm = screen = tela/ecrã
    tangentbord = keyboard = teclado
    datormus = mouse = mouse/rato
    lösenord = password = senha/palavra-passe
    nätet = internet/the internet = internet
    hemsida = website = site/página/sítio
    mejl = email/e-mail = e-mail/email
    ladda ner = download = baixar/descarregar
    skicka = send = enviar
    batteri = battery = bateria
    laddare = charger = carregador
    app = app = aplicativo/aplicação/app
    bild = picture/image/photo = imagem/foto
    video = video = vídeo`);
  cat('pengar', 'Pengar och handla', '💰', `
    pengar = money = dinheiro
    pris = price = preço
    kvitto = receipt = recibo/nota fiscal
    kontanter = cash = dinheiro vivo/numerário
    betalkort = card/bank card = cartão
    rea = sale = liquidação/saldos/promoção
    kassa = checkout/till = caixa
    kund = customer = cliente
    betala = pay/to pay = pagar
    sälja = sell/to sell = vender
    låna = borrow/to borrow = pegar emprestado/emprestar
    spara = save/to save = poupar/economizar
    gratis = free = grátis/de graça
    växel = change = troco
    bank = bank = banco`);
  cat('smaord', 'Småord och uttryck', '💬', `
    kanske = maybe/perhaps = talvez
    alltså = so/therefore = então/portanto
    egentligen = actually/really = na verdade
    nästan = almost = quase
    redan = already = já
    fortfarande = still = ainda
    tillsammans = together = juntos/juntas
    ensam = alone = sozinho/sozinha
    överallt = everywhere = em todo lugar/em todo o lado/por toda parte
    ingenting = nothing = nada
    någon = someone/somebody = alguém
    ingen = nobody/no one = ninguém
    allt = everything = tudo
    självklart = of course = claro/com certeza
    lycka till = good luck = boa sorte
    grattis = congratulations = parabéns
    ingen fara = no problem/no worries = sem problema/não tem problema
    vad synd = what a pity/too bad = que pena`);
  cat('natur2', 'Djur och natur', '🌿', `
    ekorre = squirrel = esquilo
    uggla = owl = coruja
    orm = snake = cobra
    groda = frog = sapo/rã
    fjäril = butterfly = borboleta
    bi = bee = abelha
    myra = ant = formiga
    val = whale = baleia
    haj = shark = tubarão
    apa = monkey = macaco
    lejon = lion = leão
    elefant = elephant = elefante
    gräs = grass = grama/relva
    sten = stone/rock = pedra
    sand = sand = areia
    ö = island = ilha
    öken = desert = deserto
    vulkan = volcano = vulcão`);
})();
