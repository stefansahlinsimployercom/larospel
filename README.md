# 🎓 Lärospel

Ett utbildningsspel i webbläsaren – Sporcle-känsla, fast för att lära sig på riktigt. Inga installationer, inga beroenden: ren HTML, CSS och JavaScript.

## Starta

**Enklast:** dubbelklicka på `index.html`.

**Med lokal server** (rekommenderas – geografikartan och vissa funktioner fungerar bäst så):

```
python server.py
```

Öppna sedan <http://localhost:8123>. Servern säger åt webbläsaren att inte cacha filerna, så vanlig F5 visar alltid senaste versionen.

## Ämnen och speltyper

| Ämne | Speltyp |
|---|---|
| 🌍 **Språk** | Sporcle-quiz i kategorier mellan svenska, engelska, spanska, portugisiska, ryska (kyrilliskt tangentbord) och kinesiska (teckenbrickor med pinyin) |
| ➗ **Matte** | Färdighetsträd: aritmetik, algebra (dra räkneoperationer till ekvationen), geometri – plus snabbräkning och frivilliga ordproblem |
| ⚛️ **Fysik** | Färdighetsträd: huvudlag → formel → storheter → räkna i steg → enhet |
| 🏛️ **Historia** | Skriv årtal eller ordna händelser på en tidslinje |
| 🔤 **Grammatik** | Sorteringsspel för genus och artiklar: en/ett, der/die/das, le/la, el/la, o/a … på sju språk |
| ⬆️ **Högre eller lägre?** | Är nästa sak högre eller lägre? Berg, byggnader, floder, djur, planeter, länder och historiska händelser |
| 🤝 **Grannspråk** | Danska och norska för svenskar – bara det som skiljer sig: andra ord, stavningsmönster och falska vänner |
| 🕰️ **Vad visste man då?** | Var det känt vid digerdöden, Columbus resa, Titanic och månlandningen – eller inte än? |
| 🎭 **Fulknep** | Känn igen argumentationsknep – i en påhittad värld så att bara knepet syns |
| 🧩 **Meningsbygge** | Grammatik som algebra – dra regelkort (dåtid, fråga, nekande …) till en mening tills den blir målmeningen |
| 🖼️ **Känn igen bilden** | Fåglar, svampar, konstverk och byggnader – fria bilder från Wikimedia Commons |
| 🔬 **Hur vet vi det?** | Vetenskapliga detektivfall: hur vet vi jordens storlek, vikt och ålder, ljusets hastighet? |
| ✏️ **Rita med former** | Lär dig rita med grundformer och proportioner – över mall, med hjälppunkter eller fritt |
| 🧬 **Biologi** | Släktträd: vilka djur är närmast släkt? (Livets träd med latinska namn) |
| ⚙️ **Mekanik** | Vilka enkla maskiner finns i vardagens saker? |
| 😂 **Skämtets anatomi** | Vilka principer gör skämtet roligt – och var vänder det? |
| 🫀 **Människokroppen** | Organen till rätt organsystem, på svenska och latin |
| 🥂 **Smalltalker** (Övrigt) | Bli vass på mingel: bästa repliken, säkra ämnen och samtalsämnen från spelet |
| ♟️ **Spelteori** | Vilken mekanism slår till? Fångarnas dilemma, allmänningens tragedi, fripassagerare, kycklingrace, samordning, signalering |
| 🧮 **Algoritmerna som formar världen** | Var används Fourier, kortaste vägen, PageRank, Bayes, gradientnedstigning och RSA? |
| 🌐 **Webbutveckling** | Vem gör vad när du öppnar en sida – och vad betyder statuskoderna? |
| ⚗️ **Kemi** | Grundämnenas familjer; grundämne, förening eller blandning? |
| 💰 **Ekonomi** | Vad händer med priset? Inflation, ränta, BNP och skatt |
| 🏛️ **Samhälle** | I påhittade Zorbia: fakta/modell/värdering, Stålmannen och Politisk labyrint |
| 🗺️ **Konturer** | Känn igen landet på formen |
| 🌱 **Celler och växter** | Cellens delar och vad växtens delar gör |
| 🧮 **Vardagsmatte** | Rea, moms, restid, recept, ränta – ur mattemallar som en AI kan skriva fler av |
| 🦁 **Zoologi** | Sorteringsspel – fallande kort dras till rätt korg (djurgrupper, världsdelar) |
| 🗺️ **Geografi** | Klicka på världskartan med zoom, tre noggrannhetsnivåer |
| 🍳 **Matlagning** | Klassiska recept i fyra steg + "Vad gick fel?"-felsökning |
| 🔧 **Felsökning** | Diagnosspel i flera steg med farliga val och "proffsens väg" |
| 🔗 **Kedjor & flöden** | Bygg en värdekedja och placera aktörerna (t.ex. halvledarkedjan) |
| 🛠️ **Bygg & konstruktion** | Dra delar till rätt plats på en ritning och "starta maskinen" |
| 🕵️ **Bluffkollen** | Avslöja felaktiga påståenden: stämmer eller bluff, var sitter felet, vilken sorts fel – med kunskap från de andra ämnena |
| 🎯 **Uppskattningar** | Uppskatta svar som kombinerar kunskap från flera ämnen – poäng efter närhet och ett facit som visar vilka kunskaper som leder dit |

Gemensamt för alla: progress sparas i webbläsaren (ett ord/en plats/ett steg räknas som "kan" efter två rätt i rad), smart repetition (det man kan kommer tillbaka efter 1, 3, 7, 30 och 90 dagar), "träna bara det jag inte kan", ⓘ-inforutor med fördjupning, ledtrådar och facit, samt en resultatsida.

## Nivåer och utveckling

Spelarkortet överst på startsidan visar din nivå, hur mycket XP som saknas till nästa och hur många dagar i rad du har spelat 🔥. Klicka på det för **🏆 Min utveckling**: var du står i varje ämne, vad du har lärt dig under en vald period (idag, 7 dagar, 30 dagar, i år eller allt) och en topplista där du kan jämföra dig med andra spelare på datorn – eller med en vän genom att ladda upp vännens sparade progressfil.

## Kunskapskartan

🗺️ *Min kunskapskarta* på startsidan visar allt i spelet på en gång – en ruta per sak, färgad efter om du kan den, håller på att lära dig den eller borde repetera den.

Från kartan når du också **🌐 Kopplingar mellan ämnen** och **🧩 Vad kan jag lösa?** – vilka verkliga problemtyper du kan lösa med det du kan, och vad som är nästa bästa sak att lära sig.

## Bidrag från spelare

Alla kan fylla på spelet med egna **ordlistor**, **historiekategorier**, **sorteringar** och **recept** – via ➕-kortet i ämnet eller ✍️ *Bidrag från spelare* på startsidan. Bidragen fungerar precis som det inbyggda innehållet och märks med ✍️ och vem som lagt till dem. Du kan visa allt, bara Lärospels innehåll eller bara bidrag, och dölja enskilda personer. Bidragen sparas i webbläsaren och delas med andra som fil.

## Genererade och AI-skapade frågor

Bluffkollen och Uppskattningar blandar handskrivna frågor med **⚙️ genererade** (byggs varje runda ur spelets egen kunskap, så svaret är alltid rätt) och **🤖 AI-skapade** (skrivna i omgångar, t.ex. `quizzes/ai-omgang-1.js`). Hittar du ett fel – tryck **🚩 Något fel i frågan?**. Frågan visas inte igen och listas under 📊 Resultat.

Kontrollera allt innehåll (kräver Node):

```
node tools/validera.js
```

## Spelare och progress

Knappen med din emoji i sidhuvudet byter spelare. Varje spelare har sin egen progress i webbläsaren. Under 📊 Resultat kan du **spara ner** din progress som en fil och **ladda upp** den på en annan dator – som ny spelare eller sammanslagen med en befintlig.

## Fuskläge

🔒-knappen i sidhuvudet slår på *fuskläge*: alla steg i matte och fysik låses upp, t.ex. om man har tappat sin sparade fil. Öppet för alla.

## Struktur

- `index.html`, `style.css` – sidan och utseendet
- `game.js` – gemensam motor (lagring, startsida, resultat, ordquiz, inforutor)
- `history.js`, `math.js`, `phys.js`, `sort.js`, `geo.js`, `recipe.js`, `diag.js`, `chain.js`, `build.js`, `lang.js`, `admin.js`, `bluff.js`, `estimate.js`, `placement.js`, `knowledgemap.js`, `crosslinks.js`, `competence.js`, `profiles.js` – en fil per speltyp
- `scenes.js` – bakgrunder per sida, ritade med SVG (olika varje gång)
- `links.js` – direktlänkar (…/#/sprak/farger/sv-es), gästläge och "Dela länk"
- `higherlower.js` – spelet Högre eller lägre?
- `langfilter.js` – välj vilka språk som visas i Språk och Grammatik
- `kg.js`, `quizzes/kg.js` – kunskapsgrafen: Wikidata-id:n som kopplar ihop samma sak i olika ämnen
- `i18n.js` – engelskt gränssnitt (knappen EN/SV)
- `juice.js` – spelglädje: konfetti och ljud (🔊 av/på)
- `smalltalk.js` – Smalltalker
- `quizzes/spelteori.js`, `quizzes/algoritmer.js`, `quizzes/webb.js`, `quizzes/kemi.js`, `quizzes/ekonomi.js` – sorteringsspår (prototyper)
- `civics.js` + `quizzes/samhalle.js` – Samhälle (Zorbia): Stålmannen, Politisk labyrint
- `konturer.js` + `quizzes/konturer.js` – Konturer
- `quizzes/nobel.js` – Nobelpriset som kategori i Historia
- `quizzes/celler.js` – Celler och växter
- `move.js` – flytta progress till annan enhet (länk/QR)
- `ptools.js` – progressverktyg per ämne (kör igen, töm med ångra, statistik)
- `speed.js` – speltempo för hela portalen
- `quizzes/sprak-mer.js`, `quizzes/historia-mer.js` – fler ordlistor och historiska händelser
- `quizzes/sprak-nlpl.js` – holländska och polska på alla ord
- `quizzes/sprak-svenpt.js` – fler ord på svenska, engelska och portugisiska (ordlistor med `langs` finns bara på vissa språk)
- `quizzes/historia-varld.js`, `quizzes/skamt-mer.js`, `quizzes/smalltalk-mer.js` – fler händelser, skämt, mekanik och smalltalk (trådar, snabbtänkt, säsong)
- `mathtpl-core.js` + `quizzes/mattemallar.js` + `mathtpl.js` – mattemallar som data, Vardagsmatte och AI-sidan
- `tagger.js` – "välj alla som stämmer" (Mekanik, Skämtets anatomi)
- `samtida.js` – Samtida? (personer och händelser)
- `evotree.js` – Biologi: släktträdet
- `howknow.js` – Hur vet vi det? (detektivfall)
- `draw.js` – Rita med former
- `sentalg.js` – Meningsbygge (grammatik som algebra)
- `picquiz.js` – Känn igen bilden (Wikimedia Commons)
- `themes.js` – Utseende: välj bakgrund, rörelse och egna teman
- `freq.js` – ordfrekvens, vanligaste orden, uppskattad nivå och ordförråd för ett mål
- `textcover.js` – 📖 Hur mycket av texten förstår jag? (färgmarkerad täckning, böjningar, förslag på ord och listor)
- `etym.js` – ordets ursprung från Wiktionary i ⓘ-rutan (hämtas vid klick)
- `eggs.js` – påskägg (dolda bedrifter) och samlingen
- `nav.js` – webbläsarens bakåtknapp inne i spelet
- `notes.js` – "Något skaver?"-anteckningar och påminnelse om att spara ner
- `privat.js` – visa vissa ämnen/delar bara för en viss spelare (ingen säkerhetsspärr)
- `gamify.js` – nivåer, XP, svit, utveckling per period och topplista
- `contrib.js` – bidrag från spelare (formulär, märkning, filter, dela som fil)
- `generators.js` – skapar nya frågor ur spelets kunskap
- `tools/validera.js` – kontrollerar innehållet
- `quizzes/*.js` – innehållet (ord, händelser, uppgiftsgeneratorer, recept, fall …). Nytt innehåll läggs till här utan att röra motorerna.
- `server.py` – liten lokal webbserver utan cache

Se även [DESIGNPRINCIPER.md](DESIGNPRINCIPER.md) – metoden och principerna bakom spelet –, [docs/PROJEKTHISTORIK.md](docs/PROJEKTHISTORIK.md) – vad som byggts, beslut och idébacklogg – och [docs/INNEHALL.md](docs/INNEHALL.md) – hur man fyller på innehåll.

## Bygg och publicering (viktigt)
Sidan laddas som **en** fil, `bundle.js`, som byggs av alla skript i `index.dev.html` med `node tools/bundle.js`.
Kör det före varje commit (valideraren varnar om bundlen är äldre än någon källfil). `index.html` genereras – lägg nya
skript i **`index.dev.html`** (samma ordning som förut). För att testa utan bygge: öppna `index.dev.html`.
