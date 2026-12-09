// Nya idéer: lånord (var kommer ordet ifrån?), falska vänner mellan språk, seder och gester världen över,
// och ekonomins vändpunkter på tidslinjen. Använder befintliga motorer (sort och events).
(() => {
  const T = window.TRACKS ||= [];
  const reg = (area, id) => { const A = (window.TRACK_AREAS || []).find(a => a[0] === area); if (A && !A[2].includes(id)) A[2].push(id); };
  const bk = (id, name, icon, def) => ({ id, name, icon, def });
  const set = (id, name, icon, desc, baskets, items) => ({ id, name, icon, speed: 0.4, desc, baskets, items: items.map(([n, e, b, why]) => ({ n, e, b, why })) });

  // ---- Lånord ----
  T.push({ id: 'lanord', name: 'Lånord – var kommer ordet ifrån?', icon: '📦', type: 'sort', sets: [
    set('lanord-1', 'Ord som rest hit', '📦', 'Svenskan har lånat tusentals ord av andra språk, ofta via handel, krig och resor. Vilket språk kommer ordet från?', [
      bk('ar', 'Arabiska', '🕌', 'Araberna förde vetenskap och handelsvaror till Europa under medeltiden.'),
      bk('fr', 'Franska', '🥖', 'Franskan gav svenskan många ord om mode, mat och umgänge, särskilt på 1600- och 1700-talen.'),
      bk('ja', 'Japanska', '🗾', 'Japanska ord kommer in med mat, kampsport och populärkultur.'),
      bk('hi', 'Hindi, sanskrit och persiska', '🛕', 'Ord från Indien och Persien kom ofta via engelskan och brittiska kolonialtiden.'),
    ], [
      ['Algebra', '➗', 'ar', 'Från al-jabr, en del av en boktitel av al-Khwarizmi på 800-talet.'],
      ['Algoritm', '🧮', 'ar', 'Kommer från namnet al-Khwarizmi, matematikern vars metoder spreds i Europa.'],
      ['Alkohol', '🍷', 'ar', 'Från al-kuhl, ett fint pulver som användes av alkemister.'],
      ['Socker', '🍬', 'ar', 'Från sukkar, med rötter i sanskrit. Araberna odlade och spred sockerrör.'],
      ['Magasin', '🏬', 'ar', 'Från makhazin, lagerlokaler.'],
      ['Soffa', '🛋️', 'ar', 'Från suffa, en bänk eller upphöjd sittplats.'],
      ['Paraply', '☂️', 'fr', 'Från parapluie: para (skydda mot) och pluie (regn).'],
      ['Trottoar', '🚶', 'fr', 'Från trottoir, gångbana.'],
      ['Restaurang', '🍽️', 'fr', 'Från restaurant, som egentligen betyder något som ger kraft igen.'],
      ['Ingenjör', '🛠️', 'fr', 'Från ingénieur, ursprungligen den som byggde krigsmaskiner.'],
      ['Biljett', '🎫', 'fr', 'Från billet, ett litet brev eller kort.'],
      ['Fåtölj', '💺', 'fr', 'Från fauteuil, en stoppad stol med armstöd.'],
      ['Tsunami', '🌊', 'ja', 'Betyder hamnvåg på japanska: tsu (hamn) och nami (våg).'],
      ['Karaoke', '🎤', 'ja', 'Kara (tom) och oke, kort för orkester: tom orkester.'],
      ['Origami', '🦢', 'ja', 'Ori (vika) och kami (papper).'],
      ['Sushi', '🍣', 'ja', 'Japanskt ord för den vinägerkryddade riset med fisk eller annat.'],
      ['Bonsai', '🌳', 'ja', 'Bon (skål) och sai (planta): träd som växer i skål.'],
      ['Haiku', '📜', 'ja', 'Japansk diktform med tre rader, vanligen 5, 7 och 5 stavelser.'],
      ['Pyjamas', '🛌', 'hi', 'Från urdu och persiska: pae-jama, benkläder.'],
      ['Bungalow', '🏡', 'hi', 'Från hindi bangla, ett hus i bengalisk stil.'],
      ['Djungel', '🌴', 'hi', 'Från hindi jangal, vildmark.'],
      ['Schack', '♟️', 'hi', 'Från persiskans shah, kung. Spelet kom från Indien via Persien.'],
      ['Shampoo', '🧴', 'hi', 'Från hindi champo, som betyder massera. Ordet kom via engelskan.'],
      ['Yoga', '🧘', 'hi', 'Sanskrit för förening eller disciplin.'],
    ]),
  ] });

  // ---- Falska vänner ----
  T.push({ id: 'falskavanner', name: 'Falska vänner mellan språk', icon: '🎭', type: 'sort', sets: [
    set('falska-1', 'Samma ord, helt annan betydelse', '🎭', 'Orden ser ut som svenska, men betyder något annat. Vilket språk är det?', [
      bk('de', 'Tyska', '🇩🇪', ''), bk('en', 'Engelska', '🇬🇧', ''), bk('da', 'Danska', '🇩🇰', ''),
    ], [
      ['Gift betyder gåva', '🎁', 'en', 'Engelskans gift är gåva. På tyska betyder Gift just gift.'],
      ['Gift betyder giftigt ämne', '☠️', 'de', 'Tyskans Gift är gift. Engelskans gift betyder gåva, en klassisk fälla.'],
      ['Mist betyder dimma', '🌫️', 'en', 'Engelskans mist är dimma. På tyska är Mist skräp eller dynga.'],
      ['Mist betyder skräp', '🗑️', 'de', 'Tyskans Mist är skräp. Engelskans mist är dimma.'],
      ['Rat betyder råtta', '🐀', 'en', 'Engelskans rat är en råtta.'],
      ['Rat betyder råd', '💬', 'de', 'Tyskans Rat är råd, som i Rathaus (rådhus).'],
      ['Kind betyder barn', '🧒', 'de', 'Tyskans Kind är barn, som i Kindergarten.'],
      ['Kind betyder snäll', '🤗', 'en', 'Engelskans kind är snäll eller vänlig.'],
      ['Fast betyder snabb', '⚡', 'en', 'Engelskans fast är snabb.'],
      ['Fast betyder nästan', '🤏', 'de', 'Tyskans fast är nästan.'],
      ['Hose betyder byxor', '👖', 'de', 'Tyskans Hose är byxor, inte strumpor som svenskans hosor.'],
      ['Rock betyder kjol', '👗', 'de', 'Tyskans Rock är kjol.'],
      ['Brav betyder snäll och väluppfostrad', '😇', 'de', 'Tyskans brav om barn är snäll och duktig. Engelskans brave betyder modig.'],
      ['Bra betyder behå', '👙', 'en', 'Engelskans bra är kort för brassiere, en behå.'],
      ['Actually betyder faktiskt', '☝️', 'en', 'Engelskans actually är faktiskt, inte aktuellt.'],
      ['Eventually betyder så småningom', '⏳', 'en', 'Engelskans eventually är till slut, inte eventuellt.'],
      ['Sensible betyder förnuftig', '🧠', 'en', 'Engelskans sensible är förnuftig, inte känslig (det heter sensitive).'],
      ['Rente betyder pension', '👴', 'de', 'Tyskans Rente är pension, inte ränta.'],
      ['Art betyder sort eller slag', '🧬', 'de', 'Tyskans Art är sort, slag eller art, som i Tierart (djurart).'],
      ['Rar betyder söt och snäll', '🥰', 'da', 'Danskans rar är trevlig eller söt.'],
      ['Frokost betyder lunch', '🥪', 'da', 'Danskans frokost är lunch. Frukost heter morgenmad.'],
      ['Rolig betyder lugn', '😌', 'da', 'Danskans rolig är lugn och stilla. Roligt heter morsomt.'],
      ['Mærkelig betyder konstig', '🤨', 'da', 'Danskans mærkelig är konstig. Svenskans märkligt betyder ofta anmärkningsvärt.'],
      ['Dreng betyder pojke', '👦', 'da', 'Danskans dreng är pojke. Svenskans dräng är en man som arbetar på en gård.'],
      ['Slem betyder dålig eller elak', '😈', 'da', 'Danskans slem är dålig eller ond, inte slemmig.'],
    ]),
  ] });

  // ---- Seder och gester ----
  T.push({ id: 'seder', name: 'Seder och gester världen över', icon: '🙏', type: 'sort', sets: [
    set('seder-1', 'Vilket land har den seden?', '🙏', 'Vad är artigt, och vad är oartigt? Det beror på var man är. Vilket land hör seden till?', [
      bk('jp', 'Japan', '🇯🇵', ''), bk('in', 'Indien', '🇮🇳', ''), bk('bg', 'Bulgarien', '🇧🇬', ''),
      bk('th', 'Thailand', '🇹🇭', ''), bk('se', 'Sverige', '🇸🇪', ''),
    ], [
      ['Man bugar när man hälsar', '🙇', 'jp', 'Ju djupare bugning, desto mer respekt.'],
      ['Att slurpa nudlar är ok och visar att det smakar', '🍜', 'jp', 'Ljudet visar uppskattning och kyler också maten.'],
      ['Visitkort ges och tas emot med båda händerna', '💼', 'jp', 'Kortet representerar personen, så det hanteras med respekt.'],
      ['Matpinnar får aldrig stickas rakt ner i riset', '🥢', 'jp', 'Det liknar rökelse vid begravningar.'],
      ['Dricks upplevs ofta som onödig eller förvirrande', '💴', 'jp', 'Bra service är en självklarhet, så extra pengar behövs inte.'],
      ['Man hälsar med handflatorna ihop: namaste', '🙏', 'in', 'Betyder ungefär jag bugar för dig.'],
      ['Man äter med höger hand, vänster anses oren', '🤲', 'in', 'Vänster hand används traditionellt för toalettbruk.'],
      ['Att vicka på huvudet från sida till sida kan betyda ja', '🙂', 'in', 'Rörelsen kan betyda ja, jag förstår eller jag lyssnar.'],
      ['Kon är helig för många', '🐄', 'in', 'För hinduer symboliserar kon liv och givmildhet.'],
      ['Att nicka betyder nej', '🙅', 'bg', 'Man nickar för nej och skakar på huvudet för ja, vilket förvirrar besökare.'],
      ['Man skakar huvudet från sida till sida för att säga ja', '🔄', 'bg', 'Det är tvärtom mot de flesta länder.'],
      ['Man ger varandra röd-vita armband den 1 mars', '🔴', 'bg', 'Martenitsa tros ge hälsa och lycka inför våren.'],
      ['Man hälsar med wai, händerna ihop vid bröstet', '🙏', 'th', 'Ju högre händer, desto mer respekt.'],
      ['Det är oartigt att röra någons huvud', '🙅', 'th', 'Huvudet anses vara kroppens heligaste del.'],
      ['Fötterna är lågt, så man pekar dem aldrig mot en Buddhastaty', '🦶', 'th', 'Fötterna är det lägsta och orenaste.'],
      ['Kungafamiljen får inte kritiseras', '👑', 'th', 'Majestätsbrott är ett allvarligt brott i landet.'],
      ['Fika, kaffe med något gott, är en social paus', '☕', 'se', 'Fika är något man gör tillsammans, även på jobbet.'],
      ['Man ser varandra i ögonen när man skålar', '🥂', 'se', 'Att titta bort kan upplevas som oartigt.'],
      ['Man drar nummerlapp i kön', '🔢', 'se', 'Svenskar tycker om ordning i kön.'],
      ['Kräftor äts på kräftskiva i augusti med partyhatt och snapsvisor', '🦞', 'se', 'Kräftskivan är en gammal sensommartradition.'],
      ['Flickor med ljuskrona tågar fram den 13 december', '🕯️', 'se', 'Lucia firas i mörkaste december med ljus och sång.'],
      ['Man dansar runt midsommarstången', '🌼', 'se', 'Sommarens ljus firas med dans, sång och blommor.'],
    ]),
  ] });

  // ---- Ekonomi på tidslinjen ----
  const E = (e, y, more) => ({ e, y, more });
  T.push({ id: 'ekonomitid', name: 'Ekonomins vändpunkter', icon: '💰', type: 'events', categories: [
    { id: 'ekonomi-tidig', name: 'Handel, banker och industri', icon: '🏦', events: [
      E('Holländska Ostindiska kompaniet bildas', 1602, 'Ett av världens första aktiebolag. Folk kunde köpa andelar och dela på vinsten och risken.'),
      E('Tulpanbubblan når sin topp i Nederländerna', 1637, 'Priset på tulpanlökar rusade och föll sedan. Det blev en klassisk berättelse om spekulationsbubblor.'),
      E('Stockholms Banco grundas', 1656, 'Sveriges första bank, grundad av Johan Palmstruch.'),
      E('Europas första sedlar ges ut i Stockholm', 1661, 'Kopparmynten var tunga, så banken gav ut papper som kunde bytas mot koppar.'),
      E('Riksens ständers bank bildas', 1668, 'Efter Banco-kraschen tog riksdagen över. Det är i dag Riksbanken, en av världens äldsta centralbanker.'),
      E('Svenska Ostindiska Companiet grundas i Göteborg', 1731, 'Fartygen hämtade te, porslin och siden från Kina. Handeln gjorde Göteborg rikt.'),
      E('Watt förbättrar ångmaskinen', 1769, 'Ångkraft gjorde det möjligt att driva fabriker och tåg. Den industriella revolutionen tog fart.'),
      E('Adam Smith ger ut Nationernas välstånd', 1776, 'Boken förklarar marknadens osynliga hand och arbetsdelning, och blev grunden för den moderna nationalekonomin.'),
      E('Skråväsendet avskaffas i Sverige', 1846, 'Det blev fritt att starta eget. Tidigare krävdes medlemskap i ett skrå.'),
      E('Första svenska aktiebolagslagen', 1848, 'Lagen gjorde det lättare att samla kapital och starta stora företag.'),
      E('Bessemer-metoden ger billigt stål', 1856, 'Stål blev massproducerat. Järnvägar, skepp och byggnader blev billigare.'),
      E('Karl Marx ger ut Kapitalet', 1867, 'Marx analyserade kapitalismen och arbetet. Verket formade socialistiska rörelser.'),
      E('Sverige inför kronan som valuta', 1873, 'Sverige och Danmark bildade en myntunion med kronan, och Norge anslöt sig 1875.'),
    ] },
    { id: 'ekonomi-modern', name: 'Kriser, välfärd och nya pengar', icon: '📉', events: [
      E('Wall Street-kraschen', 1929, 'Börsen i New York rasade och bidrog till den stora depressionen med massarbetslöshet.'),
      E('Sverige överger guldmyntfoten', 1931, 'Kronans värde slutade vara bundet till guld.'),
      E('Saltsjöbadsavtalet mellan LO och SAF', 1938, 'Fack och arbetsgivare kom överens om spelregler. Den svenska modellen föddes.'),
      E('Bretton Woods-mötet skapar IMF och Världsbanken', 1944, 'Inför krigsslutet ordnades världens valutor kring dollarn, som var kopplad till guld.'),
      E('Marshallhjälpen sätter fart på Europas återuppbyggnad', 1948, 'USA gav miljarder i stöd, och den europeiska handeln kom igång.'),
      E('Allmänt barnbidrag införs i Sverige', 1948, 'Alla barn fick bidrag oavsett föräldrarnas inkomst.'),
      E('ATP-pensionen införs i Sverige', 1960, 'Allmän tilläggspension kopplad till inkomst, efter en folkomröstning 1957.'),
      E('Mervärdesskatt införs i Sverige', 1969, 'Momsen ersatte omsättningsskatten.'),
      E('Nixon avslutar kopplingen mellan dollar och guld', 1971, 'Det fasta valutasystemet föll, och kurserna blev rörliga.'),
      E('Oljekrisen med fyrdubblat oljepris', 1973, 'Oljepriset steg kraftigt, vilket gav inflation och stagnation i västvärlden.'),
      E('Svenska kronkrisen och flytande kronkurs', 1992, 'Riksbanken kunde inte försvara kronan, räntan steg kraftigt och kronan släpptes fri i november.'),
      E('Sverige går med i EU', 1995, 'Efter folkomröstningen 1994 blev Sverige medlem. Det ledde till en gemensam inre marknad.'),
      E('Euron införs som bokföringsvaluta', 1999, 'Elva länder kopplade sina valutor till euron. Sedlar och mynt kom 2002.'),
      E('Lehman Brothers går i konkurs', 2008, 'Finanskrisen spreds över världen efter fallet för den amerikanska banken.'),
      E('Bitcoin lanseras', 2009, 'Den första kryptovalutan skapades av en okänd person under namnet Satoshi Nakamoto.'),
    ] },
  ] });

  reg('sprak', 'lanord'); reg('sprak', 'falskavanner'); reg('kultur', 'seder'); reg('samhalle', 'ekonomitid');
})();
