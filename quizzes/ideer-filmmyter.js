// Filmen bakom myten (sort). Kopplingarna är "inspirerad av / kan läsas som" – inte exakta kopior.
(() => {
  const T = (window.TRACKS ||= []);
  // rad: [namn, emoji, korg, förklaring]
  const mk = (rows) => rows.map(r => ({ n: r[0], e: r[1], b: r[2], why: r[3] }));
  const B = (arr) => arr.map(a => ({ id: a[0], name: a[1], icon: a[2] }));

  T.push({
    id: 'filmmyter', name: 'Filmen bakom myten', icon: '🎬', type: 'sort',
    sets: [
      { id: 'fm-forebild', name: 'Filmer och deras mytiska förebild', icon: '🎞️', speed: 0.45,
        desc: 'Många filmer bygger på äldre berättelser. Kopplingarna är "inspirerad av" eller "kan läsas som" – inte exakta kopior. Vilken förebild hör filmen till?',
        baskets: B([['ham', 'Hamlet', '💀'], ['hom', 'Homeros epos', '🏺'], ['and', 'Sagor (Andersen, Grimm, Perrault)', '📚'], ['ant', 'Grekisk myt', '🏛️'], ['cam', 'Campbells hjälteresa', '🧭'], ['bib', 'Bibeln och Platon', '📖']]),
        items: mk([
          ['Lejonkungen', '🦁', 'ham', 'Prins vars far mördas av en farbror som tar tronen och som hämnas med hjälp av ett spöke – tydligt släkt med Hamlet, ofta påpekat.'],
          ['Sons of Anarchy (serie)', '🏍️', 'ham', 'Skaparen Kurt Sutter har själv sagt att serien är inspirerad av Hamlet: son, mördad far, ny make åt modern.'],
          ['Troja (2004)', '🛡️', 'hom', 'Filmatisering löst baserad på Iliaden och Trojanska kriget.'],
          ['O Brother, Where Art Thou?', '🎸', 'hom', 'Bröderna Coen har sagt att filmen är fritt inspirerad av Odysséen (hjälten Ulysses Everett McGill).'],
          ['Frost / Frozen', '❄️', 'and', 'Lös inspiration från H.C. Andersens Snödrottningen.'],
          ['Den lilla sjöjungfrun', '🧜', 'and', 'Disneys film bygger på Andersens saga (med ett lyckligare slut).'],
          ['Askungen (Disney 1950)', '👠', 'and', 'Bygger framför allt på Charles Perraults version, med fe och glasssko.'],
          ['Hunger Games', '🏹', 'ant', 'Suzanne Collins har sagt att Theseus och Minotauren inspirerade henne: ungdomar sänds som tribut till ett monster.'],
          ['Herkules (Disney)', '💪', 'ant', 'Löst baserad på Herakles och de grekiska gudarna, starkt förenklad.'],
          ['Gudarnas krig (Clash of the Titans)', '🐙', 'ant', 'Bygger på myten om Perseus, Medusa och Andromeda.'],
          ['Star Wars', '⚔️', 'cam', 'George Lucas har själv sagt att han använde Joseph Campbells idé om hjältens resa.'],
          ['Matrix', '💊', 'bib', 'Rymmer tydliga hänvisningar: Platons grottliknelse (skuggor i en verklighet) och en frälsargestalt som dör och uppstår.'],
          ['Ben-Hur', '🏇', 'bib', 'Undertiteln är "A Tale of the Christ" – berättelsen vävs ihop med Jesu liv.'],
          ['Egyptens prins', '🌊', 'bib', 'Animerad film om Moses och uttåget ur Egypten.']
        ]) },

      { id: 'fm-hjalteresa', name: 'Hjältens resa i film', icon: '🧭', speed: 0.45,
        desc: 'Hjältens resa (Campbell, förenklad av Vogler) kan läsas in i många filmer. Vilken fas i resan är scenen? Tolkningarna är förenklade.',
        baskets: B([['van', 'Den vanliga världen', '🏠'], ['kal', 'Kallelsen', '📨'], ['men', 'Mentorn', '🧙'], ['tro', 'Tröskeln (hjälten ger sig av)', '🚪'], ['pro', 'Prövningen / det värsta', '🔥'], ['ater', 'Återkomsten', '🏁']]),
        items: mk([
          ['Luke arbetar på sin farbrors gård', '🏜️', 'van', 'Luke Skywalker lever ett vanligt liv på Tatooine innan äventyret.'],
          ['Harry bor under trappan', '🪜', 'van', 'Harry Potter lever hos Dursleys, omedveten om sin sanna identitet.'],
          ['Frodo i Fylke', '🌱', 'van', 'Frodos lugna hobbitliv innan ringen kommer in i bilden.'],
          ['Hagrid ger Harry sitt brev', '🦉', 'kal', 'Harry får veta att han är trollkarl – kallelsen till äventyret.'],
          ['Gandalf avslöjar att ringen är farlig', '💍', 'kal', 'Frodo får uppgiften att föra ringen bort.'],
          ['Prinsessan Leias meddelande', '📡', 'kal', 'Hologramet från Leia sätter Luke i rörelse.'],
          ['Obi-Wan Kenobi', '🌌', 'men', 'Den äldre vise som lär Luke Kraften.'],
          ['Morpheus', '🕶️', 'men', 'Visar Neo sanningen om Matrix och tror på honom.'],
          ['Rafiki visar Simba hans far', '🐒', 'men', 'Den vise apan får Simba att se att hans far lever vidare i honom.'],
          ['Neo tar den röda pillret', '🔴', 'tro', 'Neo väljer att lämna den bekväma illusionen och går in i det okända.'],
          ['Harry går genom väggen vid plattform 9¾', '🚂', 'tro', 'Harry lämnar den vanliga världen och går in i trollkarlsvärlden.'],
          ['Frodo tar sig in i Mordor', '🌋', 'pro', 'Det farligaste stället: berget där ringen ska förstöras.'],
          ['Neo dör och uppstår', '⚡', 'pro', 'Hjältens symboliska död och återfödelse i Matrix.'],
          ['Simba återvänder till Hedersklippan', '🏔️', 'ater', 'Simba besegrar Scar och tar tillbaka sin plats – hjälten återvänder förändrad.']
        ]) },

      { id: 'fm-antik', name: 'Antika myter i modern popkultur', icon: '⚡', speed: 0.45,
        desc: 'Gamla gudar och hjältar lever vidare i serier, filmer och spel. Vilken mytologi hämtar figuren eller berättelsen från? (Moderna versioner förändrar myterna fritt.)',
        baskets: B([['gre', 'Grekisk', '🏛️'], ['nor', 'Nordisk', '⚒️'], ['egy', 'Egyptisk', '🔺']]),
        items: mk([
          ['Thor (Marvel)', '🔨', 'nor', 'Åskguden Tor med hammaren Mjölner, Odins son.'],
          ['Loke (Marvel)', '🎭', 'nor', 'Trickstern Loke, i myterna Odins fosterbror och jättarnas släkting.'],
          ['Thor: Ragnarok', '🔥', 'nor', 'Ragnarök är undergången i nordisk mytologi.'],
          ['Hela', '☠️', 'nor', 'Namnet kommer från Hel, dödsrikets härskarinna i nordisk myt.'],
          ['Gandalf (namnet)', '🧙', 'nor', 'Namnet kommer från dvärgnamnslistan i Völuspá, hämtat ur fornnordisk dikt.'],
          ['Assassin\'s Creed Valhalla', '🛡️', 'nor', 'Spelet utspelar sig i vikingatid och bygger på nordisk mytologi, med Odin och Asgård.'],
          ['Percy Jackson', '🌊', 'gre', 'Pojke som visar sig vara son till Poseidon; grekiska gudar i modern miljö.'],
          ['Wonder Woman', '👑', 'gre', 'Amason från Themyskira, med gudar som Zeus och Ares.'],
          ['Medusa', '🐍', 'gre', 'Monster vars blick förstenar, besegrad av Perseus.'],
          ['God of War (de första spelen)', '🎮', 'gre', 'Krigaren Kratos kämpar mot de grekiska gudarna.'],
          ['Hades (Disneys Herkules)', '💀', 'gre', 'Underjordens gud, framställd som en skurk.'],
          ['Mumien (1999)', '🧟', 'egy', 'Prästen Imhotep och Dödens bok i det forntida Egypten.'],
          ['Moon Knight', '🌙', 'egy', 'Hjälten får sina krafter av månguden Khonsu.'],
          ['Stargate', '🌀', 'egy', 'Rymdvarelsen Ra, efter solguden Ra, härskar över slavar.'],
          ['Kane Chronicles', '📘', 'egy', 'Rick Riordans böcker om syskon som kopplas till egyptiska gudar.']
        ]) },

      { id: 'fm-bibel', name: 'Bibliska motiv i film', icon: '✝️', speed: 0.45,
        desc: 'Berättelser från Bibeln återkommer i film. Kopplingarna är ofta tolkningar ("kan läsas som") snarare än avsikter. Vilket bibliskt motiv ligger bakom?',
        baskets: B([['noa', 'Noa och syndafloden', '🌊'], ['jes', 'Frälsargestalten (Jesus)', '✝️'], ['mos', 'Moses', '🔥'], ['dav', 'David och Goliat', '🪨'], ['kai', 'Kain och Abel', '🗡️']]),
        items: mk([
          ['Noah (2014)', '🚢', 'noa', 'Regissören Darren Aronofsky återberättar arkens historia.'],
          ['Evan Allsmäktig', '🦆', 'noa', 'Komedi där en man ska bygga en ark på Guds uppmaning.'],
          ['Fantasia 2000 (Noas ark)', '🦆', 'noa', 'Segment med Kalle Anka som Noas medhjälpare.'],
          ['Neo i Matrix', '🕶️', 'jes', 'Han dör, uppstår och kallas "den Utvalde" – en tydlig frälsargestalt.'],
          ['Aslan (Narnia)', '🦁', 'jes', 'C.S. Lewis lät Aslan offra sig och uppstå, medvetet kristen allegori.'],
          ['E.T.', '👽', 'jes', 'Dör, uppstår och återvänder hem; ofta tolkad som en frälsarmotiv, men Spielberg har inte uttalat det som avsikt.'],
          ['Superman', '🦸', 'mos', 'Ett barn skickas i en farkost bort från ett dömt folk och växer upp hos främlingar – likt Moses i korgen. Ofta påpekat.'],
          ['De tio budorden (1956)', '📜', 'mos', 'Cecil B. DeMilles epos om uttåget ur Egypten.'],
          ['Exodus: Gods and Kings', '⛓️', 'mos', 'Ridley Scotts film om Moses och israeliternas uttåg.'],
          ['Rocky', '🥊', 'dav', 'Underdog som utmanar en överlägsen mästare – klassisk "David mot Goliat"-berättelse.'],
          ['Karate Kid', '🥋', 'dav', 'Den mindre pojken tar sig an de starkare och bättre tränade.'],
          ['Öster om Eden', '🌾', 'kai', 'Steinbecks roman bygger uttryckligen på Kain och Abel; filmen med James Dean bygger på romanen.'],
          ['Gudfadern II', '🍷', 'kai', 'Michael låter döda sin bror Fredo; ofta tolkat som en variant av brodermordet.']
        ]) },

      { id: 'fm-sagor', name: 'Sagor och deras folkliga förebilder', icon: '🏰', speed: 0.45,
        desc: 'Många sagor finns i flera varianter. Vilken samlare eller tradition ligger bakom den mest kända versionen?',
        baskets: B([['per', 'Charles Perrault (Frankrike)', '🇫🇷'], ['gri', 'Bröderna Grimm (Tyskland)', '🇩🇪'], ['and', 'H.C. Andersen (Danmark)', '🇩🇰'], ['nor', 'Asbjørnsen och Moe (Norge)', '🇳🇴'], ['tus', 'Tusen och en natt', '🌙']]),
        items: mk([
          ['Askungen (glasskon)', '👠', 'per', 'Glasskon och pumpan kommer från Perraults version från 1697.'],
          ['Blåskägg', '🗝️', 'per', 'Mörk saga i Perraults samling.'],
          ['Mästerkatten', '🐈', 'per', 'Katten i stövlar är en saga av Perrault.'],
          ['Hans och Greta', '🍬', 'gri', 'Barn som går vilse och möter häxan i pepparkakshuset – Grimms samling.'],
          ['Snövit', '🍎', 'gri', 'Från Grimms sagor, som Disney filmade 1937.'],
          ['Rumpelstiltskin', '🧌', 'gri', 'Grimms saga om gubben som spinner guld.'],
          ['Bremerstadsmusikanterna', '🎺', 'gri', 'Fyra djur på väg till staden – en saga från Grimm.'],
          ['Den lilla sjöjungfrun', '🧜', 'and', 'Andersens egen saga, ingen folksaga.'],
          ['Kejsarens nya kläder', '👑', 'and', 'Andersens saga om de osynliga kläderna.'],
          ['Den fula ankungen', '🦢', 'and', 'Andersens saga om ankungen som blir svan.'],
          ['Flickan med svavelstickorna', '🕯️', 'and', 'Andersens sorgliga nyårsnattsberättelse.'],
          ['Tre bockarna Bruse', '🐐', 'nor', 'Berömd norsk folksaga i Asbjørnsen och Moes samling.'],
          ['Östan om sol och västan om måne', '🌙', 'nor', 'Norsk folksaga i samlingen av Asbjørnsen och Moe.'],
          ['Aladdin', '🧞', 'tus', 'Ingår i den västerländska utgåvan av Tusen och en natt via Galland.'],
          ['Ali Baba och de fyrtio rövarna', '🏺', 'tus', 'Känd berättelse som kommit med i samlingen genom Galland.']
        ]) },

      { id: 'fm-klassiker', name: 'Klassiska verk som återberättats', icon: '📜', speed: 0.45,
        desc: 'Filmer och romaner som medvetet återberättar äldre verk. Vilket originalverk (eller vilken författare) bygger de på?',
        baskets: B([['roj', 'Romeo och Julia', '🌹'], ['ham', 'Hamlet', '💀'], ['sha', 'Andra Shakespearepjäser', '🎭'], ['aus', 'Jane Austen', '🪶'], ['hom', 'Homeros', '🏺'], ['got', 'Frankenstein / Dracula', '🧛']]),
        items: mk([
          ['West Side Story', '💃', 'roj', 'Romeo och Julia i New Yorks gängmiljö.'],
          ['Gnomeo och Julia', '🌷', 'roj', 'Animerad version med trädgårdstomtar.'],
          ['Warm Bodies', '🧟', 'roj', 'Zombie-romans byggd på Romeo och Julia.'],
          ['Lejonkungen', '🦁', 'ham', 'Mördad kung, ond farbror, ung arvinge – Hamlet-liknande.'],
          ['Rosencrantz och Guildenstern är döda', '🪙', 'ham', 'Tom Stoppards pjäs ser Hamlet ur två bifigurers perspektiv.'],
          ['10 Things I Hate About You', '🎓', 'sha', 'Tonårsfilmen bygger på Shakespeares Så tuktas en argbigga.'],
          ['Ran', '🏯', 'sha', 'Kurosawas film bygger på Kung Lear.'],
          ['Forbidden Planet', '🚀', 'sha', 'Science fiction-klassiker som ofta kopplas till Stormen.'],
          ['Throne of Blood', '🌫️', 'sha', 'Kurosawas Macbeth i feodala Japan.'],
          ['Clueless', '👗', 'aus', 'Tonårsfilmen bygger på Jane Austens Emma.'],
          ['Bridget Jones dagbok', '📔', 'aus', 'Bygger löst på Stolthet och fördom, med en Mark Darcy.'],
          ['Bride and Prejudice', '💍', 'aus', 'Bollywoodinfluerad version av Stolthet och fördom.'],
          ['Ulysses (James Joyce)', '📖', 'hom', 'En dag i Dublin som speglar Odysséens struktur.'],
          ['Penelopiaden (Atwood)', '🧶', 'hom', 'Margaret Atwood berättar Odysséen ur Penelopes synvinkel.'],
          ['Akilles sång (Miller)', '🗡️', 'hom', 'Roman som återberättar Iliaden.'],
          ['Young Frankenstein', '⚡', 'got', 'Mel Brooks parodi på Frankenstein-filmerna.'],
          ['Nosferatu (1922)', '🦇', 'got', 'Olicensierad filmatisering av Draculas berättelse.'],
          ['Poor Things', '🧪', 'got', 'Alasdair Grays roman och filmen bygger på Frankenstein-motivet.']
        ]) },

      { id: 'fm-handlingar', name: 'Berättelsemönster: grundhandlingarna', icon: '🧩', speed: 0.45,
        desc: 'Christopher Booker menade att berättelser har sju grundhandlingar. Teorin är omstridd; här används sex: besegra monstret, från fattig till rik, sökandet, resa och återkomst, tragedi och pånyttfödelse (komedin lämnas utanför). Vilken passar berättelsen?',
        baskets: B([['mon', 'Besegra monstret', '🐉'], ['ric', 'Från fattigdom till rikedom', '💰'], ['sok', 'Sökandet', '🗺️'], ['res', 'Resa och återkomst', '🧳'], ['tra', 'Tragedi', '🎭'], ['pan', 'Pånyttfödelse', '🌅']]),
        items: mk([
          ['Beowulf', '🛡️', 'mon', 'Hjälten besegrar Grendel och senare draken.'],
          ['Hajen (Jaws)', '🦈', 'mon', 'Staden hotas av ett monster som ska besegras; Booker nämner den.'],
          ['Dracula', '🧛', 'mon', 'En grupp män driver bort och dödar greven.'],
          ['Askungen', '👠', 'ric', 'Den förtryckta flickan blir prinsessa.'],
          ['Aladdin', '🧞', 'ric', 'Gatupojken får lampan och blir prins.'],
          ['Slumdog Millionaire', '🎲', 'ric', 'Fattig pojke från slummen vinner mycket pengar.'],
          ['Sagan om ringen', '💍', 'sok', 'Ett långt uppdrag med följeslagare mot ett avlägset mål.'],
          ['Jakten på den försvunna skatten', '🏺', 'sok', 'Indiana Jones jagar Förbundsarken.'],
          ['Hitta Nemo', '🐠', 'sok', 'Fadern söker sin försvunna son över havet.'],
          ['Alice i Underlandet', '🐇', 'res', 'Går in i en märklig värld och återvänder hem.'],
          ['Trollkarlen från Oz', '🌪️', 'res', 'Dorothy hamnar i Oz och längtar hem.'],
          ['Robinson Crusoe', '🏝️', 'res', 'Strandsatt på en ö, återvänder sedan hem.'],
          ['Macbeth', '🗡️', 'tra', 'Ambition leder till mord och undergång.'],
          ['Doktor Faustus', '😈', 'tra', 'Den som säljer sin själ går under.'],
          ['Breaking Bad (serie)', '🧪', 'tra', 'Ett val driver huvudpersonen allt längre mot fallet.'],
          ['En julsaga', '🎄', 'pan', 'Scrooge förvandlas av tre andar.'],
          ['Skönheten och odjuret', '🌹', 'pan', 'Kärleken förvandlar odjuret.'],
          ['Måndag hela veckan (Groundhog Day)', '⏰', 'pan', 'Mannen upprepar samma dag tills han förändras.']
        ]) }
    ]
  });
})();
