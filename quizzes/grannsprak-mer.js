// Fler ord i Grannspråk – bara ord som skiljer sig från svenskan. Format per rad: svenska = danska = norska.
// æ och ø får automatiskt ä och ö som godkända alternativ.
(() => {
  const g = (window.TRACKS || []).find(t => t.id === 'grannsprak'); if (!g) return;
  const alt = s => [...new Set(s.split('/').map(x => x.trim()).flatMap(x => [x, x.replace(/æ/g, 'ä').replace(/ø/g, 'ö').replace(/Æ/g, 'Ä').replace(/Ø/g, 'Ö')]))].join('/');
  const rows = txt => txt.trim().split('\n').map(r => { const [sv, da, nb] = r.split('=').map(s => s.trim()); return { sv, da: alt(da), nb: alt(nb) }; });
  const cat = (id, name, icon, txt) => g.categories.push({ id, name, icon, words: rows(txt) });
  cat('verb', 'Verb som skiljer sig', '🏃', `
    tycka om = kunne lide/synes om = like
    använda = bruge = bruke
    behöva = have brug for/behøve = trenge
    fråga = spørge = spørre
    sluta = holde op/stoppe = slutte
    börja = begynde = begynne
    hända = ske = skje
    försöka = prøve = prøve
    träffa = møde = møte
    hoppas = håbe = håpe
    tänka = tænke = tenke
    leta = lede = lete
    gråta = græde = gråte
    kasta = smide/kaste = kaste
    glömma = glemme = glemme
    stanna = blive/stoppe = bli/stoppe
    springa = løbe = løpe
    hämta = hente = hente`);
  cat('adj', 'Adjektiv och småord', '✨', `
    vacker = smuk = vakker/pen
    ful = grim = stygg
    lat = doven = lat
    trött = træt = trøtt/sliten
    hungrig = sulten = sulten
    arg = vred/sur = sint
    tråkig = kedelig = kjedelig
    snabb = hurtig = rask
    lätt = nem/let = lett/enkel
    viktig = vigtig = viktig
    ganska = ret/temmelig = ganske
    aldrig = aldrig = aldri
    ibland = nogle gange/af og til = noen ganger/av og til
    nu = nu = nå
    inte = ikke = ikke
    något = noget = noe
    hur = hvordan = hvordan
    varför = hvorfor = hvorfor
    mysig = hyggelig = koselig`);
  cat('hem2', 'Hemma och mat', '🏠', `
    golv = gulv = gulv
    soffa = sofa = sofa
    kylskåp = køleskab = kjøleskap
    dammsugare = støvsuger = støvsuger
    glasögon = briller = briller
    nyckel = nøgle = nøkkel
    sked = ske = skje
    potatis = kartoffel = potet
    morot = gulerod = gulrot
    jordgubbe = jordbær = jordbær
    korv = pølse = pølse
    ägg = æg = egg
    kyckling = kylling = kylling
    gurka = agurk = agurk
    lök = løg = løk
    godis = slik = godteri/snop
    frukt = frugt = frukt
    smörgås = mad/smørrebrød = brødskive/smørbrød`);
  cat('ute', 'Ute och i staden', '🏙️', `
    cykel = cykel = sykkel
    tåg = tog = tog
    flygplan = fly/flyvemaskine = fly
    flygplats = lufthavn = flyplass
    affär = butik = butikk
    polis = politi = politi
    trafikljus = lyskryds = lyskryss
    trottoar = fortov = fortau
    hörn = hjørne = hjørne
    torg = torv = torg
    väg = vej = vei
    skog = skov = skog
    berg = bjerg = fjell
    sjö = sø = innsjø/vann`);
  cat('kropp', 'Kropp och hälsa', '🩺', `
    huvud = hoved = hode
    ansikte = ansigt = ansikt
    näsa = næse = nese
    mun = mund = munn
    öra = øre = øre
    mage = mave = mage
    ben = ben = bein
    fot = fod = fot
    tand = tand = tann
    läkare = læge = lege
    sjuk = syg = syk
    huvudvärk = hovedpine = hodepine
    förkyld = forkølet = forkjølet`);
  cat('tal', 'Siffror och tid – här skiljer danskan sig mest', '🔢', `
    sju = syv = sju/syv
    tjugo = tyve = tjue
    trettio = tredive = tretti
    fyrtio = fyrre = førti
    femtio = halvtreds = femti
    sextio = tres = seksti
    sjuttio = halvfjerds = sytti
    åttio = firs = åtti
    nittio = halvfems = nitti
    kväll = aften = kveld
    timme = time = time
    lördag = lørdag = lørdag
    söndag = søndag = søndag`);
  // Fler falska vänner i den befintliga kategorin
  const f = g.categories.find(c => c.id === 'falska');
  if (f) f.words.push(...rows(`
    hövlig/artig = høflig = høflig
    tak = tag = tak
    snygg = flot/lækker = pen/kjekk`));
})();
