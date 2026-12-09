// Två nya Språk-kategorier: Latin (ord du har nytta av) och Vetenskapsgrekiska (rötter och prefix), 100 ord var.
// Format per rad: svenska = engelska = latin/grekiska | exempel (3–5 ord/begrepp där ordet ingår, visas som "Används i:" i ⓘ-rutan).
// "/" = flera godkända svar, det första visas. Grekiska translittererat med latinska bokstäver; latin utan makroner.
// Måste laddas efter alla andra språkfiler. Kategorierna har langs ['sv','en','la'] resp. ['sv','en','grc'].
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  // frys: alla äldre kategorier utan egen langs har de språk som finns just nu
  const old = Object.keys(sprak.languages);
  sprak.categories.forEach(c => { if (!c.langs) c.langs = old.slice(); });
  sprak.languages.la = 'Latin'; sprak.languages.grc = 'Vetenskapsgrekiska';

  const cat = (id, name, icon, lang, rows) => {
    if (sprak.categories.some(c => c.id === id)) return;
    const seen = new Set();
    const words = rows.trim().split('\n').map(r => {
      const [main, ex] = r.split('|').map(s => s.trim());
      const [sv, en, x] = main.split('=').map(s => s.trim());
      const w = { sv, en, [lang]: x }; if (ex) w.ex = ex; return w;
    }).filter(w => { const k = w.sv.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
    sprak.categories.push({ id, name, icon, langs: ['sv', 'en', lang], words });
  };

  cat('latin', 'Latin – ord du har nytta av', '🏛️', 'la', `
    i praktiken/faktiskt = in practice/in fact = de facto | de facto-ledare, de facto-standard, juridik, statsvetenskap
    enligt lag/rättsligen = by law/legally = de jure | de jure-ägare, folkrätt, statsrätt, juridik
    oavlönat för det allmänna bästa = for the public good/unpaid = pro bono | pro bono-uppdrag, advokatbyrå, ideellt arbete, juridik
    du skall ha kroppen/skydd mot godtycklig fängslan = you shall have the body/protection against unlawful detention = habeas corpus | habeas corpus, mänskliga rättigheter, rättsstat, USA:s konstitution
    i god tro = in good faith = bona fide | bona fide-köpare, avtalsrätt, köprätt, bona fide-erbjudande
    i tvivelsfall till den anklagades fördel = when in doubt, in favor of the accused = in dubio pro reo | rättegång, bevisbörda, straffrätt, oskuldspresumtion
    för detta ändamål/tillfällig = for this purpose/special = ad hoc | ad hoc-grupp, ad hoc-nätverk, ad hoc-lösning, projektarbete
    i sig/som sådan = in itself/by itself = per se | per se-regel, filosofi, juridik, vetenskap
    genom själva faktumet = by that very fact = ipso facto | ipso facto-effekt, juridik, filosofi, logik
    rådande läge = the existing state of affairs = status quo | bevara status quo, politik, diplomati, juridik
    en tjänst mot en tjänst = something for something = quid pro quo | quid pro quo-avtal, politik, juridik, förhandling
    skyldigt uppsåt = guilty mind = mens rea | mens rea, straffrätt, uppsåt, rättegång
    den brottsliga handlingen = guilty act = actus reus | actus reus, straffrätt, brottsrekvisit, rättegång
    i frånvaro = in absence = in absentia | dömd in absentia, rättegång, internationell rätt, domstol
    på grund av sitt ämbete = by virtue of office = ex officio | ex officio-ledamot, styrelse, förvaltning, juridik
    utanför sina befogenheter = beyond one's powers = ultra vires | ultra vires, bolagsrätt, förvaltningsrätt, EU-rätt
    under rättslig prövning = under judicial consideration = sub judice | sub judice, domstol, medier, juridik
    för formens skull = for the sake of form = pro forma | pro forma-faktura, bokföring, avtal, redovisning
    på nytt/från början = anew = de novo | de novo-prövning, genetik, juridik, forskning
    före erfarenheten/av ren logik = from the earlier = a priori | a priori-kunskap, filosofi, statistik, logik
    efter erfarenheten/i efterhand = from the later = a posteriori | a posteriori-kunskap, filosofi, statistik, vetenskapsteori
    icke önskvärd person = unwelcome person = persona non grata | persona non grata, diplomati, utvisning, politik
    vid första anblicken = at first sight = prima facie | prima facie-bevis, juridik, filosofi, bevisning
    i proportion/proportionellt = in proportion = pro rata | pro rata-fördelning, försäkring, ekonomi, ränta
    hjärta = heart = cor | koronar, kordial, concord, kurage, kardiologi
    lunga = lung = pulmo | pulmonell, pulmonologi, pulmonary, lungemboli
    ben/skelett = bone = os | ossifikation, osseös, os sacrum, osteologi
    huvud = head = caput | kapital, kapten, kapitel, dekapitera, capo
    hand = hand = manus | manuell, manuskript, manikyr, manipulera, manövrera
    fot = foot = pes | pedal, pedikyr, pedestrian, centipede, kvadruped
    ven/åder = vein = vena | venös, intravenös, venkateter, vena cava
    blod = blood = sanguis | sangvinisk, sanguine, sangria, konsanguinitet
    buk/mage = belly = venter | ventrikel, ventral, ventrilokvism, ventilera
    öga = eye = oculus | okulär, binokulär, monokel, okulist, okulera
    tand = tooth = dens | dental, dentist, dentin, indentation, tandläkare
    tunga/språk = tongue/language = lingua | lingvistik, bilingual, lingual, lingvist, lingua franca
    muskel = muscle = musculus | muskulär, muskel, musculus biceps, muskulatur
    vatten = water = aqua | akvarium, akvedukt, akvarell, aquatic, aqualung
    jord/land = earth/land = terra | terrass, territorium, terrier, mediterran, terrarium
    ljus = light = lux | lux, luminös, elucidera, lucid, lucifer
    liv = life = vita | vital, vitamin, curriculum vitae, vitalitet, joie de vivre
    människa = human/man = homo | Homo sapiens, homicid, homo erectus, human, hominid
    djur = animal = animal | animalisk, animation, animalie, Animalia, animera
    växt = plant = planta | planta, plantage, planetera, implantat, transplantation
    träd = tree = arbor | arboretum, arborist, arbor day, arboristik
    fågel = bird = avis | aviatik, aviator, aviär, avifauna, aviary
    fisk = fish = piscis | Pisces, piscivor, piscina, piscicid
    och så vidare = and so on = et cetera | etc., dagligt tal, uppsatser, listor
    till exempel = for example = exempli gratia | t.ex., e.g., uppsatser, vetenskaplig text
    det vill säga = that is = id est | dvs, i.e., vetenskaplig text, förklaringar
    ungefär = approximately/about = circa | ca, c., historia, datering, matematik
    mot = against/versus = versus | vs, v., sport, rättegång, mål
    per person = per head = per capita | BNP per capita, ekonomi, statistik, befolkning
    lärosäte/ens gamla skola = nourishing mother/old school = alma mater | alma mater, universitet, alumn, skola
    meritförteckning = course of life/résumé = curriculum vitae | CV, arbetsansökan, curriculum, kursplan
    före middagen = before noon = ante meridiem | a.m., klockslag, engelska, tidsangivelser
    efter middagen = after noon = post meridiem | p.m., klockslag, engelska, tidsangivelser
    på samma ställe = in the same place = ibidem | ibid., källhänvisning, fotnot, uppsats
    och andra = and others = et alii | et al., källhänvisning, forskningsartikel, referenser
    observera = note well = nota bene | NB, anteckningar, brev, instruktioner
    efterskrift = after-writing = post scriptum | PS, brev, e-post, vykort
    så (ordagrant citerat) = thus = sic | [sic], citat, journalistik, uppsats
    alltså/följaktligen = therefore = ergo | ergo, logik, filosofi, argumentation
    tvärtom/omvänt = the other way round = vice versa | vice versa, matematik, vardagsspråk, logik
    bland annat = among other things = inter alia | inter alia, juridik, rapporter, vetenskap
    på platsen/på sin plats = in place = in situ | in situ, arkeologi, medicin, geologi, cancer in situ
    i provrör/i glas = in glass = in vitro | in vitro-fertilisering, IVF, biologi, laboratorium
    i levande organism = in the living = in vivo | in vivo-studier, medicin, biologi, läkemedelsforskning
    i Herrens år = in the year of the Lord = anno Domini | AD, e.Kr., historia, tideräkning
    mot personen/personangrepp = against the person = ad hominem | ad hominem-argument, debatt, logik, retorik
    tillvägagångssätt = way of operating = modus operandi | modus operandi, polisarbete, deckare, juridik
    mästerverk = great work = magnum opus | magnum opus, konst, litteratur, musik
    se/syna = I see = video/videre | video, visuell, visum, evidens, television
    skriva = I write = scribo/scribere | skript, manuskript, beskriva, recept, skribent
    säga = I say = dico/dicere | diktera, dikt, predikat, verdikt, dictionary
    tillverka/göra = I make/do = facio/facere | fabrik, faktor, effekt, fakta, perfekt
    skicka = I send = mitto/mittere | missil, mission, transmission, kommitté, emission
    bära = I carry = porto/portare | transport, import, export, portabel, rapport
    ta/fånga = I take/seize = capio/capere | kapacitet, koncept, perception, kapabel, anticipera
    leda = I lead = duco/ducere | producera, reducera, educera, introducera, konduktör
    handla/driva = I act/drive = ago/agere | agent, aktion, aktiv, agenda, reagera
    betrakta = I look at = specio/specere | inspektera, perspektiv, spektakel, respekt, spekulera
    sträcka/sträva = I stretch = tendo/tendere | tendens, tension, extensiv, attention, intention
    lägga/placera = I place = pono/ponere | position, komponent, deponera, exponera, opponent
    stå = I stand = sto/stare | stabil, station, status, konstant, statistik
    komma = I come = venio/venire | event, intervention, konvent, avenue, prevention
    springa = I run = curro/currere | kurs, kurir, aktuell, occur, curriculum
    gå/vika undan = I go/yield = cedo/cedere | process, procedur, succé, koncession, precedent
    andas = I breathe = spiro/spirare | respiration, inspiration, konspirera, expirera, transpirera
    höra = I hear = audio/audire | audio, auditorium, audition, audiens, audiobok
    känna = I feel = sentio/sentire | sensor, sentiment, sensation, sensitiv, konsensus
    röra = I move = moveo/movere | motor, motion, mobil, emotion, promotion
    styra = I rule = rego/regere | regel, regim, regent, korrekt, direktör
    läsa/samla = I read/gather = lego/legere | lektion, legend, intelligent, kollega, selektion
    bryta = I break = rumpo/rumpere | ruptur, bankrutt, erupt, korrupt, avbryta
    en/ett = one = unus | unik, union, uniform, universum, enhet
    två = two = duo | duett, duell, duplicera, dubbel, duo
    tre = three = tres | trio, trianguera, tre, trefald, tripod
    alla/varje = all/every = omnis | omnibus, omnivor, omnipotent, buss, allvetande
    ingenting = nothing = nihil | nihilism, annihilera, nihilist, filosofi
  `);

  cat('grekiska', 'Vetenskapsgrekiska – rötter och prefix', '🔬', 'grc', `
    vatten = water = hydor/hydro- | hydrologi, dehydrering, hydrant, hydrogen, hydraulik
    liv = life = bios/bio- | biologi, biografi, antibiotika, biotop, symbios
    jord = earth = ge/geo- | geologi, geografi, geometri, geotermisk, geocentrisk
    mått = measure = metron/metr- | meter, termometer, geometri, symmetri, diameter
    betrakta/granska = to look at/to examine = skopein/-skop | mikroskop, teleskop, stetoskop, periskop, horoskop
    cirkel/hjul = circle/wheel = kyklos/cykl- | cykel, cyklon, cyklop, encyklopedi, recycle
    rörelse = movement = kinesis/kin- | kinetik, kinematik, kinesiologi, telekinesi, kinetisk energi
    kraft = force/strength = dynamis/dyna- | dynamit, dynamik, dynamo, aerodynamik, dynasti
    värme = heat = thermos/termo- | termometer, termos, termostat, termodynamik, isoterm
    sol = sun = helios/helio- | heliocentrisk, helium, heliograf, perihelion, solenergi
    måne = moon = selene/seleno- | selen, selenologi, selenografi, Selene, månforskning
    stjärna = star = astron/astro- | astronomi, astrologi, astronaut, asteroid, astrofysik
    odelbar/atom = indivisible/atom = atomos/atom- | atom, atomkraft, atomvikt, atomnummer, atombomb
    luft = air = aer/aero- | aerodynamik, aerobics, aerosol, aeroplan, aerob
    sten = stone = lithos/lito- | litosfär, monolit, litografi, neolitisk, paleolitikum
    ljus = light = phos/foto- | fotografi, fotosyntes, foton, fosfor, fotokemi
    färg = color = chroma/kromo- | kromosom, monokrom, kromatisk, polykrom, krom
    form = form/shape = morphe/morf- | morfologi, metamorfos, amorf, polymorf, antropomorf
    liten = small = mikros/mikro- | mikroskop, mikrobiologi, mikrofon, mikrochip, mikrob
    stor = large/great = megas/mega- | megafon, megabyte, megalit, megaton, megalomani
    tid = time = chronos/kron- | kronologi, kronisk, synkron, kronometer, anakronism
    växt = plant = phyton/fyto- | fytoplankton, epifyt, fytologi, neofyt, fytofag
    djur = animal = zoon/zoo- | zoologi, zoo, protozoer, zodiak, zooplankton
    forntida/gammal = ancient/old = palaios/paleo- | paleontologi, paleolitikum, paleozoikum, paleografi, paleoklimat
    ny = new = neos/neo- | neolitikum, neon, neonatal, neologism, neoklassicism
    över/överdrivet = over/excessive = hyper-/hyper | hypertoni, hyperaktiv, hyperlänk, hypermarknad, hyperinflation
    under/för lite = under/too little = hypo-/hypo | hypotermi, hypotes, hypoglykemi, hypodermisk, hypokondri
    många = many = poly-/poly | polygon, polyeder, polyglott, polyester, polynom
    en/ensam = one/single = mono-/mono | monolog, monopol, monoton, monokultur, monogami
    själv = self = auto-/auto | automat, autograf, autonomi, automatisk, autopilot
    mot = against = anti-/anti | antibiotika, antikropp, antiseptisk, antipati, antagonist
    efter/bortom = after/beyond = meta-/meta | metafysik, metafor, metabolism, metamorfos, metadata
    bredvid = beside/alongside = para-/para | parallell, paradox, paragraf, parasit, paramedicin
    runt omkring = around = peri-/peri | perimeter, periskop, periferi, perihelion, peritonit
    tillsammans = together = syn-/syn/sym- | synkron, syntes, symfoni, symbios, symmetri
    på avstånd/fjärran = at a distance/far = tele-/tele | telefon, television, teleskop, telepati, telegraf
    upp/tillbaka/om igen = up/back/again = ana-/ana | analys, analog, anatomi, anakronism, anabola steroider
    genom/isär = through/apart = dia-/dia | diagnos, diagram, dialog, diameter, dialys
    inuti = within = endo-/endo | endokrin, endoskopi, endogen, endoterm, endoskelett
    utanför = outside = exo-/exo | exotisk, exoterm, exoskelett, exosfär, exoplanet
    utanpå/yttre = outer/external = ekto-/ekto/ecto- | ektoderm, ektoparasit, ektoplasma, ektopisk, ektotermisk
    lidande/sjukdom = suffering/disease = pathos/-pati | patologi, empati, antipati, psykopat, homeopati
    rädsla = fear = phobos/-fobi | klaustrofobi, hydrofobi, xenofobi, arachnofobi, fobi
    hud = skin = derma/dermato- | dermatolog, epidermis, hypodermisk, taxidermi, pachyderm
    hjärta = heart = kardia/kardio- | kardiolog, kardiogram, takykardi, perikardium, kardiovaskulär
    nerv = nerve = neuron/neuro- | neurologi, neuron, neurokirurgi, neurotisk, neurovetenskap
    själ/sinne = soul/mind = psyche/psyko- | psykologi, psykiatri, psykos, psykosomatisk, psykofarmaka
    blod = blood = haima/hemo- | hemoglobin, hemofili, anemi, hematom, hemorragi
    cell = cell = kytos/cyto- | cytologi, cytoplasma, leukocyt, erytrocyt, cytostatika
    inflammation = inflammation = itis/-it/-itis | appendicit, bronkit, artrit, tonsillit, hepatit
    bortskärning = surgical removal = ektome/-ektomi | appendektomi, tonsillektomi, mastektomi, hysterektomi, vasektomi
    snitt = cut/incision = tome/-tomi | anatomi, tomografi, lobotomi, atom, epitom
    ben/skelett = bone = osteon/osteo- | osteoporos, osteopat, osteologi, osteit, ortopedi
    led = joint = arthron/artro- | artrit, artros, artroskopi, artropoder, artikulera
    mage = stomach = gaster/gastro- | gastrit, gastroskopi, gastronomi, gastropod, gastrointestinal
    lever = liver = hepar/hepato- | hepatit, hepatolog, leversjukdom, hepatocyt, heparin
    njure = kidney = nephros/nefro- | nefrit, nefrolog, nefron, dialys, njursjukdom
    lunga = lung = pneumon/pneumo- | pneumoni, pneumotorax, pneumatisk, pneumokock, pneumatiska däck
    huvud = head = kephale/kefalo- | encefalit, hydrocefalus, cefalopod, megalocefali, encefalogram
    öga = eye = ophthalmos/oftalmo- | oftalmolog, oftalmoskop, oftalmologi, exoftalmos, xeroftalmi
    öra = ear = otos/oto- | otit, otolog, otoskop, otologi, otoskleros
    näsa = nose = rhis/rino- | rinit, rinoceros, rinoplastik, rinolog, rinovirus
    mun/öppning = mouth/opening = stoma/stomato- | stomatit, stomi, stomatolog, kolostomi, ileostomi
    tand = tooth = odous/odonto- | ortodonti, odontolog, periodontit, endodonti, mastodont
    kvinna = woman = gyne/gyneko- | gynekologi, gynekolog, misogyni, androgyn, polygyni
    barn = child = pais/pedi- | pediatri, pedagog, pedofili, ortopedi, encyklopedi
    läkare/läkekonst = physician/healing = iatros/-iatri | psykiatri, pediatri, geriatri, iatrogen, podiatri
    vansinne/besatthet = madness/obsession = mania/-mani | mani, pyromani, kleptomani, megalomani, bibliomani
    sömn = sleep = hypnos/hypno- | hypnos, hypnotisera, hypnoterapi, hypnotika, hypnotisör
    ord = word = lexis/lexi- | lexikon, dyslexi, alexi, lexikografi, lexikal
    lära/förnuft = study/reason = logos/-logi | biologi, logik, dialog, epilog, teknologi
    skriva/rita = to write/draw = graphein/-graf | grafik, geografi, fotografi, telegraf, kalligrafi
    ljud/röst = sound/voice = phone/-fon | telefon, mikrofon, symfoni, fonetik, saxofon
    bokstav/skrift = letter/writing = gramma/-gram | grammatik, program, telegram, diagram, kryptogram
    namn = name = onoma/-onym | synonym, anonym, pseudonym, antonym, homonym
    konst/hantverk = art/craft = techne/tekno- | teknik, teknologi, polyteknisk, tekniker, hightech
    arbete/verk = work = ergon/erg- | energi, ergonomi, synergi, allergi, kirurgi
    folkgrupp/nation = ethnic group/nation = ethnos/etno- | etnisk, etnografi, etnologi, etnocentrism, etnicitet
    folk/befolkning = the people/population = demos/demo- | demokrati, demografi, epidemi, pandemi, demagog
    hus/hushåll = house/household = oikos/eko- | ekonomi, ekologi, ekosystem, ekumenisk, ekonom
    stad = city = polis/-polis | politik, metropol, akropolis, polis, kosmopolit
    världsordning/universum = order/universe = kosmos/kosmo- | kosmos, kosmetika, kosmopolit, mikrokosmos, kosmologi
    makt/styre = might/rule = kratos/-krati | demokrati, aristokrati, byråkrati, teknokrati, autokrati
    lag/ordning = law/management = nomos/-nomi | ekonomi, astronomi, autonomi, agronomi, gastronomi
    vän/kärlek = friend/loving = philos/-fil | filosofi, filantrop, bibliofil, anglofil, hydrofil
    människa = human = anthropos/antropo- | antropologi, filantrop, misantrop, antropomorf, antropocen
    gud = god = theos/teo- | teologi, ateist, pantheon, monoteism, teokrati
    begynnelse/ledande = beginning/chief = arche/arki- | monarki, anarki, arkeologi, arkitekt, hierarki
    bok = book = biblion/biblio- | bibliotek, bibel, bibliografi, bibliofil, biblioteksvetenskap
    visdom = wisdom = sophia/sofi- | filosofi, sofist, sofistikerad, sofism, Sofia
    sedvänja/karaktär = custom/character = ethos/etik- | etik, etisk, etos, etologi, etikkommitté
    berättelse/myt = story/myth = mythos/mytho- | myt, mytologi, mytisk, mytomani, mytbildning
    allt/alla = all = pan-/pan | panorama, pandemi, pantheon, panacé, panamerikansk
    annan/olika = other/different = heteros/hetero- | heterogen, heteronorm, heterosexuell, heterodox, heterotrof
    samma = same = homos/homo- | homogen, homonym, homofon, homeostas, homograf
    lika/jämn = equal = isos/iso- | isotop, isometrisk, isoterm, isobar, isomer
    strid/tävling = struggle/contest = agon/-agon | antagonist, protagonist, agoni, agonistisk, agon
    falsk = false = pseudes/pseudo- | pseudonym, pseudovetenskap, pseudokod, pseudopod, pseudokrupp
    skarp/sur = sharp/sour = oxys/oxy- | oxygen, oxid, oxidera, paradox, oxymoron
    handling/skådespel = deed/play = drama/drama- | drama, dramatisk, dramaturg, melodrama, dramatisera
  `);
})();
