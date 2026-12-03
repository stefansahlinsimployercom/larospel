// Spår: Celler och växter – prototyp med sorteringsmotorn. Länkas från Biologi.
(window.TRACKS ||= []).push({
  id: 'celler', name: 'Celler och växter', icon: '🌱', type: 'sort',
  sets: [
    { id: 'cell', name: 'Växtcell, djurcell eller båda?', icon: '🔬', speed: 0.45,
      desc: 'Allt levande är byggt av celler. Växt- och djurceller har mycket gemensamt – men växtcellen har några delar som djurcellen saknar. Vilka delar finns var?',
      baskets: [{ id: 'vaxt', name: 'Bara växtcell', icon: '🌿' }, { id: 'djur', name: 'Bara djurcell', icon: '🐾' }, { id: 'bada', name: 'Båda', icon: '🤝' }],
      items: [
        { n: 'Cellvägg', e: '🧱', b: 'vaxt', why: 'En stel vägg av cellulosa – därför kan växter stå upp utan skelett.' },
        { n: 'Kloroplaster', e: '🍃', b: 'vaxt', why: 'Här sker fotosyntesen – de gör växten grön.' },
        { n: 'Stor vakuol med cellsaft', e: '💧', b: 'vaxt', why: 'Håller trycket i cellen – när den töms vissnar växten.' },
        { n: 'Centrioler', e: '✳️', b: 'djur', why: 'Hjälper djurceller att dela sig; de flesta växtceller klarar sig utan.' },
        { n: 'Cellkärna', e: '🧬', b: 'bada', why: 'Både växter och djur har DNA:t i en cellkärna.' },
        { n: 'Cellmembran', e: '🫧', b: 'bada', why: 'Alla celler har ett membran – växtcellen har det innanför cellväggen.' },
        { n: 'Mitokondrier', e: '⚡', b: 'bada', why: 'Överraskande för många: växter har också mitokondrier – de behöver energi även när det är mörkt.' },
        { n: 'Ribosomer', e: '🏭', b: 'bada', why: 'Tillverkar proteiner i alla celler – även i bakterier.' },
      ] },
    { id: 'vaxt', name: 'Vad gör växtens delar?', icon: '🌻', speed: 0.45,
      desc: 'Rötter, stam, blad och blomma har var sitt jobb. Sortera uppgiften till rätt del.',
      baskets: [{ id: 'rot', name: 'Rot', icon: '🥕' }, { id: 'stam', name: 'Stam', icon: '🪵' }, { id: 'blad', name: 'Blad', icon: '🍃' }, { id: 'blomma', name: 'Blomma', icon: '🌸' }],
      items: [
        { n: 'Tar upp vatten och näring ur jorden', e: '💧', b: 'rot', why: 'Rothåren ger en enorm yta mot jorden.' },
        { n: 'Håller fast växten i marken', e: '⚓', b: 'rot', why: 'Rötterna förankrar växten mot vind och regn.' },
        { n: 'Lagrar näring – som moroten', e: '🥕', b: 'rot', why: 'Moroten är en rot fylld med näring för nästa år.' },
        { n: 'Leder vatten upp och socker ner', e: '🚰', b: 'stam', why: 'Stammen har ledningsrör åt båda hållen.' },
        { n: 'Lyfter bladen mot ljuset', e: '☀️', b: 'stam', why: 'Högre upp = mer ljus, mindre skugga från grannarna.' },
        { n: 'Gör socker av ljus, vatten och koldioxid', e: '🍬', b: 'blad', why: 'Fotosyntesen sker främst i bladen.' },
        { n: 'Släpper ut syre och vattenånga genom små öppningar', e: '🌬️', b: 'blad', why: 'Klyvöppningarna på bladens undersida.' },
        { n: 'Lockar till sig bin och fjärilar', e: '🐝', b: 'blomma', why: 'Färger, doft och nektar lockar pollinerare.' },
        { n: 'Blir till frukt och frön', e: '🍎', b: 'blomma', why: 'Efter pollineringen blir blomman frukt med frön.' },
      ] },
  ],
});
