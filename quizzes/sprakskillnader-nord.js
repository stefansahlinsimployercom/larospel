// Språken emellan: nordiska grannspråk (sort). Lägger två set i spåret 'sprakskillnader'.
(() => {
  const T = window.TRACKS;
  const tr = T.find(t => t.id === 'sprakskillnader'); if (!tr) return;
  const mk = (rows) => rows.map(r => ({ n: r[0], e: r[1], b: r[2], why: r[3] }));
  const B = (arr) => arr.map(a => ({ id: a[0], name: a[1], icon: a[2] }));

  const SDN = B([['sv', 'Svenska', '🟦'], ['da', 'Danska', '🟥'], ['nb', 'Norska', '🟧']]);
  const FV = B([['lugn', 'Lugn', '🧘'], ['kul', 'Kul', '😄'], ['snall', 'Snäll', '💛'], ['duktig', 'Duktig', '💪'], ['konstig', 'Konstig', '🤔']]);

  tr.sets.push(
    { id: 'sk-sv-da-nb', name: 'Svenska, danska eller norska?', icon: '🧭', speed: 0.45,
      desc: 'Orden betyder ungefär samma sak men har egna former. Vilket språk hör ordet till?',
      baskets: SDN,
      items: mk([
        ['pojke', '👦', 'sv', 'Svenska för pojke; danska säger dreng och norska gutt.'],
        ['dreng', '👦', 'da', 'Danska för pojke; svenska säger pojke och norska gutt.'],
        ['gutt', '👦', 'nb', 'Norska för pojke; svenska säger pojke och danska dreng.'],
        ['flicka', '👧', 'sv', 'Svenska för flicka; danska säger pige och norska jente.'],
        ['pige', '👧', 'da', 'Danska för flicka; svenska säger flicka och norska jente.'],
        ['jente', '👧', 'nb', 'Norska för flicka; svenska säger flicka och danska pige.'],
        ['sjov', '🎈', 'da', 'Danska för kul eller skoj; norska säger moro eller gøy.'],
        ['moro', '🎈', 'nb', 'Norska för kul eller skoj; danska säger sjov.'],
        ['gøy', '🎈', 'nb', 'Norska för kul; danska säger sjovt och svenska roligt.'],
        ['kylskåp', '🧊', 'sv', 'Svenska för kylskåp; danska säger køleskab och norska kjøleskap.'],
        ['køleskab', '🧊', 'da', 'Danska för kylskåp; norska säger kjøleskap.'],
        ['kjøleskap', '🧊', 'nb', 'Norska för kylskåp; danska säger køleskab.'],
        ['sopor', '🗑️', 'sv', 'Svenska för sopor; danska säger affald eller skrald och norska søppel.'],
        ['skrald', '🗑️', 'da', 'Danska för sopor (även affald); norska säger søppel.'],
        ['søppel', '🗑️', 'nb', 'Norska för sopor; danska säger skrald eller affald.'],
        ['lägenhet', '🏢', 'sv', 'Svenska för lägenhet; danska säger lejlighed och norska leilighet.'],
        ['lejlighed', '🏢', 'da', 'Danska för lägenhet; norska säger leilighet.'],
        ['leilighet', '🏢', 'nb', 'Norska för lägenhet; danska säger lejlighed.'],
        ['plånbok', '👛', 'sv', 'Svenska för plånbok; danska säger pung eller tegnebog och norska lommebok.'],
        ['pung', '👛', 'da', 'Danska för plånbok (även tegnebog); norska säger lommebok.'],
        ['lommebok', '👛', 'nb', 'Norska för plånbok; danska säger pung eller tegnebog.'],
        ['förskola', '🧸', 'sv', 'Svenska för förskola (även dagis); danska säger børnehave och norska barnehage.'],
        ['børnehave', '🧸', 'da', 'Danska för förskola; norska säger barnehage.'],
        ['barnehage', '🧸', 'nb', 'Norska för förskola; danska säger børnehave.'],
        ['tandläkare', '🦷', 'sv', 'Svenska för tandläkare; danska säger tandlæge och norska tannlege.'],
        ['tandlæge', '🦷', 'da', 'Danska för tandläkare; norska säger tannlege.'],
        ['tannlege', '🦷', 'nb', 'Norska för tandläkare; danska säger tandlæge.'],
        ['räkor', '🦐', 'sv', 'Svenska för räkor; danska säger rejer och norska reker.'],
        ['rejer', '🦐', 'da', 'Danska för räkor; norska säger reker.'],
        ['reker', '🦐', 'nb', 'Norska för räkor; danska säger rejer.'],
        ['grädde', '🥛', 'sv', 'Svenska för grädde; danska säger fløde och norska fløte.'],
        ['fløde', '🥛', 'da', 'Danska för grädde; norska säger fløte.'],
        ['fløte', '🥛', 'nb', 'Norska för grädde; danska säger fløde.'],
        ['sygehus', '🏥', 'da', 'Danska för sjukhus (även hospital); norska säger sykehus.'],
        ['sykehus', '🏥', 'nb', 'Norska för sjukhus; danska säger sygehus eller hospital.'],
        ['bestemor', '👵', 'nb', 'Norska för mor- eller farmor; danska säger bedstemor och svenska mormor eller farmor.'],
        ['bedstemor', '👵', 'da', 'Danska för mor- eller farmor; norska säger bestemor.'],
        ['veldig', '⭐', 'nb', 'Norska för väldigt; danska säger meget eller rigtig och svenska väldigt.']
      ]) },
    { id: 'sk-nord-falska', name: 'Falska vänner i Norden', icon: '🪞', speed: 0.45,
      desc: 'Ordet ser likadant ut men betyder olika i olika språk. Vad betyder det i det språk som anges?',
      baskets: FV,
      items: mk([
        ['rolig (svenska)', '💬', 'kul', 'På svenska betyder rolig kul eller skojig; på danska och norska betyder rolig lugn.'],
        ['rolig (danska)', '🗣️', 'lugn', 'På danska betyder rolig lugn; på svenska betyder samma ord kul.'],
        ['rolig (norska)', '📝', 'lugn', 'På norska betyder rolig lugn; på svenska betyder samma ord kul.'],
        ['rar (svenska)', '💬', 'snall', 'På svenska betyder rar snäll eller gullig; på norska betyder rar konstig.'],
        ['rar (danska)', '🗣️', 'snall', 'På danska betyder rar snäll eller gullig, som på svenska; på norska betyder det konstig.'],
        ['rar (norska)', '📝', 'konstig', 'På norska betyder rar konstig eller märklig; på svenska och danska betyder det snäll.'],
        ['flink (svenska)', '💬', 'duktig', 'På svenska betyder flink duktig eller skicklig; på danska betyder det snäll.'],
        ['flink (danska)', '🗣️', 'snall', 'På danska betyder flink snäll eller vänlig; på svenska och norska betyder det duktig.'],
        ['flink (norska)', '📝', 'duktig', 'På norska betyder flink duktig eller händig; på danska betyder det snäll.'],
        ['sjov (danska)', '🗣️', 'kul', 'Danska sjov betyder kul eller skoj; norska säger moro.'],
        ['moro (norska)', '📝', 'kul', 'Norska moro betyder kul eller skoj; danska säger sjov.'],
        ['mærkelig (danska)', '🗣️', 'konstig', 'Danska mærkelig betyder konstig eller märklig.'],
        ['merkelig (norska)', '📝', 'konstig', 'Norska merkelig betyder konstig eller märklig.'],
        ['sær (danska)', '🗣️', 'konstig', 'Danska sær betyder besynnerlig eller udda.'],
        ['stille (danska)', '🗣️', 'lugn', 'Danska stille betyder stilla, tyst eller lugn.'],
        ['snill (norska)', '📝', 'snall', 'Norska snill betyder snäll; danska säger sød eller flink.'],
        ['sød (danska)', '🗣️', 'snall', 'Danska sød betyder söt eller snäll; norska säger snill eller søt.'],
        ['dygtig (danska)', '🗣️', 'duktig', 'Danska dygtig betyder duktig eller skicklig.'],
        ['dyktig (norska)', '📝', 'duktig', 'Norska dyktig betyder duktig eller skicklig.'],
        ['lugn (svenska)', '💬', 'lugn', 'Svenska lugn betyder stilla eller fridfull.']
      ]) }
  );
})();
