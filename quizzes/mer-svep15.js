// Påfyllning (svep 15, från spelarens förslag): 50 fler partikelverb, fler kända konstverk och engelska namn på konstverken.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);

  // Partikelverb: "ledtråd|facit: exempel" – samma format som i grammatik.js. Inga kommatecken i texten (komma skiljer korten åt).
  const g = TR('grammatik'), ps = g && g.sets.find(s => s.id === 'sv-partikel');
  const PV = {
    igen: 'slå ___ (stänga hårt)|slå igen: Hon slog igen dörren., lägga ___ (stänga ett företag)|lägga igen: Affären lade igen i våras., frysa ___ (bli täckt av is)|frysa igen: Sjön frös igen i natt., växa ___ (bli övervuxen)|växa igen: Stigen har vuxit igen., sy ___ (laga ett hål)|sy igen: Läkaren sydde igen såret., spika ___ (stänga med spik)|spika igen: De spikade igen fönstret., dra ___ (stänga genom att dra)|dra igen: Dra igen gardinerna!, skruva ___ (stänga ett lock)|skruva igen: Skruva igen burken.',
    om: 'byta ___ (byta kläder)|byta om: Jag ska bara byta om., köra ___ (passera en bil)|köra om: Kör inte om i kurvan!, gå ___ (gå en klass en gång till)|gå om: Han fick gå om nian., läsa ___ (läsa en gång till)|läsa om: Jag läste om boken i somras., bygga ___ (ändra ett hus)|bygga om: De bygger om köket., måla ___ (ge ny färg)|måla om: Vi målar om huset., starta ___ (stänga av och starta igen)|starta om: Starta om datorn!, skriva ___ (göra en ny version av en text)|skriva om: Skriv om meningen.',
    upp: 'slå ___ (leta i en ordbok)|slå upp: Slå upp ordet!, växa ___ (bli vuxen)|växa upp: Jag växte upp i Umeå., stiga ___ (gå upp ur sängen)|stiga upp: Jag steg upp klockan sex., äta ___ (äta allt)|äta upp: Ät upp maten!, dyka ___ (komma oväntat)|dyka upp: Han dök upp sent., se ___ (akta sig)|se upp: Se upp för bilen!, ställa ___ (hjälpa till)|ställa upp: Tack för att du ställde upp!, göra ___ (komma överens om något)|göra upp: De gjorde upp om priset., packa ___ (ta ur väskan)|packa upp: Vi packar upp i morgon., hälla ___ (fylla ett glas)|hälla upp: Får jag hälla upp lite saft?',
    med: 'ta ___ (låta något följa med)|ta med: Ta med en tröja!, ha ___ sig (bära med sig)|ha med sig: Har du med dig nycklarna?, gå ___ (bli medlem)|gå med: Jag har gått med i klubben., räkna ___ (förvänta sig)|räkna med: Räkna inte med mig i kväll., komma ___ (ge ett förslag)|komma med: Hon kom med en bra idé., hinna ___ (klara i tid)|hinna med: Jag hann inte med bussen., skicka ___ (låta någon få med sig)|skicka med: Mamma skickade med matsäck., spela ___ (låtsas vara med på något)|spela med: Spela med så märker hon inget!',
    ut: 'bjuda ___ (fråga om en dejt)|bjuda ut: Han bjöd ut henne på middag., sova ___ (sova så länge man behöver)|sova ut: På lördag ska jag sova ut., dela ___ (ge till många)|dela ut: Läraren delade ut proven., hyra ___ (låta någon annan hyra)|hyra ut: De hyr ut sin stuga., låna ___ (låta någon låna)|låna ut: Kan du låna ut din cykel?, skriva ___ (skicka till skrivaren)|skriva ut: Jag skriver ut biljetten., flytta ___ (lämna föräldrahemmet)|flytta ut: Hon flyttade ut när hon var tjugo., peka ___ (visa vem det är)|peka ut: Vittnet pekade ut tjuven.',
    av: 'kliva ___ (lämna bussen)|kliva av: Vi kliver av vid nästa hållplats., torka ___ (göra ren med en trasa)|torka av: Torka av bordet!, skriva ___ (kopiera någon annans text)|skriva av: Det är fusk att skriva av., skära ___ (dela med kniv)|skära av: Skär av en bit bröd., blåsa ___ (avsluta en match)|blåsa av: Domaren blåste av matchen., ställa ___ (sluta köra en bil en tid)|ställa av: Vi ställer av bilen i vinter., lägga ___ (sluta med något)|lägga av: Lägg av nu!, koppla ___ (vila)|koppla av: På semestern kopplar jag av.',
  };
  if (ps) {
    const have = new Set(ps.items.map(it => it.n));
    for (const [b, txt] of Object.entries(PV)) txt.split(',').map(w => w.trim()).filter(Boolean).forEach(w => {
      const [base, more] = w.split('|').map(x => x.trim());
      if (!have.has(base)) ps.items.push({ n: base, e: '', b, why: `${base} – ${more}` });
    });
  }

  // Konstverk: fler i "Berömda konstverk" + engelska namn som visas när sidan är på engelska.
  const p = TR('bilder');
  const konst = p && p.sets.find(s => s.id === 'konst');
  if (konst) konst.items.push(...[
    ['Caféterrassen om natten (van Gogh)', 'en:Café_Terrace_at_Night', 'Café Terrace at Night (van Gogh)'],
    ['Självporträtt med förbundet öra (van Gogh)', 'en:Self-Portrait_with_Bandaged_Ear', 'Self-Portrait with Bandaged Ear (van Gogh)'],
    ['Vetefält med kråkor (van Gogh)', 'en:Wheatfield_with_Crows', 'Wheatfield with Crows (van Gogh)'],
    ['Dans på Moulin de la Galette (Renoir)', 'en:Bal_du_moulin_de_la_Galette', 'Dance at Le Moulin de la Galette (Renoir)'],
    ['Näckrosor (Monet)', 'en:Water_Lilies_(Monet_series)', 'Water Lilies (Monet)'],
    ['Makarna Arnolfini (van Eyck)', 'en:Arnolfini_Portrait', 'The Arnolfini Portrait (van Eyck)'],
    ['Skolan i Aten (Rafael)', 'en:The_School_of_Athens', 'The School of Athens (Raphael)'],
    ['Sixtinska madonnan (Rafael)', 'en:Sistine_Madonna', 'The Sistine Madonna (Raphael)'],
    ['Medusas flotte (Géricault)', 'en:The_Raft_of_the_Medusa', 'The Raft of the Medusa (Géricault)'],
    ['Den tredje maj 1808 (Goya)', 'en:The_Third_of_May_1808', 'The Third of May 1808 (Goya)'],
    ['Det tappra skeppet Temeraire (Turner)', 'en:The_Fighting_Temeraire', 'The Fighting Temeraire (Turner)'],
    ['Whistlers mor (Whistler)', "en:Whistler's_Mother", "Whistler's Mother (Whistler)"],
    ['Axplockerskorna (Millet)', 'en:The_Gleaners', 'The Gleaners (Millet)'],
    ['En bar på Folies-Bergère (Manet)', 'en:A_Bar_at_the_Folies-Bergère', 'A Bar at the Folies-Bergère (Manet)'],
    ['Gungan (Fragonard)', 'en:The_Swing_(Fragonard)', 'The Swing (Fragonard)'],
    ['Ambassadörerna (Holbein)', 'en:The_Ambassadors_(Holbein)', 'The Ambassadors (Holbein)'],
    ['Babels torn (Bruegel)', 'en:The_Tower_of_Babel_(Bruegel)', 'The Tower of Babel (Bruegel)'],
    ['Primavera (Botticelli)', 'en:Primavera_(Botticelli)', 'Primavera (Botticelli)'],
    ['Kortspelarna (Cézanne)', 'en:The_Card_Players', 'The Card Players (Cézanne)'],
    ['Damen med hermelinen (Leonardo)', 'en:Lady_with_an_Ermine', 'Lady with an Ermine (Leonardo)'],
    ['Den sårade ängeln (Simberg)', 'en:The_Wounded_Angel', 'The Wounded Angel (Simberg)'],
    ['Brudfärden i Hardanger (Tidemand och Gude)', 'en:Bridal_Procession_on_the_Hardangerfjord', 'Bridal Procession on the Hardangerfjord (Tidemand and Gude)'],
  ].map(([n, w, en]) => ({ n, w, en })));

  // Engelska namn på de konstverk som redan fanns (svenska titlar och översatta namn)
  const EN_ART = {
    'Mona Lisa': 'Mona Lisa (Leonardo)', 'Stjärnenatten (van Gogh)': 'The Starry Night (van Gogh)', 'Skriet (Munch)': 'The Scream (Munch)',
    'Flickan med pärlörhänget': 'Girl with a Pearl Earring (Vermeer)', 'Venus födelse': 'The Birth of Venus (Botticelli)',
    'Nattvakten (Rembrandt)': 'The Night Watch (Rembrandt)', 'Den stora vågen vid Kanagawa': 'The Great Wave off Kanagawa (Hokusai)',
    'Nattvarden (Leonardo)': 'The Last Supper (Leonardo)', 'Midvinterblot (Carl Larsson)': 'Midwinter Sacrifice (Carl Larsson)',
    'Kyssen (Klimt)': 'The Kiss (Klimt)', 'Adams skapelse (Michelangelo)': 'The Creation of Adam (Michelangelo)',
    'Friheten leder folket (Delacroix)': 'Liberty Leading the People (Delacroix)', 'Las Meninas (Velázquez)': 'Las Meninas (Velázquez)',
    'Lustarnas trädgård (Bosch)': 'The Garden of Earthly Delights (Bosch)', 'Solrosor (van Gogh)': 'Sunflowers (van Gogh)',
    'Vandraren över dimhavet (Friedrich)': 'Wanderer above the Sea of Fog (Friedrich)', 'Höskrindan (Constable)': 'The Hay Wain (Constable)',
    'Intryck, soluppgång (Monet)': 'Impression, Sunrise (Monet)', 'En söndagseftermiddag på ön La Grande Jatte (Seurat)': 'A Sunday Afternoon on the Island of La Grande Jatte (Seurat)',
    'Näcken (Ernst Josephson)': 'The Water Sprite (Ernst Josephson)', 'Midsommardans (Zorn)': 'Midsummer Dance (Zorn)',
    'Jägarna i snön (Bruegel)': 'The Hunters in the Snow (Bruegel)', 'Den unga mjölkpigan (Vermeer)': 'The Milkmaid (Vermeer)',
  };
  // Där Wikipedia bara ger latinska namn: vanliga engelska namn
  Object.assign(EN_ART, {
    'Björk': 'Silver birch', 'Ek': 'Oak', 'Gran': 'Norway spruce', 'Tall': 'Scots pine', 'Lönn': 'Norway maple', 'Asp': 'Aspen',
    'Rönn': 'Rowan', 'Lind': 'Linden', 'Al': 'Alder', 'Sälg': 'Goat willow',
    'Kantarell': 'Chanterelle', 'Karljohansvamp': 'Porcini', 'Röd flugsvamp': 'Fly agaric', 'Vit flugsvamp': 'Destroying angel',
    'Trattkantarell': 'Winter chanterelle', 'Stolt fjällskivling': 'Parasol mushroom', 'Toppmurkla': 'Black morel', 'Svavelticka': 'Chicken of the woods',
    'Sjuprickig nyckelpiga': 'Seven-spot ladybird', 'Citronfjäril': 'Brimstone butterfly', 'Påfågelöga': 'Peacock butterfly', 'Trollslända': 'Dragonfly',
    'Geting': 'Wasp', 'Tordyvel': 'Dor beetle', 'Gräshoppa': 'Bush cricket', 'Ekoxe': 'Stag beetle', 'Älg': 'Moose', 'Nyckelharpa': 'Nyckelharpa (keyed fiddle)',
  });
  if (p) p.sets.forEach(s => s.items.forEach(it => { if (!it.en && EN_ART[it.n]) it.en = EN_ART[it.n]; }));
})();
