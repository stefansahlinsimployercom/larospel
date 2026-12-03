// Påfyllning: fyra ordlistor på sju språk och två nya historiekategorier (uppfinningar, sporthistoria).
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const sp = TR('sprak');
  const L = ['sv', 'en', 'es', 'pt', 'de', 'fr', 'it'];
  const cat = (id, name, icon, txt) => sp && sp.categories.push({ id, name, icon, langs: L,
    words: txt.trim().split('\n').map(r => Object.fromEntries(r.split('=').map((x, i) => [L[i], x.trim()]))) });
  cat('skolan', 'I skolan', '🏫', `
    skola = school = escuela/colegio = escola = Schule = école = scuola
    klassrum = classroom = aula/clase = sala de aula = Klassenzimmer = salle de classe = aula
    elev = pupil/student = alumno/alumna/estudiante = aluno/aluna/estudante = Schüler/Schülerin = élève = alunno/alunna/studente
    läxa = homework = deberes/tarea = trabalho de casa/dever de casa/tarefa = Hausaufgabe/Hausaufgaben = devoirs = compiti
    penna = pen/pencil = bolígrafo/lápiz = caneta/lápis = Stift/Kugelschreiber/Bleistift = stylo/crayon = penna/matita
    sudd = eraser/rubber = goma/borrador = borracha = Radiergummi = gomme = gomma
    linjal = ruler = regla = régua = Lineal = règle = righello
    bok = book = libro = livro = Buch = livre = libro
    ryggsäck = backpack/rucksack = mochila = mochila = Rucksack = sac à dos = zaino
    rast = break/recess = recreo = recreio/intervalo = Pause = récréation/pause = intervallo/ricreazione
    prov = test/exam = examen/prueba = prova/teste/exame = Prüfung/Test/Klassenarbeit = examen/contrôle = esame/verifica/compito
    bibliotek = library = biblioteca = biblioteca = Bibliothek/Bücherei = bibliothèque = biblioteca
    tavla = board/blackboard/whiteboard = pizarra = quadro = Tafel = tableau = lavagna
    matematik = mathematics/math/maths = matemáticas = matemática = Mathematik/Mathe = mathématiques/maths = matematica
    lära sig = learn/to learn = aprender = aprender = lernen = apprendre = imparare`);
  cat('sport', 'Sport', '⚽', `
    fotboll = football/soccer = fútbol = futebol = Fußball = football = calcio
    boll = ball = pelota/balón = bola = Ball = balle/ballon = palla/pallone
    mål = goal = gol/portería = golo/gol/baliza = Tor = but = gol/porta
    lag = team = equipo = equipa/equipe/time = Mannschaft/Team = équipe = squadra
    domare = referee = árbitro = árbitro = Schiedsrichter = arbitre = arbitro
    simma = swim/to swim = nadar = nadar = schwimmen = nager = nuotare
    springa = run/to run = correr = correr = laufen/rennen = courir = correre
    cykla = cycle/to cycle/ride a bike/bike = montar en bicicleta/ir en bici = andar de bicicleta = Rad fahren/radfahren = faire du vélo = andare in bicicletta
    skidor = skis = esquís = esquis = Ski/Skier = skis = sci
    vinna = win/to win = ganar = ganhar/vencer = gewinnen = gagner = vincere
    förlora = lose/to lose = perder = perder = verlieren = perdre = perdere
    match = match/game = partido = jogo/partida = Spiel = match = partita
    träna = train/to train/practise/practice = entrenar = treinar = trainieren = s'entraîner = allenarsi
    medalj = medal = medalla = medalha = Medaille = médaille = medaglia
    spelare = player = jugador/jugadora = jogador/jogadora = Spieler/Spielerin = joueur/joueuse = giocatore/giocatrice`);
  cat('musik', 'Musik', '🎵', `
    musik = music = música = música = Musik = musique = musica
    sång = song = canción = canção/música = Lied/Song = chanson = canzone
    sjunga = sing/to sing = cantar = cantar = singen = chanter = cantare
    dansa = dance/to dance = bailar = dançar = tanzen = danser = ballare
    gitarr = guitar = guitarra = guitarra/violão = Gitarre = guitare = chitarra
    piano = piano = piano = piano = Klavier = piano = pianoforte/piano
    trumma = drum = tambor = tambor = Trommel = tambour = tamburo
    fiol = violin = violín = violino = Geige/Violine = violon = violino
    konsert = concert = concierto = concerto = Konzert = concert = concerto
    kör = choir = coro = coro = Chor = chœur/chorale = coro
    lyssna = listen/to listen = escuchar = ouvir/escutar = hören/zuhören = écouter = ascoltare
    spela = play/to play = tocar/jugar = tocar/jogar = spielen = jouer = suonare/giocare
    röst = voice = voz = voz = Stimme = voix = voce
    ton = note/tone = nota/tono = nota/tom = Ton/Note = note/ton = nota/tono
    publik = audience = público = público/plateia = Publikum = public = pubblico`);
  cat('vilda', 'Vilda djur', '🦊', `
    björn = bear = oso = urso = Bär = ours = orso
    varg = wolf = lobo = lobo = Wolf = loup = lupo
    räv = fox = zorro = raposa = Fuchs = renard = volpe
    älg = moose/elk = alce = alce = Elch = élan = alce
    uggla = owl = búho/lechuza = coruja/mocho = Eule = hibou/chouette = gufo/civetta
    örn = eagle = águila = águia = Adler = aigle = aquila
    ekorre = squirrel = ardilla = esquilo = Eichhörnchen = écureuil = scoiattolo
    igelkott = hedgehog = erizo = ouriço/ouriço-cacheiro = Igel = hérisson = riccio
    fjäril = butterfly = mariposa = borboleta = Schmetterling = papillon = farfalla
    bi = bee = abeja = abelha = Biene = abeille = ape
    myra = ant = hormiga = formiga = Ameise = fourmi = formica
    groda = frog = rana = rã/sapo = Frosch = grenouille = rana
    orm = snake = serpiente/culebra = cobra/serpente = Schlange = serpent = serpente
    val = whale = ballena = baleia = Wal = baleine = balena
    haj = shark = tiburón = tubarão = Hai = requin = squalo`);

  const h = TR('historia');
  if (h) {
    const have = new Set(h.categories.flatMap(c => c.events || []).map(e => e.e));
    const add = (id, name, icon, events) => h.categories.push({ id, name, icon, events: events.filter(e => !have.has(e.e)) });
    add('uppfinn', 'Uppfinningar', '💡', [
      { e: 'Anders Celsius föreslår sin temperaturskala', y: 1742, more: 'Först var kokpunkten 0 och fryspunkten 100 – skalan vändes efter hans död.' },
      { e: 'James Watt patenterar sin förbättrade ångmaskin', y: 1769 },
      { e: 'Edward Jenner ger det första vaccinet (mot smittkoppor)', y: 1796 },
      { e: 'Det äldsta bevarade fotografiet tas', y: 1826, more: 'Ungefär – Nicéphore Niépce exponerade bilden i flera timmar, kanske dagar.' },
      { e: 'Morse skickar det första telegrammet mellan Washington och Baltimore', y: 1844 },
      { e: 'Alfred Nobel patenterar dynamiten', y: 1867 },
      { e: 'Bell patenterar telefonen', y: 1876 },
      { e: 'Edison visar sin glödlampa', y: 1879 },
      { e: 'Karl Benz patenterar bilen', y: 1886 },
      { e: 'Skiftnyckeln patenteras av svensken Johan Petter Johansson', y: 1892 },
      { e: 'Röntgenstrålningen upptäcks', y: 1895 },
      { e: 'Fleming upptäcker penicillinet', y: 1928 },
      { e: 'Transistorn uppfinns', y: 1947, more: 'Den lilla strömbrytaren som finns i miljarder i varje dator och mobil.' },
      { e: 'Första pacemakern opereras in – i Sverige', y: 1958 },
      { e: 'Volvo inför trepunktsbältet', y: 1959, more: 'Nils Bohlin uppfann det och Volvo släppte patentet fritt – det har räddat över en miljon liv.' },
    ]);
    add('sporthist', 'Sporthistoria', '🏅', [
      { e: 'Första Wimbledon-turneringen spelas', y: 1877 },
      { e: 'De första moderna olympiska spelen i Aten', y: 1896 },
      { e: 'Första Tour de France', y: 1903 },
      { e: 'Olympiska spelen i Stockholm', y: 1912 },
      { e: 'Vasaloppet körs för första gången', y: 1922 },
      { e: 'De första olympiska vinterspelen i Chamonix', y: 1924 },
      { e: 'Första fotbolls-VM, i Uruguay', y: 1930 },
      { e: 'Jesse Owens vinner fyra OS-guld i Berlin', y: 1936 },
      { e: 'Roger Bannister springer en engelsk mil under fyra minuter', y: 1954 },
      { e: 'Sverige tar silver i fotbolls-VM på hemmaplan', y: 1958 },
      { e: 'Björn Borg vinner Wimbledon för första gången', y: 1976 },
      { e: 'Sverige vinner OS-guld i ishockey efter Forsbergs straff', y: 1994 },
      { e: 'Usain Bolt springer 100 m på 9,58', y: 2009 },
    ]);
  }
})();
