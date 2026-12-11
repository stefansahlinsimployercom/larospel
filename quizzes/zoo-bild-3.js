// Världens fåglar i 'Känn igen bilden' (djur): papegojor, flygoförmögna, rovfåglar, vattenfåglar m.fl. Bilder via Wikipedia/Commons (se picquiz.js).
(() => {
  const p = (window.TRACKS || []).find(t => t.id === 'zoobilder');
  if (!p) return;
  const have = new Set(); (window.TRACKS || []).filter(t => t.id === 'bilder' || t.id === 'zoobilder').forEach(t => t.sets.forEach(s => s.items.forEach(i => have.add(i.w))));
  const mk = (id, name, icon, items) => {
    if (p.sets.some(s => s.id === id)) return;
    items = items.filter(i => !have.has(i.w));
    items.forEach(i => have.add(i.w));
    p.sets.push({ id, name, icon, items });
  };
  mk('zb-varld-papegojor-tropiska', 'Papegojor, tukaner, kolibrier och paradisfåglar', '🦜', [
    { n: 'Gulkamskakadua', w: 'en:Sulphur-crested_cockatoo', info: 'Vit med gul tofs som reses vid oro; Australien och Nya Guinea.' },
    { n: 'Hyacintara', w: 'en:Hyacinth_macaw', info: 'Världens största papegoja, koboltblå med gul ögonring; Brasilien och Bolivia.' },
    { n: 'Påfågel', w: 'en:Indian_peafowl', info: 'Hanen har en enorm prydlig släpa med ögonfläckar och blå hals; Indien och Sri Lanka.' },
    { n: 'Bikolibri', w: 'en:Bee_hummingbird', info: 'Världens minsta fågel, ca 6 cm; Kuba.' },
    { n: 'Skrattkokaburra', w: 'en:Laughing_kookaburra', info: 'Känd för sitt skrattliknande läte; östra Australien.' },
  ]);
  mk('zb-varld-flygoformaga', 'Flygoförmögna fåglar', '🐧', [
    { n: 'Kejsarpingvin', w: 'en:Emperor_penguin', info: 'Världens största pingvin; ruvar under antarktisk vinter.' },
    { n: 'Emu', w: 'en:Emu', info: 'Näst störst, brun med lång hals; Australien.' },
    { n: 'Hjälmkasuar', w: 'en:Southern_cassowary', info: 'Blå hals, stor hjälm och dolkliknande klor; Nya Guinea och Australien.' },
    { n: 'Struts', w: 'en:Common_ostrich', info: 'Världens största fågel och snabbaste landlevande fågel; Afrika.' },
  ]);
  mk('zb-varld-rov-stora', 'Rovfåglar världen över', '🦅', [
    { n: 'Kungsgam', w: 'en:King_vulture', info: 'Färgglatt huvud och vit kropp; Latinamerikas skogar.' },
    { n: 'Kalifornisk kondor', w: 'en:California_condor', info: 'Nordamerikas största landfågel, nästan utrotad; Kalifornien.' },
    { n: 'Vithövdad havsörn', w: 'en:Bald_eagle', info: 'Vitt huvud och vit stjärt; USA:s nationalsymbol.' },
    { n: 'Filippinsk apörn', w: 'en:Philippine_eagle', info: 'Skuggig krage av fjädrar; Filippinerna.' },
    { n: 'Afrikansk fiskörn', w: 'en:African_fish_eagle', info: 'Vitt huvud och brun kropp, känt skri; Afrika söder om Sahara.' },
    { n: 'Stellers havsörn', w: 'en:Steller\'s_sea_eagle', info: 'Tung orange näbb, vit axel; Ostasien.' },
    { n: 'Rödstjärtad vråk', w: 'en:Red-tailed_hawk', info: 'Rödaktig stjärt; Nordamerikas vanligaste vråk.' },
    { n: 'Kalkongam', w: 'en:Turkey_vulture', info: 'Rött huvud som en kalkon; Amerika.' },
    { n: 'Pilgrimsfalk', w: 'en:Peregrine_falcon', info: 'Världens snabbaste fågel i störtdykning.' },
    { n: 'Lammgam', w: 'en:Bearded_vulture', info: 'Skägg under näbben, äter ben; bergstrakter.' },
    { n: 'Karakara', w: 'en:Crested_caracara', info: 'Rovfågel som ofta går på marken; Sydamerika.' },
    { n: 'Fiskgjuse', w: 'en:Osprey', info: 'Dyker efter fisk; nästan över hela världen.' },
  ]);
  mk('zb-varld-vatten', 'Vattenfåglar världen över', '🦩', [
    { n: 'Större flamingo', w: 'en:Greater_flamingo', info: 'Rosa med lång hals och böjd näbb; sötsaltvatten, Afrika, Asien och Europa.' },
    { n: 'Chileflamingo', w: 'en:Chilean_flamingo', info: 'Rosa med grå ben och knän; Sydamerika.' },
    { n: 'Kronkran', w: 'en:Grey_crowned_crane', info: 'Gyllene fjäderkrona; Östafrika.' },
    { n: 'Helig ibis', w: 'en:African_sacred_ibis', info: 'Vit med kalt svart huvud; heligt i det antika Egypten.' },
    { n: 'Scharlakansröd ibis', w: 'en:Scarlet_ibis', info: 'Klarröd med böjd näbb; Sydamerika.' },
    { n: 'Vit stork', w: 'en:White_stork', info: 'Vit med svarta vingpennor och röd näbb; Europa och Afrika.' },
    { n: 'Storskarv', w: 'en:Great_cormorant', info: 'Svart dykande fågel; världsvid.' },
    { n: 'Trumpetarsvan', w: 'en:Trumpeter_swan', info: 'Nordamerikas största sjöfågel.' },
    { n: 'Svart svan', w: 'en:Black_swan', info: 'Svart med röd näbb; Australien.' },
    { n: 'Lunnefågel', w: 'en:Atlantic_puffin', info: 'Färgglad näbb under häckning; Nordatlanten.' },
    { n: 'Anhinga', w: 'en:Anhinga', info: 'Lång ormliknande hals; Amerikas sumpmarker.' },
  ]);
  mk('zb-varld-ovriga', 'Övriga fåglar världen över', '🪶', [
    { n: 'Guldfasan', w: 'en:Golden_pheasant', info: 'Guldgul tofs och röd kropp; Kina.' },
    { n: 'Lyrfågel', w: 'en:Superb_lyrebird', info: 'Hanen har lyrformad svans och imiterar ljud; Australien.' },
    { n: 'Zebrafink', w: 'en:Zebra_finch', info: 'Liten fink med zebraränder; Australien.' },
    { n: 'Rödkardinal', w: 'en:Northern_cardinal', info: 'Klarröd med tofs; Nordamerika.' },
    { n: 'Vägspringare', w: 'en:Greater_roadrunner', info: 'Snabb marklevande gök; sydvästra USA.' },
  ]);
  mk('zb-varld-utdoda-unika', 'Utdöda och unika fåglar', '🦤', [
    { n: 'Dront', w: 'en:Dodo', info: 'Flygoförmögen fågel från Mauritius; utdöd på 1600-talet.' },
    { n: 'Hoatzin', w: 'en:Hoatzin', info: 'Doftar illa, ungarna har klor på vingarna; Amazonas.' },
    { n: 'Ägretthäger', w: 'en:Great_egret', info: 'Vit häger med eleganta pråliga rygg-fjädrar.' },
    { n: 'Jättealk', w: 'en:Great_auk', info: 'Utrotad nordisk flygoförmögen fågel.' },
    { n: 'Bågnäbbad ibis', w: 'en:Northern_bald_ibis', info: 'Skalligt huvud, hotad; Marocko.' },
  ]);
})();
