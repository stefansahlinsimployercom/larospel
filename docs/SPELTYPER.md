# Typkatalog – namn på spel- och tabelltyper i Lärospel

Använd de här namnen när du beskriver vilken sorts lösning du vill ha på ett spel (t.ex. "gör det som ett **Sorteringsspel**" eller "lägg till ett **Årtal ungefär**-läge"). Kolumnen *track.type* är det värde som styr motorn i `quizzes/*.js`.

## Spårtyper (ett helt ämne eller spår)

| Namn | track.type | Motor | Vad man gör | Exempel |
|---|---|---|---|---|
| **Ordquiz** (Sporcle) | – (har `categories`) | `game.js` | Skriv svar, rätt fylls i, timer | Språk, Juju |
| **Händelsespår** | `events` | `history.js` | Skriv årtal, dra i ordning på en tidslinje, årtal från högen, årtal ungefär, orsak & verkan | Historia, Kultur på tidslinjen |
| **Färdighetsträd** | `tree` | `math.js`, `phys.js` | Lås upp steg i ordning, räkna i steg | Matte, Fysik |
| **Sorteringsspel** | `sort` | `sort.js` | Fallande kort dras till rätt korg (eller lugnt läge) | Zoologi, Kemi, Grammatik, Webb |
| **Kartspel** | `map` | `geo.js` | Klicka på kartan | Geografi |
| **Konturspel** | `contour` | `konturer.js` | Känn igen landet på formen | Konturer |
| **Recept** | `recipe` | `recipe.js` | Ingredienser → arbetsgång → värden → "Vad gick fel?" | Matlagning |
| **Felsökning** | `diag` | `diag.js` | Dold orsak, tester som kostar, farliga val | Felsökning |
| **Kedja** | `chain` | `chain.js` | Bygg kedjan i ordning och placera aktörerna | Kedjor & flöden |
| **Bygg & konstruktion** | `build` | `build.js` | Dra delar till rätt plats och starta maskinen | Bygg & konstruktion |
| **Bluffkoll** | `bluff` | `bluff.js` | Stämmer/bluff → var sitter felet → vilken sorts fel | Bluffkollen |
| **Uppskattning** | `estimate` | `estimate.js` | Gissa med logaritmisk skala, poäng efter närhet | Uppskattningar |
| **Högre eller lägre** | `higherlower` | `higherlower.js` | Är nästa sak högre eller lägre? | Högre eller lägre? |
| **Meningsbygge** | `sentence` | `sentalg.js` | Dra regelkort till en mening | Meningsbygge |
| **Bildquiz** | `pictures` | `picquiz.js` | Känn igen bilden (Wikimedia Commons) | Känn igen bilden |
| **Detektivfall** | `howknow` | `howknow.js` | Ledtrådar → metod → resonemang → räkna | Hur vet vi det? |
| **Rita med former** | `draw` | `draw.js` | Rita över mall, med hjälppunkter eller fritt | Rita med former |
| **Släktträd** | `evotree` | `evotree.js` | Vem är udda? / Livets träd | Biologi |
| **Välj alla som stämmer** | `tagger` | `tagger.js` | Markera alla principer som passar | Mekanik, Skämtets anatomi |
| **Smalltalk** | `smalltalk` | `smalltalk.js` | Välj bästa repliken, trådar, snabbtänkt | Smalltalker |
| **Samhällsspel** | `civics` | `civics.js` | Fakta/modell/värdering, Stålmannen, Politisk labyrint | Samhälle |
| **Mattemallar** | `mtpl` | `mathtpl.js` | Uppgifter ur data-mallar | Vardagsmatte |
| **Berättelsekarta** | `story` | `story.js` | Klicka på kartan var något utspelar sig och ange året | Var och när? |

## Lägen inom ett Händelsespår

| Namn | Vad man gör |
|---|---|
| **Årtal (expert)** | Skriv årtalet själv |
| **Tidslinje** | Dra händelserna i rätt ordning |
| **Årtal från högen** | Dra eller tryck årtal från en hög till händelserna |
| **Årtal ungefär** | Gissa årtal – poäng efter närhet, ⭐ och bonus för exakt |
| **Orsak & verkan** | Vad ledde till vad |
| **Tidslinjekarta** | Alla händelser på en tidslinje med kopplingar |

## Verktygssidor (inga quiz)

| Namn | Fil | Vad det är |
|---|---|---|
| **Textkoll** | `textcover.js` | Klistra in en text och se hur mycket du känner igen |
| **Vanligaste orden och nivå** | `freq.js`, `freqquiz.js` | Frekvenslistor och uppskattad nivå |
| **Kunskapskarta / Äventyrskarta** | `knowledgemap.js`, `kmadventure.js` | Överblick över allt du kan |
| **Vad kan jag lösa?** | `competence.js` | Problemtyper och nästa bästa sak att lära |
| **Min utveckling** | `gamify.js` | Nivå, svit, period och topplista |
| **Något skaver?** | `notes.js` | Anteckningar medan du spelar |
