// Vanliga adverb (50) på svenska, engelska, portugisiska och spanska. Format: svenska = engelska = portugisiska = spanska.
(() => {
  const sprak = (window.TRACKS || []).find(t => t.id === 'sprak'); if (!sprak) return;
  const words = `
    nu = now = agora = ahora
    sedan = then/afterwards/later = depois/então = después/luego
    snart = soon = logo/em breve = pronto
    redan = already = já = ya
    fortfarande = still = ainda = todavía/aún
    alltid = always = sempre = siempre
    aldrig = never = nunca = nunca/jamás
    ofta = often = frequentemente/muitas vezes = a menudo/frecuentemente
    ibland = sometimes = às vezes/as vezes = a veces
    sällan = rarely/seldom = raramente/raras vezes = rara vez/raramente
    idag/i dag = today = hoje = hoy
    imorgon/i morgon = tomorrow = amanhã = mañana
    igår/i går = yesterday = ontem = ayer
    här = here = aqui = aquí
    där = there = ali/lá/aí = allí/allá/ahí
    överallt = everywhere = em todo lugar/em toda parte/por toda parte = en todas partes/por todas partes
    ingenstans = nowhere = em lugar nenhum/em nenhum lugar = en ninguna parte/en ningún lugar
    inne = inside = dentro = dentro
    ute = outside = fora/lá fora = fuera/afuera
    upp = up = para cima/acima = arriba
    ner/ned = down = para baixo/abaixo = abajo
    långt bort = far away/far = longe = lejos
    nära = near/close = perto = cerca
    mycket = very/much/a lot = muito = muy/mucho
    lite = a little/a bit = um pouco/pouco = un poco/poco
    ganska = quite/rather/fairly/pretty = bastante = bastante
    för = too = demais = demasiado
    nästan = almost/nearly = quase = casi
    bara = only/just = só/apenas/somente = solo/sólo/solamente
    också = also/too/as well = também = también
    kanske = maybe/perhaps = talvez = quizás/quizá/tal vez
    säkert = surely/certainly = certamente/com certeza = seguramente/seguro
    verkligen = really = realmente/de verdade = de verdad/realmente
    tyvärr = unfortunately = infelizmente = desafortunadamente/lamentablemente/por desgracia
    lyckligtvis = fortunately/luckily = felizmente/por sorte = afortunadamente/por suerte
    snabbt = quickly/fast = rapidamente/depressa/rápido = rápidamente/rápido
    långsamt = slowly = devagar/lentamente = despacio/lentamente
    tillsammans = together = juntos/juntas = juntos/juntas
    genast = immediately/at once = imediatamente = inmediatamente/enseguida
    plötsligt = suddenly = de repente/repentinamente = de repente/repentinamente
    äntligen = finally/at last = finalmente/enfim = por fin/finalmente
    tidigt = early = cedo = temprano
    sent = late = tarde = tarde
    bra = well = bem = bien
    dåligt = badly = mal = mal
    tillbaka = back = de volta = de vuelta/atrás
    igen = again = de novo/novamente/outra vez = otra vez/de nuevo
    förmodligen = probably = provavelmente = probablemente
    egentligen = actually = na verdade/na realidade = en realidad
    ungefär = about/approximately/around = aproximadamente/cerca de = más o menos/aproximadamente/unos`
    .trim().split('\n').map(r => { const [sv, en, pt, es] = r.split('=').map(s => s.trim()); return { sv, en, pt, es }; });
  sprak.categories.push({ id: 'adverb', name: 'Vanliga adverb (när, var, hur)', icon: '🧭', langs: ['sv', 'en', 'pt', 'es'], words });
})();
