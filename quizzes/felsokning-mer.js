// Spår: Felsökning – fler fall. Varje fall tränar ett generellt felsökartänk:
// kolla det enkla först, halvera, ändra en sak åt gången, jämför med fungerande, återskapa felet, ställ hypoteser.
(function () {
  const tr = (window.TRACKS || []).find(t => t.id === 'felsokning');
  if (!tr) return;
  // mk: causes som [id, namn]; test som [text, svar1..svar4] i samma ordning som orsakerna; { t, danger, why } för farliga.
  const mk = (id, name, icon, intro, cs, steps, acts) => {
    const ids = cs.map(c => c[0]);
    return {
      id, name, icon, intro,
      causes: cs.map(c => ({ id: c[0], n: c[1] })),
      steps: steps.map(s => ({
        name: s[0], cost: s[1],
        tests: s[2].map(t => {
          if (!Array.isArray(t)) return t;
          const res = {};
          ids.forEach((cid, i) => { res[cid] = t[i + 1]; });
          return { t: t[0], res };
        }),
      })),
      actions: Object.fromEntries(ids.map((cid, i) => {
        const a = acts[i];
        return [cid, { a: a[0], wrong: a[1], danger: { t: a[2], why: a[3] } }];
      })),
    };
  };

  const nya = [
    mk('dator-langsam', 'Datorn är långsam och startar knappt', '🐌',
      'Datorn tar fem minuter att starta och allt hänger sig. Du vill hitta felet utan att gissa. Tänk halveringsmetoden: dela upp problemet i hårdvara, operativsystem och program.',
      [['prog', 'För många program startar automatiskt'], ['disk', 'Disken är nästan full'], ['virus', 'Skadeprogram som tar kraft'], ['ram', 'Minnet (RAM) räcker inte till']],
      [
        ['Observera', 2, [
          ['Är den långsam även precis efter start, innan du öppnat något?', 'Ja, redan när skrivbordet laddar – massor av ikoner dyker upp i omgångar.', 'Ja, och det rasslar och tar tid att spara filer.', 'Ja, och fläkten går för fullt utan att du gör något.', 'Nej, först när du öppnar flera flikar och program.'],
          ['Hur mycket ledigt utrymme visar disken?', 'Gott om utrymme (mer än 100 GB).', 'Bara 1 GB ledigt av 256.', 'Gott om utrymme (mer än 100 GB).', 'Gott om utrymme (mer än 100 GB).'],
        ]],
        ['Halvera: dela upp problemet', 5, [
          ['Starta i felsäkert läge (bara grundprogram) – går det snabbt?', 'Ja, snabbt! Felet ligger alltså i något som startar extra.', 'Nej, fortfarande segt – diskbrist märks även här.', 'Delvis – men fläkten går fortfarande på högvarv.', 'Ja, det går bra när få program är igång.'],
          ['Öppna Aktivitetshanteraren och sortera efter användning', 'Tio program du aldrig startat själv äter processorkraft.', 'Disken ligger på 100 % trots att du inte gör något.', 'Ett okänt program ligger på 90 % processor.', 'Minnet ligger på 95 % med bara webbläsaren öppen.'],
          { t: 'Ladda ner ett "PC-boosters"-program som en annons lovar gör datorn 300 % snabbare', danger: true, why: 'Sådana program är ofta själva skadeprogrammet eller onödig reklam. Börja med det som redan finns i datorn.' },
        ]],
        ['Verifiera hypotesen', 12, [
          ['Stäng av autostart för allt utom antivirus och prova en omstart', 'Starten går från fem minuter till en minut!', 'Ingen märkbar skillnad.', 'Lite bättre, men fläkten går på ändå.', 'Ingen märkbar skillnad vid start.'],
          ['Kör en genomsökning med ditt vanliga antivirus', 'Inga hot hittades.', 'Inga hot hittades.', 'Ett oönskat program hittades och sattes i karantän.', 'Inga hot hittades.'],
        ]],
      ],
      [
        ['Stäng av autostart för program du inte behöver dagligen', ['Installera om Windows', 'Köp mer minne'], 'Ta bort systemmappen så att datorn blir lättare', 'Systemfiler behövs för att datorn ska starta. Ta bort program via Inställningar, inte genom att radera mappar.'],
        ['Rensa bort stora filer du inte behöver och flytta foton till moln eller extern disk', ['Köp en snabbare processor', 'Kör antivirus tre gånger'], 'Defragmentera en SSD-disk varje dag', 'SSD-diskar slits i onödan av defragmentering och har inte nytta av det.'],
        ['Ta bort det okända programmet, kör genomsökning och byt lösenord till viktiga konton', ['Stäng av internet för alltid', 'Öka skärmens ljusstyrka'], 'Ignorera det – datorn funkar ju ändå', 'Skadeprogram kan stjäla lösenord och data. Åtgärda direkt.'],
        ['Stäng onödiga flikar och program, och överväg att uppgradera RAM-minnet', ['Rensa nätverksinställningarna', 'Byt tangentbord'], 'Öppna datorn och byt minne medan den är inkopplad', 'Dra ur strömmen först – annars finns risk för skador och elstötar.'],
      ]),

    mk('wifi-rum', 'Wi-Fi funkar i vardagsrummet men inte i sovrummet', '📶',
      'Mobilen får inget internet i sovrummet men fungerar i vardagsrummet. Tänk avstånd i kedjan: enhet, router, internetleverantör, tjänst. Vad är nära och vad är långt borta?',
      [['sign', 'Signalen är för svag genom väggar och avstånd'], ['kanal', 'Störningar från grannars nätverk på samma kanal'], ['enh', 'Fel i just den enheten (mobilen)'], ['tjan', 'Tjänsten du försöker nå ligger nere']],
      [
        ['Observera', 2, [
          ['Fungerar andra enheter (surfplatta, dator) i sovrummet?', 'Nej, ingen enhet får bra uppkoppling där.', 'Nej, de är sega där men fungerar vissa tider.', 'Ja, surfplattan fungerar fint – bara mobilen krånglar.', 'Ja, andra appar och sidor fungerar – bara en tjänst strular.'],
          ['Hur många streck visar Wi-Fi-ikonen i sovrummet?', 'Ett streck – svag signal.', 'Tre streck, men det är ändå segt.', 'Fulla streck, men sidor laddar inte.', 'Fulla streck och andra sidor laddar.'],
        ]],
        ['Jämför med det som fungerar', 5, [
          ['Ta mobilen tillbaka till vardagsrummet – fungerar den där?', 'Ja, direkt.', 'Ja, men lite segt – det varierar över dygnet.', 'Nej, mobilen fungerar inte heller där.', 'Ja, nästan allt fungerar – bara en app.'],
          ['Prova samma app på ett annat nätverk (4G)', 'Funkar på 4G också.', 'Funkar på 4G också.', 'Funkar på 4G – felet är nätverksinställningar på mobilen.', 'Funkar inte på 4G heller – felet ligger hos tjänsten.'],
        ]],
        ['Mät', 10, [
          ['Kör en Wi-Fi-analys-app och titta på kanalerna', 'Signalstyrka -85 dBm i sovrummet (svag).', 'Fem grannnät ligger på samma kanal som ditt – trångt.', 'Signalstyrka bra i sovrummet.', 'Signalstyrka bra i sovrummet.'],
          { t: 'Öppna routern och ändra inställningar du inte förstår för att se vad som händer', danger: true, why: 'Ändra en sak i taget och skriv ner vad du gjorde, så att du kan ångra. Slarviga ändringar kan låsa ute dig från nätverket.' },
        ]],
      ],
      [
        ['Flytta routern mer centralt eller sätt upp en förstärkare/mesh-nod', ['Byt mobil', 'Byt internetleverantör'], 'Lägg routern i en sluten låda för att dölja den', 'Det försämrar signalen. Routern ska stå fritt och högt.'],
        ['Byt Wi-Fi-kanal i routern, eller använd 5 GHz-bandet', ['Köp en ny mobil', 'Starta om grannens router'], 'Gå in hos grannen och ändra deras kanal', 'Du får inte ändra andras utrustning. Ändra bara din egen.'],
        ['Starta om mobilen, glöm nätverket och anslut igen', ['Byt router', 'Ring leverantören'], 'Återställ mobilen till fabriksinställningar direkt', 'Det raderar dina data. Börja med enkla steg som omstart.'],
        ['Vänta och kolla tjänstens driftstatus – du kan inte lösa det själv', ['Byt router', 'Flytta till vardagsrummet'], 'Skicka dina inloggningsuppgifter till "supporten" som ringer dig', 'Riktig support ber aldrig om lösenord. Det är ett vanligt sätt att lura människor.'],
      ]),

    mk('cykel', 'Cykeln fungerar dåligt', '🚲',
      'Du ska cykla till jobbet men cykeln fungerar inte som den ska. Hitta felet genom att utesluta en sak i taget.',
      [['kedja', 'Kedjan är torr och rostig'], ['punk', 'Punktering på bakhjulet'], ['broms', 'Bromsbeläggen är slitna eller feljusterade'], ['vaxel', 'Växelvajern är utsliten eller feljusterad']],
      [
        ['Observera', 2, [
          ['Vad hör och känner du när du trampar?', 'Det knarrar och skrapar vid varje tramptag.', 'Trampandet går tungt och cykeln känns "svampig".', 'Trampandet går bra, men det gnisslar vid inbromsning.', 'Kedjan hoppar mellan kugghjul när du byter växel.'],
          ['Tryck på däcken med tummen', 'Båda är fasta.', 'Bakdäcket är alldeles slappt.', 'Båda är fasta.', 'Båda är fasta.'],
        ]],
        ['Enkla kontroller', 5, [
          ['Lyft bakhjulet och snurra det – hur ser det ut?', 'Kedjan ser torr och brun ut.', 'Hjulet snurrar fritt men däcket är mjukt.', 'Bromsarna släpar mot fälgen.', 'Hjulet snurrar fritt.'],
          ['Pumpa däcket – håller det luften?', 'Däcket är redan hårt.', 'Det är hårt en stund, sedan töms det igen.', 'Däcket är redan hårt.', 'Däcket är redan hårt.'],
          { t: 'Använd en skruvmejsel som hävarm för att få loss däcket snabbare', danger: true, why: 'Du kan skada slangen och själv få skruvmejseln i handen. Använd däckavtagare.' },
        ]],
        ['Åtgärdstest – ändra en sak åt gången', 12, [
          ['Smörj kedjan med kedjeolja och provcykla', 'Knarrandet försvinner!', 'Ingen skillnad.', 'Ingen skillnad.', 'Ingen skillnad.'],
          ['Sänk däcket i en balja vatten och leta bubblor', 'Inga bubblor – slangen är hel.', 'Bubblor syns vid ett litet hål.', 'Inga bubblor – slangen är hel.', 'Inga bubblor – slangen är hel.'],
          ['Justera vajerspänningen vid växelreglaget', 'Ingen skillnad.', 'Ingen skillnad.', 'Ingen skillnad.', 'Växlarna går nu mjukt!'],
        ]],
      ],
      [
        ['Rengör och smörj kedjan med kedjeolja och torka bort överskott', ['Byt hela cykeln', 'Pumpa däcken'], 'Spreja matolja på kedjan istället för cykelolja', 'Fel olja drar till sig smuts och kan göra kedjan sämre. Använd kedjeolja.'],
        ['Laga slangen med lagningssats eller byt slang, och kontrollera att inget sitter kvar i däcket', ['Smörj kedjan', 'Byt bromsbelägg'], 'Pumpa däcket mycket hårdare än maxtrycket för att det ska hålla', 'Däcket kan spricka eller slangen explodera. Följ trycket på däckets sida.'],
        ['Byt slitna bromsbelägg och justera bromsarna så att de träffar fälgen rakt', ['Smörj kedjan', 'Byt slang'], 'Smörj bromsbeläggen med olja så att de blir mjuka', 'Då försvinner bromskraften helt. Håll bromsytor rena från olja.'],
        ['Justera vajerspänningen med justerskruven, eller byt vajer vid behov', ['Pumpa däcken', 'Byt bromsbelägg'], 'Ta bort växelvajern helt och cykla utan', 'Då fastnar kedjan i fel växel och du kan inte växla alls.'],
      ]),

    mk('lampa', 'Lampan i sovrummet lyser inte', '💡',
      'Du trycker på strömbrytaren men lampan i sovrummet förblir mörk. Gå från det enkla till det komplicerade: lampa, strömbrytare, säkring, spänning.',
      [['lamp', 'Glödlampan/lysdioden är trasig'], ['brytare', 'Strömbrytaren är trasig'], ['sak', 'Säkringen har löst ut'], ['str', 'Strömavbrott i huset eller området']],
      [
        ['Observera', 2, [
          ['Fungerar andra lampor och uttag i rummet?', 'Ja, allt annat fungerar.', 'Ja, allt annat fungerar.', 'Nej, alla lampor och uttag i sovrummet är döda.', 'Nej, hela lägenheten är mörk – även kylskåpet.'],
          ['Ser du något på glödlampan?', 'Glödtråden är avbruten och glaset är svart.', 'Lampan ser hel ut.', 'Lampan ser hel ut.', 'Lampan ser hel ut.'],
        ]],
        ['Enkla kontroller', 5, [
          ['Sätt en fungerande lampa i fattningen (efter att ha slagit av strömmen)', 'Den nya lampan lyser!', 'Den nya lampan lyser inte heller.', 'Den nya lampan lyser inte heller.', 'Den nya lampan lyser inte heller.'],
          ['Titta på grannhusens fönster', 'Grannarna har ljus.', 'Grannarna har ljus.', 'Grannarna har ljus.', 'Hela kvarteret är mörkt.'],
          { t: 'Peta med en kniv i uttaget för att se om det är spänning', danger: true, why: 'Livsfarligt. Använd en spänningsprovare och bryt strömmen först.' },
        ]],
        ['Mät och utesluta', 10, [
          ['Titta i proppskåpet – har en automatsäkring slagit ifrån?', 'Alla säkringar står i läge På.', 'Alla säkringar står i läge På.', 'Säkringen för sovrummet har löst ut.', 'Alla säkringar står i läge På.'],
          ['Prova lampan i ett annat rum', 'Den fungerar fint i det andra rummet.', 'Fungerar i det andra rummet – men fortfarande inte med din brytare.', 'Fungerar i det andra rummet.', 'Inget fungerar.'],
        ]],
      ],
      [
        ['Byt ut lampan (efter att ha slagit av strömmen)', ['Byt säkring', 'Kontakta elbolaget'], 'Skruva i en kraftigare lampa än den fattningen tål', 'Överhettning kan orsaka brand. Följ maxeffekten som står på lampan.'],
        ['Kontakta behörig elektriker för att byta strömbrytaren', ['Byt lampa', 'Starta om elen'], 'Byt strömbrytaren själv utan att slå av säkringen', 'Det finns livsfarlig spänning. Elarbete ska göras av behörig elektriker.'],
        ['Fundera på vad som orsakade överlasten (för många apparater?), och slå på säkringen igen', ['Byt lampa', 'Byt strömbrytare'], 'Sätt i en kraftigare säkring så att den inte löser ut', 'Då kan ledningarna överhettas och orsaka brand. Säkringen skyddar ledningen.'],
        ['Vänta och kolla elbolagets driftsinformation – spara mat i kylskåpet genom att hålla dörren stängd', ['Byt alla lampor', 'Byt säkringar'], 'Starta en generator inomhus', 'Livsfarligt – avgaser innehåller kolmonoxid. Använd aldrig generator inomhus.'],
      ]),

    mk('tvatt', 'Tvättmaskinen fungerar inte', '🧺',
      'Tvättmaskinen stannar mitt i ett program och vattnet blir stående kvar. Börja med det enkla och arbeta dig inåt.',
      [['luck', 'Luckan eller tvättmedelsfacket är inte stängt ordentligt'], ['filter', 'Pumpfiltret är igensatt'], ['slang', 'Avloppsslangen är böjd eller blockerad'], ['kran', 'Vattenkranen är avstängd eller silen igensatt']],
      [
        ['Observera', 2, [
          ['Vad visar displayen?', 'Felkod: luckan öppen.', 'Felkod: pumpen/avtappning misslyckades.', 'Felkod: avtappning, vatten står kvar.', 'Felkod: fyllning tar för lång tid.'],
          ['Hörs något från maskinen?', 'Bara klick – programmet startar inte.', 'Ett brummande ljud utan att vattnet pumpas bort.', 'Pumpen går men vattnet försvinner inte.', 'Inget vatten rinner in.'],
        ]],
        ['Enkla kontroller', 5, [
          ['Öppna och stäng luckan hårt och kontrollera låset', 'Efter klick startar programmet!', 'Ingen skillnad.', 'Ingen skillnad.', 'Ingen skillnad.'],
          ['Titta på vattenkranen bakom maskinen', 'Kranen är öppen.', 'Kranen är öppen.', 'Kranen är öppen.', 'Kranen är nästan stängd.'],
          { t: 'Öppna luckan med kraft medan det står vatten i trumman', danger: true, why: 'Vattnet kan svämma över och det finns risk för elstötar. Dra ur sladden och tappa av via nödavtappningen.' },
        ]],
        ['Undersök bakom', 10, [
          ['Titta på avloppsslangen bakom maskinen', 'Slangen ser normal ut.', 'Slangen ser normal ut.', 'Slangen är kraftigt knäckt mot väggen.', 'Slangen ser normal ut.'],
          ['Öppna pumpfiltret (dra ur sladden först)', 'Filtret är rent.', 'Filtret är fullt av hårspännen och en strumpa.', 'Filtret är rent.', 'Filtret är rent.'],
        ]],
      ],
      [
        ['Stäng luckan ordentligt och starta om programmet', ['Byt pump', 'Byt avloppsslang'], 'Tejpa över lucklåset för att kringgå det', 'Låset skyddar dig mot att öppna luckan under centrifugering. Kringgå det aldrig.'],
        ['Töm och rengör pumpfiltret regelbundet', ['Ring elektriker', 'Byt maskin'], 'Stoppa in handen i pumpen medan maskinen är inkopplad', 'Risk för elstötar och klämskador. Dra ur sladden först.'],
        ['Räta ut slangen så att vattnet kan rinna fritt', ['Rengör pumpfiltret', 'Öppna kranen'], 'Kapa slangen kortare så att den inte böjs', 'Då kan slangen bli för kort eller läcka. Fäst den i rätt höjd istället.'],
        ['Öppna kranen helt och rengör silen i slangen vid kranen', ['Byt pump', 'Rengör pumpfiltret'], 'Skruva loss slangen medan trycket står på', 'Vatten sprutar ut och kan orsaka vattenskada. Stäng kranen först.'],
      ]),

    mk('excel', 'Excel-arket ger fel summa', '📊',
      'Du har en kolumn med försäljning, men summan stämmer inte med din huvudräkning. Här gäller att återskapa felet och jämföra med en känd del.',
      [['text', 'Några tal är lagrade som text'], ['omf', 'Formeln omfattar fel intervall'], ['dold', 'Dolda rader ingår (eller ingår inte) i summan'], ['abs', 'Fel referens när formeln kopierats (absolut/relativ)']],
      [
        ['Observera', 2, [
          ['Hur ser talen ut i cellerna?', 'Några tal är vänsterjusterade med en grön triangel.', 'Alla är högerjusterade som tal.', 'Alla är högerjusterade som tal – men radnumren hoppar från 14 till 17.', 'Alla är högerjusterade som tal.'],
          ['Klicka på summacellen – vilket intervall är markerat?', 'A2:A20 – hela listan.', 'A2:A15 – listan fortsätter till rad 20.', 'A2:A20 – hela listan.', 'A2:A20 – hela listan.'],
        ]],
        ['Jämför med en känd del', 5, [
          ['Summera tre rader manuellt och jämför med en delsumma', 'Delsumman blir för låg – några tal räknas inte alls.', 'Delsumman stämmer, men totalen saknar slutet.', 'Delsumman stämmer, men totalen inkluderar tre rader du inte ser.', 'Delsumman stämmer, men en kopierad formel pekar på fel rad.'],
          ['Kolla vad cellen i en förenklad testkopia ger', 'Samma fel – formeln ser korrekt ut.', 'Totalen saknar de sista raderna.', 'Skillnaden motsvarar de dolda raderna.', 'Resultatet blir fel först när formeln kopieras nedåt.'],
          { t: 'Radera hela arket och bygg om från början', danger: true, why: 'Du förlorar allt arbete och lär dig inget om felet. Felsök först, och jobba i en kopia.' },
        ]],
        ['Verifiera', 10, [
          ['Använd ANTAL och jämför med antal rader', 'ANTAL räknar 17 tal av 20 rader – tre är text.', 'ANTAL visar 20, men SUMMA tar bara med 14.', 'ANTAL ger 20 men tre rader är dolda.', 'ANTAL ger 20 – talen är korrekta.'],
          ['Visa alla dolda rader', 'Inga dolda rader.', 'Inga dolda rader.', 'Tre dolda rader dyker upp med gamla värden.', 'Inga dolda rader.'],
        ]],
      ],
      [
        ['Konvertera texten till tal (Text till kolumner eller VÄRDE) och kontrollera importen', ['Byt formel till MEDEL', 'Starta om Excel'], 'Skriv in summan manuellt så att den stämmer', 'Då blir arket fel nästa gång datan ändras. Fixa orsaken, inte symptomet.'],
        ['Utvidga intervallet så att alla rader ingår (eller använd en hel kolumn/tabell)', ['Konvertera till text', 'Visa alla rader'], 'Dölj kolumnen med felet så att ingen ser det', 'Då döljer du bara felet. Rätta det.'],
        ['Ta reda på varför raderna är dolda och använd DELSUMMA om dolda ska uteslutas', ['Skriv om formeln helt', 'Byt till MEDEL'], 'Radera de dolda raderna utan att titta', 'Du kan förlora viktig data. Titta först.'],
        ['Rätta referensen med $ (till exempel $B$1) där den ska vara låst', ['Konvertera till text', 'Utvidga intervallet'], 'Skriv in värdena för hand istället för formeln', 'Då uppdateras inte arket när data ändras.'],
      ]),

    mk('webb', 'Webbsidan laddar inte', '🕸️',
      'En sida du använder varje dag laddar inte. Andra sidor fungerar. Dela upp problemet: din webbläsare, nätverket, domännamnet (DNS) eller servern.',
      [['cache', 'Gammal cache eller cookies i webbläsaren'], ['dns', 'DNS-problem (namnet översätts inte till adress)'], ['server', 'Sidans server ligger nere'], ['ext', 'Ett tillägg eller en proxy blockerar sidan']],
      [
        ['Observera', 2, [
          ['Fungerar sidan i ett privat fönster eller en annan webbläsare?', 'Ja, i ett privat fönster fungerar den.', 'Nej, samma fel överallt.', 'Nej, samma fel överallt.', 'Ja, i en annan webbläsare utan tillägg.'],
          ['Vad står det i felmeddelandet?', 'Sidan visar gammal eller trasig layout.', 'Hittar inte serverns adress (DNS_PROBE_FINISHED).', 'Fel 503 – tjänsten är inte tillgänglig.', 'Blockerad av ett tillägg eller en säkerhetsinställning.'],
        ]],
        ['Halvera: nätverk eller sida?', 5, [
          ['Fungerar sidan på mobilen via 4G?', 'Ja, fungerar fint.', 'Ja, fungerar fint – så det rör ditt nätverk.', 'Nej, samma fel.', 'Ja, fungerar fint.'],
          ['Sök på en statussida (till exempel Down Detector) för tjänsten', 'Inga störningar rapporterade.', 'Inga störningar rapporterade.', 'Många rapporterar samma fel just nu.', 'Inga störningar rapporterade.'],
          { t: 'Ange ditt lösenord på en sida som mejlet "Din sida är nere – logga in här" länkar till', danger: true, why: 'Det är nätfiske. Gå alltid direkt till sidan genom din egen bokmärkning, aldrig via en länk i oönskade mejl.' },
        ]],
        ['Verifiera hypotesen', 10, [
          ['Rensa cache och cookies för just den sidan', 'Sidan laddar som den ska!', 'Ingen skillnad.', 'Ingen skillnad.', 'Ingen skillnad.'],
          ['Prova att byta DNS-server (till exempel 1.1.1.1)', 'Ingen skillnad.', 'Sidan laddar direkt!', 'Ingen skillnad.', 'Ingen skillnad.'],
          ['Stäng av tilläggen ett i taget', 'Ingen skillnad.', 'Ingen skillnad.', 'Ingen skillnad.', 'Ett annonsblockerande tillägg var boven!'],
        ]],
      ],
      [
        ['Rensa cache och cookies för sidan och ladda om med Ctrl+F5', ['Byt dator', 'Byt DNS-server'], 'Rensa alla cookies överallt utan att tänka efter', 'Du loggas ut överallt. Rensa bara det som behövs.'],
        ['Byt till en annan DNS-server eller starta om routern', ['Rensa cache', 'Vänta ett dygn'], 'Installera en okänd "DNS-fixare" från nätet', 'Okända program kan styra om din trafik till falska sidor.'],
        ['Vänta och kolla statussidan – felet ligger hos sidan, inte hos dig', ['Byt webbläsare', 'Starta om datorn tio gånger'], 'Skicka tusentals förfrågningar till servern för att väcka den', 'Det kan tolkas som ett överbelastningsangrepp, och är olagligt.'],
        ['Stäng av eller ta bort tillägget som blockerar och tillåt sidan', ['Rensa cache', 'Byt DNS-server'], 'Stäng av alla säkerhetsinställningar i webbläsaren', 'Då är du oskyddad. Ändra bara det som orsakar felet.'],
      ]),

    mk('kaka', 'Kakan blev inte bra', '🍰',
      'Du bakade din vanliga sockerkaka men den blev platt och kladdig. Vilken variabel ändrades? Ändra en sak åt gången och jämför med receptet som brukar fungera.',
      [['jast', 'För lite bakpulver/jäst (eller gammalt)'], ['ugn', 'Ugnen höll fel temperatur'], ['mat', 'Mätfel: fel mängd mjöl eller vätska'], ['ingr', 'Ingrediensen var fel (till exempel bikarbonat istället för bakpulver)']],
      [
        ['Observera', 2, [
          ['Hur ser kakan ut?', 'Platt och tät, utan luftbubblor.', 'Brun utanpå men kladdig inuti.', 'Gjutet och kladdigt, ser konstigt ut från början.', 'Metallisk smak och gulaktig färg.'],
          ['Vad var annorlunda än vanligt?', 'Burken med bakpulver är gammal.', 'Du bakade i en annan ugn hos en vän.', 'Du mätte på ögonmått utan våg.', 'Du köpte ett nytt märke på ingrediensen.'],
        ]],
        ['Jämför med receptet', 5, [
          ['Kolla bäst-före-datumet på bakpulvret', 'Utgånget för ett år sedan.', 'Bakpulvret är färskt.', 'Bakpulvret är färskt.', 'Bakpulvret är färskt – men du tog bikarbonat.'],
          ['Mät ugnstemperaturen med en ugnstermometer', 'Ugnen visar rätt temperatur.', 'Ugnen visar 160 grader trots att du ställde in 175.', 'Ugnen visar rätt temperatur.', 'Ugnen visar rätt temperatur.'],
        ]],
        ['Verifiera', 10, [
          ['Väg ingredienserna igen', 'Vikterna stämmer.', 'Vikterna stämmer.', 'Du hade 250 g mjöl istället för 200 g men för lite mjölk.', 'Vikterna stämmer.'],
          ['Prova ett litet test med nytt bakpulver', 'Det bubblar kraftigt – kakan reser sig!', 'Det bubblar normalt.', 'Det bubblar normalt.', 'Bubblorna kommer, men smaken är bitter.'],
        ]],
      ],
      [
        ['Använd färskt bakpulver och testa det i varmt vatten innan du bakar', ['Grädda längre tid', 'Öka sockermängden'], 'Dubblera mängden bakpulver för säkerhets skull', 'För mycket bakpulver ger bitter smak och att kakan rasar. Mät noga.'],
        ['Kontrollera ugnen med en termometer och justera temperaturen', ['Tillsätt mer socker', 'Byt recept'], 'Höj temperaturen rejält för att kompensera', 'Kakan blir bränd utanpå och rå inuti. Rätta till det du faktiskt vet fel.'],
        ['Väg ingredienserna istället för att mäta på ögonmått', ['Byt ugn', 'Byt bakpulver'], 'Slänga i extra mjöl tills smeten ser ok ut', 'Det blir torrt och segt. Mät på riktigt och följ receptet.'],
        ['Använd rätt ingrediens – bakpulver är inte samma sak som bikarbonat', ['Grädda kortare tid', 'Byt ugn'], 'Smaka på rå smet med rått ägg för att bedöma', 'Rått ägg kan innehålla salmonella. Smaka inte på smet med rått ägg.'],
      ]),

    mk('planta', 'Plantan dör', '🪴',
      'Din favoritväxt hänger med bladen och blir gul. Tänk som en detektiv: ljus, vatten, jord, skadedjur. Ändra bara en sak åt gången annars vet du inte vad som hjälpte.',
      [['ljus', 'För lite ljus'], ['vatten', 'För mycket vatten (rötter ruttnar)'], ['jord', 'Jorden är utsliten eller kruket för litet'], ['skad', 'Skadedjur som löss eller spinnkvalster']],
      [
        ['Observera', 2, [
          ['Hur ser bladen ut?', 'Långa, bleka skott som sträcker sig mot fönstret.', 'Gula, slappa blad och jorden luktar unket.', 'Små blad och rötterna tittar ur dräneringshålet.', 'Små prickar och fina spindelnät på bladens undersida.'],
          ['Hur känns jorden?', 'Lagom fuktig.', 'Blöt och tung även flera dagar efter vattning.', 'Hård och torr som en sten.', 'Lagom fuktig.'],
        ]],
        ['Undersök', 5, [
          ['Lyft ut plantan och titta på rötterna', 'Rötterna är friska och vita.', 'Rötterna är bruna och mjuka.', 'Rötterna sitter hopsnurrade i en tät boll.', 'Rötterna är friska.'],
          ['Titta på bladens undersida med förstoringsglas', 'Rent.', 'Rent.', 'Rent.', 'Små kryp och sticksår syns.'],
          { t: 'Spraya plantan med starkt rengöringsmedel för att döda allt', danger: true, why: 'Rengöringsmedel skadar bladen och kan vara farligt för dig och husdjur. Använd medel som är avsedda för växter.' },
        ]],
        ['Jämför och prova', 10, [
          ['Flytta plantan till ett ljusare fönster i en vecka', 'Plantan piggnar till!', 'Plantan blir inte bättre.', 'Plantan blir inte bättre.', 'Plantan blir inte bättre.'],
          ['Vattna bara när de översta 2 cm jord är torra', 'Ingen skillnad.', 'Efter två veckor kommer nya friska skott.', 'Ingen skillnad.', 'Ingen skillnad.'],
        ]],
      ],
      [
        ['Flytta plantan till ett ljusare ställe, men utan stekande middagssol', ['Vattna mer', 'Gödsla kraftigt'], 'Sätt plantan i full sol på en gång', 'Bladen kan brännas. Vänj plantan vid mer ljus successivt.'],
        ['Låt jorden torka, klipp bort rötter som ruttnat och plantera om i ny jord med dränering', ['Vattna oftare', 'Flytta till mörkare plats'], 'Vattna extra för att rädda den', 'Det förvärrar röttan. Syre i jorden är lika viktigt som vatten.'],
        ['Plantera om i en större kruka med ny jord och ge näring', ['Vattna mindre', 'Flytta till mer ljus'], 'Plantera om i en kruka som är mycket för stor', 'Jorden blir kvar blöt och rötterna ruttnar. Välj en kruka som är bara lite större.'],
        ['Isolera plantan, duscha av bladen och behandla med växtsåpa tills de är borta', ['Gödsla mer', 'Vattna mindre'], 'Ställ den bland dina andra plantor så att de också får "sällskap"', 'Skadedjur sprids. Isolera den angripna plantan.'],
      ]),

    mk('mobil', 'Mobilen laddar inte', '🔋',
      'Du kopplar in mobilen i laddaren men inget händer. Kolla det enkla först och byt en komponent i taget (sladd, laddare, uttag, mobil).',
      [['sladd', 'Laddsladden är trasig'], ['uttag', 'Vägguttaget eller förlängningssladden fungerar inte'], ['port', 'Laddporten är full av ludd'], ['batt', 'Batteriet är utslitet']],
      [
        ['Observera', 2, [
          ['Visas laddningssymbolen på skärmen?', 'Den flimrar av och på när du rör sladden.', 'Nej, ingenting alls.', 'Den visas ibland men laddar mycket långsamt.', 'Ja, men batteriet går från 100 till 20 % på två timmar.'],
          ['Hur gammal är mobilen?', 'Två år.', 'Två år.', 'Två år.', 'Fyra år med daglig användning.'],
        ]],
        ['Byt en sak åt gången', 5, [
          ['Prova en annan sladd (som du vet fungerar)', 'Mobilen laddar direkt!', 'Mobilen laddar inte.', 'Mobilen laddar inte.', 'Laddar, men batteriet töms snabbt.'],
          ['Prova en annan vägguttag eller lampa i uttaget', 'Funkar bra.', 'Lampan lyser inte – uttaget är dött.', 'Uttaget fungerar.', 'Uttaget fungerar.'],
          { t: 'Peta i laddporten med en nål av metall', danger: true, why: 'Du kan skada kontakterna och orsaka kortslutning. Använd en träpinne eller tandpetare och stäng av mobilen.' },
        ]],
        ['Undersök', 10, [
          ['Lys in i laddporten med ficklampa', 'Porten är ren.', 'Porten är ren.', 'Porten är full av ludd och damm.', 'Porten är ren.'],
          ['Kolla batterihälsa i inställningarna', 'Batterihälsa 95 %.', 'Batterihälsa 95 %.', 'Batterihälsa 92 %.', 'Batterihälsa 68 % – kraftigt slitet.'],
        ]],
      ],
      [
        ['Byt till en ny, godkänd sladd', ['Byt batteri', 'Rensa laddporten'], 'Köp en skum sladd för en tiondel av priset från okänd säljare', 'Dåliga laddare kan överhetta och orsaka brand eller skada batteriet. Köp certifierad laddare.'],
        ['Använd ett annat uttag och be en elektriker kolla det trasiga', ['Byt sladd', 'Byt mobil'], 'Öppna uttaget och mäta själv med fingrarna', 'Livsfarlig spänning. Bryt strömmen och låt behörig elektriker göra jobbet.'],
        ['Stäng av mobilen och rensa porten försiktigt med en träpinne', ['Byt batteri', 'Byt sladd'], 'Blås in tryckluft med full kraft rakt in i porten', 'Dammet trycks längre in och kan skada. Använd träpinne.'],
        ['Byt batteriet på ett verkstad eller överväg ny mobil', ['Byt sladd', 'Rensa porten'], 'Stick hål på batteriet för att se vad som är fel', 'Litiumbatterier kan börja brinna. Lämna in dem till återvinning.'],
      ]),

    mk('mote', 'Mötet och projektet går fel', '🗓️',
      'Teamets projekt har fastnat. Mötena drar ut på tiden och ingen vet vem som gör vad. Felsökning gäller även organisationer: förutsättning, kommunikation, ansvar.',
      [['mal', 'Otydligt mål eller förutsättning'], ['kom', 'Dålig kommunikation – folk har olika bild'], ['ansv', 'Oklart ansvar – alla tror att någon annan gör det'], ['res', 'Resurser/tid räcker inte']],
      [
        ['Observera', 2, [
          ['Fråga tre personer: "Vad är målet med projektet?"', 'Du får tre olika svar.', 'De säger samma sak men förstår olika saker av det.', 'De är överens om målet.', 'De är överens om målet.'],
          ['Vem äger nästa steg?', 'Oklart – olika personer pekar på olika.', 'Alla tror att någon annan skickat informationen.', 'Ingen vill ta ansvar – "det är inte min uppgift".', 'Alla är överbokade och hinner inte.'],
        ]],
        ['Hypoteser och test', 5, [
          ['Skriv ner målet i en mening och låt alla bekräfta', 'Det tar 20 minuter att enas – målet var otydligt.', 'Alla bekräftar – men det visar sig att de tolkar orden olika.', 'Alla bekräftar.', 'Alla bekräftar.'],
          ['Gå igenom vem som fått vilket mejl och beslut', 'Allt skickat.', 'Viktiga beslut meddelades bara muntligt till några få.', 'Allt skickat, men ingen hade en "ägare".', 'Allt skickat.'],
          { t: 'Skylla på den som är minst närvarande', danger: true, why: 'Att peka ut en syndabock förstör förtroendet och döljer det verkliga problemet. Felsök processen, inte personerna.' },
        ]],
        ['Verifiera', 10, [
          ['Räkna ut arbetsbelastning per person mot vad som ska göras', 'Belastningen är rimlig.', 'Belastningen är rimlig.', 'Belastningen är rimlig – men två uppgifter saknar ägare.', 'Arbetet motsvarar 150 % av tillgänglig tid.'],
          ['Be en utomstående läsa målbeskrivningen', 'Hen förstår inte vad som ska uppnås.', 'Hen förstår – men det fanns ingen gemensam sammanfattning.', 'Hen förstår.', 'Hen förstår.'],
        ]],
      ],
      [
        ['Formulera ett tydligt mål och kriterier för när det är klart', ['Lägg till fler möten', 'Byt projektledare'], 'Hålla hemligt vad målet egentligen är', 'Då kan ingen arbeta mot det. Tydlighet är grunden.'],
        ['Skriv sammanfattning efter varje möte med beslut och vem som ska göra vad', ['Fler stormöten', 'Mer rapportering'], 'Gå runt och prata med var och en utan att dokumentera', 'Missförstånd återkommer. Skriv ner det som bestämts.'],
        ['Utse en tydlig ansvarig per uppgift och en tidpunkt', ['Skriv fler mejl', 'Be alla vara mer engagerade'], 'Fördela ansvaret på alla lika', 'Då blir ingen ansvarig. Varje uppgift behöver en ägare.'],
        ['Prioritera: ta bort eller skjut upp uppgifter, eller förstärk teamet', ['Be alla jobba övertid', 'Hålla fler statusmöten'], 'Kräva övertid varje vecka utan slut', 'Det leder till utbrändhet och fler fel. Anpassa omfånget istället.'],
      ]),

    mk('skrivare', 'Skrivaren skriver inte ut', '🖨️',
      'Du trycker på Skriv ut men ingenting kommer. Använd en strukturerad lista: strömmen, kopplingen, programvaran, förbrukningsmaterialet.',
      [['papper', 'Papperet eller bläcket/tonern är slut'], ['kopp', 'Skrivaren är inte ansluten till nätverket'], ['kö', 'Utskriftskön har fastnat'], ['driv', 'Drivrutinen eller inställningen är fel (fel skrivare vald)']],
      [
        ['Observera', 2, [
          ['Vad visar skrivarens display?', 'Meddelande: tomt för papper eller byt toner.', 'Display visar "Offline" eller ingen Wi-Fi.', 'Display visar "Klar" – men inget kommer.', 'Display visar "Klar" – och ingen utskrift har tagit emot något.'],
          ['Fungerar det att skriva ut från en annan dator?', 'Nej, ingen kan skriva ut.', 'Nej, ingen når skrivaren.', 'Nej, ingenting kommer ut.', 'Ja, från en annan dator fungerar det.'],
        ]],
        ['Enkla kontroller', 5, [
          ['Skriv ut en testsida direkt från skrivaren', 'Ingen testsida – meddelande om tomt.', 'Testsidan skrivs ut – skrivaren fungerar.', 'Testsidan skrivs ut.', 'Testsidan skrivs ut.'],
          ['Titta i utskriftskön på datorn', 'Köen är tom eller jobbet väntar.', 'Jobbet står som "Fel".', 'Ett gammalt jobb står som "Skriver ut" i en timme.', 'Jobbet skickas till "PDF-skrivare" istället.'],
          { t: 'Dra ut papper som fastnat med full kraft medan skrivaren är på', danger: true, why: 'Du kan skada skrivaren och i värsta fall själv. Stäng av och dra ut papperet i riktningen det går.' },
        ]],
        ['Verifiera', 10, [
          ['Fyll på papper och byt toner/bläck', 'Skriver ut direkt!', 'Ingen skillnad.', 'Ingen skillnad.', 'Ingen skillnad.'],
          ['Starta om skrivaren och anslut till nätverket igen', 'Ingen skillnad.', 'Skrivaren hittas och skriver ut!', 'Ingen skillnad.', 'Ingen skillnad.'],
          ['Ta bort det fastnade jobbet och starta om utskriftstjänsten', 'Ingen skillnad.', 'Ingen skillnad.', 'Efter rensning skriver den ut allt!', 'Ingen skillnad.'],
        ]],
      ],
      [
        ['Fyll på papper och byt kassett/toner', ['Installera om Windows', 'Byt skrivare'], 'Fyll på tonern med en billig okänd pulverblandning', 'Kan skada skrivaren och är hälsofarligt att andas in. Använd rätt toner.'],
        ['Anslut skrivaren till nätverket igen och kontrollera att den har rätt IP-adress', ['Byt toner', 'Byt papper'], 'Ge ut skrivarens administratörslösenord till alla', 'Den kan då ändras av obehöriga. Håll lösenord privata.'],
        ['Rensa utskriftskön, starta om utskriftstjänsten och försök igen', ['Byt toner', 'Byt dator'], 'Dra ut sladden mitt under utskrift upprepade gånger', 'Det kan skada skrivaren. Avbryt via kön istället.'],
        ['Välj rätt skrivare som standard och uppdatera drivrutinen från tillverkarens sida', ['Byt toner', 'Fyll på papper'], 'Ladda ner drivrutiner från en slumpmässig sida', 'Drivrutiner från okända sidor kan innehålla skadeprogram. Hämta från tillverkaren.'],
      ]),
  ];

  nya.forEach(c => { if (!tr.cases.some(x => x.id === c.id)) tr.cases.push(c); });
})();
