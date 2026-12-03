// Spår: Skämtets anatomi – vilka principer gör skämtet roligt, och var vänder det?
// Skämten är antingen skrivna för spelet eller traditionella, anonyma folkskämt (fria att använda).
// parts = skämtet i delar, punch = delen där det vänder. Motor: tagger.js.
(window.TRACKS ||= []).push({
  id: 'skamt', name: 'Skämtets anatomi', icon: '😂', type: 'tagger', group: 'ovrigt', play: 'Ta isär skämtet',
  intro: 'Humor följer mönster. De flesta skämt bygger upp en förväntan och bryter den på ett oväntat men ändå logiskt sätt. Hitta vilka principer som används – och var i skämtet det vänder.',
  ask: 'Vilka principer används? (Markera alla som stämmer.)', where: 'Klicka på den del av skämtet där det vänder.',
  tags: {
    vandning: { n: 'Oväntad vändning', icon: '↪️', desc: 'en förväntan byggs upp och bryts' },
    dubbel: { n: 'Dubbel betydelse', icon: '🔀', desc: 'ett ord eller uttryck kan läsas på två sätt' },
    overdrift: { n: 'Överdrift', icon: '🎈', desc: 'något blåses upp till det orimliga' },
    missforstand: { n: 'Missförstånd', icon: '🤷', desc: 'någon tolkar något bokstavligt eller fel' },
    absurd: { n: 'Absurd logik', icon: '🌀', desc: 'man följer en logik ända in i det orimliga' },
    tre: { n: 'Regeln om tre', icon: '3️⃣', desc: 'två saker sätter ett mönster, den tredje bryter det' },
  },
  items: [
    { id: 'kyckling', e: '🐔', parts: ['Varför gick kycklingen över vägen?', ' För att komma till andra sidan.'], punch: 1, tags: ['vandning'],
      why: 'Ett "anti-skämt" (traditionellt): vi väntar oss en fyndig poäng, och vändningen är att svaret är helt banalt.' },
    { id: 'hund-nos', e: '🐕', parts: ['– Min hund har ingen nos.', ' – Hur luktar den då?', ' – Fruktansvärt!'], punch: 2, tags: ['dubbel', 'missforstand'],
      why: 'Traditionellt skämt: "lukta" kan betyda både känna lukt och ge ifrån sig lukt. Svaret väljer den andra betydelsen.' },
    { id: 'valp', e: '🛋️', parts: ['– Doktorn, jag tror att jag är en hund.', ' – Hur länge har du känt så?', ' – Sedan jag var valp.'], punch: 2, tags: ['absurd', 'vandning'],
      why: 'Traditionellt doktorsskämt: svaret följer sin egen logik fullt ut – och bekräftar därmed problemet.' },
    { id: 'antigravitation', e: '📕', parts: ['Jag läser en bok om antigravitation.', ' Den är omöjlig att lägga ifrån sig.'], punch: 1, tags: ['dubbel'],
      why: '"Omöjlig att lägga ifrån sig" betyder vanligen spännande – men här också bokstavligt, eftersom boken svävar.' },
    { id: 'kaffe', e: '☕', parts: ['För att må bra behöver jag tre saker:', ' sömn,', ' frisk luft', ' och en tredje kopp kaffe innan jag ens orkar tänka på de två första.'], punch: 3, tags: ['tre', 'vandning'],
      why: 'Regeln om tre: två förnuftiga saker sätter mönstret – den tredje bryter det och vänder på hela listan.' },
    { id: 'pingvin', e: '🐧', parts: ['Det var så kallt i morse', ' att pingvinerna knackade på och frågade om de fick låna en filt.'], punch: 1, tags: ['overdrift', 'absurd'],
      why: 'Överdrift: kylan blåses upp tills den blir absurd – pingviner som fryser.' },
    { id: 'telefon', e: '📞', parts: ['– Kan du ta upp telefonen?', ' – Javisst, sa han och lyfte den mot taket.'], punch: 1, tags: ['missforstand', 'dubbel'],
      why: '"Ta upp" betyder svara – men tolkas bokstavligt som att lyfta upp.' },
    { id: 'klocka', e: '⏰', parts: ['Min klocka gick fem minuter fel,', ' så jag ställde den fem minuter fel åt andra hållet.', ' Nu går den tio minuter fel – men åtminstone jämnt.'], punch: 2, tags: ['absurd'],
      why: 'Absurd logik: en "lösning" som följer sitt eget resonemang och gör allt värre – med stolthet.' },
    { id: 'semester', e: '🏖️', parts: ['Jag tog semester för att vila.', ' Nu behöver jag semester', ' från semestern.'], punch: 2, tags: ['vandning', 'overdrift'],
      why: 'Vändning: semestern skulle vara vilan – men blev det man behöver vila från.' },
  ],
});
