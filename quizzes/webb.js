// Spår: Webbutveckling – förstå innan du kodar. Prototyp med sorteringsmotorn: vem gör vad när du öppnar en sida,
// och vad betyder felkoderna? Nästa steg (att göra-listan): kedja "vad händer när du skriver en adress", felsökningsfall, arkitektur.
(window.TRACKS ||= []).push({
  id: 'webb', name: 'Webbutveckling', icon: '🌐', type: 'sort',
  sets: [
    { id: 'delar', name: 'Vem gör vad?', icon: '🧩', speed: 0.45,
      desc: 'När du öppnar en webbsida samarbetar flera delar. Webbläsaren visar sidan, DNS hittar rätt server, servern räknar och bestämmer, databasen minns, och ett CDN levererar filer snabbt från en plats nära dig. Sortera uppgiften till rätt del.',
      baskets: [
        { id: 'browser', name: 'Webbläsaren', icon: '🖥️' }, { id: 'dns', name: 'DNS', icon: '📖' }, { id: 'server', name: 'Servern', icon: '⚙️' },
        { id: 'db', name: 'Databasen', icon: '🗄️' }, { id: 'cdn', name: 'CDN / cache', icon: '⚡' },
      ],
      items: [
        { n: 'Ritar upp text, knappar och färger', e: '🎨', b: 'browser', why: 'Webbläsaren tolkar HTML och CSS och ritar sidan.' },
        { n: 'Kör JavaScript när du klickar', e: '🖱️', b: 'browser', why: 'JavaScript körs i webbläsaren – därför fungerar knappar utan att sidan laddas om.' },
        { n: 'Sparar inställningar lokalt på din dator', e: '💾', b: 'browser', why: 'Webbläsaren har egen lagring – precis så sparar Lärospel din progress.' },
        { n: 'Översätter larospel.se till en IP-adress', e: '🔢', b: 'dns', why: 'DNS är internets telefonkatalog: namn → adress.' },
        { n: 'Kontrollerar att ditt lösenord stämmer', e: '🔑', b: 'server', why: 'Säkerhet måste avgöras på servern – det som sker i webbläsaren kan manipuleras.' },
        { n: 'Räknar ut vad varukorgen kostar med moms', e: '🧮', b: 'server', why: 'Viktiga beräkningar görs på servern, där kunden inte kan ändra dem.' },
        { n: 'Minns alla beställningar från förra året', e: '📦', b: 'db', why: 'Databasen lagrar data som ska finnas kvar och kunna sökas.' },
        { n: 'Hittar alla kunder i Göteborg på ett ögonblick', e: '🔍', b: 'db', why: 'Databaser är byggda för snabba sökningar i stora mängder data.' },
        { n: 'Skickar bilder från en server nära dig', e: '🌍', b: 'cdn', why: 'Ett CDN har kopior av filerna på många platser – kortare väg, snabbare sida.' },
        { n: 'Gör att sidan laddas blixtsnabbt andra gången', e: '🚀', b: 'cdn', why: 'Cache: sparade kopior återanvänds i stället för att hämtas igen.' },
      ] },
    { id: 'koder', name: 'Vad betyder felkoden?', icon: '🚨', speed: 0.45,
      desc: 'Servern svarar alltid med en statuskod. 2xx = gick bra, 3xx = finns någon annanstans, 4xx = fel i frågan (ditt fel), 5xx = fel på servern (deras fel).',
      baskets: [
        { id: '200', name: '200 OK', icon: '✅' }, { id: '301', name: '301 Flyttad', icon: '➡️' }, { id: '403', name: '403 Förbjuden', icon: '⛔' },
        { id: '404', name: '404 Hittas inte', icon: '❓' }, { id: '500', name: '500 Serverfel', icon: '💥' }, { id: '503', name: '503 Ej tillgänglig', icon: '🚧' },
      ],
      items: [
        { n: 'Sidan laddades som den skulle', e: '🙂', b: '200', why: '200 OK – allt gick bra.' },
        { n: 'Du skrev fel i adressen', e: '⌨️', b: '404', why: '404 – det du frågade efter finns inte.' },
        { n: 'Länken pekar på en artikel som tagits bort', e: '🗑️', b: '404', why: '404 – sidan finns inte längre.' },
        { n: 'Webbplatsen har bytt adress för gott', e: '🚚', b: '301', why: '301 – permanent flyttad; webbläsaren skickas vidare till nya adressen.' },
        { n: 'Du försöker öppna en adminsida utan behörighet', e: '🔐', b: '403', why: '403 – servern förstår frågan men vägrar.' },
        { n: 'En bugg i serverns kod kraschar sidan', e: '🐛', b: '500', why: '500 – något gick fel på servern, inte hos dig.' },
        { n: 'Sajten har underhåll eller är överbelastad', e: '🛠️', b: '503', why: '503 – servern finns men kan inte svara just nu. Försök igen senare.' },
      ] },
  ],
});
