// Grundkunskap: Datorer och AI (sort) – de 20 % som ger 80 %.
(() => {
  const T = (window.TRACKS ||= []);
  // rad: [namn, emoji, korg, förklaring]
  const mk = (rows) => rows.map(r => ({ n: r[0], e: r[1], b: r[2], why: r[3] }));
  const B = (arr) => arr.map(a => ({ id: a[0], name: a[1], icon: a[2] }));

  T.push({
    id: 'datorerai', name: 'Datorer och AI', icon: '🤖', type: 'sort',
    sets: [
      { id: 'da-hardvara', name: 'Hårdvara: vem gör vad?', icon: '🖥️', speed: 0.45,
        desc: 'Datorn består av delar med olika jobb. Vilken del gör saken?',
        baskets: B([['cpu', 'Processor', '🧠'], ['ram', 'Arbetsminne', '⚡'], ['lag', 'Lagring', '💾'], ['gpu', 'Grafikkort', '🎮'], ['nat', 'Nätverk', '📡']]),
        items: mk([
          ['Utför instruktioner i programmen', '🧮', 'cpu', 'Processorn är datorns hjärna som kör program steg för steg.'],
          ['Räknar ut vad som ska hända i ett program', '🔢', 'cpu', 'Beräkningar och beslut görs av processorn.'],
          ['Klockfrekvens och kärnor', '⏱️', 'cpu', 'Fler kärnor och högre klockfrekvens betyder oftast att processorn hinner mer.'],
          ['Håller det du jobbar med just nu', '📂', 'ram', 'Arbetsminnet är snabbt men tömmas när datorn stängs av.'],
          ['Töms när strömmen går', '🔌', 'ram', 'Arbetsminnet är flyktigt – osparat arbete försvinner.'],
          ['För lite av detta gör att datorn segar med många flikar', '🐢', 'ram', 'Tar arbetsminnet slut blir allt långsamt.'],
          ['Sparar dina foton och filer långsiktigt', '📸', 'lag', 'Lagring behåller data även när datorn är avstängd.'],
          ['SSD eller hårddisk', '💽', 'lag', 'Två vanliga typer av lagring – SSD är snabbare.'],
          ['Här finns operativsystemet när datorn är avstängd', '📀', 'lag', 'Systemet och programmen ligger lagrade tills de startas.'],
          ['Ritar bilder och 3D-spel snabbt', '🕹️', 'gpu', 'Grafikkortet är specialiserat på grafik.'],
          ['Många små parallella beräkningar', '🧩', 'gpu', 'Grafikkort kan göra tusentals enkla beräkningar samtidigt.'],
          ['Används ofta för att träna AI-modeller', '🤖', 'gpu', 'Parallella beräkningar passar AI-träning väl.'],
          ['Kopplar datorn till wifi eller kabel', '🌐', 'nat', 'Nätverkskort tar emot och skickar data.'],
          ['Skickar och tar emot data från internet', '📶', 'nat', 'Nätverket är datorns väg ut mot omvärlden.'],
          ['Router', '📡', 'nat', 'Delar en internetanslutning mellan flera enheter.']
        ]) },

      { id: 'da-enheter', name: 'Bit, byte och GB', icon: '📏', speed: 0.45,
        desc: 'Datamängder mäts i enheter. Vad ryms i vilken storleksordning?',
        baskets: B([['kb', 'Kilobyte (kB)', '🔹'], ['mb', 'Megabyte (MB)', '🔷'], ['gb', 'Gigabyte (GB)', '🟦'], ['tb', 'Terabyte (TB)', '⬛']]),
        items: mk([
          ['Ren textfil med några sidor', '📝', 'kb', 'Text är mycket små filer – några kB räcker länge.'],
          ['Ett kort e-postmeddelande utan bilder', '✉️', 'kb', 'Ren text tar bara några kB.'],
          ['En liten ikon', '🔖', 'kb', 'Små ikoner är ofta bara några kB.'],
          ['Ett mobilfoto', '📷', 'mb', 'Ett vanligt foto är ungefär några MB.'],
          ['En låt som mp3', '🎵', 'mb', 'En låt är ofta 3–10 MB.'],
          ['Ett Word-dokument med bilder', '📄', 'mb', 'Bilder gör dokument till några MB.'],
          ['En presentation med bilder', '📊', 'mb', 'Presentationer ryms oftast i MB.'],
          ['En spelfilm i hög kvalitet', '🎬', 'gb', 'Film tar flera GB.'],
          ['Ett stort modernt spel', '🎮', 'gb', 'Spel är ofta tiotals GB.'],
          ['Ett års mobilfoton', '🖼️', 'gb', 'Tusentals foton blir tillsammans flera GB.'],
          ['Operativsystemet på en dator', '💻', 'gb', 'Ett operativsystem tar många GB.'],
          ['En extern hårddisk med hela familjens bilder', '💽', 'tb', 'TB rymmer hundratusentals foton.'],
          ['Hundratals filmer', '📼', 'tb', 'Ett helt filmbibliotek kräver TB.'],
          ['Säkerhetskopia av en hel dator', '🛟', 'tb', 'Hela datorer backas ofta upp på diskar om flera TB.']
        ]) },

      { id: 'da-programvara', name: 'Programvara', icon: '🧰', speed: 0.45,
        desc: 'Olika slags program gör olika jobb. Vad är vad?',
        baskets: B([['os', 'Operativsystem', '🪟'], ['app', 'Appar och program', '📱'], ['drv', 'Drivrutiner', '🔌'], ['web', 'Webbläsare', '🌍']]),
        items: mk([
          ['Windows', '🪟', 'os', 'Ett operativsystem som styr datorn.'],
          ['macOS', '🍎', 'os', 'Operativsystemet på Apples datorer.'],
          ['Android', '🤖', 'os', 'Operativsystem för mobiler och surfplattor.'],
          ['Linux', '🐧', 'os', 'Öppet operativsystem som används på servrar och datorer.'],
          ['Delar ut minne och processortid åt programmen', '🧭', 'os', 'Det är operativsystemets huvuduppgift.'],
          ['Ordbehandlare', '📝', 'app', 'Ett program man skriver dokument i.'],
          ['Kalkylprogram', '📈', 'app', 'Ett program för tabeller och räkning.'],
          ['Spel på mobilen', '🎮', 'app', 'Spel är appar som körs ovanpå operativsystemet.'],
          ['Låter datorn prata med en skrivare', '🖨️', 'drv', 'Drivrutiner översätter mellan systemet och en enhet.'],
          ['Gör att ett nytt grafikkort fungerar', '🎴', 'drv', 'Hårdvara behöver drivrutiner för att användas.'],
          ['Små program som styr en viss enhet', '🔧', 'drv', 'Varje enhet har sin drivrutin.'],
          ['Visar webbsidor', '🖼️', 'web', 'Webbläsaren hämtar och visar sidor.'],
          ['Chrome, Firefox, Safari', '🧭', 'web', 'Exempel på webbläsare.'],
          ['Flikar och bokmärken', '🔖', 'web', 'Typiska funktioner i en webbläsare.']
        ]) },

      { id: 'da-internet', name: 'Så fungerar internet', icon: '🌐', speed: 0.45,
        desc: 'Orden runt internet förvirrar många. Vad betyder de?',
        baskets: B([['ip', 'IP-adress & DNS', '🏷️'], ['sak', 'HTTPS & säkerhet', '🔒'], ['mol', 'Moln & servrar', '☁️'], ['wif', 'Wifi & klient', '📶']]),
        items: mk([
          ['Datorns adress på nätet', '📍', 'ip', 'En IP-adress identifierar en enhet på ett nätverk.'],
          ['Gör om webbadress till IP-adress', '📖', 'ip', 'DNS fungerar som internets telefonkatalog.'],
          ['Telefonkatalog för webbplatser', '📚', 'ip', 'DNS slår upp vilken adress ett namn hör till.'],
          ['Hänglås i webbläsaren', '🔐', 'sak', 'Visar att förbindelsen är krypterad.'],
          ['Krypterar trafiken mellan dig och sidan', '🔒', 'sak', 'HTTPS gör att andra inte kan läsa det du skickar.'],
          ['Gör så att lösenord inte kan läsas på vägen', '🕵️', 'sak', 'Kryptering skyddar uppgifterna under överföringen.'],
          ['Någon annans dator du hyr kapacitet på', '☁️', 'mol', 'Molnet är datorer i datacenter som du når via nätet.'],
          ['Dator som svarar på förfrågningar', '🖥️', 'mol', 'En server levererar sidor och data.'],
          ['Datacenter', '🏢', 'mol', 'Stora hallar med servrar som molnet körs på.'],
          ['Lagra foton online så de syns på alla enheter', '📲', 'mol', 'Molnlagring gör filerna åtkomliga överallt.'],
          ['Trådlöst lokalt nätverk', '📡', 'wif', 'Wifi kopplar enheter till routern utan sladd.'],
          ['Din mobil som ber en sida om data', '📱', 'wif', 'Klienten är den som frågar efter data.'],
          ['Webbläsaren är ofta det här', '🧑‍💻', 'wif', 'Klienten ber servern om något.'],
          ['Wifi är inte samma sak som internet', '❗', 'wif', 'Wifi är bara vägen till routern – internet är nätet bortom.']
        ]) },

      { id: 'da-sakerhet', name: 'Säkerhet: vad skyddar mot vad?', icon: '🛡️', speed: 0.45,
        desc: 'Bra och dåliga vanor. Vad hör till vilken kategori?',
        baskets: B([['bra', 'Bra vana', '✅'], ['dal', 'Dålig vana', '⚠️'], ['phi', 'Tecken på nätfiske', '🎣']]),
        items: mk([
          ['Unikt lösenord för varje konto', '🔑', 'bra', 'Då läcker inte alla konton om ett läcker.'],
          ['Lösenordshanterare', '🗝️', 'bra', 'Skapar och minns långa unika lösenord.'],
          ['Tvåfaktorsinloggning', '📲', 'bra', 'Kräver mer än lösenordet, vilket stoppar de flesta intrång.'],
          ['Installera uppdateringar', '🔄', 'bra', 'Uppdateringar lagar säkerhetshål.'],
          ['Ta regelbundna säkerhetskopior', '🛟', 'bra', 'Skyddar mot att tappa filer.'],
          ['Samma lösenord överallt', '🔁', 'dal', 'Ett läckt lösenord öppnar alla konton.'],
          ['Lösenordet 123456', '🔢', 'dal', 'Enkla lösenord gissas på sekunder.'],
          ['Skjuta upp uppdateringar i månader', '⏳', 'dal', 'Kända hål förblir öppna.'],
          ['Dela lösenord i ett sms', '💬', 'dal', 'Meddelanden kan läsas av fler än mottagaren.'],
          ['Klicka på alla länkar i mejl', '🖱️', 'dal', 'Länkar kan leda till falska sidor.'],
          ['Mejl som skapar panik: konto stängs om en timme', '😱', 'phi', 'Stress och tidspress är klassiska knep.'],
          ['Avsändaradress som nästan stämmer', '📧', 'phi', 'Falska adresser liknar riktiga.'],
          ['Länk som leder till en annan sida än texten säger', '🔗', 'phi', 'Håll muspekaren över länken innan du klickar.'],
          ['Ber dig skriva in lösenord via en länk', '🎣', 'phi', 'Seriösa företag ber inte om lösenord i mejl.']
        ]) },

      { id: 'da-ai-begrepp', name: 'Hur AI funkar: begrepp', icon: '🧠', speed: 0.45,
        desc: 'Grundbegreppen bakom språkmodeller. Vad är sant och vad är missförstånd?',
        baskets: B([['beg', 'Stämmer', '✅'], ['mis', 'Missförstånd', '❌']]),
        items: mk([
          ['Modellen tränas på enorma mängder text', '📚', 'beg', 'Träningsdata är det modellen lär sig mönster från.'],
          ['En prompt är din instruktion eller fråga', '⌨️', 'beg', 'Prompten är det du skriver till modellen.'],
          ['Text delas upp i token – bitar av ord', '🧩', 'beg', 'Token är de små delar modellen läser och skriver.'],
          ['Parametrar är inlärda tal inuti modellen', '🎛️', 'beg', 'De justeras under träningen och lagrar mönstren.'],
          ['Modellen gissar nästa token utifrån mönster', '🔮', 'beg', 'Språkmodeller förutsäger vad som sannolikt kommer härnäst.'],
          ['Hallucination: AI svarar övertygande men fel', '🌫️', 'beg', 'Modeller kan hitta på sådant som låter rimligt.'],
          ['Kontextfönstret är hur mycket modellen kan hålla i minnet i en konversation', '🪟', 'beg', 'Det som ryms i fönstret kan modellen ta hänsyn till.'],
          ['AI slår upp svaret i en databas med färdiga svar', '🗄️', 'mis', 'Språkmodeller genererar svar, de hämtar inte färdiga.'],
          ['AI förstår och känner som en människa', '🧑', 'mis', 'Den hanterar mönster utan mänsklig upplevelse.'],
          ['AI vet alltid när den har fel', '🤔', 'mis', 'Den kan låta lika säker när den har fel.'],
          ['Mer text i prompten gör alltid svaret bättre', '📏', 'mis', 'Tydlighet spelar större roll än längd.'],
          ['Modellen lär sig av varje samtal i realtid', '♻️', 'mis', 'Vanligtvis ändras inte modellen av dina samtal.'],
          ['Modellen har aktuell information om allt', '📰', 'mis', 'Kunskapen slutar vid träningens slut om den inte får söka.'],
          ['Det finns en liten människa som skriver svaret', '👤', 'mis', 'Svaren skapas av matematik, inte av en person.']
        ]) },

      { id: 'da-ai-myter', name: 'AI: bra på och dålig på', icon: '⚖️', speed: 0.45,
        desc: 'Vad klarar AI bra, vad klarar den dåligt – och vad är myt?',
        baskets: B([['bra', 'Bra på', '👍'], ['dal', 'Dålig på', '👎'], ['myt', 'Myt', '🧌']]),
        items: mk([
          ['Sammanfatta en lång text', '📄', 'bra', 'Textbearbetning är en styrka.'],
          ['Översätta mellan språk', '🌍', 'bra', 'Språkmodeller översätter oftast bra.'],
          ['Komma på idéer och utkast', '💡', 'bra', 'Bra att få start på ett arbete.'],
          ['Förklara ett svårt ämne enklare', '🎓', 'bra', 'Kan anpassa förklaringen efter nivå.'],
          ['Hjälpa till att skriva kod', '💻', 'bra', 'Särskilt för vanliga uppgifter.'],
          ['Veta säkert att ett påstående är sant', '🔍', 'dal', 'Kontrollera viktiga fakta själv.'],
          ['Ange exakta källor utan att hitta på', '📚', 'dal', 'Hänvisningar kan vara påhittade.'],
          ['Räkna långa tal helt felfritt utan verktyg', '🧮', 'dal', 'Språkmodeller gissar ibland fel i beräkningar.'],
          ['Veta vad som hände i går', '📅', 'dal', 'Utan sökning saknas ny information.'],
          ['Ta ansvar för sina svar', '⚖️', 'dal', 'Ansvaret ligger hos den som använder svaret.'],
          ['AI tar över världen nästa år', '🌋', 'myt', 'Dagens AI är verktyg utan egna mål.'],
          ['AI har alltid rätt', '👑', 'myt', 'AI gör ofta fel.'],
          ['AI är objektiv och fri från fördomar', '🕊️', 'myt', 'Den speglar fördomar i träningsdatan.'],
          ['AI är en levande, tänkande varelse', '🧞', 'myt', 'Den är programvara, inte en varelse.']
        ]) },

      { id: 'da-filformat', name: 'Filändelser', icon: '🗂️', speed: 0.45,
        desc: 'Slutet på filnamnet visar vad filen innehåller. Vilken sorts fil?',
        baskets: B([['bild', 'Bild', '🖼️'], ['ljud', 'Ljud', '🎵'], ['dok', 'Dokument', '📄'], ['vid', 'Video', '🎬'], ['kom', 'Komprimerad', '🗜️']]),
        items: mk([
          ['.jpg', '📷', 'bild', 'Vanligt bildformat för foton.'],
          ['.png', '🖼️', 'bild', 'Bildformat som klarar genomskinlighet.'],
          ['.gif', '🔁', 'bild', 'Bildformat som ofta används för korta animationer.'],
          ['.mp3', '🎧', 'ljud', 'Vanligt komprimerat ljudformat.'],
          ['.wav', '🔊', 'ljud', 'Okomprimerat ljud.'],
          ['.pdf', '📕', 'dok', 'Dokument som ser likadant ut överallt.'],
          ['.docx', '📘', 'dok', 'Word-dokument.'],
          ['.txt', '📝', 'dok', 'Ren text utan formatering.'],
          ['.mp4', '🎞️', 'vid', 'Vanligaste videoformatet.'],
          ['.mov', '📹', 'vid', 'Videoformat som ofta kommer från Apple-enheter.'],
          ['.avi', '🎥', 'vid', 'Ett äldre videoformat.'],
          ['.zip', '🤐', 'kom', 'Samlar och packar ihop filer så de blir mindre.'],
          ['.rar', '📦', 'kom', 'Ett annat format för packade filer.'],
          ['.7z', '🗜️', 'kom', 'Ett format som packar filer hårt.']
        ]) },

      { id: 'da-ordlista', name: 'Vardagliga datorfrågor', icon: '❓', speed: 0.45,
        desc: 'Vad hjälper när något krånglar, och vad gör egentligen vad?',
        baskets: B([['fix', 'Lösning', '🔧'], ['orsak', 'Orsak', '🔍'], ['myt', 'Myt', '🧌']]),
        items: mk([
          ['Starta om datorn', '🔄', 'fix', 'Rensar tillfälliga fel och är ofta det första att prova.'],
          ['Stänga flikar du inte använder', '🗂️', 'fix', 'Frigör arbetsminne.'],
          ['Frigöra utrymme på disken', '🧹', 'fix', 'Full disk gör datorn trög.'],
          ['Uppdatera programmet', '⬆️', 'fix', 'Fel åtgärdas ofta i nya versioner.'],
          ['Kontrollera att kabeln sitter i', '🔌', 'fix', 'Enkla orsaker är vanligast.'],
          ['För många program öppna', '🧱', 'orsak', 'Arbetsminnet fylls och datorn blir långsam.'],
          ['Full hårddisk', '💾', 'orsak', 'Datorn får inte plats att jobba.'],
          ['Gammalt program som inte uppdaterats', '📅', 'orsak', 'Kan ge fel och säkerhetsproblem.'],
          ['Svag wifi-signal', '📶', 'orsak', 'Gör att sidor laddar långsamt.'],
          ['Mer GB i datorn betyder snabbare internet', '🚀', 'myt', 'Internethastighet beror på anslutningen.'],
          ['Mac kan aldrig få virus', '🍏', 'myt', 'Alla system kan drabbas av skadlig kod.'],
          ['Privat läge gör dig helt anonym', '🕶️', 'myt', 'Det döljer bara historiken lokalt.'],
          ['Att radera en fil tar bort den för alltid direkt', '🗑️', 'myt', 'Filen kan ofta återställas tills den skrivs över.']
        ]) }
    ]
  });
})();
