// Uppfinningar som format 2000-, 2010- och 2020-talen (events + sort).
(function () {
  const T = (window.TRACKS ||= []);
  const E = (e, y, more) => ({ e, y, more });
  const L = (a, b, why) => ({ a, b, why });

  // ---- 2000-talet
  const wiki = 'Wikipedia startar';
  const ipod = 'Apple lanserar iPod';
  const bankid = 'BankID lanseras i Sverige';
  const skype = 'Skype lanseras';
  const genom = 'Det mänskliga genomet är kartlagt';
  const fb = 'Facebook startar';
  const yt = 'YouTube startar';
  const gmaps = 'Google Maps lanseras';
  const aws = 'Amazon lanserar molntjänsten AWS';
  const tw = 'Twitter startar';
  const iph = 'Apple lanserar iPhone';
  const nflx = 'Netflix börjar strömma film';
  const cuda = 'Nvidia lanserar CUDA';
  const appst = 'Apple öppnar App Store';
  const andr = 'Första Android-telefonen säljs';
  const spot = 'Spotify lanseras';
  const roads = 'Tesla börjar leverera Roadster';
  const abnb = 'Airbnb grundas';
  const lte = 'Världens första kommersiella 4G-nät öppnas i Stockholm och Oslo';
  const btc = 'Bitcoin startar';
  const mkb = 'MakerBot grundas och 3D-skrivare blir billiga';
  // ---- 2010-talet
  const insta = 'Instagram lanseras';
  const uber = 'Uber lanseras i San Francisco';
  const ipad = 'Apple lanserar iPad';
  const siri = 'Apple lanserar röstassistenten Siri';
  const alex = 'AlexNet vinner ImageNet-tävlingen';
  const crispr = 'CRISPR-Cas9 visas kunna redigera gener';
  const mods = 'Tesla lanserar Model S';
  const swish = 'Swish lanseras';
  const dji = 'DJI lanserar drönaren Phantom';
  const echo = 'Amazon lanserar Echo med Alexa';
  const led = 'Nobelpriset går till blå LED';
  const watch = 'Apple lanserar Apple Watch';
  const f9 = 'SpaceX landar en Falcon 9-raket efter uppskjutning';
  const ago = 'AlphaGo besegrar Lee Sedol';
  const trf = 'Google publicerar Transformer-arkitekturen';
  const tik = 'TikTok når hela världen';
  const g5 = 'De första kommersiella 5G-näten öppnas';
  const nli = 'Nobelpriset går till litiumjonbatteriet';
  // ---- 2020-talet
  const mrna = 'Första mRNA-vaccinet mot covid godkänns';
  const zoom = 'Pandemin gör distansarbete och Zoom till vardag';
  const gpt3 = 'OpenAI släpper GPT-3';
  const af = 'AlphaFold 2 löser proteinvikning';
  const star = 'Starlink startar betatjänst';
  const wayc = 'Waymo öppnar förarlösa robottaxibilar för allmänheten';
  const weg = 'Wegovy godkänns i USA';
  const cop = 'GitHub Copilot lanseras';
  const chat = 'OpenAI lanserar ChatGPT';
  const sd = 'Stable Diffusion släpps öppet';
  const nif = 'Fusionsförsök ger mer energi än laserenergin';
  const ev22 = 'Världen säljer över 10 miljoner laddbara bilar på ett år';
  const cas = 'Första CRISPR-läkemedlet (Casgevy) godkänns';
  const gpt4 = 'OpenAI släpper GPT-4';
  const ship = 'Starship gör sin första provflygning';
  const vis = 'Apple lanserar Vision Pro';
  const nob = 'Nobelpris till AI-forskning och proteindesign';
  const dsk = 'DeepSeek visar billig resonerande AI';

  const cats = [
    { id: 'u00', name: '2000-talet (2000–2009)', icon: '📱', events: [
      E(wiki, 2001, 'Ett uppslagsverk som alla kan redigera, byggt av frivilliga. Ledde till: kunskap som skapas av många (crowdsourcing) och senare textdata som tränade AI-modeller.'),
      E(ipod, 2001, 'En liten spelare som rymde tusen låtar. Ledde till: iTunes, digital musikhandel och grunden för Apples mobilsatsning.'),
      E(bankid, 2003, 'Elektronisk legitimation för banker och myndigheter. Ledde till: att Sverige kunde digitalisera betalningar och offentliga tjänster, och senare Swish.'),
      E(skype, 2003, 'Gratis röst- och videosamtal över internet. Ledde till: billig global kommunikation och förebild för videomöten som Zoom.'),
      E(genom, 2003, 'Människans arvsmassa (ca 3 miljarder baspar) var färdigsekvenserad efter ett internationellt projekt. Ledde till: precisionsmedicin, billig DNA-sekvensering och genetiska tester.'),
      E(fb, 2004, 'Ett socialt nätverk som snabbt växte till miljarder användare. Ledde till: nätverkseffekter, riktad annonsering och sociala medier som nyhetskälla.'),
      E(yt, 2005, 'En sajt där vem som helst kunde dela video. Ledde till: influencers, videoutbildning och streaming som huvudsaklig underhållning.'),
      E(gmaps, 2005, 'Webbkartor med satellitbilder och senare navigering. Ledde till: kartappar i mobilen, samåkning och platsbaserade tjänster.'),
      E(aws, 2006, 'Amazon började hyra ut datorkraft och lagring över internet. Ledde till: startups utan egna servrar, strömningstjänster och senare träning av AI i molnet.'),
      E(tw, 2006, 'Korta offentliga meddelanden i realtid. Ledde till: nyheter i realtid, hashtaggar och politiskt debattklimat på nätet.'),
      E(iph, 2007, 'En pekskärmstelefon som ersatte knappar och samlade internet, kamera och musik. Ledde till: appekonomin och tjänster som Uber och Instagram.'),
      E(nflx, 2007, 'Netflix lät kunderna se film via internet i stället för på DVD. Ledde till: streamingkrig, serier på beställning och minskad tv-tittning.'),
      E(cuda, 2007, 'Ett programmeringsverktyg som lät grafikkort (GPU) användas för vanliga beräkningar. Ledde till: djupinlärning, AlexNet och senare språkmodeller.'),
      E(appst, 2008, 'En butik där utvecklare kunde sälja appar direkt till telefonanvändare. Ledde till: appekonomin, mobilspel och tjänster byggda för mobilen.'),
      E(andr, 2008, 'Googles öppna mobiloperativsystem kom på marknaden. Ledde till: billiga smartphones över hela världen.'),
      E(spot, 2008, 'Musik som tjänst i stället för nedladdning. Ledde till: abonnemang som standard för musik och rekommendationsalgoritmer.'),
      E(roads, 2008, 'En elsportbil med litiumjonbatterier visade att elbilar kunde vara snabba. Ledde till: Model S och en ny elbilsindustri.'),
      E(abnb, 2008, 'Privatpersoner började hyra ut sin bostad via en plattform. Ledde till: delningsekonomin och en ny syn på boende och turism.'),
      E(lte, 2009, 'Första kommersiella LTE-nätet gav mycket snabbare mobilt bredband. Ledde till: mobil video, strömning och appar som kräver snabb uppkoppling.'),
      E(btc, 2009, 'En digital valuta utan bank, byggd på blockkedja. Ledde till: kryptovalutor, Ethereum och en debatt om pengar och energiförbrukning.'),
      E(mkb, 2009, 'När gamla patent löpt ut kom billiga 3D-skrivare för hemmabruk. Ledde till: snabb prototypframtagning, proteser och tillverkning på plats.'),
    ] },
    { id: 'u10', name: '2010-talet (2010–2019)', icon: '🤖', events: [
      E(insta, 2010, 'Ett fotodelningsflöde byggt för mobilkameran. Ledde till: influencer-kultur och bildbaserade sociala medier.'),
      E(uber, 2010, 'Taxi beställd i en app med GPS och kortbetalning. Ledde till: delad mobilitet, matleverans via appar och gigekonomi.'),
      E(ipad, 2010, 'Surfplattan gjorde datorn till en pekskärm att bära med sig. Ledde till: e-läsning, skolplattor och mobil produktivitet.'),
      E(siri, 2011, 'Röststyrd assistent i telefonen. Ledde till: Alexa, Google Assistant och röststyrda smarta hem.'),
      E(alex, 2012, 'Ett neuralt nätverk tränat på GPU-kort slog alla andra metoder i bildigenkänning. Ledde till: boomen inom djupinlärning.'),
      E(crispr, 2012, 'Doudna och Charpentier visade att CRISPR-Cas9 kan klippa DNA på valfritt ställe. Ledde till: genterapi och genredigerade grödor.'),
      E(mods, 2012, 'En elbil med lång räckvidd och snabbladdare. Ledde till: att etablerade biltillverkare satsade på elbilar.'),
      E(swish, 2012, 'Mobilbetalning mellan personer kopplad till BankID. Ledde till: kontantlöst samhälle i Sverige.'),
      E(dji, 2013, 'En färdigmonterad kameradrönare för vanligt folk. Ledde till: drönarfoto, inspektioner och jordbruk från luften.'),
      E(echo, 2014, 'En högtalare som styrs med rösten. Ledde till: smarta hem och rösttjänster i vardagen.'),
      E(led, 2014, 'Akasaki, Amano och Nakamura belönades för den blå lysdioden. Ledde till: vitt LED-ljus, energisnåla lampor och skärmar.'),
      E(watch, 2015, 'En klocka som mäter puls och aktivitet. Ledde till: hälsodata på handleden och senare EKG och fallvarning.'),
      E(f9, 2015, 'Första gången en raketens första steg landade upprätt. Ledde till: återanvändbara raketer och mycket billigare rymdtransporter.'),
      E(ago, 2016, 'Ett AI-program slog en av världens bästa Go-spelare. Ledde till: förstärkningsinlärning och AI för forskning som AlphaFold.'),
      E(trf, 2017, 'Artikeln Attention Is All You Need introducerade en ny modellarkitektur. Ledde till: stora språkmodeller som GPT och ChatGPT.'),
      E(tik, 2018, 'Korta videor med en algoritm som väljer innehåll. Ledde till: en ny sorts kreatörsekonomi och algoritmstyrda flöden.'),
      E(g5, 2019, 'Femte generationens mobilnät med högre hastighet och lägre fördröjning. Ledde till: mer mobil data, uppkopplade maskiner och fast bredband via radio.'),
      E(nli, 2019, 'Goodenough, Whittingham och Yoshino fick Nobelpriset för litiumjonbatteriet. Ledde till: att man erkände batteriet som grund för mobiler, elbilar och lagring av förnybar el.'),
    ] },
    { id: 'u20', name: '2020-talet (2020–2025)', icon: '🧬', events: [
      E(mrna, 2020, 'Pfizer/BioNTech och Moderna tog fram vaccin på rekordtid med mRNA-teknik. Ledde till: mRNA-vacciner mot fler sjukdomar och cancerbehandlingar under utveckling.'),
      E(zoom, 2020, 'Under covid-19 flyttade möten, skola och arbete hem. Ledde till: hybridarbete, molnbaserade verktyg och förändrad kontors- och stadsmarknad.'),
      E(gpt3, 2020, 'En språkmodell med 175 miljarder parametrar som kunde skriva text. Ledde till: ChatGPT och den generativa AI-vågen.'),
      E(af, 2020, 'DeepMind förutsade proteiners 3D-struktur med nästan experimentell träffsäkerhet. Ledde till: en databas med över 200 miljoner strukturer och snabbare läkemedelsforskning.'),
      E(star, 2020, 'Tusentals satelliter i låg bana gav bredband till glesbygd. Ledde till: internet i krigszoner, på hav och i avlägsna områden.'),
      E(wayc, 2020, 'Waymo släppte in vanliga passagerare i bilar utan förare i Phoenix. Ledde till: robottaxitjänster i fler städer.'),
      E(weg, 2021, 'GLP-1-läkemedlet semaglutid godkändes mot fetma. Ledde till: en ny syn på fetma som sjukdom och en enorm läkemedelsmarknad.'),
      E(cop, 2021, 'En AI-assistent som föreslår programkod. Ledde till: kodning med AI-stöd och snabbare mjukvaruutveckling.'),
      E(chat, 2022, 'En chattbaserad AI som fick över 100 miljoner användare på två månader. Ledde till: AI-assistenter i skolan, på jobbet och i sökmotorer.'),
      E(sd, 2022, 'Bildgenererande AI med öppen kod kunde köras på vanliga datorer. Ledde till: AI-konst, tvister om upphovsrätt och verktyg för design.'),
      E(nif, 2022, 'Anläggningen NIF i USA fick ut mer fusionsenergi än den laserenergi som träffade bränslet. Ledde till: förnyad satsning på fusionskraft.'),
      E(ev22, 2022, 'Elbilar och laddhybrider passerade tio procent av nybilsförsäljningen globalt. Ledde till: batterifabriker, laddnät och ökat tryck på fossilbilar.'),
      E(cas, 2023, 'Ett läkemedel som redigerar blodcellernas gener mot sicklecellanemi godkändes i Storbritannien och USA. Ledde till: fler gensaxbehandlingar under utveckling.'),
      E(gpt4, 2023, 'En multimodal språkmodell som klarade avancerade prov. Ledde till: AI-agenter och integration av AI i kontorsprogram.'),
      E(ship, 2023, 'Världens största raket flög för första gången. Ledde till: planer på fullt återanvändbar tung rymdtransport.'),
      E(vis, 2024, 'Ett headset som blandar digitala fönster med den verkliga miljön. Ledde till: diskussion om rumsligt datorarbete och mixed reality.'),
      E(nob, 2024, 'Nobelpriserna i fysik och kemi gick till grundläggande AI-arbete och proteindesign (bl.a. Hinton, Hopfield, Hassabis, Jumper, Baker). Ledde till: AI som ett etablerat vetenskapligt verktyg.'),
      E(dsk, 2025, 'En kinesisk modell nådde toppnivå till en bråkdel av kostnaden och släpptes med öppna vikter. Ledde till: prispress på AI och debatt om chipexport.'),
    ] },
  ];

  const links = [
    L(nli, iph, 'Små, kraftfulla litiumjonbatterier gjorde det möjligt att bygga en tunn telefon med lång batteritid.'),
    L(nli, mods, 'Elbilens räckvidd bygger på litiumjonceller.'),
    L(nli, roads, 'Roadster var den första seriebilen med litiumjonbatteri i stor skala.'),
    L(nli, watch, 'Batterier kan göras tillräckligt små för klockor och hörlurar.'),
    L(nli, dji, 'Lätta batterier ger drönare flygtid.'),
    L(iph, appst, 'Telefonen med internet och pekskärm skapade behovet av en butik för appar.'),
    L(appst, uber, 'Uber byggdes som app som kombinerar GPS, karta och betalning.'),
    L(appst, insta, 'Instagram kom som iPhone-app och byggde på telefonens kamera.'),
    L(iph, andr, 'iPhone fick Google att satsa på ett eget mobilsystem.'),
    L(andr, tik, 'Billiga Android-telefoner gav miljarder användare mobil video.'),
    L(iph, siri, 'Siri byggdes in i iPhone och använde mikrofon och mobildata.'),
    L(siri, echo, 'Röstassistenter visade att man kan styra teknik med tal, vilket Alexa tog vidare.'),
    L(gmaps, uber, 'Digitala kartor och GPS ger förare och passagerare en gemensam bild av platsen.'),
    L(lte, yt, 'Snabbt mobilt bredband gjorde att man kunde titta på video överallt.'),
    L(lte, nflx, 'Streaming kräver bandbredd som 4G och fiber kunde ge.'),
    L(yt, tik, 'Delning av video av vanliga användare banade väg för korta videoflöden.'),
    L(fb, insta, 'Sociala nätverk visade att människor vill dela bilder och följa varandra.'),
    L(bankid, swish, 'Swish använder BankID för att identifiera användaren.'),
    L(aws, nflx, 'Molnet lät streamingtjänster skala upp servrar efter efterfrågan.'),
    L(aws, spot, 'Molninfrastruktur gjorde det billigare att drifta stora tjänster utan egna serverhallar.'),
    L(aws, zoom, 'Videomöten klarar toppar i användning tack vare elastisk molnkapacitet.'),
    L(aws, gpt3, 'Träning av stora modeller sker på hyrd datorkraft i molnet.'),
    L(cuda, alex, 'CUDA gjorde att forskare kunde träna neuronnät på grafikkort.'),
    L(alex, ago, 'Djupinlärning var grunden i AlphaGo.'),
    L(alex, trf, 'Framgångarna med djupinlärning drev fram nya modellarkitekturer.'),
    L(trf, gpt3, 'GPT-modeller bygger på transformer-arkitekturen.'),
    L(gpt3, chat, 'ChatGPT byggde vidare på GPT-modellerna med chattgränssnitt.'),
    L(chat, cop, 'Samma typ av språkmodell kan skriva programkod.'),
    L(chat, gpt4, 'Framgången drev OpenAI att snabbt ta fram nästa modell.'),
    L(gpt4, dsk, 'Konkurrensen från ledande modeller drev fram effektivare träning.'),
    L(ago, af, 'DeepMind använde samma djupinlärning och förstärkningsidéer i proteinforskningen.'),
    L(af, nob, 'AlphaFold ledde till Nobelpriset i kemi 2024.'),
    L(genom, crispr, 'Kartan över arvsmassan visade var man kan klippa med CRISPR.'),
    L(crispr, cas, 'Casgevy är den första läkemedelsbehandlingen baserad på CRISPR.'),
    L(genom, af, 'Kända gener ger aminosyresekvenser som AlphaFold kan vika till 3D-strukturer.'),
    L(mrna, zoom, 'Vaccinet är en del av förklaringen till att samhället öppnades och distansarbetet blev hybrid.'),
    L(f9, star, 'Billiga uppskjutningar gör det ekonomiskt att skicka upp tusentals satelliter.'),
    L(f9, ship, 'Erfarenheten av landningar ledde till Starship som ska vara helt återanvändbart.'),
    L(star, wayc, 'Bredband från rymden är en infrastruktur för uppkopplade fordon.'),
    L(led, vis, 'Små energisnåla LED-skärmar finns i moderna headset och skärmar.'),
    L(g5, zoom, 'Snabbare nät gjorde att videomöten kunde hållas från mobilen.'),
    L(mods, ev22, 'Teslas framgång pressade fler biltillverkare att satsa på elbilar.'),
    L(wiki, chat, 'Wikipedia är en stor del av den text som språkmodeller tränas på.'),
    L(mkb, dji, 'Billig tillverkning av små plastdelar och elektronik hjälpte hemmabyggare och droneföretag.'),
    L(abnb, uber, 'Båda visar plattformsmodellen: matcha utbud och efterfrågan via appar.'),
    L(weg, mrna, 'Båda är nya sorters läkemedel som blev vanliga under 2020-talet.'),
  ];

  T.push({ id: 'uppf21', name: 'Uppfinningar som format 2000-, 2010- och 2020-talen', icon: '🚀', type: 'events', categories: cats, links });

  // ---- Sort
  const mk = (rows) => rows.map(r => ({ n: r[0], e: r[1], b: r[2], why: r[3] }));
  const B = (arr) => arr.map(a => ({ id: a[0], name: a[1], icon: a[2] }));

  const sets = [
    { id: 'up-dec', name: 'Vilket decennium?', icon: '📅', speed: 0.5,
      desc: 'Uppfinningar och genombrott från 2000 till 2025. Sortera dem efter när de kom.',
      baskets: B([['a0', '2000-talet', '📱'], ['a1', '2010-talet', '🤖'], ['a2', '2020-talet', '🧬']]),
      items: mk([
        ['Wikipedia', '📚', 'a0', 'Startade 2001.'],
        ['iPod', '🎧', 'a0', 'Lanserades 2001.'],
        ['Skype', '📞', 'a0', 'Lanserades 2003.'],
        ['Facebook', '👍', 'a0', 'Startade 2004.'],
        ['YouTube', '▶️', 'a0', 'Startade 2005.'],
        ['AWS', '☁️', 'a0', 'Amazon lanserade molntjänsten 2006.'],
        ['iPhone', '📱', 'a0', 'Lanserades 2007.'],
        ['Netflix streaming', '🎬', 'a0', 'Började 2007.'],
        ['App Store', '🛍️', 'a0', 'Öppnades 2008.'],
        ['Spotify', '🎵', 'a0', 'Lanserades 2008.'],
        ['Airbnb', '🏠', 'a0', 'Grundades 2008.'],
        ['Bitcoin', '₿', 'a0', 'Startade 2009.'],
        ['Instagram', '📷', 'a1', 'Lanserades 2010.'],
        ['Uber', '🚕', 'a1', 'Lanserades 2010.'],
        ['iPad', '📲', 'a1', 'Lanserades 2010.'],
        ['Siri', '🗣️', 'a1', 'Kom 2011.'],
        ['AlexNet', '🧠', 'a1', 'Vann ImageNet 2012.'],
        ['CRISPR-Cas9', '✂️', 'a1', 'Visades som gensax 2012.'],
        ['Tesla Model S', '🚗', 'a1', 'Lanserades 2012.'],
        ['Swish', '💸', 'a1', 'Lanserades 2012.'],
        ['DJI Phantom', '🚁', 'a1', 'Kom 2013.'],
        ['Apple Watch', '⌚', 'a1', 'Lanserades 2015.'],
        ['Falcon 9-landning', '🚀', 'a1', 'Första landningen 2015.'],
        ['AlphaGo', '⚫', 'a1', 'Slog Lee Sedol 2016.'],
        ['Transformer', '🔀', 'a1', 'Presenterades 2017.'],
        ['TikTok', '🎶', 'a1', 'Nådde världen 2018.'],
        ['GPT-3', '💬', 'a2', 'Släpptes 2020.'],
        ['AlphaFold 2', '🧬', 'a2', 'Löste proteinvikning 2020.'],
        ['mRNA-vaccin mot covid', '💉', 'a2', 'Godkändes 2020.'],
        ['Starlink-betatjänst', '🛰️', 'a2', 'Startade 2020.'],
        ['Wegovy', '💊', 'a2', 'Godkändes i USA 2021.'],
        ['GitHub Copilot', '⌨️', 'a2', 'Lanserades 2021.'],
        ['ChatGPT', '🤖', 'a2', 'Lanserades 2022.'],
        ['Stable Diffusion', '🎨', 'a2', 'Släpptes 2022.'],
        ['Casgevy', '🩸', 'a2', 'Godkändes 2023.'],
        ['Starship-provflygning', '🛸', 'a2', 'Första flygningen 2023.'],
        ['Vision Pro', '🥽', 'a2', 'Lanserades 2024.'],
      ]) },

    { id: 'up-grund', name: 'Vad möjliggjorde det?', icon: '🔗', speed: 0.5,
      desc: 'Varje uppfinning bygger på en grundteknik. Vilken var den avgörande?',
      baskets: B([['li', 'Litiumjonbatteri', '🔋'], ['gpu', 'GPU och beräkningskraft', '🖥️'], ['sp', 'Smartphone och appar', '📱'], ['bb', 'Bredband och fiber', '🌐'], ['cl', 'Molntjänster', '☁️'], ['gp', 'GPS och digitala kartor', '📍']]),
      items: mk([
        ['Tesla Model S', '🚗', 'li', 'Räckvidden kommer från batteripaketet av litiumjonceller.'],
        ['DJI Phantom', '🚁', 'li', 'Lätta batterier ger drönaren flygtid.'],
        ['Elsparkcyklar', '🛴', 'li', 'Delade elsparkcyklar drivs av litiumjonbatterier.'],
        ['AirPods', '🎧', 'li', 'Trådlösa hörlurar behöver små laddbara batterier.'],
        ['Elcyklar', '🚲', 'li', 'Motorn drivs av ett litiumbatteri.'],
        ['Hembatteri', '🏡', 'li', 'Lagrar solel i litiumjonceller.'],
        ['AlexNet', '🧠', 'gpu', 'Tränades på två grafikkort.'],
        ['ChatGPT', '🤖', 'gpu', 'Modellerna tränas på tusentals GPU:er.'],
        ['Stable Diffusion', '🎨', 'gpu', 'Bildgenerering kräver parallella beräkningar på GPU.'],
        ['AlphaFold', '🧬', 'gpu', 'Träning och körning sker på specialchip och GPU.'],
        ['GPT-4', '💬', 'gpu', 'Kräver enorma mängder GPU-tid.'],
        ['DeepSeek', '🔍', 'gpu', 'Tränades på GPU-kluster.'],
        ['Deepfakes', '🎭', 'gpu', 'Genereras med neuronnät som körs på GPU.'],
        ['Instagram', '📷', 'sp', 'Byggdes för telefonens kamera och pekskärm.'],
        ['TikTok', '🎶', 'sp', 'Format för mobil och tryck på skärmen.'],
        ['Swish', '💸', 'sp', 'Mobilbetalning med BankID i telefonen.'],
        ['Mobilt BankID', '🔐', 'sp', 'Legitimering i en app i telefonen.'],
        ['Tinder', '🔥', 'sp', 'Dejting byggd på svepgest på pekskärm.'],
        ['Wolt och matleverans', '🛵', 'sp', 'Beställning och spårning sker i en app.'],
        ['YouTube', '▶️', 'bb', 'Video kräver bredband.'],
        ['Netflix streaming', '🎬', 'bb', 'Strömning kräver stabil uppkoppling.'],
        ['Skype', '📞', 'bb', 'Samtal över internet kräver bredband.'],
        ['Zoom', '💻', 'bb', 'Videomöten kräver bra uppkoppling hemma.'],
        ['Twitch', '🎮', 'bb', 'Livesändning av spel kräver snabb uppladdning.'],
        ['Dropbox', '📦', 'cl', 'Filer lagras i molnet och delas mellan enheter.'],
        ['Google Docs', '📝', 'cl', 'Dokument redigeras i webbläsaren med data i molnet.'],
        ['Slack', '💬', 'cl', 'Arbetschatt som drivs som molntjänst.'],
        ['Microsoft 365', '📊', 'cl', 'Kontorsprogram som prenumeration i molnet.'],
        ['Figma', '🎨', 'cl', 'Design som man samarbetar i via webben.'],
        ['iCloud-foton', '🖼️', 'cl', 'Bilderna ligger i molnet och synkas.'],
        ['Google Maps', '🗺️', 'gp', 'Använder satellitpositionering och kartdata.'],
        ['Uber', '🚕', 'gp', 'Hittar bil och passagerare via positionering.'],
        ['Pokémon Go', '🎯', 'gp', 'Spelet flyttar spelet till verkliga platser med GPS.'],
        ['Waze', '🚦', 'gp', 'Trafikinfo från förarnas positioner.'],
        ['Strava', '🏃', 'gp', 'Registrerar rutter med GPS.'],
        ['Precisionsjordbruk', '🚜', 'gp', 'Traktorer styrs med GPS över fältet.'],
      ]) },

    { id: 'up-omrade', name: 'Vad förändrade det?', icon: '🌍', speed: 0.5,
      desc: 'Vilket område i samhället förändrades mest av uppfinningen?',
      baskets: B([['kom', 'Kommunikation', '💬'], ['trp', 'Transport', '🚗'], ['hal', 'Hälsa', '🩺'], ['en', 'Energi', '⚡'], ['han', 'Handel och pengar', '💳'], ['und', 'Underhållning', '🎬']]),
      items: mk([
        ['Skype', '📞', 'kom', 'Gjorde samtal över gränser gratis.'],
        ['WhatsApp', '💬', 'kom', 'Ersatte sms med gratis meddelanden.'],
        ['Zoom', '💻', 'kom', 'Gjorde videomöten till vardag.'],
        ['Twitter', '🐦', 'kom', 'Offentliga korta meddelanden i realtid.'],
        ['Starlink', '🛰️', 'kom', 'Bredband från satellit till glesbygd.'],
        ['5G', '📶', 'kom', 'Snabbare och mer lyhört mobilnät.'],
        ['Uber', '🚕', 'trp', 'Taxi via app.'],
        ['Tesla Model S', '🚗', 'trp', 'Visade att elbilar kan vara attraktiva.'],
        ['Falcon 9', '🚀', 'trp', 'Återanvändbar raket sänkte kostnaden för rymdtransport.'],
        ['Waymo', '🤖', 'trp', 'Robottaxi utan förare.'],
        ['Elsparkcyklar', '🛴', 'trp', 'Delad mobilitet för korta sträckor.'],
        ['Starship', '🛸', 'trp', 'Kandidat till full återanvändning av tung raket.'],
        ['mRNA-vaccin', '💉', 'hal', 'Vaccin på under ett år.'],
        ['CRISPR', '✂️', 'hal', 'Gensax som kan rätta fel i DNA.'],
        ['Apple Watch', '⌚', 'hal', 'Mäter puls och EKG på handleden.'],
        ['Wegovy', '💊', 'hal', 'Viktminskning med GLP-1-läkemedel.'],
        ['Det mänskliga genomet', '🧬', 'hal', 'Grunden för precisionsmedicin.'],
        ['AlphaFold', '🔬', 'hal', 'Snabbar på läkemedelsforskning.'],
        ['LED-lampor', '💡', 'en', 'Ger ljus med bråkdelen av energin.'],
        ['Hornsdale-batteriet', '🔋', 'en', 'Stort batterilager som stabiliserar elnätet i Australien.'],
        ['Solceller', '☀️', 'en', 'Kraftigt sjunkande pris gjorde solkraft lönsam.'],
        ['Fusionsförsöket NIF', '⚛️', 'en', 'Visade energivinst i fusion i laboratorium.'],
        ['Hembatteri', '🏡', 'en', 'Lagrar el från solceller.'],
        ['Havsbaserad vindkraft', '🌬️', 'en', 'Stora turbiner ger mycket el till havs.'],
        ['Airbnb', '🏠', 'han', 'Privat uthyrning som marknad.'],
        ['Swish', '💸', 'han', 'Gjorde betalning mellan personer omedelbar.'],
        ['Bitcoin', '₿', 'han', 'Digital valuta utan bank.'],
        ['App Store', '🛍️', 'han', 'Skapade en marknad för mobilprogram.'],
        ['Shopify', '🛒', 'han', 'Gjorde det enkelt att starta nätbutik.'],
        ['Klarna', '💳', 'han', 'Köp nu, betala senare vid näthandel.'],
        ['Netflix', '🎬', 'und', 'Streaming av filmer och serier.'],
        ['YouTube', '▶️', 'und', 'Video av alla för alla.'],
        ['Spotify', '🎵', 'und', 'Musik som abonnemang.'],
        ['TikTok', '🎶', 'und', 'Korta algoritmstyrda videor.'],
        ['Stable Diffusion', '🎨', 'und', 'Bildgenerering för alla.'],
        ['Vision Pro', '🥽', 'und', 'Mixed reality för film och spel.'],
      ]) },

    { id: 'up-halsa', name: 'Hälsa och bioteknik', icon: '🧬', speed: 0.5,
      desc: 'Genombrott inom medicin och biologi. Vilken kategori hör de till?',
      baskets: B([['gen', 'Gener och DNA', '🧬'], ['lak', 'Vaccin och läkemedel', '💊'], ['dh', 'Digital hälsa och mätning', '⌚'], ['ai', 'AI i biologin', '🤖']]),
      items: mk([
        ['Det mänskliga genomet', '🧬', 'gen', 'Hela arvsmassan var kartlagd 2003.'],
        ['CRISPR-Cas9', '✂️', 'gen', 'Gensax som visades 2012.'],
        ['Casgevy', '🩸', 'gen', 'Första godkända CRISPR-läkemedlet, 2023.'],
        ['Snabb DNA-sekvensering', '🔬', 'gen', 'Kostnaden för att läsa ett genom föll kraftigt efter 2007.'],
        ['23andMe', '🧪', 'gen', 'Gentest för privatpersoner, lanserat 2007.'],
        ['Luxturna', '👁️', 'gen', 'Genterapi mot ärftlig blindhet, godkänd 2017.'],
        ['Nobelpris för gensaxen', '🏅', 'gen', 'Charpentier och Doudna fick priset 2020.'],
        ['Syntetiskt bakteriegenom', '🧫', 'gen', 'Craig Venters team skapade en cell med syntetiskt DNA 2010.'],
        ['mRNA-vaccin mot covid', '💉', 'lak', 'Godkändes 2020.'],
        ['Wegovy', '💊', 'lak', 'GLP-1-läkemedel mot fetma, 2021.'],
        ['Ozempic', '🩹', 'lak', 'Semaglutid mot diabetes, godkänt 2017.'],
        ['Nobelpris för mRNA', '🏅', 'lak', 'Karikó och Weissman fick priset 2023.'],
        ['HPV-vaccin', '🛡️', 'lak', 'Vaccin mot livmoderhalscancer, introducerat 2006.'],
        ['Sovaldi', '🟡', 'lak', 'Botade hepatit C hos de flesta, godkänt 2013.'],
        ['CAR-T-terapi', '⚔️', 'lak', 'Kroppens T-celler görs om till cancerjägare, godkänt 2017.'],
        ['Paxlovid', '🧴', 'lak', 'Antiviralt piller mot covid.'],
        ['Immunterapi mot cancer', '🛡️', 'lak', 'Nobelpris 2018 till Allison och Honjo.'],
        ['Apple Watch EKG', '⌚', 'dh', 'EKG på handleden från 2018.'],
        ['FreeStyle Libre', '🩸', 'dh', 'Mäter blodsocker kontinuerligt utan fingerstick.'],
        ['Telemedicin', '💻', 'dh', 'Läkarbesök via video fick stort genomslag under pandemin.'],
        ['Fitbit', '👟', 'dh', 'Aktivitetsband som räknar steg.'],
        ['Smittspårningsapp', '📲', 'dh', 'Bluetooth används för att varna vid exponering.'],
        ['Insulinpump med automatik', '💧', 'dh', 'Pump som justerar insulin efter sensorn, från 2016.'],
        ['Operationsrobot da Vinci', '🦾', 'dh', 'Godkändes i USA år 2000.'],
        ['Mobilt EKG', '❤️', 'dh', 'Ger hjärtmätning i fickan.'],
        ['AlphaFold', '🧬', 'ai', 'AI förutsäger proteiners struktur.'],
        ['AlphaFold-databasen', '🗄️', 'ai', 'Över 200 miljoner strukturer öppet tillgängliga.'],
        ['RoseTTAFold', '🌹', 'ai', 'Öppen proteinstrukturmodell från Bakers grupp.'],
        ['Nobelpris i kemi 2024', '🏅', 'ai', 'Baker, Hassabis och Jumper fick priset för proteindesign och -förutsägelse.'],
        ['AI hittar antibiotika', '🦠', 'ai', 'Forskare vid MIT hittade halicin 2019–2020 med neuronnät.'],
        ['AI-granskning av röntgenbilder', '🩻', 'ai', 'Algoritmer hittar tumörer i bilder.'],
        ['Proteindesign med AI', '🧩', 'ai', 'AI designar nya proteiner som inte finns i naturen.'],
        ['AI-stödd läkemedelsutveckling', '🧪', 'ai', 'Modeller föreslår molekyler som kan bli läkemedel.'],
      ]) },

    { id: 'up-energi', name: 'Energi och transport', icon: '⚡', speed: 0.5,
      desc: 'Från batterier till raketer. Vilken grupp hör uppfinningen till?',
      baskets: B([['bat', 'Elbilar och batterier', '🔋'], ['kr', 'Förnybar och ny kraft', '☀️'], ['rym', 'Rymden', '🚀'], ['aut', 'Autonomi och drönare', '🤖'], ['mob', 'Delad mobilitet', '🚕']]),
      items: mk([
        ['Tesla Roadster', '🏎️', 'bat', 'Elsportbil från 2008.'],
        ['Tesla Model S', '🚗', 'bat', 'Lång räckvidd, 2012.'],
        ['Nissan Leaf', '🍃', 'bat', 'Massproducerad elbil från 2010.'],
        ['Tesla Supercharger', '⚡', 'bat', 'Snabbladdare från 2012.'],
        ['Nobelpris för litiumjon', '🏅', 'bat', 'Priset gick 2019 till Goodenough, Whittingham och Yoshino.'],
        ['Hembatteri', '🏡', 'bat', 'Lagrar el från sol i batteri.'],
        ['10 miljoner laddbara bilar 2022', '🔌', 'bat', 'Globala försäljningsrekordet för laddbara bilar.'],
        ['Elbuss', '🚌', 'bat', 'Stadsbussar som kör på batteri.'],
        ['LED-lampor', '💡', 'kr', 'Sänkte elförbrukningen för belysning kraftigt.'],
        ['Billiga solceller', '☀️', 'kr', 'Priset per watt föll kraftigt.'],
        ['Havsbaserad vindkraft', '🌬️', 'kr', 'Stora turbiner till havs.'],
        ['Hornsdale-batteriet', '🔋', 'kr', 'Stort nätbatteri som byggdes 2017.'],
        ['Fusionsförsöket NIF', '⚛️', 'kr', 'Visade energivinst i 2022.'],
        ['Smarta elmätare', '📊', 'kr', 'Mäter förbrukning timme för timme.'],
        ['Falcon 9-landning', '🚀', 'rym', 'Första steget lyckas landa 2015.'],
        ['Falcon Heavy', '🛰️', 'rym', 'Tung raket med landande boosters, 2018.'],
        ['Starship', '🛸', 'rym', 'Världens största raket flög första gången 2023.'],
        ['Starlink', '📡', 'rym', 'Satellitbredband från tusentals små satelliter.'],
        ['Crew Dragon', '🧑‍🚀', 'rym', 'Första privatbyggda bemannade farkosten till ISS, 2020.'],
        ['Ingenuity-helikoptern', '🚁', 'rym', 'Första flygningen på Mars 2021.'],
        ['CubeSat', '📦', 'rym', 'Standardiserade minisatelliter som gör rymden billigare.'],
        ['Waymo', '🚖', 'aut', 'Robottaxi utan förare.'],
        ['Tesla Autopilot', '🧭', 'aut', 'Förarassistans som styr bilen på motorväg.'],
        ['DJI Phantom', '🚁', 'aut', 'Konsumentdrönare med stabiliserad kamera.'],
        ['Zipline', '📦', 'aut', 'Drönare levererar blod och medicin, började i Rwanda 2016.'],
        ['DARPA Grand Challenge', '🏁', 'aut', 'Stanley vann 2005 med en självkörande bil.'],
        ['Roomba', '🧹', 'aut', 'Robotdammsugare från 2002.'],
        ['Lagerrobotar från Kiva', '🏭', 'aut', 'Amazon köpte Kiva 2012 för att automatisera lager.'],
        ['Uber', '🚕', 'mob', 'Beställ bil i en app.'],
        ['Voi', '🛴', 'mob', 'Svensk delad elsparkcykel från 2018.'],
        ['Lime', '🟢', 'mob', 'Delade cyklar och sparkcyklar.'],
        ['Bolt', '🚗', 'mob', 'Estnisk åktjänst, ursprungligen Taxify.'],
        ['Car2go', '🚙', 'mob', 'Delad bil som kan lämnas var som helst i staden.'],
        ['Stadscyklar med app', '🚲', 'mob', 'Hyr cykel med mobilen.'],
        ['Samåkningsappar', '🤝', 'mob', 'Delar resor mellan privatpersoner.'],
      ]) },

    { id: 'up-plattform', name: 'Digitala plattformar och tjänster', icon: '📲', speed: 0.5,
      desc: 'Vilken typ av tjänst är det?',
      baskets: B([['soc', 'Sociala nätverk', '👥'], ['vid', 'Video och musik', '🎬'], ['mar', 'Marknadsplatser och delning', '🛒'], ['bet', 'Betalning och krypto', '💳'], ['ai', 'AI-tjänster', '🤖'], ['ver', 'Arbetsverktyg', '💼']]),
      items: mk([
        ['Facebook', '👍', 'soc', 'Startade 2004.'],
        ['Twitter', '🐦', 'soc', 'Startade 2006.'],
        ['Instagram', '📷', 'soc', 'Lanserades 2010.'],
        ['TikTok', '🎶', 'soc', 'Kom ut i världen 2018.'],
        ['Snapchat', '👻', 'soc', 'Lanserades 2011 med bilder som försvinner.'],
        ['LinkedIn', '🔗', 'soc', 'Nätverk för yrkeslivet, 2003.'],
        ['WhatsApp', '💬', 'soc', 'Meddelandeapp från 2009.'],
        ['Reddit', '🧵', 'soc', 'Forum med ämnesgrupper, 2005.'],
        ['YouTube', '▶️', 'vid', 'Videodelning, 2005.'],
        ['Netflix', '🎬', 'vid', 'Streaming av film och serier.'],
        ['Spotify', '🎵', 'vid', 'Svensk musikströmning, 2008.'],
        ['Twitch', '🎮', 'vid', 'Livesändning av spel, 2011.'],
        ['Disney+', '🏰', 'vid', 'Strömningstjänst lanserad 2019.'],
        ['SoundCloud', '☁️', 'vid', 'Plattform där vem som helst kan lägga upp ljud, 2007.'],
        ['Airbnb', '🏠', 'mar', 'Uthyrning av boende, 2008.'],
        ['Uber', '🚕', 'mar', 'Matchar förare och passagerare.'],
        ['Etsy', '🧶', 'mar', 'Marknadsplats för hantverk, 2005.'],
        ['Wolt', '🛵', 'mar', 'Matleverans från Finland, 2014.'],
        ['Vinted', '👗', 'mar', 'Second hand-marknad som grundades 2008.'],
        ['Kickstarter', '💡', 'mar', 'Gemensam finansiering av projekt, 2009.'],
        ['Bitcoin', '₿', 'bet', 'Kryptovaluta från 2009.'],
        ['Ethereum', '💠', 'bet', 'Blockkedja med smarta kontrakt, 2015.'],
        ['Swish', '💸', 'bet', 'Svensk mobilbetalning, 2012.'],
        ['Klarna', '💳', 'bet', 'Svensk betaltjänst från 2005.'],
        ['Stripe', '🧾', 'bet', 'Betalningar för nätbutiker, grundades 2010.'],
        ['Apple Pay', '📱', 'bet', 'Betala med mobilen i butik, 2014.'],
        ['BankID', '🔐', 'bet', 'Elektronisk legitimation, 2003.'],
        ['ChatGPT', '🤖', 'ai', 'Chatt-AI från 2022.'],
        ['Midjourney', '🖼️', 'ai', 'Bildgenerering, öppen beta 2022.'],
        ['Siri', '🗣️', 'ai', 'Röstassistent, 2011.'],
        ['Alexa', '🔊', 'ai', 'Röstassistent i högtalare, 2014.'],
        ['GitHub Copilot', '⌨️', 'ai', 'AI-hjälp vid kodning, 2021.'],
        ['DeepSeek', '🔍', 'ai', 'Kinesisk AI-modell, 2025.'],
        ['Slack', '💬', 'ver', 'Arbetschatt, 2013.'],
        ['Zoom', '💻', 'ver', 'Videomöten.'],
        ['Google Docs', '📝', 'ver', 'Dokument i webbläsaren, 2006.'],
        ['Dropbox', '📦', 'ver', 'Fildelning i molnet, 2008.'],
        ['GitHub', '🐙', 'ver', 'Plattform för kodsamarbete, 2008.'],
      ]) },
  ];

  T.push({ id: 'uppf21sort', name: '2000-talets uppfinningar: vad ledde till vad?', icon: '💡', type: 'sort', sets });
})();
