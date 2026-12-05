# Juju – så lägger du till fler ord själv

Alla Juju-ord finns i **en enda fil**: [`quizzes/juju-ord.js`](../quizzes/juju-ord.js).
Lägger du till en rad där hamnar ordet automatiskt på tre ställen:

- **🌟 Juju**, det hemliga ämnet. Där tränar man ordet i alla former: grundform, bestämd form, plural, bestämd plural och engelska.
- **Grammatik**: *Svenska: en eller ett? (hemmet, familjen och skolan)* och *Svenska: vilken plural?*. Pluralkorgen räknas ut automatiskt från formerna.
- **Språk**: en svensk–engelsk ordlista med samma namn som gruppen.

Den hemliga länken är **https://stefansahlinsimployercom.github.io/larospel/#/juju**.
Juju syns inte på startsidan förrän man har öppnat länken en gång i sin webbläsare. Efter det ligger det kvar där.
Det är ingen riktig säkerhetsspärr, eftersom koden är öppen. Det är bara dolt.

På Juju-sidan finns också tre fasta spel. Deras innehåll ligger i `quizzes/juju.js`, inte i ordfilen: *vilket svar passar?*, *vädret* och *Vad är klockan?* (klockan slumpar fram tider själv).

Böjningsspelen *bra – bättre – bäst*, *sortera: hur jämförs ordet?* och *oregelbundna verb* har sina ord i `quizzes/juju-bojning.js`. Där finns två listor:
- `COMP`: `grundform | komparativ | superlativ | engelska | mönster`. Mönstret är `are`, `re`, `oregel` eller `mer`, till exempel `smal | smalare | smalast | thin | are`.
- `VERBS`: `infinitiv | presens | preteritum | supinum | engelska`, till exempel `skina | skiner | sken | skinit | shine`.

Flera rätta former skiljs med `/`, till exempel `sa/sade`.

### Juju-läget
Kommer man in via länken **stannar man i Juju**. Tillbaka-knapparna leder till Juju-sidan och adressen fortsätter vara `…/#/juju`, också när man byter språk med 🌐 SV | EN.
Knappen **🏠 Till startsidan** längst upp till vänster tar en till hela Lärospel. Tillbaka till Juju kommer man via en liten, nästan genomskinlig 🌟 längst ner till höger på startsidan.

Fraser, siffror, månader och väder finns bara på svenska och engelska. De spelas därför alltid svenska ↔ engelska, åt det håll som är valt, oavsett vilken böjningsform som står i *Till*.

### Sparar eller sparar inte
- **Vanligt läge (💾 sparar):** ett ord räknas som "kan" när man har svarat rätt. Med *Träna bara ord jag inte kan* försvinner det sedan ur listan. Progressen sparas per spelare och webbläsare. Hon behöver inget konto. Det räcker att skriva ett namn under *Byt spelare*, annars spelar hon som *Gäst*.
- **🧪 Övningsläge:** kryssa i rutan på Juju-sidan. Då sparas ingenting, så orden kommer tillbaka hur många gånger som helst. Så länge läget är på syns en orange knapp i menyraden, *🧪 Övningsläge – sparar inget*. Klicka på den för att stänga av.

---

## Lägga till ord direkt på GitHub (ingen Claude behövs)

1. Öppna https://github.com/stefansahlinsimployercom/larospel/blob/main/quizzes/juju-ord.js
2. Klicka på pennan ✏️ (*Edit this file*) uppe till höger.
3. Skriv in en ny rad under rätt grupp, till exempel:
   ```
   en lampa, lampan, lampor, lamporna = lamp
   ```
4. Klicka på **Commit changes…** och sedan **Commit changes** igen.
5. Vänta en till två minuter. Ladda sedan om sidan med **Ctrl + F5**.

### Regler för en rad

```
en/ett ord, bestämd form, plural, bestämd plural = engelska
```

| Vad | Exempel |
|---|---|
| Börja alltid med **en** eller **ett** | `ett hus, huset, hus, husen = house` |
| Exakt **fyra former**, åtskilda med komma | `en bok, boken, böcker, böckerna = book` |
| Flera rätta svar skiljs med **snedstreck** | `en teve/en tv, teven/tv:n, …` · `= fridge/refrigerator` |
| Det **första** engelska ordet visas som fråga. Det måste vara unikt inom gruppen | `en tjej, … = girl (informal)/girl/gal` |
| Ny grupp: en rad som börjar med **#** | `# Sovrummet \| The bedroom \| 🛏️` |
| Grupp med **fraser eller ord utan böjning**: lägg till `\| fras` sist. Raderna skrivs då `svenska = engelska` och får innehålla komma | `# Fritid \| Free time \| ⚽ \| fras` och sedan `Jag gillar fotboll. = I like football.` |
| Kommentar eller tom rad hoppas över | `// gamla ord från vecka 3` |

**Tänk på:**
- Använd inget kommatecken inuti ett ord. Komma skiljer formerna åt.
- Har ordet ingen naturlig plural, skriv ändå den form som finns (till exempel `ett vatten, vattnet, vatten, vattnen`).
- En rad med fel format hoppas bara över. Resten av listan fungerar ändå. På datorn syns en varning i webbläsarens konsol (F12).
- En ny grupp blir automatiskt en egen kategori i Juju och en egen ordlista under Språk.

### Kontrollera innan du sparar (valfritt, på datorn)

Har du projektmappen på datorn kan du köra valideringen. Den varnar till exempel om samma engelska ord står två gånger i en grupp:

```powershell
node tools/validera.js
```
