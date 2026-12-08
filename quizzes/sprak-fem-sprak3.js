// Fem språk i taget, del 3: material och naturvetenskap, släkt och grannar, behållare. Samma format som sprak-fem-sprak.js.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const key = s => String(s).toLowerCase().trim();
  const have = new Set(sprak.categories.flatMap(c => c.words.flatMap(w => String(w.sv).split('/').map(key))));
  const cat = (id, name, icon, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const words = rows.trim().split('\n').map(r => { const [sv, en, fr, it, nl, pl, ru] = r.split('=').map(s => s.trim()); return { sv, en, fr, it, nl, pl, ru }; })
      .filter(w => w.sv && w.en && w.fr && w.it && w.nl && w.pl && w.ru)
      .filter(w => { const k = w.sv.split('/').map(key); if (k.some(x => have.has(x))) return false; k.forEach(x => have.add(x)); return true; });
    if (words.length >= 5) sprak.categories.push({ id, name, icon, langs: ['sv', 'en', 'fr', 'it', 'nl', 'pl', 'ru'], words });
  };

  cat('fl5-material', 'Material och naturvetenskap (fem språk)', '🔬', `
    atom = atom = atome = atomo = atoom = atom = атом
    energi = energy = énergie = energia = energie = energia = энергия
    magnet = magnet = aimant = magnete = magneet = magnes = магнит
    syre = oxygen = oxygène = ossigeno = zuurstof = tlen = кислород
    järn = iron = fer = ferro = ijzer = żelazo = железо
    guld = gold = or = oro = goud = złoto = золото
    silver = silver = argent = argento = zilver = srebro = серебро
    koppar = copper = cuivre = rame = koper = miedź = медь
    trä = wood = bois = legno = hout = drewno = дерево
    glas = glass = verre = vetro = glas = szkło = стекло
    plast = plastic = plastique = plastica = plastic = plastik = пластик
    läder = leather = cuir = pelle = leer = skóra = кожа
    ull = wool = laine = lana = wol = wełna = шерсть
    bomull = cotton = coton = cotone = katoen = bawełna = хлопок
    silke = silk = soie = seta = zijde = jedwab = шёлк
    tyg = fabric = tissu = tessuto = stof = tkanina = ткань
    sten = stone = pierre = pietra = steen = kamień = камень
    lera = clay = argile = argilla = klei = glina = глина
    betong = concrete = béton = cemento = beton = beton = бетон
    tegel = brick = brique = mattone = baksteen = cegła = кирпич
    metall = metal = métal = metallo = metaal = metal = металл
    experiment = experiment = expérience = esperimento = experiment = eksperyment = эксперимент
    forskare = scientist = scientifique = scienziato = wetenschapper = naukowiec = учёный
    mikroskop = microscope = microscope = microscopio = microscoop = mikroskop = микроскоп
    tyngdkraft = gravity = gravité = gravità = zwaartekracht = grawitacja = гравитация`);

  cat('fl5-slakt', 'Släkt, grannar och förpackningar (fem språk)', '👨‍👩‍👧', `
    svärson = son-in-law = gendre = genero = schoonzoon = zięć = зять
    svärdotter = daughter-in-law = belle-fille = nuora = schoondochter = synowa = невестка
    kusin = cousin = cousin = cugino = neef = kuzyn = двоюродный брат
    brorson = nephew = neveu = nipote = neef = bratanek = племянник
    systerdotter = niece = nièce = nipote = nicht = siostrzenica = племянница
    styvfar = stepfather = beau-père = patrigno = stiefvader = ojczym = отчим
    fadder = godparent = parrain = padrino = peetoom = ojciec chrzestny = крёстный
    tvillingar = twins = jumeaux = gemelli = tweeling = bliźnięta = близнецы
    släkt = relatives = parenté = parenti = familie = krewni = родня
    granne = neighbour = voisin = vicino = buurman = sąsiad = сосед
    burk = jar = bocal = barattolo = pot = słoik = банка
    låda = box = boîte = scatola = doos = pudełko = коробка
    kartong = cardboard = carton = cartone = karton = karton = картон
    kruka = flowerpot = pot = vaso = bloempot = doniczka = горшок
    säck = sack = sac = sacco = zak = worek = мешок
    tunna = barrel = tonneau = botte = ton = beczka = бочка
    korg = basket = panier = cesto = mand = kosz = корзина
    kasse = carrier bag = sac = sacchetto = draagtas = torba = пакет
    tub = tube = tube = tubo = tube = tubka = тюбик
    burköppnare = can opener = ouvre-boîte = apriscatole = blikopener = otwieracz do puszek = консервный нож
    korkskruv = corkscrew = tire-bouchon = cavatappi = kurkentrekker = korkociąg = штопор
    glasburk = glass jar = bocal en verre = barattolo di vetro = glazen pot = szklany słoik = стеклянная банка`);
})();
