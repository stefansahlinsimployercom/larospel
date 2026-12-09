// Mekanik, runda 13: tre nya principer (kuggar, hydraulik/tryck, vev och kam) och ca 35 nya vardagssaker och maskiner.
// Laddas efter quizzes/mekanik.js och mekanik-mer.js.
(() => {
  const T = (window.TRACKS || []).find(t => t.id === 'mekanik'); if (!T) return;
  const NEW = {
    kugg: {
      n: 'Kuggar och drev', icon: '⚙️', desc: 'hjul med tänder som greppar in i varandra – växlar fart mot kraft och byter rotationsriktning',
      more: 'Två kugghjul som greppar i varandra snurrar åt motsatt håll. Är det drivna hjulet dubbelt så stort (har dubbelt så många tänder) går det halva farten men ger dubbelt så stort vridmoment. Så fungerar växellådor, klockor och cykelns växlar. En kedja eller en tandrem gör samma sak mellan hjul som sitter långt ifrån varandra.',
      ex: 'Växellåda, klockverk, cykelns kedja och drev, differential, borrmaskin, visp',
    },
    hydraulik: {
      n: 'Hydraulik och tryck', icon: '💧', desc: 'vätska (eller luft) som överför och förstärker kraft – ett tryck verkar lika åt alla håll',
      more: 'Vätskor går inte att pressa ihop, och trycket (kraft per yta) sprids lika åt alla håll. Trycker du med liten kraft på en liten kolv blir trycket i vätskan detsamma mot en stor kolv – och där blir kraften större i samma förhållande som ytorna. Du får röra den lilla kolven långt för att den stora ska röra sig lite. Samma idé med luft: en pump skapar övertryck eller undertryck som flyttar vätska eller luft.',
      ex: 'Bilens bromsar, hydraulisk domkraft, grävmaskinens armar, spruta, cykelpump, sugkopp',
    },
    vev: {
      n: 'Vev och kam', icon: '🔄', desc: 'omvandlar rotation till fram-och-tillbaka (eller tvärtom) med en vev eller en excentrisk kam',
      more: 'En vevstake och vevaxel (eller en kam – en skiva med utstående kant) gör roterande rörelse till rörelse fram och tillbaka, och tvärtom. I en bilmotor trycker kolvarna ner och vrider vevaxeln runt. I en kamaxel lyfter kammarna ventilerna i exakt rätt ögonblick. En spärrhake släpper igenom rörelse åt ena hållet men låser åt andra – så håller den kvar det du vevat upp.',
      ex: 'Bilmotor, ångmaskin, symaskin, kamaxel, vev på fiskerulle, spärrhake i en spännrem',
    },
  };
  Object.entries(NEW).forEach(([k, v]) => { if (!T.tags[k]) T.tags[k] = v; });

  const have = new Set(T.items.map(i => i.id)), haveN = new Set(T.items.map(i => i.n.toLowerCase()));
  const I = (id, n, e, tags, why, at) => { if (have.has(id) || haveN.has(n.toLowerCase())) return; have.add(id); T.items.push({ id, n, e, tags, why, at }); };

  I('vaxellada', 'Bilens växellåda', '🚘', ['kugg'], 'Kugghjul i olika storlekar: lågt växel ger stor kraft men låg fart (för att komma igång i uppförsbacke), hög växel ger hög fart.', { kugg: 'kugghjulen inuti lådan' });
  I('bromsar', 'Bilens bromsar', '🛑', ['hydraulik', 'havstang'], 'Bromspedalen är en hävstång som trycker på en kolv. Bromsvätskan sprider trycket till bromsok vid alla hjul.', { hydraulik: 'bromsvätskan och kolvarna i bromsoken', havstang: 'bromspedalen' });
  I('frihjul', 'Cykelns kedja och växlar', '⛓️', ['kugg', 'hjul'], 'Kedjan går mellan ett stort drev vid pedalerna och ett litet bakre – bakhjulet snurrar flera varv per pedalvarv.', { kugg: 'kedjehjulen (drev) fram och bak', hjul: 'bakhjulet och pedalaxeln' });
  I('skruvmejsel', 'Skruvmejsel', '🪛', ['hjul', 'skruv'], 'Det tjocka handtaget är ett stort hjul på den smala axeln – du får stor vridkraft. Skruven drar sig in som ett lutande plan.', { hjul: 'handtaget och skaftet', skruv: 'skruven du vrider' });
  I('lyftkran', 'Mobilkran med hydraulik', '🏗️', ['hydraulik', 'havstang', 'block'], 'Hydraulcylindrar lyfter bommen (en hävstång), och lasten hänger i en talja.', { hydraulik: 'cylindrarna', havstang: 'bommen', block: 'krokblocket och vajern' });
  I('pump', 'Cykelpump', '🚴', ['hydraulik', 'havstang'], 'Kolven pressar ihop luft så att trycket blir högre än i däcket – då strömmar luften in. Handtaget fungerar som hävstång.', { hydraulik: 'kolven och luften i cylindern', havstang: 'handtaget' });
  I('spruta', 'Spruta', '💉', ['hydraulik'], 'Drar du kolven bakåt blir det undertryck så vätska sugs in; trycker du in den pressas vätskan ut genom nålen.', { hydraulik: 'kolven i cylindern' });
  I('hiss', 'Hiss', '🛗', ['block', 'hjul'], 'Hisskorgen hänger i stålvajrar över drivhjul och är balanserad av en motvikt, så motorn behöver bara lyfta skillnaden.', { block: 'vajrarna över trissorna och motvikten', hjul: 'drivhjulet' });
  I('dorrstangare', 'Dörrstängare', '🚪', ['havstang', 'hydraulik'], 'En fjäder drar dörren stängd, och olja som pressas genom ett litet hål bromsar så att den går mjukt. Armen är en hävstång.', { havstang: 'armen mellan dörr och karm', hydraulik: 'oljan i cylindern' });
  I('saxlift', 'Saxlift', '🏗️', ['hydraulik', 'havstang'], 'Korsade armar (saxar) fälls ut av en hydraulcylinder så att plattformen går rakt upp.', { hydraulik: 'cylindern', havstang: 'de korsade armarna' });
  I('fjadring', 'Bilens stötdämpare', '🚙', ['hydraulik'], 'Oljan pressas genom smala hål i en kolv, och det bromsar studsandet efter en gupp.', { hydraulik: 'oljan och kolven i dämparen' });
  I('motor', 'Bilmotor (fyrtakt)', '🏎️', ['vev', 'kugg'], 'Kolvarna trycks ner av förbränningen och vevaxeln gör rörelsen till rotation; kamaxeln öppnar ventilerna med kammar.', { vev: 'kolvar, vevstakar och vevaxel', kugg: 'kuggremmen eller kedjan till kamaxeln' });
  I('kamaxel', 'Kamaxel', '🔩', ['vev', 'kugg'], 'Excentriska kammar på en roterande axel trycker upp ventilerna i exakt rätt ögonblick – rotation blir fram-och-tillbaka.', { vev: 'kammarna', kugg: 'drevet som driver axeln' });
  I('klocka', 'Mekanisk klocka', '🕰️', ['kugg', 'havstang'], 'Ett system av kugghjul delar ner farten så att visarna går lagom långsamt, och pendeln eller balansen styr takten med en hake.', { kugg: 'hjulverket', havstang: 'ankaret som låser och släpper' });
  I('fonsterhiss', 'Vev på bilens fönster', '🪟', ['kugg', 'hjul'], 'Veven är ett stort hjul som vrider ett kugghjul som flyttar rutan upp och ner.', { hjul: 'veven', kugg: 'kuggen och kuggstången' });
  I('vattenlas', 'Toalett med spolning', '🚽', ['havstang'], 'Spolhandtaget är en hävstång som öppnar ventilen, och vattnet töms med hävertverkan.', { havstang: 'spolhandtaget' });
  I('havert', 'Hävert', '🧪', ['hydraulik'], 'Vätskan i slangen drar efter sig resten när den faller – lufttrycket pressar vatten uppför i den första delen.', { hydraulik: 'vätskan och lufttrycket i slangen' });
  I('talja', 'Segelbåtens talja', '⛵', ['block'], 'Flera trissor delar lasten på många repdelar, så du drar med liten kraft men måste dra långt.', { block: 'blocken och repet' });
  I('vattenhjul', 'Vattenhjul', '🌊', ['hjul', 'kugg'], 'Vattnet trycker på skoveln på ett stort hjul, och axeln överför kraften via kugghjul till kvarnen.', { hjul: 'hjulet och axeln', kugg: 'kugghjulen till kvarnstenen' });
  I('vindkraftverk', 'Vindkraftverk', '🌬️', ['hjul', 'kugg'], 'Rotorbladen vrider en axel långsamt, och en växellåda höjer farten så generatorn kan snurra snabbt nog.', { hjul: 'rotorn och axeln', kugg: 'växellådan i gondolen' });
  I('tvattmaskin', 'Tvättmaskin', '🧺', ['kugg', 'hjul'], 'Motorn driver trumman via en rem och ett litet och ett stort hjul. Vid centrifugering trycks vattnet ut genom hålen.', { kugg: 'remhjulen mellan motor och trumma', hjul: 'trumman' });
  I('kylskap', 'Kylskåp', '🧊', ['hydraulik', 'vev'], 'En kompressor pressar ihop gas med en kolv så att trycket stiger; när gasen expanderar blir den kall och tar värme från skåpet.', { hydraulik: 'tryckskillnaden i kylmediet', vev: 'kompressorns kolv' });
  I('pressmaskin', 'Pressmaskin', '🗜️', ['hydraulik', 'skruv'], 'Hydrauliken (eller en stor skruv) pressar med enorm kraft över en liten väg.', { hydraulik: 'kolven och oljan', skruv: 'skruvpressens spindel' });
  I('hyddomkraft', 'Hydraulisk domkraft', '🚗', ['hydraulik', 'havstang'], 'Du pumpar en liten kolv med ett långt handtag. Oljan trycker en stor kolv så att bilen lyfts.', { hydraulik: 'små och stora kolven', havstang: 'pumphandtaget' });
  I('kilvasa', 'Kilrem', '🔺', ['kugg'], 'Ett remhjul med kilformat spår greppar remmen och för över kraft utan slirning – som kugghjul men mjukare.', { kugg: 'remhjulen' });
  I('vev', 'Fiskerullens vev', '🎣', ['vev', 'kugg', 'hjul'], 'Veven vrider ett kugghjul som snurrar spolen flera varv per vevvarv; spärrhaken hindrar linan att rulla ut.', { vev: 'veven och spärrhaken', kugg: 'kugghjulen inuti', hjul: 'spolen' });
  I('sparrhake', 'Spännband med spärr', '🧷', ['vev', 'havstang'], 'Handtaget är en hävstång som vrider en spärrhake i en kuggad axel – den låser så att bandet inte släpper.', { vev: 'spärrhaken och kuggen', havstang: 'handtaget' });
  I('differential', 'Differential i bilen', '🚗', ['kugg'], 'Kugghjul fördelar kraften mellan hjulen men låter dem rotera olika fort i kurvor – ytterhjulet går längre.', { kugg: 'kugghjulen mellan drivaxlarna' });
  I('borrmaskin', 'Borrmaskin', '🛠️', ['kugg', 'skruv', 'kil'], 'En växellåda sänker varvtalet och ökar kraften, borret är en skruv med skarp egg (kil) som skär.', { kugg: 'växlarna i chucken', skruv: 'borrets spiral', kil: 'eggen i spetsen' });
  I('visp', 'Handvisp med vev', '🥣', ['kugg', 'vev'], 'Du vevar sakta på ett stort kugghjul som snurrar piskarna fort på ett litet hjul.', { kugg: 'det stora och det lilla kugghjulet', vev: 'handtaget' });
  I('blasbalg', 'Blåsbälg', '🔥', ['hydraulik', 'havstang'], 'Du pressar ihop bälgen så att luft trycks ut genom röret med högt tryck; handtagen är hävstänger.', { hydraulik: 'luften i bälgen', havstang: 'handtagen' });
  I('luftpump', 'Bilens däckpump', '🔧', ['hydraulik'], 'En kolv pressar ihop luft i en cylinder tills trycket blir högre än i däcket, och ventilen släpper in.', { hydraulik: 'kolven och luften' });
  I('sugkopp', 'Sugpropp (plunger)', '🪠', ['hydraulik'], 'Du pressar ut luft, och när gummit sträcks tillbaka är trycket inuti lägre än utanför – lufttrycket håller fast det.', { hydraulik: 'luften under gummiklockan' });
  I('hjulsvarv', 'Grävmaskin', '🚜', ['hydraulik', 'havstang'], 'Hydraulcylindrar skjuter ut och in och rör armarna – som stora hävstänger.', { hydraulik: 'cylindrarna och slangarna', havstang: 'bom, stick och skopa' });
  I('stalbar', 'Ångturbin', '♨️', ['hjul'], 'Het ånga blåser på blad på en axel och får den att snurra, som ett vindsnurrhjul – därefter driver axeln en generator.', { hjul: 'rotorn med blad och axeln' });
  I('symaskin', 'Symaskin', '🧵', ['vev', 'kugg', 'kil'], 'Motorn vrider en axel och en vev gör nålen upp-och-ner; kuggar matar tyget framåt. Nålen är en vass kil.', { vev: 'veven som flyttar nålen', kugg: 'matarkuggarna', kil: 'nålspetsen' });
  I('pennvass', 'Pennvässare', '✏️', ['kil', 'skruv'], 'Ett inskuret blad (kil) skär bort trä när du vrider pennan, och den skruvade formen drar spetsen framåt.', { kil: 'bladet', skruv: 'vridrörelsen' });
})();
