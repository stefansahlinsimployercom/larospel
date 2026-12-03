// Spår: Grammatik – genus och artiklar som sorteringsspel (samma motor som Zoologi, sort.js).
// Varje korg listar ord MED artikel ("ett hus"); spelet visar ordet utan artikel och facit visar hela.
// Undantag och tips skrivs i NOTES – de visas som förklaring efter svaret.
(() => {
  const NOTES = {
    'ett barn': 'Personer är nästan alltid en-ord – barn är ett av få undantag.',
    'ett leende': 'Ord på -ande/-ende är ett-ord.', 'ett meddelande': 'Ord på -ande/-ende är ett-ord.',
    'ett museum': 'Ord på -um är ett-ord.', 'ett centrum': 'Ord på -um är ett-ord.',
    'ett bageri': 'Ord på -eri är ett-ord.',
    'ett gymnasium': 'Ord på -um är ett-ord.', 'ett datum': 'Ord på -um är ett-ord.', 'ett intresse': 'Ord på -e som betyder något abstrakt är ofta ett-ord (ett intresse, ett minne, ett ämne).',
    'ett universitet': 'Ord på -itet som betyder en plats/inrättning kan vara ett (ett universitet) – men egenskaper på -itet är en (en kvalitet).',
    'en polis': 'Personer är nästan alltid en-ord.', 'en läkare': 'Personer är nästan alltid en-ord.', 'en sjuksköterska': 'Personer är nästan alltid en-ord.', 'en granne': 'Personer är nästan alltid en-ord.',
    'ett lamm': 'Ungdjur är ofta ett-ord: ett lamm, ett föl, ett kid.', 'ett finger': 'Kroppsdelar varierar: ett finger, ett knä, ett ansikte – men en näsa, en arm, en fot.',
    'en flygplats': 'Sammansatta ord får genus efter sista delen: en plats → en flygplats.', 'ett badrum': 'Sammansatta ord får genus efter sista delen: ett rum → ett badrum.',
    'ett sovrum': 'Sammansatta ord får genus efter sista delen: ett rum → ett sovrum.', 'ett kylskåp': 'Sammansatta ord får genus efter sista delen: ett skåp → ett kylskåp.',
'en trädgård': 'Sammansatta ord får genus efter sista delen: en gård → en trädgård.',
    'en lärare': 'Personer är nästan alltid en-ord.', 'en pojke': 'Personer är nästan alltid en-ord.',
    'das Mädchen': 'Ord på -chen är alltid das – även om det är en flicka.',
    'die Zeitung': 'Ord på -ung är alltid die.', 'die Freiheit': 'Ord på -heit/-keit är alltid die.',
    'der Montag': 'Veckodagar, månader och årstider är der.', 'der Winter': 'Veckodagar, månader och årstider är der.',
    'la nation': 'Ord på -tion/-sion är la.', 'la liberté': 'Ord på -té är oftast la.',
    'le fromage': 'Ord på -age är oftast le (men la plage, l\'image).', 'le moment': 'Ord på -ment är le.',
    'el día': 'Undantag: slutar på -a men är el.', 'el mapa': 'Undantag: slutar på -a men är el.',
    'el problema': 'Ord på -ma från grekiskan är el.', 'la mano': 'Undantag: slutar på -o men är la.',
    'la ciudad': 'Ord på -dad är la.', 'la canción': 'Ord på -ción är la.',
    'o dia': 'Undantag: slutar på -a men är o.', 'o mapa': 'Undantag: slutar på -a men är o.',
    'o problema': 'Ord på -ma från grekiskan är o.', 'a mão': 'Undantag: slutar på -o men är a.',
    'la mano': 'Undantag: slutar på -o men är la.', 'il problema': 'Ord på -ma från grekiskan är maskulinum.',
    'lo zucchero': 'Maskulinum – men lo framför z.', 'lo studente': 'Maskulinum – men lo framför s + konsonant.',
    "l'albero": "Maskulinum – l' framför vokal.", 'la città': 'Ord på -tà är femininum.',
    'день': 'Undantag: slutar på -ь och är maskulinum.', 'ночь': 'Slutar på -ь och är femininum.', 'дверь': 'Slutar på -ь och är femininum.',
    'папа': 'Undantag: slutar på -а men är maskulinum – det är en man.',
    'het meisje': 'Diminutiver på -je är alltid het – även om det är en flicka.', 'het huisje': 'Diminutiver på -je är alltid het (het huis → het huisje).',
    'het eten': 'Verb som substantiv är het: eten (äta) → het eten (maten).', 'het museum': 'Ord på -um är het.',
    'de man': 'Personer är oftast de-ord.', 'de vrouw': 'Personer är oftast de-ord.', 'het kind': 'Undantag: ett barn – het kind (som på svenska!).',
    'tata': 'Undantag: slutar på -a men är maskulinum – det är en man.', 'mężczyzna': 'Undantag: slutar på -a men är maskulinum – det betyder man.',
    'noc': 'Slutar på konsonant men är femininum.', 'mysz': 'Slutar på konsonant men är femininum.',
    'imię': 'Ord på -ę är neutrum.', 'zwierzę': 'Ord på -ę är neutrum.',
    'o planeta': 'Undantag: slutar på -a men är maskulinum.', 'o idioma': 'Ord på -ma från grekiskan är o.', 'o sistema': 'Ord på -ma från grekiskan är o.', 'o clima': 'Ord på -ma från grekiskan är o.',
    'a foto': 'Undantag: slutar på -o men är femininum (kortform av a fotografia).', 'a tribo': 'Undantag: slutar på -o men är femininum.',
    'a viagem': 'Ord på -gem är a.', 'a mensagem': 'Ord på -gem är a.', 'a garagem': 'Ord på -gem är a.',
    'a estação': 'Ord på -ção är a.', 'a canção': 'Ord på -ção är a.', 'a informação': 'Ord på -ção är a.', 'a televisão': 'Ord på -são är a.',
    'a liberdade': 'Ord på -dade är a.', 'a verdade': 'Ord på -dade är a.', 'a água': 'Femininum – a água (vattnet).',
    'o coração': 'Undantag: slutar på -ão men är maskulinum.', 'a gente': 'a gente = "vi/man" i vardagligt tal – grammatiskt femininum.',
  };
  // "ett hus" → { n: 'hus', why: 'ett hus. …' }. Ryska skrivs utan artikel.
  const strip = s => s.replace(/^(en|ett|der|die|das|de|het|le|la|el|il|lo|o|a)\s+/i, '').replace(/^l'/, '');
  const set = (id, name, icon, desc, baskets) => ({
    id, name, icon, desc,
    baskets: baskets.map(([bid, bname, bicon]) => ({ id: bid, name: bname, icon: bicon })),
    items: baskets.flatMap(([bid, , , words]) => words.split(',').map(w => w.trim()).filter(Boolean)
      .map(w => { const [base, more] = w.split('|').map(x => x.trim());   // "en flicka|två flickor" → visa "flicka", facit "en flicka – två flickor"
        return { n: strip(base), e: '', b: bid, why: `${base}${more ? ' – ' + more : ''}${NOTES[base] ? '. ' + NOTES[base] : ''}` }; })),
  });

  (window.TRACKS ||= []).push({
    id: 'grammatik', name: 'Grammatik', icon: '🔤', type: 'sort',
    sets: [
      set('sv-genus', 'Svenska: en eller ett?', '📘',
        'Sortera orden i en och ett. Tips: ungefär tre av fyra ord är en-ord. Personer är nästan alltid en-ord. Ord på -ande/-ende, -um och -eri är ett-ord. Sammansatta ord får genus efter sista delen (ett rum → ett badrum).', [
          ['en', 'en', '🔵', 'en bil, en stol, en katt, en hund, en bok, en dörr, en gata, en stad, en nyckel, en sol, en flicka, en pojke, en lampa, en väska, en säng, en telefon, en dator, en skola, en kopp, en sked, en tröja, en jacka, en blomma, en fågel, en fisk, en häst, en vecka, en dag, en lärare, en tand, en hand, en stjärna, en sjö, en skog, en gaffel, en kniv, en tallrik, en soffa, en spegel, en kudde, en matta, en vägg, en trappa, en buss, en båt, en cykel, en biljett, en karta, en strand, en ö, en flod, en kyrka, en affär, en restaurang, en flygplats, en polis, en läkare, en sjuksköterska, en granne, en månad, en timme, en minut, en sekund, en morgon, en kväll, en natt, en ko, en gris, en björn, en varg, en räv, en mus, en orm, en groda, en banan, en tomat, en potatis, en morot, en citron, en ost, en kaka, en tårta, en glass, en soppa, en fråga, en idé, en dröm, en sång, en film, en bild, en penna, en sax, en klocka, en present, en väg, en bro, en hamn, en park, en trädgård, en mössa, en sko, en handske, en näsa, en mun, en arm, en fot, en rygg, en mage'],
          ['ett', 'ett', '🟠', 'ett hus, ett bord, ett äpple, ett fönster, ett träd, ett barn, ett år, ett land, ett språk, ett ord, ett glas, ett kök, ett rum, ett golv, ett tak, ett bröd, ett ägg, ett öra, ett öga, ett ben, ett hjärta, ett huvud, ett moln, ett berg, ett hav, ett djur, ett lejon, ett papper, ett tåg, ett flygplan, ett leende, ett meddelande, ett museum, ett centrum, ett bageri, ett får, ett bi, ett lamm, ett badrum, ett sovrum, ett kylskåp, ett skåp, ett hotell, ett sjukhus, ett bibliotek, ett torg, ett slott, ett fält, ett staket, ett paraply, ett kort, ett brev, ett frimärke, ett pass, ett nummer, ett namn, ett jobb, ett arbete, ett möte, ett problem, ett svar, ett spel, ett mål, ett instrument, ett piano, ett program, ett kilo, ett ansikte, ett finger, ett knä, ett hår, ett skägg, ett vin, ett päron, ett plommon, ett russin, ett frö, ett löv, ett gräs, ett väder, ett regn, ett ögonblick, ett datum, ett dygn, ett sekel, ett kvarter, ett universitet, ett gymnasium, ett företag, ett kontor, ett fängelse, ett tält, ett fat, ett krig, ett ljus, ett ljud, ett minne, ett intresse, ett resultat, ett exempel, ett ämne'],
        ]),
      set('de-genus', 'Tyska: der, die eller das?', '📗',
        'Tips: -ung, -heit, -keit och -schaft är die. -chen och -lein är das. Veckodagar, månader och årstider är der.', [
          ['der', 'der', '🔵', 'der Hund, der Tisch, der Stuhl, der Baum, der Apfel, der Mond, der Schlüssel, der Vater, der Bruder, der Montag, der Winter, der Kaffee, der Käse, der Berg, der Wald, der Freund'],
          ['die', 'die', '🔴', 'die Katze, die Tür, die Sonne, die Straße, die Stadt, die Milch, die Mutter, die Schwester, die Blume, die Woche, die Hand, die Familie, die Zeitung, die Schule, die Freiheit'],
          ['das', 'das', '🟢', 'das Haus, das Buch, das Auto, das Fenster, das Wasser, das Brot, das Kind, das Mädchen, das Ei, das Herz, das Auge, das Bett, das Jahr'],
        ]),
      set('fr-genus', 'Franska: le eller la?', '📙',
        'Tips: -tion, -sion och -té är oftast la. -age och -ment är oftast le.', [
          ['le', 'le (maskulinum)', '🔵', 'le chien, le chat, le livre, le pain, le soleil, le jour, le frère, le père, le café, le fromage, le lait, le vent, le ciel, le nez, le mois, le moment'],
          ['la', 'la (femininum)', '🔴', 'la maison, la voiture, la porte, la rue, la ville, la lune, la fenêtre, la chaise, la table, la mère, la sœur, la pomme, la semaine, la main, la mer, la fleur, la nation, la liberté'],
        ]),
      set('es-genus', 'Spanska: el eller la?', '📕',
        'Tips: -o är oftast el och -a oftast la – men se upp för undantagen! -dad och -ción är la.', [
          ['el', 'el (maskulinum)', '🔵', 'el perro, el gato, el libro, el pan, el sol, el coche, el árbol, el hermano, el padre, el mes, el cielo, el día, el mapa, el problema'],
          ['la', 'la (femininum)', '🔴', 'la casa, la mesa, la silla, la puerta, la calle, la luna, la madre, la hermana, la manzana, la semana, la flor, la noche, la leche, la mano, la ciudad, la canción'],
        ]),
      set('it-genus', 'Italienska: maskulinum eller femininum?', '📒',
        'Tips: -o är oftast maskulinum (il, lo, l\') och -a femininum (la). -tà är femininum. Ord på -e kan vara båda.', [
          ['m', 'maskulinum (il, lo, l\')', '🔵', "il cane, il gatto, il libro, il pane, il sole, il giorno, il fratello, il padre, il mese, il cielo, il problema, il mare, lo zucchero, lo studente, l'albero"],
          ['f', 'femininum (la)', '🔴', 'la casa, la sedia, la porta, la strada, la luna, la madre, la sorella, la mela, la settimana, la notte, la chiave, la finestra, la mano, la città'],
        ]),
      set('pt-genus', 'Portugisiska: o eller a?', '📓',
        'Tips: -o är oftast o och -a oftast a – men se upp för undantagen. -ção, -dade, -gem och -são är a. -ma från grekiskan är o.', [
          ['o', 'o (maskulinum)', '🔵', 'o cão, o gato, o livro, o pão, o sol, o carro, o irmão, o pai, o mês, o céu, o dia, o mapa, o problema, o homem, o menino, o filho, o avô, o amigo, o professor, o médico, o leite, o café, o queijo, o peixe, o ovo, o arroz, o açúcar, o sal, o vinho, o copo, o prato, o garfo, o quarto, o avião, o barco, o trem, o hotel, o mar, o rio, o lago, o vento, o país, o coração, o olho, o braço, o pé, o dente, o nariz, o cabelo, o tempo, o ano, o nome, o trabalho, o dinheiro, o telefone, o computador, o jogo, o planeta, o idioma, o sistema, o clima, o sofá, o chá'],
          ['a', 'a (femininum)', '🔴', 'a casa, a mesa, a cadeira, a porta, a rua, a cidade, a lua, a mãe, a irmã, a maçã, a semana, a flor, a noite, a mão, a mulher, a menina, a filha, a avó, a amiga, a professora, a água, a carne, a fruta, a laranja, a sopa, a manteiga, a cerveja, a garrafa, a colher, a faca, a cozinha, a cama, a janela, a parede, a escola, a praia, a montanha, a árvore, a chuva, a neve, a estrela, a cabeça, a boca, a orelha, a perna, a cor, a dor, a viagem, a mensagem, a garagem, a estação, a canção, a informação, a televisão, a liberdade, a verdade, a foto, a tribo, a ponte, a gente'],
        ]),
      set('nl-genus', 'Holländska: de eller het?', '📒',
        'Tips: ungefär två av tre ord är de-ord. Alla diminutiver på -je är het (het meisje). Verb som används som substantiv är het (het eten). Personer är oftast de.', [
          ['de', 'de', '🔵', 'de hond, de kat, de tafel, de stoel, de deur, de straat, de stad, de auto, de boom, de zon, de maan, de vriend, de vrouw, de man, de appel, de sleutel, de week, de bloem, de vogel, de vis, de koffie, de school, de fiets, de trein, de koe, de kaas, de melk, de soep, de keuken, de lamp'],
          ['het', 'het', '🟢', 'het huis, het boek, het raam, het water, het brood, het kind, het meisje, het jaar, het land, het bed, het oog, het oor, het hart, het hoofd, het paard, het konijn, het schaap, het ei, het vlees, het station, het hotel, het vliegtuig, het strand, het geld, het weer, het eten, het huisje, het museum, het meer, het bos'],
        ]),
      set('pl-genus', 'Polska: vilket genus?', '📕',
        'Tips: slutar ordet på konsonant är det oftast maskulinum, på -a femininum och på -o, -e eller -ę neutrum. Men män på -a (tata, mężczyzna) är maskulinum, och vissa ord på konsonant är femininum (noc, mysz).', [
          ['m', 'maskulinum', '🔵', 'dom, pies, kot, stół, chleb, samochód, ptak, syn, brat, ojciec, dzień, ser, klucz, las, pociąg, rower, tata, mężczyzna'],
          ['f', 'femininum', '🔴', 'książka, kobieta, matka, ulica, woda, ryba, noc, rzeka, mysz, góra, siostra, kawa, herbata, lampa, ręka, szkoła'],
          ['n', 'neutrum', '🟢', 'okno, mleko, drzewo, jabłko, słońce, morze, miasto, dziecko, serce, oko, ucho, jajko, łóżko, krzesło, imię, zwierzę'],
        ]),
      set('ru-genus', 'Ryska: vilket genus?', '📔',
        'Tips: konsonant på slutet = maskulinum, -а/-я = femininum, -о/-е = neutrum. -ь kan vara båda.', [
          ['m', 'maskulinum', '🔵', 'дом, стол, стул, кот, брат, город, хлеб, день, папа'],
          ['f', 'femininum', '🔴', 'книга, мама, машина, улица, вода, рыба, ночь, дверь'],
          ['n', 'neutrum', '🟢', 'окно, молоко, солнце, яблоко, море, слово, утро'],
        ]),
      set('sv-plural', 'Svenska: hur blir det i plural?', '📘',
        'Sortera efter pluraländelse. Tumregler: en-ord på -a → -or · de flesta andra en-ord → -ar · låneord och ord med betoning sist → -er · ett-ord på vokal → -n · ett-ord på konsonant → oförändrat.', [
          ['or', '-or', '🟣', 'en flicka|två flickor, en gata|två gator, en klocka|två klockor, en skola|två skolor, en lampa|två lampor, en väska|två väskor, en kyrka|två kyrkor, en blomma|två blommor, en vecka|två veckor, en tröja|två tröjor'],
          ['ar', '-ar', '🔵', 'en bil|två bilar, en stol|två stolar, en hund|två hundar, en pojke|två pojkar (slut-e:et försvinner), en dag|två dagar, en fågel|två fåglar (e:et försvinner), en sjö|två sjöar, en säng|två sängar, en nyckel|två nycklar (e:et försvinner), en arm|två armar'],
          ['er', '-er', '🟠', 'en telefon|två telefoner, en park|två parker, en dator|två datorer, en film|två filmer, en restaurang|två restauranger, en stad|två städer (vokalen byts), en bok|två böcker (vokalen byts), en hand|två händer (vokalen byts), en fot|två fötter (vokalen byts), en tand|två tänder (vokalen byts)'],
          ['n', '-n', '🟢', 'ett äpple|två äpplen, ett hjärta|två hjärtan, ett piano|två pianon, ett frimärke|två frimärken, ett ställe|två ställen, ett leende|två leenden, ett meddelande|två meddelanden'],
          ['0', 'oförändrat', '⚪', 'ett hus|två hus, ett barn|två barn, ett bord|två bord, ett träd|två träd, ett år|två år, ett ord|två ord, ett djur|två djur, ett lejon|två lejon, ett glas|två glas, ett fönster|två fönster, en lärare|två lärare (en-ord på -are är oförändrade)'],
        ]),
      set('sv-verb', 'Svenska: oregelbundna verb efter mönster', '📘',
        'Starka verb byter vokal i ett fast mönster: infinitiv – preteritum – supinum. Lär dig mönstret, så kan du böja verb du aldrig sett! Sortera verben efter vilket mönster de följer.', [
          ['iau', 'i – a – u', '🔵', 'springa|sprang – har sprungit, dricka|drack – har druckit, binda|band – har bundit, finna|fann – har funnit, sitta|satt – har suttit, spricka|sprack – har spruckit'],
          ['iei', 'i – e – i', '🟢', 'bita|bet – har bitit, skriva|skrev – har skrivit, rida|red – har ridit, stiga|steg – har stigit, glida|gled – har glidit, vrida|vred – har vridit'],
          ['you', 'y/ju – ö – u', '🟣', 'flyga|flög – har flugit, bjuda|bjöd – har bjudit, sjunga|sjöng – har sjungit, frysa|frös – har frusit, ljuga|ljög – har ljugit, krypa|kröp – har krupit'],
          ['aoa', 'a/å – o – a', '🟠', 'fara|for – har farit, dra|drog – har dragit, ta|tog – har tagit, slå|slog – har slagit'],
          ['äau', 'ä – a – u', '🔴', 'bära|bar – har burit, skära|skar – har skurit, stjäla|stal – har stulit'],
        ]),
      set('sv-partikel', 'Svenska: vilken partikel? (partikelverb)', '📘',
        'Partikelverb är verb + ett litet ord som ändrar betydelsen helt: känna igen, tycka om, hålla med. Partikeln är betonad och står kvar efter "inte": "Jag känner inte igen henne." Sortera verben efter vilken partikel som fattas.', [
          ['igen', 'igen', '🔵', 'känna ___ (se att man mött någon förut)|känna igen: Känner du inte igen henne?, komma ___ (uppmuntran: försök igen!)|komma igen: Kom igen nu!, stänga ___ (stänga helt)|stänga igen: Stäng igen dörren!, ta ___ (få tillbaka det man missat)|ta igen: Jag måste ta igen sömnen.'],
          ['om', 'om', '🟢', 'tycka ___ (gilla)|tycka om: Jag tycker inte om kaffe., tänka ___ (ändra sig)|tänka om: Vi måste tänka om., göra ___ (göra en gång till)|göra om: Gör om uppgiften!, säga ___ (upprepa)|säga om: Kan du säga om det?'],
          ['upp', 'upp', '🟣', 'ge ___ (sluta försöka)|ge upp: Ge inte upp!, ta ___ (börja prata om)|ta upp: Hon tog upp frågan på mötet., säga ___ sig (sluta på jobbet)|säga upp sig: Han sa upp sig i går., ringa ___ (ringa till någon)|ringa upp: Jag ringer upp dig sen.'],
          ['med', 'med', '🟠', 'hålla ___ (tycka likadant)|hålla med: Jag håller inte med dig., följa ___ (gå tillsammans)|följa med: Följer du med på bio?, hänga ___ (förstå och hinna med)|hänga med: Hänger du med?, vara ___ (delta)|vara med: Får jag vara med?'],
          ['ut', 'ut', '🔴', 'se ___ (ha ett visst utseende)|se ut: Hur ser han ut?, räkna ___ (lösa ett tal)|räkna ut: Räkna ut svaret!, ta ___ pengar (hämta från banken)|ta ut: Jag ska ta ut pengar., hålla ___ (orka länge)|hålla ut: Håll ut – snart klart!'],
          ['av', 'av', '⚪', 'stänga ___ (slå ifrån)|stänga av: Stäng av telefonen!, ta ___ sig (klä av sig)|ta av sig: Ta av dig skorna., hoppa ___ (sluta med något)|hoppa av: Hon hoppade av kursen., gå ___ (brytas i två delar)|gå av: Pinnen gick av.'],
        ]),
      set('sv-bildligt', 'Svenska: bokstavligt eller bildligt?', '📘',
        'Samma verb + partikel kan betyda något helt konkret – eller något bildligt. Avgör vilket i varje mening.', [
          ['bok', 'bokstavligt', '🔵', 'ta upp en bok från golvet|lyfta upp den, gå ut med hunden|gå utomhus, lägga ner pennan|lägga den på bordet, hoppa av bussen|kliva av, köra in i garaget|köra in bilen, bära ut soporna|bära ut dem'],
          ['bild', 'bildligt', '🟣', 'ta upp en fråga på mötet|börja prata om den, gå ut skolan|ta examen, lägga ner ett projekt|sluta med det, hoppa av utbildningen|sluta med den, köra fast med en uppgift|inte komma vidare, stå ut med oljudet|tåla det'],
        ]),
    ],
  });
})();
