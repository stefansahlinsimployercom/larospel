(window.MATVAL ||= []).push(
  { id:'mv-bygga', name:'Bygga och konstruera', icon:'🏗️', desc:'Bro, cykelram, hus, fönster, kabel och rör. Stål, aluminium, trä, betong, kolfiber, glas, plast och koppar: inget material är bäst överallt.', cases:[
    { q:'En gång- och cykelbro ska spänna 40 meter över en å. Budgeten är begränsad, underhållet ska vara lågt och bron ska stå i 80 år i fuktigt klimat. Vikten spelar mindre roll eftersom bron byggs på plats med kran.',
      opts:[
        {n:'Förspänd betong', v:'best', why:'Billig, tål tryck mycket bra och rostar inte i sig. Den tunga vikten är ingen nackdel för en kort bro, och stålet inuti skyddas av betongen. Ni betalar med tung gjutning och sprickrisk om skyddet brister.'},
        {n:'Kolfiberkomposit', v:'bad', why:'Mycket stark och lätt, men många gånger dyrare per kilo och onödigt lyx när vikten inte är problemet.'},
        {n:'Obehandlat kolstål', v:'ok', why:'Starkt och snabbt att montera, men det rostar i fuktig miljö och måste målas om med jämna mellanrum, vilket kostar över 80 år.'},
        {n:'Konstruktionsträ (limträ)', v:'ok', why:'Lätt, förnybart och trevligt, och fungerar bra för gångbroar. Men fukt kräver noggrant väderskydd för att undvika röta, och 40 meter är i det längre laget.'}
      ], lesson:'När vikten inte spelar roll och livslängden gör det: välj det billiga, tunga och tåliga. Lätta dyra material lönar sig när vikten kostar något.' },

    { q:'Du ska välja ram till en vanlig pendlarcykel som står ute dygnet runt. Den ska vara billig, hålla länge och gå att reparera i en vanlig cykelverkstad. Några hundra gram extra vikt märks inte i vardagen.',
      opts:[
        {n:'Kolfiber', v:'bad', why:'Lägst vikt och stel, men dyr, känslig för slag och svår att reparera. Kolfiberns styrka kommer till sin rätt först när varje gram räknas, som på racercyklar.'},
        {n:'Stål (kromolybden)', v:'ok', why:'Tålig, lätt att svetsa och reparera och fjädrar behagligt. Tyngre än aluminium och rostar om lacken skadas.'},
        {n:'Aluminium', v:'best', why:'Ungefär en tredjedel av stålets densitet, rostar inte som stål och är billigt att tillverka i serie. Ni betalar med att den är stelare och tröttar tidigare än stål vid upprepad belastning.'},
        {n:'Massivt trä', v:'bad', why:'Går att göra, men fuktkänsligt, tjockt och svårt att få både lätt och hållbart för rörliga delar.'}
      ], lesson:'Vardagscykel: aluminium eller stål efter pris och reparerbarhet. Kolfiber är för när prestanda väger tyngre än pris och tålighet.' },

    { q:'Ni bygger ett 4-våningshus i bostadsmiljö. Ni vill ha lägre klimatpåverkan, snabb montering och bra brandsäkerhet enligt byggreglerna. Marken är bra, inga extrema laster.',
      opts:[
        {n:'Stomme i korslimmat trä (KL-trä)', v:'best', why:'Lagrar kol, är lätt och går att prefabricera så monteringen blir snabb. Tjockt trä förkolnar långsamt i brand, så bärförmågan finns kvar. Ni betalar med fuktskydd under bygget och krav på ljudisolering.'},
        {n:'Stomme i armerad betong', v:'ok', why:'Mycket brandsäkert och bra ljudisolering, men cementtillverkning släpper ut mycket koldioxid och bygget går långsammare.'},
        {n:'Stålstomme utan brandskydd', v:'bad', why:'Stål tappar mycket av sin hållfasthet vid cirka 500-600 grader och kan då ge vika. Utan brandskydd klarar det inte kraven.'},
        {n:'Stomme i plast', v:'bad', why:'Plast brinner, mjuknar vid låg temperatur och är för mjuk för bärande byggnader av den här storleken.'}
      ], lesson:'Klimat och byggtakt pekar mot trä, brand och ljud mot betong. Fråga alltid vad som är viktigast och vad ni får betala för det.' },

    { q:'Ett hus i Norrland ska få nya fönster. Ägaren vill minimera värmeförlusterna och är beredd att betala mer i inköp för att spara energi i många år.',
      opts:[
        {n:'Enkelglas', v:'bad', why:'Billigt, men glas leder värme ganska bra och en enda skiva isolerar knappt alls.'},
        {n:'Tvåglas med luft', v:'ok', why:'Luftspalten isolerar, men gammal standard. Ni får märkbart större värmeförlust än med modern teknik.'},
        {n:'Treglas med lågemissionsbeläggning och ädelgas', v:'best', why:'Flera skikt med gasfyllning (argon) leder värme dåligt och beläggningen reflekterar värmestrålning tillbaka in. Ni betalar med högre pris, tyngre fönster och att mindre solvärme släpps in.'},
        {n:'Plexiglas (akryl) i ensam skiva', v:'bad', why:'Lätt och slagtåligt, men repas lätt, åldras av sol och isolerar inte bättre än en glasskiva.'}
      ], lesson:'Isolering handlar om att bromsa värmeflödet: flera skikt, gasspalt och beläggning. Det dyra valet betalar sig i kallt klimat.' },

    { q:'Ni ska bygga en skorsten med rökgasrör för en pelletspanna. Rökgaserna kan vara sura och kondensera. Röret ska hålla i decennier och vara enkelt att montera i ett befintligt hus.',
      opts:[
        {n:'Syrafast rostfritt stål', v:'best', why:'Tål värme och sur kondens utan att rosta, är tunnt och lätt att montera. Ni betalar med högre materialkostnad än vanligt stål.'},
        {n:'Vanligt kolstål', v:'bad', why:'Billigt, men sura rökgaser och kondens ger snabb rost, och röret kan läcka på några år.'},
        {n:'Koppar', v:'bad', why:'Värmeledande och korrosionståligt i många miljöer, men svavelhaltiga rökgaser angriper koppar och priset är högt.'},
        {n:'Vanlig PVC-plast', v:'bad', why:'Mjuknar och kan ge giftiga gaser vid de temperaturer som förekommer. Plast används bara i vissa lågtempererade pannor med särskilda rör.'}
      ], lesson:'Korrosion och värme avgör: syrafast rostfritt tål både sur kondens och hög temperatur. Billigt stål blir dyrt när det måste bytas.' },

    { q:'En gaffeltruck ska lyfta 3 ton och gafflarna utsätts för stötar, slitage och vridning varje dag. De ska aldrig brytas plötsligt, och de får gärna vara reparerbara.',
      opts:[
        {n:'Seghärdat stål', v:'best', why:'Tål höga laster och är segt, så det böjer sig och varnar innan det går av. Ni betalar med tyngd, men tyngd är faktiskt en fördel för att truckens motvikt ska fungera.'},
        {n:'Gjutjärn', v:'bad', why:'Starkt i tryck men sprött. Vid en stöt kan det brista utan förvarning, vilket är farligt under last.'},
        {n:'Aluminium', v:'ok', why:'Lättare, men mjukare och slits fortare. Går att använda för lättare gafflar, inte för hård daglig tung drift.'},
        {n:'Kolfiberkomposit', v:'bad', why:'Mycket stark vid dragning, men tål punktstötar och slitage sämre och är dyr att byta.'}
      ], lesson:'Där plötsliga brott är farliga: välj segt material som böjs före det brister, inte ett sprött som går av med en smäll.' },

    { q:'Ni ska dra en 400 kV-ledning över 30 mil mellan master. Ledarna hänger fritt mellan stolparna, så egenvikten är ett stort problem. Elförlusten ska vara låg men kostnaden per kilometer spelar roll.',
      opts:[
        {n:'Aluminium med stålkärna', v:'best', why:'Aluminium leder ungefär 60 procent så bra som koppar men väger bara en tredjedel per volym och är billigare. Stålkärnan bär dragkraften. Ni betalar med att ledaren behöver större tvärsnitt än koppar.'},
        {n:'Rena kopparledare', v:'ok', why:'Bästa ledningsförmågan, men tyngre och dyrare, så mastavståndet krymper och kostnaden stiger.'},
        {n:'Bara stål', v:'bad', why:'Stål leder el mycket sämre och ger stora förluster, även om det är starkt.'},
        {n:'Guld', v:'bad', why:'Leder el utmärkt men är absurt dyrt och tungt. Guld används för små kontakter, inte kilometervis.'}
      ], lesson:'Vid långa hängande ledare slår vikt per ledningsförmåga rent ledningsvärde. Koppar vinner inomhus där utrymmet är trångt, aluminium utomhus i långa drag.' },

    { q:'Ett tappvattenrör ska installeras i ett nytt flerbostadshus. Det ska vara korrosionståligt, hygieniskt och hålla i 50 år, och kostnaden för montering spelar stor roll.',
      opts:[
        {n:'Tvärbundet PEX-rör (plast)', v:'best', why:'Flexibelt, korrosionsfritt, lätt och snabbt att montera med få skarvar. Ni betalar med att det är känsligt för UV-ljus och inte tål höga temperaturer lika bra som metall.'},
        {n:'Kopparrör', v:'ok', why:'Beprövat och långlivat, men dyrare och mer arbete att löda. Surt eller mjukt vatten kan ge gropfrätning.'},
        {n:'Galvaniserat stålrör', v:'bad', why:'Zinkskiktet nöts bort med tiden, röret rostar inifrån och vattnet blir brunt, vilket gör att det mest förekommer i gamla hus.'},
        {n:'Gjutjärnsrör', v:'bad', why:'Används för avlopp där tyngd dämpar ljud, men det är tungt och rostar för tappvatten.'}
      ], lesson:'Tappvatten: plast eller koppar. Plast vinner på pris och montering, koppar på värmetålighet och beprövad livslängd.' },

    { q:'Ett sporthall-tak ska spänna 60 meter utan mellanpelare. Taket måste vara lätt eftersom bärande väggarna annars blir tjocka och dyra, och det ska tåla snölast.',
      opts:[
        {n:'Limträbalkar eller stålfackverk', v:'best', why:'Båda har hög hållfasthet i förhållande till vikten, så de kan spänna långt utan stöd. Trä är varmare och billigare, stål smalare och mer brandkänsligt. Ni väljer efter brandkrav och estetik.'},
        {n:'Armerad betongbalk', v:'bad', why:'Betong är starkt i tryck men tungt, så en 60 meter lång balk får enorm egenvikt som den själv måste bära.'},
        {n:'Tegelvalv', v:'bad', why:'Tegel tål tryck, men ett så brett valv skulle bli mycket tungt och kräva massiva stöd vid sidorna.'},
        {n:'Aluminiumplåt som enda bärverk', v:'bad', why:'Lätt, men aluminium är mjukare än stål, så plåten skulle böja sig kraftigt över så lång sträcka.'}
      ], lesson:'Långa spännvidder kräver högt förhållande mellan hållfasthet och vikt (specifik hållfasthet): trä och stål i stället för betong.' },

    { q:'Golvet i en tung lagerlokal ska klara tunga truckar, slitage och kemikaliespill. Golvet ska hålla i många år med minimalt underhåll.',
      opts:[
        {n:'Slipad, hårdgjord betong med ytbehandling', v:'best', why:'Tål tryck och slitage mycket väl och är billig per kvadratmeter. Ni betalar med att betong kan damma och måste förseglas mot kemikalier.'},
        {n:'Trägolv', v:'bad', why:'Slits ner av truckhjul och tar upp kemikalier och fukt.'},
        {n:'Plastmatta (vinyl)', v:'ok', why:'Lätt att torka av, men tunn och kan skadas av punktlaster och skarpa föremål.'},
        {n:'Glasgolv', v:'bad', why:'Starkt i tryck men dyrt och halt, och kan spricka vid punktstötar.'}
      ], lesson:'För tung drift: hårt, billigt och tåligt trumfar vackert. Hård yta plus försegling mot kemikalier.' },

    { q:'Ni ska bygga en stor ställning för en tillfällig konsert som monteras och plockas ner varje vecka. Delarna ska vara lätta att bära för två personer men bära tunga scenljus.',
      opts:[
        {n:'Aluminiumrör', v:'best', why:'Lätt, rostar inte och är lätt att förflytta. Ni betalar med lägre styvhet än stål, så ni behöver tjockare rör eller tätare stöd för samma bärförmåga.'},
        {n:'Stålrör', v:'ok', why:'Starkare och styvare, men betydligt tyngre att bära och montera varje vecka.'},
        {n:'Betong', v:'bad', why:'Orimligt tungt för något som ska flyttas varje vecka.'},
        {n:'Glasfiberkomposit', v:'ok', why:'Lätt och elektriskt isolerande, men dyrare och mer skadekänsligt än aluminium.'}
      ], lesson:'Rörligt och återanvänt: prioritera låg vikt. Aluminium ger lättbärighet till priset av styvhet.' },

    { q:'Ni ska välja material för en stor bro över havet, med stålvajrar som bär bron. Vajrarna ska vara extremt starka, tåla salt och vara billiga nog för kilometer av kabel.',
      opts:[
        {n:'Högvärdig galvaniserad stålvajer', v:'best', why:'Stål med mycket hög draghållfasthet, ofta cirka 1800 megapascal i vajertråd, och zinkskikt som skydd mot salt. Ni betalar med tyngd och att kablarna måste inspekteras och avfuktas.'},
        {n:'Kopparvajer', v:'bad', why:'Mjukt och svagt jämfört med stål, och för dyrt för långa kabellängder.'},
        {n:'Tråd av rent aluminium', v:'bad', why:'För låg hållfasthet för bärande vajrar i den här storleken.'},
        {n:'Naturfiberrep', v:'bad', why:'Ruttnar i salt och fukt och har långt lägre styrka.'}
      ], lesson:'Dragkrafter: stål har oslagbar draghållfasthet per krona. Salt kräver skydd som zink eller avfuktning.' },

    { q:'Ni ska göra utvändig beklädnad (fasad) på ett lågt hus vid kusten. Den ska tåla blåst, salt och sol, vara lättskött och inte rosta.',
      opts:[
        {n:'Behandlat trä eller fibercement', v:'best', why:'Rostar inte, tål saltmiljö och går att få i många utseenden. Trä kräver ytbehandling, fibercement är tyngre men underhållsfritt.'},
        {n:'Obehandlad stålplåt', v:'bad', why:'Rostar snabbt av salt i luften.'},
        {n:'Koppar', v:'ok', why:'Bildar skyddande patina och håller i generationer, men är dyrt och förändrar utseende med åren.'},
        {n:'Vanligt fönsterglas hela vägen', v:'bad', why:'Släpper in för mycket värme, är sprött och ger dålig isolering.'}
      ], lesson:'Kustmiljö: välj material som inte rostar eller som skyddar sig själva. Koppar patinerar, stål behöver ytskydd.' }
  ]},

  { id:'mv-vardag', name:'Vardagsföremål', icon:'🏠', desc:'Kokkärl, flaskor, kläder, hjälmar och skor. Vilket material som är bäst beror på vad du ska använda det till.', cases:[
    { q:'Du ska köpa en stekpanna till ett kök med gasspis. Du vill ha jämn värme och kan tänka dig att den är tung, men du vill inte hålla på med att skura bort kladd varje gång.',
      opts:[
        {n:'Gjutjärn', v:'ok', why:'Håller värmen extremt bra och blir nästan non-stick när den är inbränd. Ni betalar med tyngd, att den rostar om den diskas fel och långsam uppvärmning.'},
        {n:'Aluminium med non-stick-beläggning', v:'best', why:'Aluminium leder värme cirka 12 gånger bättre än rostfritt stål, så värmen sprids jämnt, och beläggningen gör att maten inte fastnar. Ni betalar med att beläggningen slits och inte tål för hög värme.'},
        {n:'Rostfritt stål utan kärna', v:'bad', why:'Leder värme dåligt, så det blir heta fläckar där maten bränner fast.'},
        {n:'Keramikkärl rakt över låga', v:'bad', why:'Keramik är sprött och spricker av snabba temperaturskillnader om det inte är gjort för direkt låga.'}
      ], lesson:'Jämn stekning kräver bra värmeledning. Gjutjärn håller värmen, aluminium sprider den snabbt. Välj efter hur du lagar mat.' },

    { q:'Ni ska välja kastrull för att koka sås med mjölk och syror, som tomat och citron. Den ska inte reagera med maten eller ge metallsmak, och ska tåla diskmaskin.',
      opts:[
        {n:'Rostfritt stål med aluminium- eller kopparkärna', v:'best', why:'Rostfritt är kemiskt tröga och reagerar inte med syror, och kärnan sprider värmen. Ni betalar med högre pris än enkla kastruller.'},
        {n:'Oemaljerat gjutjärn', v:'bad', why:'Syra löser järn, ger metallsmak och skadar den inbrända ytan.'},
        {n:'Blank koppar utan foder', v:'bad', why:'Koppar reagerar med syror och kan ge giftiga kopparsalter. Därför har riktiga kopparkärl ett foder av tenn eller rostfritt.'},
        {n:'Obehandlat aluminium', v:'ok', why:'Fungerar för det mesta, men sura rätter kan lösa upp lite aluminium och missfärga både kärl och mat.'}
      ], lesson:'Syra och metall: välj kemiskt tröga ytor som rostfritt eller emalj. Reaktiva metaller kräver foder.' },

    { q:'Ni ska välja ugnsform för ugnsrätter som går direkt från frysen till 200 graders ugn ibland. Den ska inte spricka.',
      opts:[
        {n:'Borosilikatglas', v:'ok', why:'Låg värmeutvidgning gör det motståndskraftigt mot temperaturchock, men extrema skillnader kan ändå ge sprickor.'},
        {n:'Aluminium eller rostfri plåt', v:'best', why:'Metall spricker inte av temperaturskillnader och leder värme snabbt. Ni betalar med att maten kan fastna lättare och att metallen kan reagera med mycket sura rätter.'},
        {n:'Tunn porslinsform', v:'bad', why:'Porslin utvidgas ojämnt vid chock och kan spricka.'},
        {n:'Plast (polypropen)', v:'bad', why:'Tål inte 200 grader och mjuknar eller smälter.'}
      ], lesson:'Temperaturchock sprickbildar spröda material. Metall tål det, medan glas och keramik behöver låg värmeutvidgning.' },

    { q:'Ni ska välja kläder för en lång vandring i regnigt och kallt väder. Du ska svettas och bli blöt, men du får inte frysa.',
      opts:[
        {n:'Ull närmast kroppen', v:'best', why:'Ull isolerar även när den är fuktig och binder fukt utan att kännas kall. Ni betalar med högre pris, att det torkar långsamt och att det kan klia.'},
        {n:'Bomull', v:'bad', why:'Suger upp mycket vatten, torkar långsamt och kyler kroppen när den är blöt. Därför säger friluftsfolk att bomull dödar.'},
        {n:'Syntet (polyester)', v:'ok', why:'Torkar snabbt och är billigt och lätt, men isolerar mindre när det är blött och kan bli luktande.'},
        {n:'Tät gummiregnrock utan ventilation', v:'bad', why:'Håller regnet ute men släpper inte ut svett, så du blir blöt inifrån.'}
      ], lesson:'Vid kyla och väta: material som isolerar även när de är fuktiga (ull, syntet), inte bomull.' },

    { q:'Du ska välja t-shirt för varma sommardagar när du ska sitta still och vara mestadels lugn.',
      opts:[
        {n:'Bomull', v:'best', why:'Andas bra och känns mjuk mot huden, och i stilla värme spelar den långsamma torkningen mindre roll. Ni betalar med att den blir tung och kall om du svettas mycket.'},
        {n:'Polyester träningströja', v:'ok', why:'Torkar snabbt, men kan kännas varm och hålla kvar lukt.'},
        {n:'Tjock ullströja', v:'bad', why:'Fel i värmen. Ullen isolerar när du vill bli av med värme.'},
        {n:'Läder', v:'bad', why:'Släpper nästan inte igenom fukt, så det blir kvavt.'}
      ], lesson:'Det finns inget bästa tyg. Bomull passar lugn värme, syntet passar aktivitet och snabb torkning.' },

    { q:'Du ska välja en vattenflaska som ska hålla vatten kallt hela dagen, tåla att tappas i trottoar och inte ge smak.',
      opts:[
        {n:'Dubbelväggig rostfri stålflaska med vakuum', v:'best', why:'Vakuumet stoppar värmeledning och konvektion, och rostfritt är tåligt och smakneutralt. Ni betalar med högre vikt och pris.'},
        {n:'Glasflaska', v:'ok', why:'Helt smakneutral, men går sönder när den tappas och är tung.'},
        {n:'Tunn engångsplast (PET)', v:'ok', why:'Lätt och billig, men isolerar inte och bryts ned till mikroplast om den återanvänds mycket.'},
        {n:'Aluminium utan insida', v:'bad', why:'Rent aluminium kan reagera med sura drycker, så flaskor har ett lackerat foder.'}
      ], lesson:'Isolering kommer från vakuum eller luftspalt, inte från materialet i sig. Rostfritt är tåligt, glas är tröga men sprött.' },

    { q:'Du ska välja förpackning till en kolsyrad läsk som ska stå i butik i månader. Den ska hålla koldioxiden inne, vara lätt att återvinna och billig i miljonupplagor.',
      opts:[
        {n:'Aluminiumburk', v:'best', why:'Helt gastät, lätt och snabbkyld, och aluminium återvinns med bara cirka 5 procent av energin som krävs för ny tillverkning. Ni betalar med att nytillverkning är mycket energikrävande.'},
        {n:'PET-flaska', v:'ok', why:'Lätt och slagtålig, men koldioxid sipprar ut sakta, så läsken blir avslagen med tiden.'},
        {n:'Papp utan beläggning', v:'bad', why:'Tål inte kolsyretryck och blir blöt.'},
        {n:'Tjock glasflaska', v:'ok', why:'Gastät och återvinningsbar, men tung, vilket ger höga transportkostnader.'}
      ], lesson:'Förpackningar handlar om barriär, vikt och återvinning. Aluminium vinner på tätt och lätt, glas på inert men tung.' },

    { q:'Du ska välja en förpackning till färska grönsaker som ska hålla fräscha i en vecka i kyldisk. Den ska släppa igenom lagom mycket gas så att grönsakerna andas.',
      opts:[
        {n:'Perforerad eller andningsbar plastfilm', v:'best', why:'Styr utbytet av syre och koldioxid så grönsakerna inte ruttnar. Ni betalar med att plast är svår att återvinna när den är tunn och blandad.'},
        {n:'Tätt förslutet aluminium', v:'bad', why:'Helt gastät, så grönsakerna kvävs och ruttnar i sin egen fukt.'},
        {n:'Konservburk', v:'bad', why:'Tål lång förvaring men kräver upphettning som förstör fräschören.'},
        {n:'Kraftpapper', v:'ok', why:'Släpper ut fukt och återvinns lätt, men skyddar dåligt mot uttorkning och mekanisk skada.'}
      ], lesson:'Färskvara behöver reglerad gasgenomgång. Totalt tät är inte alltid bäst.' },

    { q:'En tandläkare ska laga ett hål i en kindtand som tuggar hårt. Fyllningen ska hålla i många år, tåla slitage och inte skada kroppen.',
      opts:[
        {n:'Komposit (plast med glaspartiklar)', v:'best', why:'Matchar tandens färg, binder till tanden och kräver mindre bortborrning. Ni betalar med att den slits snabbare och kan krympa något när den härdar.'},
        {n:'Guldinlägg', v:'ok', why:'Extremt hållbart och biokompatibelt, men mycket dyrt och syns.'},
        {n:'Amalgam', v:'ok', why:'Hållbart och billigt, men innehåller kvicksilver och har förbjudits i många länder av miljöskäl.'},
        {n:'Vanligt glas', v:'bad', why:'Sprött, så det spricker vid tuggning och binder dåligt till tanden.'}
      ], lesson:'Biokompatibilitet och slitage kräver kompromiss mellan hållbarhet, utseende, pris och miljö.' },

    { q:'Ni ska välja hjälm för cykling. Den ska absorbera energi vid en olycka, vara lätt och billig, men den ska bara klara ett slag.',
      opts:[
        {n:'Skyddsskal av plast med EPS-skum (frigolit) inuti', v:'best', why:'Skummet kläms ihop vid slaget och tar upp energin så hjärnan utsätts för mindre kraft. Ni betalar med att skummet är engångsskydd som måste bytas efter en krock.'},
        {n:'Massivt stål', v:'bad', why:'Starkt, men det studsar och överför kraften till huvudet, och dessutom tungt.'},
        {n:'Hård keramik', v:'bad', why:'Sprött och ger ingen energiupptagning, utan splittras och är tungt.'},
        {n:'Tunn textilmössa', v:'bad', why:'Ger i princip inget skydd mot slag.'}
      ], lesson:'Skydd handlar om att ta upp energi under längre tid, inte att vara hårt. Deformerbart skum slår stål.' },

    { q:'Ni ska välja sula till löparskor för asfalt. Den ska dämpa steg, vara lätt och inte slitas ut på 70 mil.',
      opts:[
        {n:'EVA- eller TPU-skum med slitgummi under', v:'best', why:'Skummet ger dämpning och lätt vikt, och gummiplattorna under skyddar mot asfaltens slitage. Ni betalar med att skum tappar dämpning efter hundratals mil.'},
        {n:'Massivt läder', v:'bad', why:'Slitstarkt men tungt och dämpar knappt.'},
        {n:'Hårdplast', v:'bad', why:'Hård och ger stötar rakt in i lederna.'},
        {n:'Naturligt trä', v:'bad', why:'Styvt och tungt, och dämpar inte alls.'}
      ], lesson:'Kombinera material: mjukt där man behöver dämpa, hårt där man behöver slitstyrka.' },

    { q:'Ni ska isolera en vind i ett gammalt hus. Det ska vara billigt, enkelt att lägga ut och inte kräva specialverktyg. Fukt kan förekomma.',
      opts:[
        {n:'Mineralull (glas- eller stenull)', v:'best', why:'Billig, brandsäker och släpper igenom ånga så vinden kan torka. Isolerförmågan beror på stillastående luft mellan fibrerna. Ni betalar med klåda och att isoleringen sjunker ihop om den blir blöt.'},
        {n:'Cellplast (EPS)', v:'ok', why:'Isolerar bra och tål fukt, men brinner och släpper inte igenom ånga lika bra.'},
        {n:'Betong', v:'bad', why:'Leder värme långt bättre än isolering och är extremt tungt.'},
        {n:'Aluminiumfolie som enda lager', v:'bad', why:'Reflekterar värmestrålning, men utan luftspalt ger tunn folie nästan ingen isolering.'}
      ], lesson:'Bra isolering fångar stillastående luft. Se upp med fukt, brand och ånga, inte bara isolertal.' },

    { q:'Ni ska tillverka leksaker till små barn som stoppar allt i munnen. Leksakerna ska tåla att tappas, tvättas och vara säkra kemiskt.',
      opts:[
        {n:'Massivt, obehandlat trä eller säker plast (t.ex. polypropen)', v:'best', why:'Tåliga och utan giftiga mjukgörare. Ni betalar med att trä kan flisa sig om det är dåligt gjort och att plast måste vara fri från skadliga tillsatser.'},
        {n:'Mjuk PVC med ftalater', v:'bad', why:'Ftalater är mjukgörare som är begränsade i leksaker eftersom de kan påverka hormonsystemet.'},
        {n:'Blyhaltigt målat metallgods', v:'bad', why:'Bly är giftigt och förbjudet i leksaker.'},
        {n:'Små magneter inbyggda löst', v:'bad', why:'Om barnet sväljer flera kan de hålla fast i tarmen och ge allvarliga skador.'}
      ], lesson:'För barn går säkerhet före allt: välj material utan skadliga tillsatser och utan små delar som kan lossna.' }
  ]},

  { id:'mv-teknik', name:'Teknik och extrema miljöer', icon:'🚀', desc:'Värmesköldar, kärnreaktorer, implantat, solceller och havsmiljö. När miljön är extrem blir avvägningarna skarpa.', cases:[
    { q:'En kapsel ska återvända från rymden och möta atmosfären i över 7 kilometer per sekund. Ytan når flera tusen grader, men vikten är dyr att skjuta upp och skölden får brännas en gång.',
      opts:[
        {n:'Ablativ värmesköld', v:'best', why:'Materialet förkolnas och förångas och för bort värmen med sig, så insidan hålls sval. Ni betalar med att skölden förbrukas och inte kan återanvändas.'},
        {n:'Tjock stålplåt', v:'bad', why:'Stål smälter vid cirka 1500 grader och leder värme in i kapseln, och är tungt.'},
        {n:'Aluminium', v:'bad', why:'Smälter vid cirka 660 grader, långt under temperaturen vid återinträde.'},
        {n:'Keramiska kakel (som rymdfärjan)', v:'ok', why:'Isolerar mycket bra och är återanvändbara, men sköra och dyra att underhålla. Passar delar som inte utsätts för det värsta.'}
      ], lesson:'När ingen metall överlever värmen: offra materialet i stället. Ablation tar värmen med sig.' },

    { q:'Ni ska välja kapslingsmaterial (hölje) för kärnbränsle i en vanlig lättvattenreaktor. Det ska tåla 300 grader och hett vatten och släppa igenom neutroner så reaktionen inte dör.',
      opts:[
        {n:'Zirkoniumlegering', v:'best', why:'Absorberar mycket få neutroner, tål hett vatten och är korrosionståligt. Ni betalar med högt pris och att den reagerar med ånga vid mycket höga temperaturer och bildar vätgas.'},
        {n:'Vanligt rostfritt stål', v:'ok', why:'Starkt och billigt, men absorberar mer neutroner och kräver då mer anrikat bränsle. Användes i äldre reaktorer.'},
        {n:'Bly', v:'bad', why:'Mjukt och smälter vid cirka 327 grader, så det klarar inte driften.'},
        {n:'Bor', v:'bad', why:'Bor fångar neutroner mycket effektivt och används i styrstavar, men det vore fel att packa bränslet i det.'}
      ], lesson:'Kärnteknik kräver material som släpper igenom neutroner (zirkonium) eller stoppar dem (bor, kadmium) beroende på uppgift.' },

    { q:'Ni ska välja ledare för en kraftkabel inomhus, där utrymmet är trångt och kabeln värms av strömmen. Plats är viktigare än vikt, och ni vill ha minsta möjliga motstånd.',
      opts:[
        {n:'Koppar', v:'best', why:'Mycket låg resistivitet, så samma ström ryms i tunnare kabel. Ni betalar med högre pris och vikt jämfört med aluminium.'},
        {n:'Aluminium', v:'ok', why:'Billigare och lättare, men behöver cirka 60 procent större tvärsnitt för samma ström och är svårare att koppla säkert.'},
        {n:'Rostfritt stål', v:'bad', why:'Leder el ungefär 30 gånger sämre än koppar och blir mycket varmt.'},
        {n:'Grafit', v:'bad', why:'Leder el, men mycket sämre än metall och är sprött.'}
      ], lesson:'Trångt: välj bäst ledningsförmåga per tvärsnitt (koppar). Vid långa hängande drag: välj lägst vikt per ledningsförmåga (aluminium).' },

    { q:'Ni ska överföra stora datamängder mellan två städer 100 kilometer isär. Det ska gå snabbt, tåla störningar och inte påverkas av åska.',
      opts:[
        {n:'Optisk fiber av glas', v:'best', why:'Ljus i glas ger mycket hög kapacitet och lite dämpning, och är immun mot elektriska störningar. Ni betalar med känsliga skarvar och att fibern kräver särskild utrustning.'},
        {n:'Kopparkabel', v:'bad', why:'Signalen dämpas kraftigt över så långa sträckor och påverkas av elektriska störningar.'},
        {n:'Aluminiumkabel', v:'bad', why:'Samma problem som koppar och sämre ledare.'},
        {n:'Radio via sändare', v:'ok', why:'Går att använda utan kabel, men har lägre kapacitet och är mer störningskänsligt än fiber.'}
      ], lesson:'För data över långa sträckor vinner ljus i glas över el i metall, eftersom förlusterna är mycket mindre.' },

    { q:'En höftprotes ska sitta i kroppen i över 20 år. Den måste tåla belastning miljontals gånger, inte rosta eller orsaka allergi, och kunna växa fast i benet.',
      opts:[
        {n:'Titanlegering', v:'best', why:'Bildar ett skyddande oxidskikt, är biokompatibelt och elasticiteten ligger närmare benets än stålets. Ni betalar med högt pris och att titan slits sämre mot sig självt i själva leden.'},
        {n:'Vanligt kolstål', v:'bad', why:'Rostar i kroppens salta miljö.'},
        {n:'Nickelrikt rostfritt stål i vissa varianter', v:'ok', why:'Starkt och billigt och används, men nickel kan ge allergi hos en del.'},
        {n:'Aluminium', v:'bad', why:'Mjukt och inte beprövat som implantat, och kan lösas upp i vävnad.'}
      ], lesson:'Implantat kräver biokompatibilitet, korrosionsskydd och utmattningstålighet. Titan är ett vanligt val men har sina begränsningar.' },

    { q:'Ni ska välja solcell för ett villatak. Den ska ha hög verkningsgrad per kvadratmeter, hålla i 25 år och vara kommersiellt beprövad till rimligt pris.',
      opts:[
        {n:'Kisel (monokristallint)', v:'best', why:'Mogen teknik med cirka 20 procent verkningsgrad, lång livslängd och lågt pris tack vare massproduktion. Ni betalar med att kisel är sprött och att tillverkningen kräver mycket energi.'},
        {n:'Galliumarsenid', v:'ok', why:'Högre verkningsgrad och används i rymden, men extremt dyra för tak.'},
        {n:'Perovskit ensam', v:'ok', why:'Lovande och billigt att tillverka, men tål fukt och värme dåligt och har ännu inte bevisat 25 års hållbarhet.'},
        {n:'Koppar', v:'bad', why:'Koppar är en ledare, inte en halvledare som gör om ljus till el.'}
      ], lesson:'Bästa tekniken i labbet är inte alltid bäst på taket. Beprövad livslängd och pris avgör i vardagen.' },

    { q:'Ni ska välja batterikemi för en stationär elbilsladdare i hus som används varje dag. Säkerhet och livslängd (många cykler) är viktigare än låg vikt.',
      opts:[
        {n:'Litiumjärnfosfat (LFP)', v:'best', why:'Stabil kemi, lägre brandrisk och tusentals cykler, och utan kobolt. Ni betalar med lägre energitäthet än NMC, vilket inte spelar roll när batteriet står stilla.'},
        {n:'Litium-nickel-mangan-kobolt (NMC)', v:'ok', why:'Högre energitäthet, vilket passar bilar, men dyrare, med kobolt och något större brandrisk.'},
        {n:'Blybatteri', v:'ok', why:'Billigt och beprövat, men tungt och klarar färre cykler och djupa urladdningar.'},
        {n:'Engångsbatteri (alkaliskt)', v:'bad', why:'Kan inte laddas om.'}
      ], lesson:'Stillastående lagring: tål vikt, så välj säkerhet och cykler. Mobilt: energi per kilo blir viktigare.' },

    { q:'Ni ska välja konstruktionsmaterial för skrovet på ett rymdfordon där varje kilo kostar mycket att skjuta upp. Det ska tåla stora laster och vibrationer vid uppskjutning.',
      opts:[
        {n:'Aluminium-litium eller kolfiberkomposit', v:'best', why:'Mycket hög hållfasthet i förhållande till vikten, så varje sparat kilo sänker uppskjutningskostnaden. Ni betalar med dyr tillverkning och svårare inspektion av dolda skador i komposit.'},
        {n:'Vanligt stål', v:'bad', why:'Starkt, men cirka tre gånger tyngre än aluminium för samma volym och därför dyrt.'},
        {n:'Betong', v:'bad', why:'Alldeles för tung.'},
        {n:'Rostfritt stål (specialfall)', v:'ok', why:'Används faktiskt på vissa moderna raketer eftersom det tål både extrem kyla och het återinträdesvärme, men är tungt.'}
      ], lesson:'Specifik hållfasthet (styrka per vikt) styr rymdteknik. Undantag finns när ett material klarar flera uppgifter.' },

    { q:'Ni ska välja material till en propeller till ett fartyg som ständigt är i saltvatten och utsätts för kavitation (små bubblor som slår sönder ytan).',
      opts:[
        {n:'Nickel-aluminiumbrons för propellern', v:'best', why:'Tål saltvatten och kavitation väl och går att gjuta. Ni betalar med högre pris än stål och med att brons är tyngre än aluminium.'},
        {n:'Vanligt kolstål utan skydd', v:'bad', why:'Rostar snabbt i saltvatten.'},
        {n:'Rostfritt stål 304', v:'ok', why:'Tål havsvatten sämre än 316 och kan få gropfrätning. Bättre än kolstål men inte optimalt.'},
        {n:'Obehandlat trä', v:'bad', why:'Ruttnar och angrips av skeppsmask och kan inte bära propellerlaster.'}
      ], lesson:'Saltvatten kräver korrosionsskydd. Brons, rostfritt av hög kvalitet (316 med molybden) och titan är vanliga val.' },

    { q:'En snabb arbetsbåt ska byggas för att vara lätt och tåla saltvatten utan målning. Man vill hålla vikten nere för bränslesparande och farten.',
      opts:[
        {n:'Marint aluminium (t.ex. 5083)', v:'best', why:'Aluminium bildar ett oxidskikt som skyddar och 5083 tål saltvatten bra. Ni betalar med att det är känsligt vid kontakt med andra metaller (galvanisk korrosion) och mjukare än stål.'},
        {n:'Kolstål', v:'ok', why:'Starkt och billigt, men tyngre och kräver rostskydd och målning.'},
        {n:'Betong', v:'bad', why:'Används i enstaka pråmar, men vore alldeles för tungt för en snabb båt.'},
        {n:'Koppar', v:'bad', why:'Tungt, dyrt och mjukt.'}
      ], lesson:'Aluminium skyddar sig själv med oxidhud och passar lätta båtar, men se upp för galvanisk korrosion mot andra metaller.' },

    { q:'Ni ska bygga en industriugn för keramik som körs vid 1600 grader i luft dygnet runt. Väggarna måste tåla värmen och isolera.',
      opts:[
        {n:'Eldfast tegel av alumina och kisel', v:'best', why:'Smälter först vid mycket högre temperatur, tål luft och isolerar. Ni betalar med att det är tungt, sprött och långsamt att värma upp.'},
        {n:'Rostfritt stål', v:'bad', why:'Smälter cirka 1400-1500 grader och mjuknar mycket tidigare.'},
        {n:'Molybden', v:'ok', why:'Smälter vid 2623 grader men oxiderar snabbt i luft vid hög temperatur, så det kräver vakuum eller skyddsgas.'},
        {n:'Aluminium', v:'bad', why:'Smälter vid cirka 660 grader.'}
      ], lesson:'Smältpunkt är inte allt: oxidation i luft gör att keramiska material ofta vinner över metaller i het luft.' },

    { q:'Ni ska göra en kraftig elektromagnet i en MRI-kamera som ska hålla ett starkt magnetfält dygnet runt utan att förlora energi som värme.',
      opts:[
        {n:'Supraledare (niob-titan) kyld med flytande helium', v:'best', why:'Har noll elektriskt motstånd under cirka 9 kelvin, så strömmen flyter utan förluster. Ni betalar med dyr kylning till nära absoluta nollpunkten och komplex teknik.'},
        {n:'Koppartråd', v:'ok', why:'Fungerar för svagare magneter, men ger enorma värmeförluster och kräver ständig kylning vid starka fält.'},
        {n:'Aluminiumtråd', v:'ok', why:'Ger samma problem som koppar, med lite högre motstånd.'},
        {n:'Rent järn', v:'bad', why:'Används i magnetkärnor, men leder el sämre än koppar och kan inte själv bilda ett starkt stabilt fält.'}
      ], lesson:'Noll motstånd kräver extrem kyla. Använd supraledare bara när förlusterna annars skulle vara orimliga.' },

    { q:'Ni ska välja kontaktmaterial för en kontakt i ett hörlursjack som ska sitta i fuktig miljö i tio år utan att få dålig kontakt.',
      opts:[
        {n:'Guldplätering över nickel', v:'best', why:'Guld oxiderar inte, så ytan förblir ledande. Ni betalar med högre pris, men eftersom skiktet är tunt som en hårsmån blir extrakostnaden liten.'},
        {n:'Blank koppar', v:'ok', why:'Leder bra men anlöper med tiden och bildar oxid som ger sämre kontakt.'},
        {n:'Obehandlat järn', v:'bad', why:'Rostar snabbt i fukt.'},
        {n:'Aluminium', v:'bad', why:'Bildar genast ett isolerande oxidskikt som ger dålig kontakt.'}
      ], lesson:'För små kontakter spelar korrosionsfri yta större roll än pris per kilo. Tunt guldskikt är billigt nog.' }
  ]}
);
