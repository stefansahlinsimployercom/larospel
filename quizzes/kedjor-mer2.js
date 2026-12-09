// Kedjor – fler värdekedjor och orsakskedjor om hur sektorer hänger ihop i ekonomin och på börsen.
(function () {
  var t = (window.TRACKS || []).find(function (x) { return x.id === 'kedjor'; });
  if (!t) return;
  var S = function (id, n, e, o, desc, more) { return { id: id, n: n, e: e, o: o, desc: desc, more: more }; };
  var D = function (n, e, why, more) { return { n: n, e: e, why: why, more: more }; };
  var A = function (n, b, note) { return { n: n, b: b, note: note }; };
  var F = { actorLabel: 'bolag', actorDef: 'bolagen', actorOne: 'ett bolag' };
  var add = [
    {
      id: 'elbil', name: 'Elbilskedjan', icon: '🔋',
      intro: 'Från metall i en gruva till en laddad elbil på vägen. Bygg kedjan och se vilka sektorer som hänger ihop.',
      steps: [
        S('gruva', 'Gruvdrift (litium, nickel)', '⛏️', 1, 'Bryter metallerna som batterier görs av.', 'Litium, nickel, kobolt och grafit är de viktigaste batterimetallerna. Priserna svänger kraftigt med efterfrågan.'),
        S('kemi', 'Batterimaterial', '🧪', 2, 'Förädlar råvarorna till material för battericeller.', 'Metallerna renas och blir till katod- och anodmaterial. Det är ett steg där Kina är mycket starkt.'),
        S('cell', 'Batteritillverkning', '🔋', 3, 'Tillverkar battericellerna och batteripaketen.', 'Battericellen är den dyraste delen i en elbil, så batteritillverkarna är mycket viktiga.'),
        S('bil', 'Elbilstillverkning', '🚗', 4, 'Bygger bilen med batteriet i.', 'Biltillverkarna köper celler eller bygger egna fabriker för att få kontroll över kostnaden.'),
        S('ladd', 'Laddinfrastruktur', '🔌', 5, 'Laddstolpar och snabbladdare som gör att bilen kan användas.', 'Utan laddstolpar säljs färre elbilar, och utan elbilar byggs färre laddstolpar. Båda måste växa samtidigt.'),
        S('nat', 'Elnät och elproduktion', '⚡', 6, 'Levererar strömmen som bilarna laddas med.', 'Fler elbilar ger högre elförbrukning, särskilt på kvällen. Näten behöver byggas ut.')
      ],
      decoys: [
        D('Oljeborrning', '🛢️', 'Olja ger bensin och diesel – det är bilarnas gamla bränslekedja.', 'Elbilar ersätter bensin med el, så oljan ligger utanför elbilskedjan.'),
        D('Bensinmackar', '⛽', 'Mackar säljer bränsle och ingår inte i elbilens kedja.', 'Många mackar bygger nu laddstolpar, men en klassisk macks kärna är bränsle.')
      ],
      actors: [
        A('Albemarle', 'gruva', 'USA – en av världens största litiumproducenter.'),
        A('Boliden', 'gruva', 'Sverige – gruvbolag som bryter bland annat nickel och koppar.'),
        A('Umicore', 'kemi', 'Belgien – tillverkar katodmaterial till batterier.'),
        A('CATL', 'cell', 'Kina – världens största batteritillverkare.'),
        A('Northvolt', 'cell', 'Sverige – batteritillverkare som gick i konkurs 2025.'),
        A('Tesla', 'bil', 'USA – elbilstillverkare med egna batterifabriker.'),
        A('Volvo Cars', 'bil', 'Sverige – bilmärke som går över till elbilar.'),
        A('Vattenfall', 'nat', 'Sverige – elproducent och nätägare.')
      ]
    },
    {
      id: 'rantan', name: 'Räntan och ekonomin', icon: '🏦',
      intro: 'Centralbanken ändrar en enda siffra – och sedan rullar det genom hela ekonomin. Bygg orsakskedjan i rätt ordning.',
      steps: [
        S('cb', 'Centralbanken höjer styrräntan', '🏛️', 1, 'Riksbanken eller liknande höjer räntan för att dämpa inflationen.', 'Styrräntan är den ränta bankerna lånar till hos centralbanken. Den påverkar all annan ränta.'),
        S('obl', 'Obligationsräntorna stiger', '📈', 2, 'Marknaden kräver högre ränta på statens och bolagens obligationer.', 'När räntorna stiger faller priset på redan utgivna obligationer.'),
        S('bank', 'Bankerna höjer utlåningsräntan', '🏦', 3, 'Bolån och företagslån blir dyrare.', 'Bankerna får högre inlåningskostnad och för vidare det till kunderna.'),
        S('bygg', 'Byggande och investeringar minskar', '🏗️', 4, 'Dyra lån gör att färre projekt är lönsamma.', 'Fastighetsbolag och byggbolag med mycket lån drabbas hårt av högre ränta.'),
        S('konsum', 'Hushållen konsumerar mindre', '🛒', 4, 'Dyrare bolån lämnar mindre pengar över till annat.', 'Handel och restauranger märker att kunderna handlar mindre.'),
        S('infl', 'Inflationen dämpas', '🌡️', 5, 'Lägre efterfrågan gör att priserna stiger långsammare.', 'Det är hela poängen med räntehöjningen, men priset kan bli högre arbetslöshet.')
      ],
      decoys: [
        D('Vinsterna ökar för alla bolag', '🚀', 'Högre ränta gör oftast tvärtom för skuldsatta bolag.', 'Banker kan tjäna mer på räntan, men de flesta bolag får högre kostnader.'),
        D('Kronan blir omedelbart värdelös', '💸', 'Högre ränta stärker oftast valutan snarare än försvagar den.', 'Högre ränta lockar investerare att placera i landets valuta.')
      ],
      actors: [
        A('Riksbanken', 'cb', 'Sverige – sätter styrräntan.'),
        A('Federal Reserve', 'cb', 'USA – världens mest följda centralbank.'),
        A('Statsobligation', 'obl', 'Lån till staten, räntan påverkar alla andra räntor.'),
        A('Swedbank', 'bank', 'Sverige – stor bolånebank.'),
        A('SBB', 'bygg', 'Sverige – fastighetsbolag som slogs hårt av höga räntor.'),
        A('Skanska', 'bygg', 'Sverige – byggbolag som märker av färre projekt.'),
        A('H&M', 'konsum', 'Sverige – klädkedja som påverkas av hushållens köpkraft.')
      ]
    },
    {
      id: 'aidc', name: 'AI-kedjan', icon: '🤖',
      intro: 'Varje AI-svar kräver chip, servrar, en datahall och massor av el. Bygg kedjan från chip till app.',
      steps: [
        S('chip', 'Chiptillverkning', '🏭', 1, 'Tillverkar de avancerade chip som tränar och kör AI.', 'Bara ett fåtal fabriker i världen kan göra de mest avancerade chippen.'),
        S('server', 'Servrar och nätverk', '🖥️', 2, 'Sätter ihop chippen till servrar och kopplar ihop dem.', 'AI-servrar är tätpackade med chip och kräver snabba nätverk mellan sig.'),
        S('dc', 'Datacenter', '🏢', 3, 'Byggnader som huserar tusentals servrar.', 'Datacenter byggs nära el, fiber och ofta vatten för kylning.'),
        S('kyl', 'El och kylning', '❄️', 4, 'Strömförsörjning och kylsystem som håller servrarna igång.', 'Servrarna blir mycket varma. El och kylning är en stor del av kostnaden.'),
        S('moln', 'Molntjänster', '☁️', 5, 'Hyr ut datorkraft och AI-modeller till företag.', 'Företag hyr kraft av molnbolagen i stället för att bygga egna datacenter.'),
        S('app', 'AI-appar och tjänster', '💬', 6, 'Tjänster som slutanvändare möter, som chattbotar och assistenter.', 'Apparna byggs ovanpå molntjänster och AI-modeller.')
      ],
      decoys: [
        D('Pappersbruk', '📄', 'Pappersindustrin ingår inte i AI-kedjan.', 'Pappersbruk gör papper av massa och är en separat industri.'),
        D('Bensinmack', '⛽', 'Bensin driver inte datacenter.', 'Mackar sålde bränsle till bilar och hör inte hemma här.')
      ],
      actors: [
        A('TSMC', 'chip', 'Taiwan – tillverkar de flesta avancerade AI-chip.'),
        A('Nvidia', 'server', 'USA – designar de mest använda AI-chippen och system för servrar.'),
        A('Dell', 'server', 'USA – bygger servrar.'),
        A('Equinix', 'dc', 'USA – äger och hyr ut datacenter.'),
        A('Schneider Electric', 'kyl', 'Frankrike – el- och kylutrustning till datacenter.'),
        A('Microsoft', 'moln', 'USA – molntjänsten Azure.'),
        A('Amazon (AWS)', 'moln', 'USA – världens största molntjänst.'),
        A('OpenAI', 'app', 'USA – bolaget bakom ChatGPT.')
      ]
    },
    {
      id: 'lakemedel', name: 'Läkemedelskedjan', icon: '💊',
      intro: 'Från en idé i ett labb till ett piller på apoteket – ofta över tio år senare. Bygg kedjan.',
      steps: [
        S('forsk', 'Forskning', '🔬', 1, 'Hittar ett nytt verksamt ämne mot en sjukdom.', 'De flesta ämnen som testas faller bort tidigt.'),
        S('klin', 'Kliniska studier', '🧑‍⚕️', 2, 'Testar säkerhet och effekt på människor i flera faser.', 'Studierna delas i faser, från få friska till tusentals patienter.'),
        S('godk', 'Godkännande', '📋', 3, 'Myndigheter som EMA och FDA granskar och godkänner.', 'Utan godkännande får läkemedlet inte säljas.'),
        S('tillv', 'Tillverkning', '🏭', 4, 'Producerar läkemedlet i stor skala med strikta kvalitetskrav.', 'Mycket tillverkning läggs ut på specialiserade kontraktstillverkare.'),
        S('distr', 'Grossist och distribution', '🚚', 5, 'Transporterar läkemedlen till apotek och sjukhus.', 'Kyltransport behövs för många läkemedel.'),
        S('apot', 'Apotek', '🏪', 6, 'Lämnar ut läkemedlet till patienten.', 'Apotek säljer receptbelagda och receptfria läkemedel.')
      ],
      decoys: [
        D('Skrotbilsåtervinning', '🚗', 'Hör inte hemma i läkemedelskedjan.', 'Återvinning av bilar är en annan industri.'),
        D('Sågverk', '🪵', 'Sågverk tillverkar trävaror.', 'Trä har inget med läkemedel att göra.')
      ],
      actors: [
        A('AstraZeneca', 'forsk', 'Sverige/Storbritannien – forskande läkemedelsbolag.'),
        A('Novo Nordisk', 'forsk', 'Danmark – forskar och tillverkar bland annat diabetesmedicin.'),
        A('IQVIA', 'klin', 'USA – driver kliniska studier åt läkemedelsbolag.'),
        A('FDA', 'godk', 'USA – myndighet som godkänner läkemedel.'),
        A('EMA', 'godk', 'EU – läkemedelsmyndigheten för EU.'),
        A('Catalent', 'tillv', 'USA – kontraktstillverkare av läkemedel.'),
        A('Apotek Hjärtat', 'apot', 'Sverige – apotekskedja.')
      ]
    },
    {
      id: 'oljekedjan', name: 'Olje- och gaskedjan', icon: '🛢️',
      intro: 'Olja ska letas upp, pumpas upp, raffineras och köras fram. Bygg kedjan från borrtorn till bensinpump.',
      steps: [
        S('prosp', 'Prospektering', '🧭', 1, 'Letar efter olja och gas med seismik och provborrningar.', 'Många prospekteringsborrningar hittar ingenting.'),
        S('borr', 'Borrning och utvinning', '🛠️', 2, 'Borrar och pumpar upp olja och gas.', 'Offshore-plattformar och borrfartyg används till havs.'),
        S('trans', 'Transport', '🚢', 3, 'Rörledningar och tankfartyg flyttar oljan.', 'Tankfartyg och pipelines förbinder producenter med raffinaderier.'),
        S('raff', 'Raffinaderi', '🏭', 4, 'Gör råolja till bensin, diesel och andra produkter.', 'Olika delar av oljan kokar vid olika temperaturer och separeras.'),
        S('distr2', 'Distribution', '🚛', 5, 'Tankbilar och depåer levererar bränslet.', 'Bränslet körs från depåer ut till mackar.'),
        S('mack', 'Bensinmack', '⛽', 6, 'Säljer bränsle till konsumenter.', 'Marginalen på bränsle är liten; mackarna tjänar mycket på butik och kaffe.')
      ],
      decoys: [
        D('Solpanelstillverkning', '☀️', 'Solenergi är en annan energikedja.', 'Solpaneler gör el och inte bränsle.'),
        D('Spannmålsodling', '🌾', 'Jordbruk hör till matkedjan.', 'Spannmål blir mat och foder, inte bränsle i denna kedja.')
      ],
      actors: [
        A('Equinor', 'prosp', 'Norge – olje- och gasbolag.'),
        A('Aker BP', 'borr', 'Norge – producerar olja och gas.'),
        A('ExxonMobil', 'borr', 'USA – stort integrerat oljebolag.'),
        A('Frontline', 'trans', 'Norge/Cypern – tankrederi.'),
        A('Preem', 'raff', 'Sverige – raffinaderiföretag.'),
        A('Circle K', 'mack', 'Kanada – macksäljare i Norden.')
      ]
    },
    {
      id: 'forsvar', name: 'Försvarsindustrin', icon: '🛡️',
      intro: 'Från politiskt beslut till färdigt försvarssystem. Bygg kedjan och se hur beställningar flödar.',
      steps: [
        S('beslut', 'Politiskt beslut och budget', '🏛️', 1, 'Riksdagen beslutar om försvarsbudget och behov.', 'Staten är i princip enda kunden i försvarsindustrin.'),
        S('upp', 'Upphandling', '📝', 2, 'Försvarsmakten beställer system från leverantörer.', 'Kontrakt kan löpa över många år och ge stabila intäkter.'),
        S('under', 'Underleverantörer och komponenter', '🔩', 3, 'Levererar material, elektronik och delsystem.', 'Ett vapensystem består av många delar från många företag.'),
        S('prime', 'Systemtillverkare', '🏭', 4, 'Bygger de färdiga systemen, till exempel stridsflygplan, ubåtar och robotar.', 'Systemtillverkare samordnar hela leveransen.'),
        S('leve', 'Leverans och underhåll', '🛠️', 5, 'Systemen levereras och underhålls under många år.', 'Underhåll och uppgraderingar ger bolagen intäkter efter leveransen.')
      ],
      decoys: [
        D('Reklambyråer', '📣', 'Marknadsföring spelar liten roll i försvarsupphandling.', 'Kunden är staten, inte konsumenter.'),
        D('Streamingtjänster', '📺', 'Hör inte till försvarskedjan.', 'Streaming vänder sig till konsumenter.')
      ],
      actors: [
        A('Försvarsmakten', 'upp', 'Sverige – beställer och använder materiel.'),
        A('Saab', 'prime', 'Sverige – bygger bland annat Gripen och ubåtar.'),
        A('BAE Systems', 'prime', 'Storbritannien – stor systemtillverkare.'),
        A('Rheinmetall', 'prime', 'Tyskland – stridsvagnar och ammunition.'),
        A('Hexagon', 'under', 'Exempel på komponentleverantör – generell underleverantörsroll.'),
        A('Riksdagen', 'beslut', 'Sverige – beslutar om statens budget.')
      ]
    },
    {
      id: 'bostad', name: 'Bostadsbyggandet', icon: '🏘️',
      intro: 'Från tom tomt till nyckelfärdig bostad. Bygg kedjan och se vilka som är med på vägen.',
      steps: [
        S('mark', 'Markförvärv och detaljplan', '🗺️', 1, 'Köper mark och får tillstånd att bygga på den.', 'Detaljplanen styr vad som får byggas och kan ta år.'),
        S('lan', 'Finansiering och lån', '💳', 2, 'Banker lånar ut pengar till bygget.', 'Banker kräver ofta att en del av bostäderna är sålda innan bygget startar.'),
        S('byggm', 'Byggmaterial', '🧱', 3, 'Betong, stål, trä och isolering levereras.', 'Priset på material kan svänga och påverka bygget.'),
        S('bygget', 'Bygge', '🏗️', 3, 'Byggbolag och hantverkare bygger huset.', 'Många underentreprenörer: el, rör, mark och mer.'),
        S('forsal', 'Försäljning', '🔑', 4, 'Bostäderna säljs till köpare.', 'Köparna finansierar sina köp med bolån.')
      ],
      decoys: [
        D('Chiptillverkning', '💾', 'Hör till teknikkedjan.', 'Chip används inte direkt vid husbyggen.'),
        D('Läkemedelsforskning', '💊', 'Hör till en annan sektor.', 'Läkemedel har ingen roll i att bygga hus.')
      ],
      actors: [
        A('Kommunen', 'mark', 'Beslutar om detaljplaner.'),
        A('SEB', 'lan', 'Sverige – bank som lånar ut till byggprojekt.'),
        A('Heidelberg Materials', 'byggm', 'Tyskland – cement och betong.'),
        A('Skanska', 'bygget', 'Sverige – byggbolag.'),
        A('JM', 'forsal', 'Sverige – bostadsutvecklare.')
      ]
    },
    {
      id: 'matkedjan', name: 'Matkedjan', icon: '🥕',
      intro: 'Från åker till kundvagn. Bygg kedjan och se hur matpriserna byggs upp.',
      steps: [
        S('insats', 'Utsäde, gödsel och maskiner', '🌱', 1, 'Leverans av det jordbrukare behöver.', 'Gödselpriser påverkas av energipriser.'),
        S('jord', 'Jordbruk', '🚜', 2, 'Odlar grödor och föder upp djur.', 'Väder och skördar påverkar utbud och pris.'),
        S('foren', 'Förädling', '🏭', 3, 'Gör råvaror till livsmedel, till exempel mjölk till ost.', 'Förädlingen ger ofta det största mervärdet.'),
        S('grossi', 'Logistik och grossist', '🚚', 4, 'Transporterar och lagrar maten.', 'Kyltransporter håller färskvaror hela vägen.'),
        S('handel', 'Dagligvaruhandel', '🛒', 5, 'Butiker säljer till konsumenter.', 'Handeln har stor marginalpress.')
      ],
      decoys: [
        D('Chipdesign', '✏️', 'Hör inte till matkedjan.', 'Chip ingår i teknikkedjor.'),
        D('Skeppsvarv', '🚢', 'Skepp bygger man på varv, inte matproduktion.', 'Varv ingår i sjöfartskedjan.')
      ],
      actors: [
        A('Yara', 'insats', 'Norge – gödselproducent.'),
        A('Lantmännen', 'jord', 'Sverige – lantbrukarägt bolag.'),
        A('Arla', 'foren', 'Danmark/Sverige – mejerikooperativ.'),
        A('Nestlé', 'foren', 'Schweiz – världens största livsmedelsbolag.'),
        A('ICA', 'handel', 'Sverige – butikskedja.')
      ]
    },
    {
      id: 'solvind', name: 'Sol- och vindkraften', icon: '🌬️',
      intro: 'Hur sol och vind blir el i ditt vägguttag. Bygg kedjan.',
      steps: [
        S('tillv2', 'Tillverkning av paneler och turbiner', '🏭', 1, 'Solpaneler och vindturbiner tillverkas.', 'Kina dominerar solpaneler, Europa är starkt på turbiner.'),
        S('proj', 'Projektutveckling', '📐', 2, 'Hittar plats och får tillstånd.', 'Tillståndsprocessen kan ta flera år.'),
        S('bygg2', 'Bygge och installation', '🏗️', 3, 'Parken byggs och kopplas ihop.', 'Havsbaserad vindkraft är dyr men ger stora volymer.'),
        S('drift', 'Drift och elproduktion', '⚡', 4, 'Parken producerar el som säljs på marknaden.', 'Elpriset avgör intäkterna.'),
        S('nat2', 'Elnät och elhandel', '🔌', 5, 'El transporteras och säljs till kunder.', 'Elnät måste klara svängande produktion.')
      ],
      decoys: [
        D('Kolgruvor', '⛏️', 'Kol är fossilt och en annan kedja.', 'Kol används i kolkraft, inte sol och vind.'),
        D('Oljeraffinaderi', '🛢️', 'Olja ger bränsle, inte el från sol och vind.', 'Oljan ingår i en annan kedja.')
      ],
      actors: [
        A('Vestas', 'tillv2', 'Danmark – vindturbintillverkare.'),
        A('First Solar', 'tillv2', 'USA – solpanelstillverkare.'),
        A('Ørsted', 'bygg2', 'Danmark – bygger havsbaserad vindkraft.'),
        A('Vattenfall', 'drift', 'Sverige – elproducent.'),
        A('Svenska kraftnät', 'nat2', 'Sverige – ansvarar för stamnätet.')
      ]
    },
    {
      id: 'container', name: 'Sjöfart och containerhandel', icon: '🚢',
      intro: 'Det mesta vi köper har fraktats på ett fartyg. Bygg kedjan för en container från fabrik till butik.',
      steps: [
        S('fabrik', 'Tillverkning', '🏭', 1, 'Varorna tillverkas och packas i container.', 'Stora delar av världens tillverkning ligger i Asien.'),
        S('hamn1', 'Utskeppningshamn', '⚓', 2, 'Containern lastas på fartyget.', 'Stora hamnar hanterar miljontals containrar.'),
        S('rede', 'Containerrederi', '🚢', 3, 'Fartyg som fraktar containern över havet.', 'Fraktpriserna svänger med utbud och efterfrågan.'),
        S('hamn2', 'Mottagarhamn', '🏗️', 4, 'Containern lossas och tullas.', 'Trängsel i hamnar kan försena leveranser.'),
        S('last', 'Lastbil och tåg', '🚛', 5, 'Transport vidare inåt landet.', 'Sista sträckan sker ofta med lastbil.'),
        S('butik', 'Butik och kund', '🛍️', 6, 'Varorna når kunden.', 'Försenade leveranser ger tomma hyllor och högre priser.')
      ],
      decoys: [
        D('Gruvdrift', '⛏️', 'Gruvor hör till råvarukedjor.', 'Gruvdrift är ett tidigt steg i andra kedjor.'),
        D('Elnät', '⚡', 'Elnät hör inte till sjöfarten.', 'Fartyg går på bränsle.')
      ],
      actors: [
        A('Maersk', 'rede', 'Danmark – ett av världens största containerrederier.'),
        A('Hapag-Lloyd', 'rede', 'Tyskland – containerrederi.'),
        A('Göteborgs Hamn', 'hamn2', 'Sverige – Nordens största hamn.'),
        A('DSV', 'last', 'Danmark – logistikbolag.'),
        A('PostNord', 'last', 'Sverige/Danmark – post- och logistikbolag.')
      ]
    },
    {
      id: 'lonespiral', name: 'Löner och inflation', icon: '📈',
      intro: 'Hur kan löner och priser dra upp varandra? Bygg orsakskedjan.',
      steps: [
        S('brist', 'Brist på arbetskraft', '🧑‍💼', 1, 'Företag har svårt att hitta folk.', 'Låg arbetslöshet ger anställda starkare förhandlingsläge.'),
        S('lon', 'Högre löner', '💵', 2, 'Företag erbjuder mer för att locka och behålla personal.', 'Löneökningar blir dyrare för arbetsgivarna.'),
        S('kost', 'Företagens kostnader ökar', '🏭', 3, 'Lönekostnaden ökar.', 'Särskilt i tjänsteföretag är lönerna en stor del av kostnaden.'),
        S('pris', 'Priser höjs', '🏷️', 4, 'Företag för vidare kostnaden till kunderna.', 'Kunder betalar mer.'),
        S('krav', 'Nya lönekrav', '🔁', 5, 'Högre priser ger krav på ännu högre löner.', 'Därför kallas det en löne-pris-spiral.')
      ],
      decoys: [
        D('Lägre efterfrågan och prissänkningar', '📉', 'Det är motsatsen till spiralen.', 'Lägre efterfrågan sänker priserna.'),
        D('Räntan sänks automatiskt', '🏦', 'Centralbanken brukar höja räntan för att bromsa.', 'Räntehöjningar används mot inflation.')
      ],
      actors: [
        A('Fackförbund', 'lon', 'Förhandlar fram löner.'),
        A('Arbetsgivarorganisation', 'lon', 'Företagens motpart i förhandlingarna.'),
        A('Bemanningsbolag', 'brist', 'Hyr ut personal när folk är svårt att hitta.'),
        A('Restaurangkedjor', 'pris', 'Tjänstebransch där lönekostnader slår igenom på priserna.')
      ]
    },
    {
      id: 'kreditkris', name: 'Finanskrisen 2008', icon: '💥',
      intro: 'Hur lån till husköpare i USA kunde skaka hela världsekonomin. Bygg orsakskedjan.',
      steps: [
        S('sub', 'Riskfyllda bolån (subprime)', '🏠', 1, 'Banker lånade ut till låntagare med dålig kreditvärdighet.', 'Många lån byggde på att huspriserna fortsatte stiga.'),
        S('vp', 'Lånen paketeras till värdepapper', '📦', 2, 'Lån buntades ihop och såldes vidare som värdepapper.', 'Riskerna spreds till investerare över hela världen.'),
        S('fall', 'Huspriserna faller', '📉', 3, 'Låntagare kunde inte betala, och husen blev värda mindre.', 'Fallande huspriser ledde till stora förluster.'),
        S('bank2', 'Bankerna får förluster', '🏦', 4, 'Banker och investerare förlorade på värdepapperen.', 'Lehman Brothers gick i konkurs 2008.'),
        S('kris', 'Kreditmarknaden fryser, global kris', '🌍', 5, 'Banker slutade låna ut till varandra och till företag.', 'Börserna föll och världen gick in i en djup lågkonjunktur.')
      ],
      decoys: [
        D('Oljepriset sjönk till noll', '🛢️', 'Det var inte krisens orsak.', 'Oljepriset svängde under krisen, men var en följd, inte en orsak.'),
        D('Teknikbubblan sprack', '💻', 'Det hände runt år 2000.', 'Dotcom-kraschen var en annan kris.')
      ],
      actors: [
        A('Lehman Brothers', 'bank2', 'USA – investmentbank som gick i konkurs 2008.'),
        A('Fannie Mae', 'vp', 'USA – statligt stött bolag som köpte bolån.'),
        A('AIG', 'bank2', 'USA – försäkringsbolag som räddades av staten.'),
        A('Kreditvärderare', 'vp', 'Gav många riskfyllda värdepapper höga betyg.')
      ]
    },
    {
      id: 'vete', name: 'Från vete till bröd', icon: '🍞',
      intro: 'Hur ett vetekorn blir en limpa. Bygg kedjan.',
      steps: [
        S('odla', 'Odling av vete', '🌾', 1, 'Bonden sår och skördar vete.', 'Skörden beror på väder och jordmån.'),
        S('lager', 'Lager och handel', '🏪', 2, 'Spannmålet lagras och säljs vidare.', 'Vetepriset sätts på världsmarknaden.'),
        S('kvarn', 'Kvarn', '⚙️', 3, 'Mal vete till mjöl.', 'Mjölet säljs till bagerier och butiker.'),
        S('bageri', 'Bageri', '🥖', 4, 'Bakar brödet.', 'Många bagerier är industriella.'),
        S('butik2', 'Butik', '🛒', 5, 'Säljer brödet till kunden.', 'Butiken tar ut sin marginal.')
      ],
      decoys: [
        D('Raffinaderi', '🛢️', 'Raffinaderier hör till oljan.', 'Olja blir bränsle, inte bröd.'),
        D('Bilfabrik', '🚗', 'Bilar är inte med i brödkedjan.', 'Bilfabriken är en annan industri.')
      ],
      actors: [
        A('Lantmännen', 'odla', 'Sverige – lantbrukarägd.'),
        A('Cargill', 'lager', 'USA – stor spannmålshandlare.'),
        A('Lantmännen Cerealia', 'kvarn', 'Sverige – kvarn.'),
        A('Pågen', 'bageri', 'Sverige – bageri.'),
        A('Coop', 'butik2', 'Sverige – butikskedja.')
      ]
    }
  ];
  add.forEach(function (c) {
    if (t.chains.some(function (x) { return x.id === c.id; })) return;
    c.actorLabel = F.actorLabel; c.actorDef = F.actorDef; c.actorOne = F.actorOne;
    t.chains.push(c);
  });
})();
