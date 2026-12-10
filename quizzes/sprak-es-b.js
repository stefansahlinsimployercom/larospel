// ~400 nya spanska ord (A2–B2) i 16 kategorier (es2-…). Europeisk spanska först, latinamerikansk variant efter "/" där den skiljer sig.
// Format per rad: svenska = engelska = spanska ("/" = flera godkända svar, det första visas).
// Dedupen är PER SPRÅK: ett ord hoppas över om dess svenska ord redan finns i en kategori som har just det språket.
// Måste laddas efter sprak.js och övriga språk-filer.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const hasLang = (c, l) => !c.langs || c.langs.includes(l);
  const haveFor = {};
  const have = l => haveFor[l] || (haveFor[l] = new Set(sprak.categories.filter(c => hasLang(c, l)).flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key)))));
  const cat = (lang, id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const h = have(lang);
    const words = rows.trim().split('\n').map(r => { const [sv, en, x] = r.split('=').map(s => s.trim()); return { sv, en, [lang]: x }; })
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => h.has(x))) return false; k.forEach(x => h.add(x)); return true; });
    sprak.categories.push({ id, name, icon, langs: ['sv', 'en', lang], words });
  };

  cat('es', 'es2-hem', 'Vardagsliv och hem', '🏡', `
    lägenhet = apartment/flat = piso/apartamento
    hyra = rent = alquiler/renta
    granne = neighbour = vecino
    balkong = balcony = balcón
    tak = roof/ceiling = techo
    vardagsrum = living room = salón/sala de estar
    tvättmaskin = washing machine = lavadora
    diskmaskin = dishwasher = lavavajillas
    ugn = oven = horno
    spis = stove/cooker = cocina/estufa
    handduk = towel = toalla
    tvål = soap = jabón
    dusch = shower = ducha
    tandborste = toothbrush = cepillo de dientes
    sängkläder = bed linen = sábanas
    filt = blanket = manta/cobija
    garderob = wardrobe = armario/clóset
    hylla = shelf = estantería/repisa
    låda = drawer = cajón
    gardin = curtain = cortina
    matta = rug/carpet = alfombra
    trädgård = garden = jardín
    ficka = pocket = bolsillo
    påse = bag = bolsa
    sopor = rubbish/garbage = basura
    dammsugare = vacuum cleaner = aspiradora
    elräkning = electricity bill = factura de la luz/recibo de la luz
    glödlampa = light bulb = bombilla/foco
    kyla = cold = frío`);

  cat('es', 'es2-mat', 'Mat och dryck', '🍽️', `
    tapas = tapas = tapas
    skinka = ham = jamón
    tortilla = Spanish omelette = tortilla de patatas/tortilla de papas
    musslor = mussels = mejillones
    bläckfisk = octopus = pulpo
    räkor = prawns/shrimp = gambas/camarones
    ansjovis = anchovy = anchoa
    oliver = olives = aceitunas
    vitlök = garlic = ajo
    lök = onion = cebolla
    morot = carrot = zanahoria
    gurka = cucumber = pepino
    sallad = lettuce/salad = lechuga/ensalada
    paprika = pepper = pimiento
    svamp = mushroom = champiñón/hongo
    spenat = spinach = espinaca
    jordgubbe = strawberry = fresa/frutilla
    päron = pear = pera
    druva = grape = uva
    citron = lemon = limón
    persika = peach = melocotón/durazno
    vattenmelon = watermelon = sandía
    jordnöt = peanut = cacahuete/maní
    vin = wine = vino
    öl = beer = cerveza
    nötkött = beef = ternera/carne de res
    fläsk = pork = cerdo
    olivolja = olive oil = aceite de oliva
    grädde = cream = nata/crema
    honung = honey = miel
    glass = ice cream = helado`);

  cat('es', 'es2-kropp', 'Kropp och hälsa', '🩺', `
    kropp = body = cuerpo
    axel = shoulder = hombro
    arm = arm = brazo
    armbåge = elbow = codo
    knä = knee = rodilla
    fot = foot = pie
    tå = toe = dedo del pie
    nacke = neck (back) = nuca
    hals = throat/neck = garganta/cuello
    ansikte = face = cara/rostro
    panna = forehead = frente
    kind = cheek = mejilla
    läpp = lip = labio
    tunga = tongue = lengua
    hud = skin = piel
    blod = blood = sangre
    ben (skelett) = bone = hueso
    lunga = lung = pulmón
    mage (organ) = stomach = estómago
    läkare = doctor = médico
    sjuksköterska = nurse = enfermera
    apotek = pharmacy = farmacia
    recept = prescription = receta
    feber = fever = fiebre
    förkylning = cold = resfriado/gripe
    hosta = cough = tos
    huvudvärk = headache = dolor de cabeza
    ont = pain/hurt = dolor
    sjukhus = hospital = hospital
    allergi = allergy = alergia`);

  cat('es', 'es2-resa', 'Resor och transport', '🚆', `
    tunnelbana = subway/metro = metro
    spårvagn = tram = tranvía
    taxi = taxi = taxi
    motorväg = motorway/highway = autopista
    körkort = driving licence = carnet de conducir/licencia de conducir
    bensin = petrol/gas = gasolina/nafta
    bensinstation = petrol station = gasolinera/estación de servicio
    parkering = parking = aparcamiento/estacionamiento
    trafikljus = traffic light = semáforo
    olycka = accident = accidente
    hastighet = speed = velocidad
    cykelväg = bike lane = carril bici/ciclovía
    färja = ferry = ferri/transbordador
    kryssning = cruise = crucero
    spår (tåg) = platform/track = andén/vía
    biljettkontroll = ticket inspection = control de billetes/control de boletos
    handbagage = hand luggage = equipaje de mano
    incheckning = check-in = facturación/registro
    utgång = exit = salida
    ingång = entrance = entrada
    pass (kontroll) = passport control = control de pasaportes
    visum = visa = visado/visa
    vandrarhem = hostel = albergue
    campingplats = campsite = camping
    tält = tent = tienda de campaña/carpa
    ryggsäck = backpack = mochila
    vägvisare = signpost = señal
    omväg = detour = desvío
    kollektivtrafik = public transport = transporte público
    körfält = lane = carril`);

  cat('es', 'es2-stad', 'Stad och samhälle', '🏙️', `
    centrum = centre = centro
    förort = suburb = barrio periférico/suburbio
    by = village = pueblo
    kvarter = block/neighbourhood = barrio/cuadra
    kyrka = church = iglesia
    slott = castle/palace = castillo/palacio
    museum = museum = museo
    teater = theatre = teatro
    bibliotek = library = biblioteca
    postkontor = post office = oficina de correos/correo
    polisstation = police station = comisaría/estación de policía
    brandkår = fire brigade = bomberos
    rådhus = town hall = ayuntamiento/municipalidad
    borgmästare = mayor = alcalde
    regering = government = gobierno
    val = election = elección
    lag = law = ley
    medborgare = citizen = ciudadano
    invånare = inhabitant = habitante
    land = country = país
    huvudstad = capital = capital
    granne (land) = neighbouring country = país vecino
    skatt = tax = impuesto
    fackförening = trade union = sindicato
    skräp = litter = basura
    park = park = parque
    fontän = fountain = fuente
    marknad = market = mercado
    kiosk = kiosk = quiosco/kiosco
    skyskrapa = skyscraper = rascacielos`);

  cat('es', 'es2-jobb', 'Arbete och ekonomi', '💼', `
    arbete = work/job = trabajo
    chef = boss/manager = jefe
    kollega = colleague = compañero de trabajo/colega
    anställd = employee = empleado
    lön = salary = sueldo/salario
    kontrakt = contract = contrato
    intervju = interview = entrevista
    ansökan = application = solicitud
    meritförteckning = CV/résumé = currículum
    erfarenhet = experience = experiencia
    möte = meeting = reunión
    kontor = office = oficina
    fabrik = factory = fábrica
    företag = company = empresa
    kund = customer = cliente
    försäljning = sales = ventas
    semester = holiday/vacation = vacaciones
    arbetslös = unemployed = desempleado/cesante
    pension = pension/retirement = jubilación
    bank = bank = banco
    konto = account = cuenta
    kreditkort = credit card = tarjeta de crédito
    kontanter = cash = efectivo
    pengar = money = dinero/plata
    lån = loan = préstamo
    sparande = savings = ahorros
    skuld = debt = deuda
    vinst = profit = beneficio/ganancia
    förlust = loss = pérdida
    rabatt = discount = descuento`);

  cat('es', 'es2-skola', 'Skola och studier', '🎓', `
    skola = school = escuela/colegio
    lärare = teacher = profesor/maestro
    elev = pupil = alumno
    student = student = estudiante
    klassrum = classroom = aula/salón de clases
    lektion = lesson = lección/clase
    läxa = homework = deberes/tarea
    skrivbok = notebook = cuaderno
    penna = pen = bolígrafo/lapicera
    blyertspenna = pencil = lápiz
    suddgummi = eraser = goma de borrar
    linjal = ruler = regla
    tavla = board = pizarra
    ämne = subject = asignatura/materia
    matematik = maths = matemáticas
    historia = history = historia
    fysik = physics = física
    kemi = chemistry = química
    gymnastik = PE/gym = educación física
    rast = break = recreo
    examen = degree/exam = título/examen
    stipendium = scholarship = beca
    föreläsning = lecture = conferencia/clase magistral
    uppsats = essay = redacción/ensayo
    ordbok = dictionary = diccionario
    fel = mistake = error
    rätt = correct/right = correcto
    betyg (skola) = grade = nota/calificación
    lära sig = to learn = aprender
    öva = to practise = practicar`);

  cat('es', 'es2-natur', 'Natur och väder', '🌦️', `
    väder = weather = tiempo/clima
    temperatur = temperature = temperatura
    molnig = cloudy = nublado
    solig = sunny = soleado
    regnig = rainy = lluvioso
    åska = thunder = trueno
    blixt = lightning = rayo/relámpago
    storm = storm = tormenta
    dimma = fog = niebla
    frost = frost = helada
    is = ice = hielo
    översvämning = flood = inundación
    torka = drought = sequía
    jordbävning = earthquake = terremoto
    vulkan = volcano = volcán
    ö = island = isla
    kust = coast = costa
    klippa = cliff/rock = acantilado/roca
    dal = valley = valle
    öken = desert = desierto
    skogsbrand = forest fire = incendio forestal
    äng = meadow = prado
    djur = animal = animal
    ekorre = squirrel = ardilla
    hjort = deer = ciervo
    örn = eagle = águila
    fjäril = butterfly = mariposa
    bi = bee = abeja
    miljö = environment = medio ambiente
    återvinning = recycling = reciclaje`);

  cat('es', 'es2-kanslor', 'Känslor och personlighet', '😊', `
    känsla = feeling = sentimiento
    lycklig = happy = feliz
    arg (känsla) = angry = enfadado/enojado
    rädd = afraid = asustado/miedoso
    orolig = worried = preocupado
    förvånad = surprised = sorprendido
    besviken = disappointed = decepcionado
    generad = embarrassed = avergonzado
    ensam = lonely = solitario/solo
    uttråkad = bored = aburrido
    spänd = excited/tense = emocionado/tenso
    avslappnad = relaxed = relajado
    sympatisk = nice/likeable = simpático
    sällskaplig = sociable = sociable
    blyg (person) = shy = tímido
    självsäker = confident = seguro de sí mismo
    ödmjuk = humble = humilde
    nyfiken = curious = curioso
    gråta = to cry = llorar
    skratta = to laugh = reír
    skrika = to shout = gritar
    leende = smile = sonrisa
    hopp = hope = esperanza
    vänskap = friendship = amistad
    humör = mood = humor/ánimo
    förtroende = trust = confianza
    svartsjuka = jealousy = celos
    skam = shame = vergüenza
    stolthet = pride = orgullo`);

  cat('es', 'es2-verb', 'Vanliga verb', '🏃', `
    vara (egenskap) = to be (permanent) = ser
    vara (läge) = to be (state/place) = estar
    ha = to have = tener
    göra = to do/make = hacer
    säga = to say = decir
    gå (ut) = to go out = salir
    veta = to know (fact) = saber
    känna = to know (person) = conocer
    kunna = to be able to = poder
    vilja = to want = querer
    älska = to love = amar
    se ut = to look like = parecer
    tro = to believe = creer
    tänka = to think = pensar
    föredra = to prefer = preferir
    förstå (inte) = to not understand = no entender
    vakna = to wake up = despertarse
    stiga upp = to get up = levantarse
    duscha sig = to take a shower = ducharse
    klä på sig = to get dressed = vestirse
    sätta sig = to sit down = sentarse
    lägga sig = to lie down = acostarse
    heta = to be called = llamarse
    känna sig = to feel = sentirse
    skynda sig = to hurry = darse prisa/apurarse
    ta = to take = tomar/coger
    lämna = to leave = dejar
    följa = to follow = seguir
    visa = to show = mostrar/enseñar
    betala = to pay = pagar
    ringa = to call = llamar
    bära = to carry/wear = llevar
    föra med sig = to bring = traer
    sätta = to put = poner
    komma (hit) = to come = venir
    gilla = to like = gustar`);

  cat('es', 'es2-adj', 'Vanliga adjektiv', '🎨', `
    ny (sak) = brand new = nuevo
    lätt = easy/light = fácil/ligero
    tung = heavy = pesado
    kort (längd) = short = corto
    bred = wide = ancho
    smal = narrow = estrecho
    djup = deep = profundo
    hög = high/tall = alto
    låg = low = bajo
    tjock = thick/fat = grueso/gordo
    tunn = thin = delgado/fino
    mjuk = soft = suave/blando
    hård = hard = duro
    våt = wet = mojado
    torr = dry = seco
    ren (tvättad) = clean = limpio
    full = full = lleno
    tyst = quiet = silencioso/callado
    högljudd = loud = ruidoso
    ljus = bright/light = claro/luminoso
    mörk = dark = oscuro
    rätt (riktig) = correct = correcto
    viktig = important = importante
    möjlig = possible = posible
    omöjlig = impossible = imposible
    farlig = dangerous = peligroso
    säker = safe = seguro
    berömd = famous = famoso
    underbar = wonderful = maravilloso
    konstig = strange = raro/extraño
    intressant = interesting = interesante
    nödvändig = necessary = necesario`);

  cat('es', 'es2-tid', 'Tid och datum', '🕐', `
    tid = time = tiempo
    gång = time (occasion) = vez
    timme = hour = hora
    minut = minute = minuto
    sekund = second = segundo
    kvart = quarter = cuarto
    halv = half = media
    middag (tid) = noon = mediodía
    midnatt = midnight = medianoche
    morgon = morning = mañana
    eftermiddag = afternoon = tarde
    natt = night = noche
    dag = day = día
    månad = month = mes
    år = year = año
    århundrade = century = siglo
    helg = weekend = fin de semana
    födelsedag = birthday = cumpleaños
    datum = date = fecha
    kalender = calendar = calendario
    klocka = clock/watch = reloj
    förr = formerly = antes
    nyligen = recently = recientemente
    förra veckan = last week = la semana pasada
    nästa månad = next month = el mes que viene/el próximo mes
    just nu = right now = ahora mismo
    varje dag = every day = todos los días
    i förrgår = the day before yesterday = anteayer/antier
    i övermorgon = the day after tomorrow = pasado mañana`);

  cat('es', 'es2-fritid', 'Fritid och sport', '⚽', `
    fritid = free time = tiempo libre
    hobby = hobby = afición/pasatiempo
    fotboll = football/soccer = fútbol
    basket = basketball = baloncesto/básquetbol
    tennis = tennis = tenis
    simning = swimming = natación
    simma = to swim = nadar
    löpning = running = carrera
    cykla = to cycle = montar en bici/andar en bicicleta
    vandra = to hike = hacer senderismo/caminar
    åka skidor = to ski = esquiar
    segla = to sail = navegar
    fiska = to fish = pescar
    dansa = to dance = bailar
    sjunga = to sing = cantar
    måla = to paint = pintar
    rita = to draw = dibujar
    laga = to cook = cocinar
    trädgårdsarbete = gardening = jardinería
    lag (sport) = team = equipo
    match = match = partido
    mål = goal = gol
    domare = referee = árbitro
    spelare = player = jugador
    tränare = coach = entrenador
    boll = ball = pelota/balón
    vinna = to win = ganar
    förlora = to lose = perder
    gympa = to work out = hacer ejercicio
    brädspel = board game = juego de mesa`);

  cat('es', 'es2-teknik', 'Teknik och internet', '💻', `
    dator = computer = ordenador/computadora
    bärbar dator = laptop = portátil/laptop
    mobiltelefon = mobile phone = móvil/celular
    skärm = screen = pantalla
    tangentbord = keyboard = teclado
    mus (dator) = mouse = ratón/mouse
    laddare = charger = cargador
    batteri = battery = batería
    internet = internet = internet
    wifi = wifi = wifi
    lösenord = password = contraseña
    e-post = email = correo electrónico
    meddelande = message = mensaje
    bilaga = attachment = archivo adjunto
    app = app = aplicación
    webbsida = website = página web
    sökmotor = search engine = buscador
    ladda ner = to download = descargar
    ladda upp = to upload = subir
    klicka = to click = hacer clic
    spara = to save = guardar
    radera = to delete = borrar
    skicka = to send = enviar
    ta emot = to receive = recibir
    skriva ut = to print = imprimir
    skrivare = printer = impresora
    kamera = camera = cámara
    videosamtal = video call = videollamada
    sociala medier = social media = redes sociales
    konstgjord intelligens = artificial intelligence = inteligencia artificial`);

  cat('es', 'es2-kultur', 'Kultur och fiesta', '💃', `
    fest = party = fiesta
    firande = celebration = celebración
    högtid = holiday/festival = festividad
    jul = Christmas = Navidad
    nyår = New Year = Año Nuevo
    påsk = Easter = Semana Santa/Pascua
    de tre vise männen = Three Kings = Reyes Magos
    gåva = gift = regalo
    flamenco = flamenco = flamenco
    tjurfäktning = bullfighting = corrida de toros
    siesta = siesta = siesta
    gitarr = guitar = guitarra
    sång = song = canción
    konsert = concert = concierto
    festival = festival = festival
    karneval = carnival = carnaval
    procession = procession = procesión
    fyrverkeri = fireworks = fuegos artificiales
    maskerad = costume party = fiesta de disfraces
    kostym = costume = disfraz
    tradition = tradition = tradición
    sed = custom = costumbre
    konstnär = artist = artista
    målning = painting = pintura
    skulptur = sculpture = escultura
    författare = writer = escritor
    dikt = poem = poema
    film = film = película
    bio = cinema = cine
    serie = TV series = serie`);

  cat('es', 'es2-fraser', 'Uttryck och fraser', '💬', `
    vad synd = what a pity = qué pena/qué lástima
    ingen fara = no worries = no pasa nada
    det spelar ingen roll = it doesn't matter = no importa
    jag håller med = I agree = estoy de acuerdo
    jag vet inte = I don't know = no lo sé
    jag förstår inte = I don't understand = no entiendo
    kan du upprepa = can you repeat = ¿puede repetir?/¿puedes repetir?
    hur säger man = how do you say = ¿cómo se dice?
    vad betyder det = what does it mean = ¿qué significa?
    talar du engelska = do you speak English = ¿hablas inglés?
    jag heter = my name is = me llamo
    trevligt att träffas (hälsning) = nice to meet you = encantado/mucho gusto
    ha det så bra = take care = que te vaya bien
    vi ses = see you = hasta luego/nos vemos
    vi ses snart = see you soon = hasta pronto
    lycka till = good luck = buena suerte
    grattis = congratulations = felicidades/enhorabuena
    skål = cheers = salud
    smaklig måltid = enjoy your meal = buen provecho
    god jul = merry Christmas = feliz Navidad
    gott nytt år = happy New Year = feliz año nuevo
    sov gott = sleep well = que duermas bien
    god natt (sov gott) = good night = buenas noches
    bra jobbat = well done = buen trabajo
    jag har ont i huvudet = I have a headache = me duele la cabeza
    jag är hungrig = I am hungry = tengo hambre
    jag är törstig = I am thirsty = tengo sed
    det är bråttom = it is urgent = tengo prisa
    inget problem = no problem = ningún problema/no hay problema
    det beror på = it depends = depende
    precis = exactly = exacto
    jag har kul = I'm having fun = me lo paso bien/me divierto`);
})();
