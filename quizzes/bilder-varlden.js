// Känn igen bilden: 20 landmärken (undviker de allra mest uppenbara) och tre djuruppsättningar på stigande svårighetsnivå.
// Alla w-titlar är kontrollerade mot Wikipedias REST-API (december 2026): miniatyren ligger på Commons.
(() => {
  const bilder = (window.TRACKS || []).find(t => t.id === 'bilder'); if (!bilder) return;
  const mk = (id, name, icon, rows) => {
    if (bilder.sets.some(s => s.id === id)) return;
    bilder.sets.push({ id, name, icon, items: rows.map(([n, w, info]) => ({ n, w: 'en:' + w, info })) });
  };

  mk('landmarken', 'Landmärken världen över', '🗺️', [
    ['Petra – Skattkammaren (Al-Khazneh)', 'Al-Khazneh', 'Huggen direkt ur sandstensberget av nabateerna för drygt 2 000 år sedan. Man tror att det var en gravbyggnad för en kung.'],
    ['Angkor Wat', 'Angkor_Wat', 'Världens största religiösa byggnad, i Kambodja. Byggdes på 1100-talet för hinduguden Vishnu och blev senare buddhistiskt tempel. Finns på Kambodjas flagga.'],
    ['Meteora', 'Meteora', 'Kloster uppe på höga stenpelare i Grekland. Munkarna byggde dem på 1300-talet för att få vara ifred – förr hissades man upp i nät.'],
    ['Bagan', 'Bagan', 'Över 2 000 tempel och pagoder på en slätt i Myanmar, byggda mellan 1000- och 1200-talen. Många skadades av jordbävningar.'],
    ['Moai (Påskön)', 'Moai', 'Jättestatyer huggna av Rapa Nui-folket i Stilla havet. Många står med ryggen mot havet och blickar ut över byarna.'],
    ['Potalapalatset (Lhasa)', 'Potala_Palace', 'Dalai Lamas vinterresidens i Tibet, på ett berg 3 700 meter över havet. Har över tusen rum.'],
    ['Himeji (Vita hägerns slott)', 'Himeji_Castle', 'Japans bäst bevarade feodala slott, från tidigt 1600-tal. Vitt som en häger som lyfter, därav smeknamnet.'],
    ['Chand Baori', 'Chand_Baori', 'En trappbrunn i Rajasthan med 3 500 trappsteg i 13 nivåer. Den ligger svalt – ner i brunnen är det upp till 5–6 grader kallare.'],
    ['Sigiriya (Lejonklippan)', 'Sigiriya', 'En kungsborg uppe på en 200 meter hög klippa i Sri Lanka, från 400-talet. Man gick in genom ett jättelejons käftar.'],
    ['Borobudur', 'Borobudur', 'Världens största buddhistiska tempel, på Java i Indonesien från 800-talet. Det är byggt som en gigantisk mandala med 72 stupor.'],
    ['Kappadokien', 'Cappadocia', 'Landskap i Turkiet med "älvskorstenar" av mjuk vulkanaska. Människor har huggit bostäder, kyrkor och hela underjordiska städer i berget.'],
    ['Atomium (Bryssel)', 'Atomium', 'Nio stålsfärer i form av en järnkristall, förstorad 165 miljarder gånger. Byggdes till världsutställningen 1958.'],
    ['Kinderdijk', 'Kinderdijk', 'Nederländerna: 19 väderkvarnar från 1700-talet som pumpade bort vattnet från låglänta marker.'],
    ['Skellig Michael', 'Skellig_Michael', 'Klippö utanför Irland där munkar bodde i bikupeliknande stenhyddor på 600-talet. Här filmades delar av Star Wars.'],
    ['Hallstatt', 'Hallstatt', 'By i Österrike vid en sjö, känd för sitt saltbruk i över 7 000 år. Gav namn åt en hel period av järnåldern.'],
    ['Preikestolen (Prekestolen)', 'Preikestolen', 'Klippplatå i Norge som reser sig ca 600 meter rakt upp ur Lysefjorden – ungefär 25 gånger 25 meter stor.'],
    ['Borgund stavkyrka', 'Borgund_Stave_Church', 'En av Norges bäst bevarade stavkyrkor, från 1100-talet. Byggd av stående stavar av furu, med drakhuvuden på taket.'],
    ['Salar de Uyuni', 'Salar_de_Uyuni', 'Världens största saltöken, i Bolivia. Efter regn blir den en gigantisk spegel som speglar himlen.'],
    ['Great Zimbabwe', 'Great_Zimbabwe', 'Ruinerna av en stenstad från 1100–1400-talen. Landet Zimbabwe har fått sitt namn från den – "stenhusen".'],
    ['Mont-Saint-Michel', 'Mont-Saint-Michel', 'Klosterö i Normandie som blir en ö vid högvatten – tidvattnet är bland Europas kraftigaste.'],
  ]);

  mk('djur-lite', 'Djur: lite okända', '🦦', [
    ['Surikat (Meerkat)', 'Meerkat', 'Små mangustdjur från södra Afrika som lever i grupper. Någon står alltid på vakt och varnar de andra.'],
    ['Kapybara', 'Capybara', 'Världens största gnagare, från Sydamerika. Trivs i vatten och tål sällskap av nästan vilka djur som helst.'],
    ['Röd panda', 'Red_panda', 'Inte släkt med jättepandan! Klättrar i träd i Himalaya och äter mest bambublad.'],
    ['Quokka', 'Quokka', 'Liten pungdjur från Australien som ser ut som att den ler. Bor främst på Rottnest Island.'],
    ['Axolotl', 'Axolotl', 'En salamander från Mexiko som aldrig växer upp helt – den behåller sina yttre gälar hela livet och kan regenerera förlorade kroppsdelar.'],
    ['Tapir', 'Tapir', 'Släkt med noshörningar och hästar, med en kort snabel (nosen). Lever i Sydamerika och Sydostasien.'],
    ['Jordsvin (Aardvark)', 'Aardvark', 'Afrikansk nattdjur som gräver ut termitbon med lång tunga. Betyder "jordgris" på afrikaans, men är inte släkt med grisar.'],
    ['Pangolin', 'Pangolin', 'Det enda däggdjuret som är täckt av fjäll. Rullar ihop sig till en boll när det är hotat och är tyvärr världens mest smugglade däggdjur.'],
    ['Stenbock (Alpine ibex)', 'Alpine_ibex', 'Vildget med enorma böjda horn som klättrar nästan lodräta bergssidor i Alperna.'],
    ['Okapi', 'Okapi', 'Giraffens närmaste släkting, från Kongo. Zebraränder på benen, men hals som en vanlig hjort. Upptäcktes först 1901.'],
    ['Vombat', 'Common_wombat', 'Pungdjur från Australien som gräver ihåliga bon. Dess bajs är kubformat – unikt bland djur.'],
    ['Kinkajou (Honungsbjörn)', 'Kinkajou', 'Nattaktiv klättrare från Mellan- och Sydamerika med gripsvans och lång tunga som den använder för att dricka nektar.'],
  ]);

  mk('djur-svart', 'Djur: svårare', '🐆', [
    ['Serval', 'Serval', 'Långbent afrikansk katt med jättestora öron. Den kan hoppa tre meter upp i luften för att fånga fåglar.'],
    ['Karakal', 'Caracal', 'Medelstor katt med svarta tofsar på öronen, från Afrika och Mellanöstern. Kan fånga fåglar i luften.'],
    ['Dugong', 'Dugong', 'Havsdäggdjur som betar sjögräs. Troligen grunden till myten om sjöjungfrur.'],
    ['Spökdjur (Tarsier)', 'Tarsier', 'Liten primat från Sydostasien med de största ögonen i förhållande till kroppen av alla däggdjur. Kan vrida huvudet 180 grader.'],
    ['Fossa', 'Fossa_(animal)', 'Madagaskars största rovdjur: ser ut som en blandning av katt och mårddjur. Kan klättra med huvudet före hela vägen ner från trädet.'],
    ['Binturong', 'Binturong', 'Sydostasiatiskt djur som doftar nygjort popcorn. Har gripsvans och är mellan katt och björn.'],
    ['Sydamerikansk näsbjörn (Coati)', 'South_American_coati', 'Släkt med tvättbjörnen. Rör sig i flockar och sveper med en lång ringlad svans.'],
    ['Myrpiggsvin (Echidna)', 'Short-beaked_echidna', 'Äggläggande däggdjur från Australien, täckt av taggar. Tillsammans med näbbdjuret kallas de kloakdjur.'],
    ['Saiga', 'Saiga', 'Antilop från Centralasiens stäpper med en stor, böjlig näsa som värmer och filtrerar luften.'],
    ['Markhor', 'Markhor', 'Vildget med korkskruvslika horn som lever i Himalaya och Karakorum. Pakistans nationaldjur.'],
    ['Nyala', 'Nyala', 'Antilop från södra Afrika där tjurarna har långa hårfransar och ljusa ränder längs sidorna.'],
    ['Pipgnagare (Pika)', 'American_pika', 'Små släktingar till hararna, högt upp i bergen. De samlar "höhögar" för vintern och ropar ett pipande varningsljud.'],
  ]);

  mk('djur-expert', 'Djur: för experter', '🦥', [
    ['Fingerdjur (Aye-aye)', 'Aye-aye', 'En lemur från Madagaskar med ett långt, tunt långfinger som den knackar med på trädstammar för att hitta larver.'],
    ['Saola', 'Saola', 'Så sällsynt att den kallas "Asiens enhörning". Upptäcktes först 1992 i Vietnam och har knappt setts i det vilda sedan dess.'],
    ['Skonäbb (Shoebill)', 'Shoebill', 'Jättestor storkliknande fågel från våtmarker i Afrika med en enorm näbb. Står helt stilla i timmar och väntar på lungfisk.'],
    ['Kakapo', 'Kakapo', 'Världens tyngsta papegoja och den enda som inte kan flyga. Från Nya Zeeland och kritiskt hotad: bara ett par hundra finns kvar.'],
    ['Myrpungdjur (Numbat)', 'Numbat', 'Litet randigt australiskt pungdjur som äter nästan bara termiter – upp till 20 000 om dagen.'],
    ['Babirusa', 'Babirusa', 'Indonesisk gris med hugg som växer upp genom nosen och kröker sig bakåt. Namnet betyder "grishjort".'],
    ['Manvarg (Maned wolf)', 'Maned_wolf', 'Sydamerikas största hunddjur, långbent som en rödbrun räv. Äter mycket frukt och är inte släkt med vargar.'],
    ['Hoatzin', 'Hoatzin', 'Amasonfågel som luktar som kogödsel och har klor på vingarna som ungar för att klättra i träd.'],
    ['Sekreterarfågel', 'Secretarybird', 'Afrikansk rovfågel med långa ben som stampar ihjäl ormar. Fjädrarna bakom huvudet liknar gåspennor.'],
    ['Hammarkop (Hamerkop)', 'Hamerkop', 'Afrikansk häger-liknande fågel som bygger Afrikas största fågelbon – upp till en meter breda, med tak och ingång.'],
    ['Gerenuk (Giraffgasell)', 'Gerenuk', 'Antilop med mycket lång hals som står på bakbenen för att nå löv. Behöver nästan inget dricksvatten.'],
    ['Takin', 'Takin', 'Kraftigt getantilopsliknande djur från Himalaya. Ser ut som en blandning av get och bisonoxe. Bhutans nationaldjur.'],
  ]);
})();
