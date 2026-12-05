// Ännu fler ord i Grannspråk som skiljer sig från svenskan. Format: svenska = danska = norska.
// Svar kan skrivas med æ/ø/å eller ä/ö eller ae/oe/aa (track.fold i grannsprak.js).
(() => {
  const g = (window.TRACKS || []).find(t => t.id === 'grannsprak'); if (!g) return;
  const rows = txt => txt.trim().split('\n').map(r => { const [sv, da, nb] = r.split('=').map(s => s.trim()); return { sv, da, nb }; });
  const cat = (id, name, icon, txt) => g.categories.push({ id, name, icon, words: rows(txt) });
  cat('folk', 'Familj och människor', '👪', `
    mamma = mor/mamma = mor/mamma
    pappa = far = far/pappa
    make = mand = mann
    fru = kone/hustru = kone
    kompis/vän = ven = venn/kompis
    granne = nabo = nabo
    kusin = fætter/kusine = fetter/kusine
    pojkvän/flickvän = kæreste = kjæreste
    bebis = baby = baby
    människa = menneske = menneske`);
  cat('klader', 'Kläder och saker', '👕', `
    byxor = bukser = bukser
    tröja = trøje/sweater = genser
    jacka = jakke = jakke
    strumpor = strømper = sokker
    klänning = kjole = kjole
    mössa = hue = lue
    väska = taske = veske
    klocka = ur = klokke
    penna = kuglepen/blyant = penn/blyant
    bok = bog = bok
    leksak = legetøj = leketøy`);
  cat('fritid', 'Skola och fritid', '⚽', `
    lärare = lærer = lærer
    läxa = lektie = lekse
    fotboll = fodbold = fotball
    helg = weekend = helg
    sommar = sommer = sommer
    present = gave = gave
    födelsedag = fødselsdag = bursdag/fødselsdag
    sång = sang = sang`);
  cat('smaord', 'Småord: var, när, hur mycket', '🧩', `
    här = her = her
    där = der = der
    idag = i dag = i dag
    imorgon = i morgen = i morgen
    igår = i går = i går
    alltid = altid = alltid
    redan = allerede = allerede
    fortfarande = stadig/stadigvæk = fortsatt/ennå/fremdeles
    tillsammans = sammen = sammen
    bara = kun/bare = bare/kun
    många = mange = mange
    lite = lidt = litt
    vem = hvem = hvem
    vad = hvad = hva
    var = hvor = hvor
    när = hvornår = når`);
})();
