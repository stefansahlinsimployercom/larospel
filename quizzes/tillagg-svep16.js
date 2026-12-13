// Påfyllning (svep 16, 2026-12-08): Webbutveckling (säkerhet, API-anrop, HTTP-anrop, Azure, O-notation, från kod till kisel),
// Kemi (användning), Zoologi (geologiska eror), Astronomi (stjärnbilder) och Högre/lägre (stjärnor och världar).
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const o = ([n, e, b, why]) => ({ n, e, b, why });
  const addSets = (id, sets) => { const t = TR(id); if (t && t.sets) t.sets.push(...sets); };

  // ---------- 🌐 Webbutveckling ----------
  addSets('webb', [
    { id: 'sakerhet', name: 'Vilken säkerhetslucka?', icon: '🛡️', speed: 0.35, defTitle: 'Säkerhetsluckorna',
      desc: 'Samma sida kan ha många sorters sårbarheter. Vilken är det som utnyttjas i exemplet?',
      baskets: [
        { id: 'sqli', name: 'SQL-injektion', icon: '💉', def: 'Angriparen smyger in databaskommandon via ett fält som sidan inte rengör.', where: 'sökrutor, inloggning, URL-parametrar' },
        { id: 'xss', name: 'XSS (skript i sidan)', icon: '📜', def: 'Skadlig JavaScript hamnar på sidan och körs hos andra besökare.', where: 'kommentarer, profiltexter, sökresultat' },
        { id: 'csrf', name: 'CSRF', icon: '🎭', def: 'En annan sida får din inloggade webbläsare att utföra en handling du inte avsett.', where: 'knappar som ändrar något utan extra kontroll' },
        { id: 'brute', name: 'Gissa lösenord', icon: '🔨', def: 'Prova massor av lösenord, eller återanvända läckta, tills något fungerar.', where: 'inloggningssidor utan spärr' },
        { id: 'mitm', name: 'Avlyssning på vägen', icon: '👂', def: 'Någon lyssnar eller ändrar trafiken mellan dig och sidan, ofta på öppet wifi.', where: 'sidor utan HTTPS' },
      ],
      items: [
        ['Någon skriver  \' OR 1=1 --  i lösenordsfältet och kommer in utan lösenord', '🔓', 'sqli', 'Texten ändrade själva SQL-frågan. Skydd: parametriserade frågor.'],
        ['Sökrutan lägger in din text direkt i en databasfråga, och någon hämtar hela kundlistan', '🔍', 'sqli', 'Indata får aldrig klistras ihop med SQL – använd förberedda frågor.'],
        ['En kommentar innehåller <script>-kod som körs hos alla som läser den', '💬', 'xss', 'Sidan visade kommentaren som HTML. Skydd: koda om specialtecken (escape).'],
        ['En länk med skadlig kod i adressen visas ordagrant på resultatsidan', '🔗', 'xss', 'Reflekterad XSS – webbläsaren kör det som skrevs i adressen.'],
        ['Du är inloggad i banken, öppnar en annan flik och pengar förs över i bakgrunden', '💸', 'csrf', 'Webbläsaren skickar dina cookies automatiskt. Skydd: CSRF-token och SameSite-cookies.'],
        ['En bild på en annan sida har som adress "/radera-konto" på din sida', '🖼️', 'csrf', 'Ändringar ska aldrig göras med GET och alltid kräva en token.'],
        ['En bot provar 10 000 vanliga lösenord mot ett konto på någon minut', '🤖', 'brute', 'Skydd: spärra efter några försök, tvåstegsverifiering och starka lösenord.'],
        ['Lösenord från ett läckage hos en annan tjänst fungerar även här', '♻️', 'brute', 'Credential stuffing – därför ska varje tjänst ha ett eget lösenord.'],
        ['Någon på kaféets öppna wifi ser vilka sidor du hämtar och vad du skickar', '☕', 'mitm', 'Utan HTTPS är trafiken i klartext. Skydd: HTTPS överallt.'],
        ['Webbläsaren varnar att certifikatet inte stämmer, men en användare klickar sig förbi', '⚠️', 'mitm', 'Varningen kan betyda att någon står mitt emellan – ett falskt certifikat.'],
      ].map(o) },
    { id: 'apianrop', name: 'Vilket API-anrop?', icon: '🔁', speed: 0.35, defTitle: 'API-anropen',
      desc: 'Ett API-anrop väljer verb och format efter vad man vill göra. Vilket passar i exemplet – och hur skickar man med filer?',
      baskets: [
        { id: 'get', name: 'GET', icon: '📥', def: 'Hämta något. Ändrar ingenting och går att upprepa.', where: 'lista användare, visa en artikel' },
        { id: 'post', name: 'POST (JSON)', icon: '📮', def: 'Skapa något nytt eller skicka in data, vanligtvis som JSON i kroppen.', where: 'skapa konto, lägga en order' },
        { id: 'multi', name: 'POST med filer', icon: '📎', def: 'Filer skickas som multipart/form-data, där varje del har eget namn och typ.', where: 'ladda upp profilbild, bifoga dokument' },
        { id: 'put', name: 'PUT / PATCH', icon: '✏️', def: 'PUT ersätter hela objektet, PATCH ändrar bara det som skickas.', where: 'ändra telefonnummer, uppdatera inställning' },
        { id: 'del', name: 'DELETE', icon: '🗑️', def: 'Ta bort något.', where: 'radera en kommentar eller ett konto' },
      ],
      items: [
        ['Hämta en lista med dagens ordrar', '📋', 'get', 'Bara läsa – GET /orders.'],
        ['Visa profilen för användare 42', '👤', 'get', 'GET /users/42 – samma anrop ger samma svar.'],
        ['Registrera ett nytt konto med e-post och lösenord', '🆕', 'post', 'POST /users med JSON i kroppen skapar en ny post.'],
        ['Lägga en beställning i webbshopen', '🛒', 'post', 'POST /orders – varje anrop skapar en ny order, så det går inte att upprepa riskfritt.'],
        ['Ladda upp en bild som profilbild', '🖼️', 'multi', 'Filen skickas som multipart/form-data, ofta tillsammans med övriga fält.'],
        ['Bifoga en PDF till ett ärende, tillsammans med en beskrivning', '📄', 'multi', 'Flera delar i samma anrop: text och fil i varsin del.'],
        ['Byta bara användarens telefonnummer', '📱', 'put', 'PATCH /users/42 med bara det nya numret.'],
        ['Skriva över hela inställningsobjektet med nya värden', '⚙️', 'put', 'PUT ersätter hela objektet – det som inte skickas försvinner.'],
        ['Ta bort en kommentar', '💬', 'del', 'DELETE /comments/7.'],
        ['Stänga ner ett konto för gott', '🚪', 'del', 'DELETE /users/42 – ofta med extra bekräftelse.'],
      ].map(o) },
    { id: 'httpdelar', name: 'Vilken del av HTTP-anropet?', icon: '🧩', speed: 0.35, defTitle: 'Delarna i HTTP',
      desc: 'Ett HTTP-anrop och svar har fasta delar: metod, adress, rubriker, kropp och statuskod. Vilken del är det här?',
      baskets: [
        { id: 'metod', name: 'Metod', icon: '🎬', def: 'Vad man vill göra: GET, POST, PUT, DELETE …', where: 'första ordet på första raden' },
        { id: 'url', name: 'Adress (URL)', icon: '📍', def: 'Vart anropet går: sökväg och eventuella parametrar.', where: 'efter metoden på första raden' },
        { id: 'rubrik', name: 'Rubrik (header)', icon: '🏷️', def: 'Metadata om anropet eller svaret: Content-Type, Authorization, Set-Cookie …', where: 'rader av typen Namn: värde' },
        { id: 'kropp', name: 'Kropp (body)', icon: '📦', def: 'Själva innehållet som skickas, till exempel JSON eller en fil.', where: 'efter en tom rad' },
        { id: 'status', name: 'Statuskod', icon: '🚦', def: 'Svarets utfall som tre siffror och en kort text.', where: 'första raden i svaret' },
      ],
      items: [
        ['GET', '🎬', 'metod', 'Metoden talar om att man vill hämta något.'],
        ['DELETE', '🎬', 'metod', 'Metoden för att ta bort.'],
        ['/api/users?sort=namn', '📍', 'url', 'Sökväg plus parametern sort.'],
        ['/images/logo.png', '📍', 'url', 'Sökvägen till en resurs på servern.'],
        ['Content-Type: application/json', '🏷️', 'rubrik', 'Berättar vilket format kroppen har.'],
        ['Authorization: Bearer abc123', '🏷️', 'rubrik', 'Bevisar vem anroparen är – utan att lösenordet skickas varje gång.'],
        ['Set-Cookie: session=xyz; HttpOnly', '🏷️', 'rubrik', 'Svaret ber webbläsaren spara en cookie.'],
        ['{ "namn": "Eva", "ålder": 34 }', '📦', 'kropp', 'JSON-data som skickas med.'],
        ['<html> … </html>', '📦', 'kropp', 'Svarets innehåll är själva webbsidan.'],
        ['200 OK', '🚦', 'status', 'Allt gick bra.'],
        ['404 Not Found', '🚦', 'status', 'Adressen finns inte.'],
        ['500 Internal Server Error', '🚦', 'status', 'Något gick fel på servern.'],
      ].map(o) },
    { id: 'azure', name: 'Vilken Azure-tjänst?', icon: '☁️', speed: 0.35, defTitle: 'Azure-tjänsterna',
      desc: 'Microsoft Azure har hundratals tjänster, men de hör till några huvudgrupper. Vilken grupp hör tjänsten till?',
      baskets: [
        { id: 'berak', name: 'Beräkning', icon: '🖥️', def: 'Plats där kod körs.', where: 'virtuella maskiner, webbappar, funktioner, containrar' },
        { id: 'lagr', name: 'Lagring', icon: '🗃️', def: 'Plats där filer och köer sparas.', where: 'filer, bilder, backup, meddelandekö' },
        { id: 'db', name: 'Databaser', icon: '🗄️', def: 'Strukturerad data som går att fråga.', where: 'SQL, dokumentdatabaser, cache' },
        { id: 'natv', name: 'Nätverk', icon: '🌐', def: 'Hur delar kopplas ihop och nås utifrån.', where: 'virtuella nät, lastbalansering, brandväggar' },
        { id: 'ai', name: 'AI och analys', icon: '🧠', def: 'Färdiga AI-tjänster och maskininlärning.', where: 'språkmodeller, bildigenkänning, dataanalys' },
      ],
      items: [
        ['Virtual Machines', '🖥️', 'berak', 'En hel server du själv sköter i molnet.'],
        ['App Service', '🧑‍💻', 'berak', 'Hosta en webbapp utan att sköta servern själv.'],
        ['Azure Functions', '⚡', 'berak', 'Kod som körs bara när något händer – du betalar per körning.'],
        ['Azure Kubernetes Service (AKS)', '📦', 'berak', 'Kör och skalar containrar.'],
        ['Blob Storage', '🧱', 'lagr', 'Billig lagring av stora filer, som bilder, video och backuper.'],
        ['Azure Files', '📁', 'lagr', 'Delade filresurser som en nätverksdisk.'],
        ['Queue Storage', '📬', 'lagr', 'En kö med meddelanden mellan delar av ett system.'],
        ['Azure SQL Database', '🗄️', 'db', 'Hanterad SQL Server – Microsoft sköter drift och backup.'],
        ['Cosmos DB', '🌍', 'db', 'Global dokumentdatabas som kan finnas nära användarna.'],
        ['Azure Cache for Redis', '⏱️', 'db', 'Snabb minnescache framför en databas.'],
        ['Virtual Network (VNet)', '🕸️', 'natv', 'Ett eget privat nät i molnet.'],
        ['Application Gateway', '🚪', 'natv', 'Lastbalanserare som fördelar trafik och kan filtrera attacker.'],
        ['Azure OpenAI', '🤖', 'ai', 'Språkmodeller som tjänst, med Azures säkerhet och regler.'],
        ['Azure Machine Learning', '🔬', 'ai', 'Bygg, träna och sjösätt egna modeller.'],
      ].map(o) },
    { id: 'onotation', name: 'Vilken tidskomplexitet?', icon: '⏳', speed: 0.35, defTitle: 'O-notation',
      desc: 'O-notation visar hur arbetsmängden växer när indatan (n) växer. Vilken klass hör algoritmen till?',
      baskets: [
        { id: 'o1', name: 'O(1) – konstant', icon: '⚡', def: 'Lika snabbt oavsett hur mycket data.', where: 'index i lista, uppslag i hashtabell' },
        { id: 'olog', name: 'O(log n)', icon: '✂️', def: 'Halvera problemet i varje steg.', where: 'binärsökning, balanserade träd' },
        { id: 'on', name: 'O(n) – linjär', icon: '📏', def: 'En gång genom alla element.', where: 'linjär sökning, summera en lista' },
        { id: 'onlog', name: 'O(n log n)', icon: '🧮', def: 'Dela upp och sätt ihop igen.', where: 'bra sorteringsalgoritmer' },
        { id: 'on2', name: 'O(n²) – kvadratisk', icon: '🐌', def: 'Varje element jämförs med alla andra.', where: 'nästlade loopar, enkel sortering' },
      ],
      items: [
        ['Hämta element nummer 5 i en lista', '🔢', 'o1', 'Direkt åtkomst via index tar lika lång tid oavsett listans längd.'],
        ['Slå upp en nyckel i en hashtabell (i snitt)', '🗝️', 'o1', 'Hashningen pekar rakt på rätt plats.'],
        ['Binärsökning i en sorterad lista', '🔍', 'olog', 'Varje jämförelse kastar bort halva listan: 1 miljon element = ca 20 steg.'],
        ['Leta efter ett namn i en osorterad lista, ett i taget', '👀', 'on', 'I värsta fall måste alla n element kontrolleras.'],
        ['Räkna ihop alla tal i en lista', '➕', 'on', 'Varje tal besöks en gång.'],
        ['Merge sort', '🧩', 'onlog', 'Dela på mitten (log n nivåer) och slå ihop (n arbete per nivå).'],
        ['Snabbsortering (quicksort), i genomsnitt', '⚡', 'onlog', 'Snabb i praktiken, men kan bli O(n²) om pivoten väljs dåligt.'],
        ['Bubblesort', '🫧', 'on2', 'Två nästlade loopar – dubbelt så mycket data ger fyra gånger så mycket arbete.'],
        ['Jämföra varje person med varje annan i en grupp', '👥', 'on2', 'n × n par.'],
        ['Kontrollera om en lista har dubbletter genom att jämföra alla par', '🔁', 'on2', 'Går att göra O(n) med en hashmängd.'],
      ].map(o) },
  ]);

  // ---------- 🔗 Kedja: från kod till kisel ----------
  const k = TR('kedjor');
  if (k && k.chains) k.chains.push({ id: 'kodkisel', name: 'Från kod till kisel', icon: '💻',
    intro: 'Du skriver en rad i ett programmeringsspråk. Vad händer på vägen ner till ettor och nollor och vidare ner i chippen? Bygg kedjan i rätt ordning.',
    actorLabel: 'verktyg eller företag', actorDef: 'verktygen och företagen', actorOne: 'ett verktyg eller ett företag',
    steps: [
      { id: 'kod', n: 'Du skriver högnivåkod', e: '⌨️', o: 1, desc: 'Text som människor kan läsa, till exempel Python eller JavaScript: print("hej").', more: 'Högnivåspråk ökar produktiviteten men datorn förstår dem inte direkt.' },
      { id: 'komp', n: 'Kompilator eller tolk översätter', e: '🔄', o: 2, desc: 'Koden översätts till enklare instruktioner – antingen i förväg (kompilator) eller medan den körs (tolk).', more: 'Ofta via flera mellansteg, som bytekod eller assembler.' },
      { id: 'maskin', n: 'Maskinkod – ettor och nollor', e: '🔢', o: 3, desc: 'Instruktionerna blir bitmönster som processorn förstår, till exempel "lägg ihop de här två talen".', more: 'Olika processorfamiljer (x86, ARM) har olika instruktioner.' },
      { id: 'cpu', n: 'Processorn hämtar och utför', e: '🧠', o: 4, desc: 'Processorn hämtar en instruktion, tolkar den och utför den – miljarder gånger per sekund.', more: 'Grafikkortet (GPU) kör tusentals enklare uppgifter parallellt, bra för bilder och AI.' },
      { id: 'grind', n: 'Logiska grindar räknar', e: '🔀', o: 5, desc: 'Inuti processorn räknar små kretsar (OCH, ELLER, INTE) fram svaret med spänningar som betyder 1 eller 0.', more: 'Från grindar bygger man addition, minne och hela processorer.' },
      { id: 'kisel', n: 'Transistorer i kisel', e: '🔬', o: 6, desc: 'Varje grind består av några transistorer – små strömbrytare etsade i en skiva kisel. Ett modernt chip har tiotals miljarder.', more: 'Chipen tillverkas med ljus i extremt små mönster, ofta hos TSMC i Taiwan.' },
    ],
    decoys: [
      { n: 'Koden skrivs ut på papper och scannas', e: '🖨️', why: 'Datorn läser aldrig koden som en bild – den översätts till instruktioner.', more: 'Översättningen sker i program, inte med papper.' },
      { n: 'Operativsystemet köper koden', e: '🛒', why: 'Det finns inget sådant steg – operativsystemet startar bara programmet.', more: 'Operativsystemet hjälper till att köra och dela på processorn.' },
    ],
    actors: [
      { n: 'GCC', b: 'komp', note: 'Fri kompilator för bland annat C och C++.' },
      { n: 'LLVM', b: 'komp', note: 'Modulärt kompilatorsystem som många språk bygger på, till exempel Swift och Rust.' },
      { n: 'CPython', b: 'komp', note: 'Standardtolken för Python.' },
      { n: 'Intel', b: 'cpu', note: 'USA – x86-processorer.' },
      { n: 'AMD', b: 'cpu', note: 'USA – x86-processorer och grafikkort.' },
      { n: 'Arm', b: 'maskin', note: 'Storbritannien – ritar arkitekturen som ligger i nästan alla mobiler.' },
      { n: 'NVIDIA', b: 'cpu', note: 'USA – grafikkort och AI-chip.' },
      { n: 'TSMC', b: 'kisel', note: 'Taiwan – världens största tillverkare av avancerade chip åt andra.' },
      { n: 'ASML', b: 'kisel', note: 'Nederländerna – maskinerna som skriver mönstren på kislet med extremt ultraviolett ljus.' },
    ] });

  // ---------- ⚗️ Kemi: användning ----------
  addSets('kemi', [
    { id: 'anvandning', name: 'Vad används grundämnet till?', icon: '🧰', speed: 0.45,
      desc: 'Varje grundämne har en egenskap som gör det oersättligt. Vilket område hör användningen till?',
      baskets: [
        { id: 'el', name: 'El och elektronik', icon: '⚡' }, { id: 'bygg', name: 'Bygge och metall', icon: '🏗️' },
        { id: 'med', name: 'Medicin och hälsa', icon: '💊' }, { id: 'ljus', name: 'Ljus och gaser', icon: '💡' },
        { id: 'liv', name: 'Livet och jordbruket', icon: '🌱' },
      ],
      items: [
        ['Litium (Li) – laddningsbart batteri i mobilen', '🔋', 'el', 'Litium är den lättaste metallen och lagrar mycket energi per vikt.'],
        ['Kisel (Si) – chip och solceller', '💾', 'el', 'En halvledare: leder ström bara när man styr den, grunden för all elektronik.'],
        ['Koppar (Cu) – elledningar', '🔌', 'el', 'Leder ström nästan lika bra som silver men är mycket billigare.'],
        ['Järn (Fe) – stål i hus och broar', '🏗️', 'bygg', 'Järn legerat med lite kol ger stål, vår viktigaste byggmetall.'],
        ['Aluminium (Al) – flygplan och läskburkar', '✈️', 'bygg', 'Lätt, rostar inte och är lätt att återvinna.'],
        ['Titan (Ti) – lätta och starka höftimplantat och flygplansdelar', '🦴', 'med', 'Titan är starkt, lätt och kroppen stöter inte bort det.'],
        ['Jod (I) – desinficerar sår', '🩹', 'med', 'Jod dödar bakterier och behövs också för sköldkörtelns hormoner.'],
        ['Fluor (F) – skyddar tänderna i tandkräm', '🦷', 'med', 'Fluorid gör emaljen mer motståndskraftig mot syra.'],
        ['Neon (Ne) – röd-orange lysrör', '🌈', 'ljus', 'Ädelgasen glöder rödorange när det går ström genom den.'],
        ['Helium (He) – ballonger och kylning av MR-kameror', '🎈', 'ljus', 'Lättare än luft, brinner inte, och blir flytande vid −269 °C.'],
        ['Argon (Ar) – gas som skyddar vid svetsning', '🔥', 'ljus', 'Ädelgas som inte reagerar med metallen när den är het.'],
        ['Kväve (N) – huvudingrediensen i konstgödsel', '🌾', 'liv', 'Växter behöver kväve för protein och klorofyll. Haber–Bosch-processen gör luftens kväve användbart.'],
        ['Fosfor (P) – ingår i DNA och i gödsel', '🧬', 'liv', 'Behövs för DNA, cellernas energi (ATP) och skelettet.'],
        ['Kalcium (Ca) – skelett och tänder', '🥛', 'liv', 'Behövs också för muskler och nerver.'],
        ['Kalium (K) – nerver, muskler och gödsel', '🍌', 'liv', 'Kalium styr nervsignaler och finns i gödselmedlet NPK.'],
      ].map(([n, e, b, why]) => { const [name, ...use] = n.split(" – "); return [name, e, b, use.length ? "Används till: " + use.join(" – ") + ". " + why : why]; }).map(o) },   // kortet visar bara grundämnet – användningen (som annars avslöjar svaret) visas efter svaret
  ]);

  // ---------- 🦁 Zoologi: geologiska eror ----------
  addSets('zoologi', [
    { id: 'eror', name: 'Vilken tidsålder (era)?', icon: '🪨', speed: 0.45,
      desc: 'Jordens historia delas in i eror. Prekambrium (4 600–541 miljoner år sedan), Paleozoikum (541–252), Mesozoikum (252–66) och Kenozoikum (66 till i dag). När hände det?',
      baskets: [
        { id: 'pre', name: 'Prekambrium', icon: '🌋', more: 'Nästan 90 % av jordens historia – men livet var litet och mjukt.' },
        { id: 'pal', name: 'Paleozoikum', icon: '🐚', more: 'Livets explosion i haven, första landväxterna och landdjuren. Slutar med det största massutdöendet.' },
        { id: 'mes', name: 'Mesozoikum', icon: '🦖', more: 'Dinosauriernas tid – från trias till krita.' },
        { id: 'ken', name: 'Kenozoikum', icon: '🦣', more: 'Däggdjurens tid, från dinosauriernas utdöende till i dag.' },
      ],
      items: [
        { n: 'Jorden bildas', e: '🌍', b: 'pre', why: 'För cirka 4,5 miljarder år sedan.' },
        { n: 'De första encelliga organismerna', e: '🦠', b: 'pre', why: 'Bakterieliknande liv för över 3,5 miljarder år sedan.' },
        { n: 'Cyanobakterier fyller luften med syre', e: '💨', b: 'pre', why: 'Den stora syresättningen för cirka 2,4 miljarder år sedan.' },
        { n: 'Trilobiter dominerar haven', e: '🪲', b: 'pal', why: 'Utdöda leddjur, mycket vanliga i Kambrium.' },
        { n: 'De första landväxterna och landdjuren', e: '🌿', b: 'pal', why: 'Under Silur och Devon började livet ta sig upp på land.' },
        { n: 'Kolskogarna växer – dagens stenkol bildas', e: '🪵', b: 'pal', why: 'Karbontiden, för cirka 300 miljoner år sedan.' },
        { n: 'Massutdöendet vid Perm – de flesta arter dör', e: '☠️', b: 'pal', why: 'För 252 miljoner år sedan dog uppskattningsvis nio av tio havslevande arter.' },
        { n: 'Dinosaurierna uppstår', e: '🦕', b: 'mes', why: 'Under Trias, kort efter permutdöendet.' },
        { n: 'Superkontinenten Pangea börjar brytas upp', e: '🗺️', b: 'mes', why: 'Från Jura och framåt drev kontinenterna isär.' },
        { n: 'Archaeopteryx – en tidig fågel', e: '🪶', b: 'mes', why: 'Levde under Jura för cirka 150 miljoner år sedan.' },
        { n: 'Asteroid slår ner och dinosaurierna dör ut', e: '☄️', b: 'mes', why: 'Slutet på krita, för 66 miljoner år sedan, markerar slutet på Mesozoikum.' },
        { n: 'Däggdjuren sprids och blir stora', e: '🐘', b: 'ken', why: 'Efter dinosauriernas utdöende fick de nya nischer.' },
        { n: 'Himalaya börjar resa sig', e: '🏔️', b: 'ken', why: 'Indien kolliderade med Asien för cirka 50 miljoner år sedan.' },
        { n: 'Istiderna – inlandsisen täcker Norden', e: '🧊', b: 'ken', why: 'Under Kvartär, de senaste 2,6 miljoner åren.' },
        { n: 'Homo sapiens uppstår', e: '🧍', b: 'ken', why: 'För cirka 300 000 år sedan, i Afrika.' },
      ] },
  ]);

  // ---------- 🔭 Astronomi: stjärnbilder ----------
  addSets('astronomi', [
    { id: 'stjarnbilder', name: 'Vad användes stjärnbilden till?', icon: '✨', speed: 0.45,
      desc: 'Stjärnhimlen har varit karta, kalender och berättelse. Vilken användning handlar det om?',
      baskets: [
        { id: 'nav', name: 'Hitta riktningen', icon: '🧭', more: 'Stjärnorna rör sig över himlen, men några punkter ger fasta riktningar.' },
        { id: 'tid', name: 'Kalender och årstider', icon: '📅', more: 'Vilka stjärnor som syns skiftar med årstiden – därför blev himlen en kalender.' },
        { id: 'myt', name: 'Berättelsen bakom', icon: '📖', more: 'Många kulturer har sett gestalter i stjärnornas mönster.' },
      ],
      items: [
        { n: 'Karlavagnen – dubbla bakre stjärnor pekar mot Polstjärnan', e: '🛒', b: 'nav', why: 'Förläng linjen mellan de två yttersta stjärnorna ungefär fem gånger.' },
        { n: 'Polstjärnan – står nästan rakt i norr hela natten', e: '⭐', b: 'nav', why: 'Den ligger nästan rakt över jordens nordpol, så den flyttar sig knappt.' },
        { n: 'Södra korset – visar söder på södra halvklotet', e: '✝️', b: 'nav', why: 'Förläng korsets långa axel ungefär fyra och en halv gång.' },
        { n: 'Sirius – när den först syns i gryningen kommer Nilen att svämma över', e: '🌅', b: 'tid', why: 'Egyptierna använde Sirius uppgång för att markera nyåret och översvämningen.' },
        { n: 'Plejaderna (Sjustjärnorna) – signal för sådd och skörd i många kulturer', e: '✨', b: 'tid', why: 'Deras uppgång och nedgång markerade jordbrukets år.' },
        { n: 'Orions bälte – de tre stjärnorna i rad syns på vinterhimlen i Sverige', e: '❄️', b: 'tid', why: 'Orion syns på kvällshimlen vintertid på norra halvklotet.' },
        { n: 'Kassiopeja – drottningen som skröt med sin skönhet', e: '👑', b: 'myt', why: 'Poseidon straffade henne och hon fick sitta i en stol på himlen.' },
        { n: 'Orion och Skorpionen – jägaren och djuret som dödade honom', e: '🦂', b: 'myt', why: 'Därför syns de aldrig samtidigt på himlen, enligt myten.' },
        { n: 'Pegasus – den bevingade hästen', e: '🐎', b: 'myt', why: 'Hästen som sprang ur Medusas blod i den grekiska mytologin.' },
      ] },
  ]);

  // ---------- ⬆️ Högre eller lägre: stjärnor och världar ----------
  const hl = TR('hogrelagre');
  if (hl) {
    const hist = hl.categories.findIndex(c => c.fromHistory);
    const add = [
      { id: 'storrymd', name: 'Större än solsystemet? Stjärnor och världar', icon: '🌌', unit: 'km i diameter', more: 'Större', less: 'Mindre', items: [
        { n: 'Neutronstjärna', v: 20, e: '💫', note: 'En stjärnrest med en massa större än solens, hoptryckt till en stad.' },
        { n: 'Pluto', v: 2377, e: '🪨' },
        { n: 'Jupiters måne Europa', v: 3122, e: '🌑', note: 'Något större än jordens måne, med ett hav under isen.' },
        { n: 'Sirius B (vit dvärg)', v: 11700, e: '⚪', note: 'Ungefär lika stor som jorden – men väger lika mycket som solen.' },
        { n: 'Jorden', v: 12742, e: '🌍' },
        { n: 'Jupiter', v: 139820, e: '🪐' },
        { n: 'Proxima Centauri', v: 200000, e: '🔴', note: 'Närmaste stjärnan efter solen – en liten röd dvärg.' },
        { n: 'Solen', v: 1392000, e: '☀️' },
        { n: 'Sirius A', v: 2400000, e: '🌟', note: 'Natthimlens ljusstarkaste stjärna.' },
        { n: 'Betelgeuse', v: 1200000000, e: '🔥', note: 'Röd superjätte – skulle den ligga där solen ligger fyllde den banan förbi Mars och Jupiter.' },
      ] },
    ];
    if (hist >= 0) hl.categories.splice(hist, 0, ...add); else hl.categories.push(...add);
  }
})();
