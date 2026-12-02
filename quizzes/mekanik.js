// Spår: Mekanik – vilka enkla maskiner finns i vardagens saker? Nästan allt mekaniskt är byggt av sex grundprinciper.
// Motor: tagger.js (välj alla som stämmer).
(window.TRACKS ||= []).push({
  id: 'mekanik', name: 'Mekanik', icon: '⚙️', type: 'tagger', play: 'Vilka principer finns här?',
  intro: 'Nästan alla mekaniska saker – från saxar till byggkranar – är byggda av sex enkla maskiner. De byter en lång väg mot mindre kraft, eller tvärtom. Hitta vilka som finns i varje sak.',
  ask: 'Vilka enkla maskiner används? (Markera alla som stämmer.)',
  tags: {
    havstang: { n: 'Hävstång', icon: '🔩', desc: 'en stång som vrids kring en stödpunkt – lång arm, liten kraft' },
    hjul: { n: 'Hjul och axel', icon: '☸️', desc: 'ett stort hjul på en tunn axel – liten kraft på hjulet ger stor kraft på axeln' },
    block: { n: 'Block och talja', icon: '🪢', desc: 'rep över trissor – byter riktning på kraften eller delar upp lasten' },
    lutande: { n: 'Lutande plan', icon: '📐', desc: 'en ramp – längre väg men mindre kraft uppåt' },
    kil: { n: 'Kil', icon: '🔺', desc: 'två lutande plan i spets – trycker isär eller klyver' },
    skruv: { n: 'Skruv', icon: '🌀', desc: 'ett lutande plan lindat runt en axel' },
  },
  items: [
    { id: 'sax', n: 'Sax', e: '✂️', tags: ['havstang', 'kil'], why: 'Två hävstänger med stödpunkt i skruven på mitten – och eggarna är kilar som klyver.' },
    { id: 'notknappare', n: 'Nötknäppare', e: '🌰', tags: ['havstang'], why: 'En hävstång: nöten ligger nära stödpunkten, du trycker långt ut – liten kraft blir stor.' },
    { id: 'kofot', n: 'Kofot', e: '🔧', tags: ['havstang', 'kil'], why: 'Ett skolboksexempel på hävstång – och den platta spetsen är en kil som tränger in i springan.' },
    { id: 'yxa', n: 'Yxa', e: '🪓', tags: ['kil', 'havstang'], why: 'Bladet är en kil som klyver veden. Det långa skaftet fungerar som hävstång och ger fart.' },
    { id: 'kniv', n: 'Kniv', e: '🔪', tags: ['kil'], why: 'Eggen är en kil – smal spets, stor kraft på liten yta.' },
    { id: 'korkskruv', n: 'Vingkorkskruv', e: '🍷', tags: ['skruv', 'havstang', 'hjul'], why: 'Spiralen är en skruv, vingarna är hävstänger och kuggen i mitten är ett litet hjul på en axel.' },
    { id: 'cykel', n: 'Cykel', e: '🚲', tags: ['hjul', 'havstang'], why: 'Hjul och axlar överallt – och pedalvevarna och bromshandtagen är hävstänger.' },
    { id: 'flaggstang', n: 'Flaggstång', e: '🏳️', tags: ['block'], why: 'Linan går över en trissa högst upp: du drar ner, flaggan går upp.' },
    { id: 'kran', n: 'Byggkran', e: '🏗️', tags: ['block', 'hjul'], why: 'Vajern går genom block och taljor som delar upp lasten, och vinschen är hjul och axel.' },
    { id: 'ramp', n: 'Rullstolsramp', e: '♿', tags: ['lutande'], why: 'Ett lutande plan: längre väg, men mycket mindre kraft än att lyfta rakt upp.' },
    { id: 'serpentin', n: 'Serpentinväg upp för ett berg', e: '⛰️', tags: ['lutande'], why: 'Vägen slingrar sig för att bli ett lagom brant lutande plan.' },
    { id: 'skottkarra', n: 'Skottkärra', e: '🛒', tags: ['havstang', 'hjul'], why: 'En hävstång med hjulet som stödpunkt – plus hjul och axel som rullar.' },
    { id: 'domkraft', n: 'Skruvdomkraft', e: '🚗', tags: ['skruv', 'havstang'], why: 'En skruv lyfter bilen en liten bit per varv, och veven är en hävstång.' },
    { id: 'dragkedja', n: 'Dragkedja', e: '🧥', tags: ['kil'], why: 'Inne i löparen sitter kilar som trycker ihop – eller isär – kuggarna.' },
    { id: 'brunn', n: 'Brunnsvev', e: '🪣', tags: ['hjul'], why: 'Veven är ett stort "hjul" och axeln där repet lindas är liten – lätt att veva upp tung hink.' },
    { id: 'skruvlock', n: 'Skruvlock på en burk', e: '🫙', tags: ['skruv'], why: 'Gängorna är en skruv: att vrida är som att gå uppför ett lutande plan runt burken.' },
  ],
});
