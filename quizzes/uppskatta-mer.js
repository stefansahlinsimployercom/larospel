// Fler uppskattningar ("hur många år mellan …?") och fler djur i Zoologi.
// Årtalen hämtas direkt ur Historia, så svaret alltid stämmer med spelets egna händelser.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const h = TR('historia'), u = TR('uppskatta');
  if (h && u) {
    const ev = n => h.categories.flatMap(c => c.events || []).find(e => e.e === n);
    const yr = y => y < 0 ? `${-y} f.Kr.` : String(y);
    [
      ['upp-gutenberg-luther', 'Gutenberg trycker sin bibel', 'Luther spikar upp sina 95 teser', 'Hur många år efter Gutenbergs bibel spikade Luther upp sina teser? (Tryckpressen spred dem snabbt.)'],
      ['upp-caesar-hastings', 'Julius Caesar mördas', 'Slaget vid Hastings', 'Hur många år gick det mellan mordet på Julius Caesar och slaget vid Hastings?'],
      ['upp-hammurabi-rom', 'Hammurabis lagar skrivs ner', 'Rom grundas (enligt sägnen)', 'Hur många år efter Hammurabis lagar grundades Rom (enligt sägnen)?'],
      ['upp-titanic-manen', 'Titanic sjunker', 'Första människan på månen', 'Hur många år gick det från Titanics förlisning till den första månlandningen?'],
      ['upp-wright-manen', 'Bröderna Wright gör den första motorflygningen', 'Första människan på månen', 'Hur många år tog det från den första motorflygningen till att människan landade på månen?'],
      ['upp-cabral-brasilien', 'Pedro Álvares Cabral når Brasilien', 'Brasilien blir självständigt', 'Hur många år var Brasilien portugisiskt – från Cabral till självständigheten?'],
      ['upp-dagama-columbus', 'Columbus når Amerika', 'Vasco da Gama når Indien sjövägen', 'Hur många år efter Columbus nådde Vasco da Gama Indien?'],
      ['upp-lissabon-bastiljen', 'Jordbävningen i Lissabon', 'Stormningen av Bastiljen', 'Hur många år gick det mellan jordbävningen i Lissabon och stormningen av Bastiljen?'],
      ['upp-darwin-dna', 'Darwin ger ut Om arternas uppkomst', 'Nobelpris: DNA-molekylens dubbelspiral', 'Hur många år efter Darwins bok fick upptäckten av DNA:s dubbelspiral Nobelpris?'],
      ['upp-krasch-andra', 'Börskraschen på Wall Street', 'Andra världskriget börjar', 'Hur många år efter börskraschen på Wall Street började andra världskriget?'],
      ['upp-indien-mandela', 'Indien blir självständigt', 'Nelson Mandela blir Sydafrikas president', 'Hur många år efter Indiens självständighet blev Nelson Mandela president?'],
      ['upp-kuba-muren', 'Kubakrisen', 'Berlinmuren faller', 'Hur många år efter Kubakrisen föll Berlinmuren?'],
      ['upp-tjernobyl-sovjet', 'Kärnkraftsolyckan i Tjernobyl', 'Sovjetunionen upplöses', 'Hur många år efter Tjernobylolyckan upplöstes Sovjetunionen?'],
      ['upp-webb-iphone', 'Den första webbsidan publiceras', 'Den första iPhonen lanseras', 'Hur många år efter den första webbsidan kom den första iPhonen?'],
      ['upp-spanska-covid', 'Spanska sjukan sprids över världen', 'Covid-19 förklaras som pandemi', 'Hur många år gick det mellan spanska sjukan och covid-19-pandemin?'],
      ['upp-nejlika-eu', 'Nejlikerevolutionen i Portugal', 'Portugal går med i EG (nuvarande EU)', 'Hur många år efter Nejlikerevolutionen gick Portugal med i EG?'],
    ].forEach(([id, a, b, q]) => {
      const A = ev(a), B = ev(b); if (!A || !B) return;
      const crossesZero = A.y < 0 && B.y > 0, ans = B.y - A.y;
      u.questions.push({ id, q, unit: 'år', answer: ans,
        steps: [`${a}: ${yr(A.y)}`, `${b}: ${yr(B.y)}`, crossesZero ? `Före och efter Kristus läggs ihop: ${-A.y} + ${B.y} = ${ans} år` : `${B.y < 0 ? -A.y : B.y} − ${B.y < 0 ? -B.y : A.y} = ${ans} år`],
        refs: [{ t: 'hist', n: a }, { t: 'hist', n: b }] });
    });
  }
  const z = TR('zoologi'), S = id => z && z.sets.find(s => s.id === id);
  const add = (set, rows) => { const s = S(set); if (s) s.items.push(...rows.map(([n, e, b, why]) => ({ n, e, b, why }))); };
  add('grupper', [
    ['Igelkott', '🦔', 'dagg', 'Däggdjur – taggarna är ombildade hår, och ungarna diar.'],
    ['Sjöko', '🐄', 'dagg', 'Däggdjur som lever i vatten – släkt med elefanter, inte med valar.'],
    ['Kolibri', '🐦', 'fagel', 'Världens minsta fåglar – vingarna slår upp till 80 gånger i sekunden.'],
    ['Flamingo', '🦩', 'fagel', 'Fågel – den rosa färgen kommer från maten (små kräftdjur och alger).'],
    ['Blindorm', '🐍', 'rep', 'Lurig: ser ut som en orm men är en benlös ödla – den kan blinka och tappa svansen.'],
    ['Gecko', '🦎', 'rep', 'Kräldjur – kan klättra på glas tack vare miljontals små hår under fötterna.'],
    ['Vattensalamander', '🦎', 'grod', 'Groddjur – ser ut som en ödla men har fuktig hud och lägger ägg i vatten.'],
    ['Valhaj', '🦈', 'fisk', 'Lurig: heter "val" men är en fisk – världens största fisk.'],
    ['Rocka', '🐟', 'fisk', 'Fisk – en platt släkting till hajarna, med skelett av brosk.'],
    ['Trollslända', '🪰', 'ins', 'Insekt – sex ben, tre kroppsdelar och fyra vingar.'],
    ['Geting', '🐝', 'ins', 'Insekt – släkt med bin och myror.'],
  ]);
  add('varld', [
    ['Okapi', '🦓', 'af', 'Lever i regnskogen i Kongo – en släkting till giraffen trots zebraränderna.'],
    ['Lemur', '🐒', 'af', 'Finns vilt bara på Madagaskar, som hör till Afrika.'],
    ['Schimpans', '🐒', 'af', 'Lever i Väst- och Centralafrika – vår närmaste släkting.'],
    ['Jak', '🐂', 'as', 'Lever på Tibetanska högplatån i Asien.'],
    ['Röd panda', '🦊', 'as', 'Lever i bergsskogar i Himalaya och södra Kina.'],
    ['Kungskobra', '🐍', 'as', 'Världens längsta giftorm – lever i Syd- och Sydostasien.'],
    ['Alpmurmeldjur', '🐿️', 'eu', 'Lever i Alperna och visslar för att varna varandra.'],
    ['Virginiaopossum', '🐀', 'na', 'Nordamerikas enda pungdjur – spelar död när den blir hotad.'],
    ['Prärievarg (coyote)', '🐺', 'na', 'Vanlig i hela Nordamerika, även i städer.'],
    ['Amazondelfin', '🐬', 'sa', 'Rosa sötvattensdelfin som lever i Amazonas.'],
    ['Vikunja', '🦙', 'sa', 'Vild släkting till lamadjuren, lever högt uppe i Anderna.'],
    ['Dingo', '🐕', 'oc', 'Australiens vildhund.'],
    ['Kea', '🦜', 'oc', 'En nyfiken bergspapegoja som bara finns på Nya Zeeland.'],
  ]);
})();
