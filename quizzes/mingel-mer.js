// Påfyllning: Smalltalker (trådar, snabbfrågor, ämnen), Skämtets anatomi och Mekanik.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const st = TR('smalltalk');
  if (st) {
    (st.threads ||= []).push(
      { id: 'konsert', name: 'Konserten', start: 'Fikarummet på måndagen.', turns: [
        { said: '"Jag var på konsert i lördags!"', opts: [
          { t: 'Åh, vem såg du?', q: 'bra', why: 'Enkel, öppen och nyfiken – resten av historien kommer av sig själv.' },
          { t: 'Jag gillar inte konserter, för mycket folk.', q: 'daligt', why: 'Du sätter dig själv och något negativt i centrum.' },
          { t: 'Kul.', q: 'meh', why: 'Vänligt men stängt.' } ] },
        { said: '"Ett band från 90-talet – jag har lyssnat på dem sedan jag var tretton."', opts: [
          { t: 'Vad häftigt! Spelade de din favoritlåt?', q: 'bra', why: 'Du hakar på det personligt viktiga (tonåren, favoriten) – där finns känslan.' },
          { t: '90-talsmusik är ju rätt töntig.', q: 'daligt', why: 'Du sågar något personen älskar.' },
          { t: 'Jaha, vilket år var det?', q: 'meh', why: 'Ett faktasvar leder sällan vidare. Fråga hellre om upplevelsen.' } ] },
        { said: '"Ja, sist! Jag grät faktiskt lite."', opts: [
          { t: 'Åh, sånt är fint. Vad är det med den låten?', q: 'bra', why: 'Du bekräftar känslan utan att göra det konstigt – och bjuder in till mer.' },
          { t: 'Haha, grät du?!', q: 'daligt', why: 'Personen öppnade sig – att skratta åt det stänger dörren.' },
          { t: 'Vi borde nog jobba nu.', q: 'meh', why: 'Ibland sant – men vänta en mening till, det här var samtalets höjdpunkt.' } ] } ] },
      { id: 'ny-kollega', name: 'Första dagen', start: 'Det är din första dag på nya jobbet. En kollega hälsar vid kaffemaskinen.', turns: [
        { said: '"Hej! Du måste vara den nya?"', opts: [
          { t: 'Ja, jag heter Kim! Hur länge har du jobbat här?', q: 'bra', why: 'Presentera dig och ställ en fråga tillbaka – nu är det ett samtal.' },
          { t: 'Ja.', q: 'daligt', why: 'Kort och nervöst – kollegan vet inte hur hen ska fortsätta.' },
          { t: 'Ja, och jag är redan helt vilse, haha.', q: 'meh', why: 'Ärligt och sympatiskt, men ge också en tråd att haka på.' } ] },
        { said: '"Snart fem år. Det är en bra arbetsplats – fast kaffemaskinen är lite lynnig."', opts: [
          { t: 'Haha, bra att veta! Har du några andra tips till en ny?', q: 'bra', why: 'Du hakar på skämtet och ber om råd – människor gillar att hjälpa.' },
          { t: 'Fem år, är inte det lite länge?', q: 'daligt', why: 'Kan låta som kritik.' },
          { t: 'Okej.', q: 'meh', why: 'Samtalet stannar.' } ] },
        { said: '"Gå med på fredagsfikat – där lär du känna alla."', opts: [
          { t: 'Det gör jag gärna! När brukar det vara?', q: 'bra', why: 'Du tackar ja och visar intresse – en ny tråd och en bra start.' },
          { t: 'Jag är inte så mycket för fika.', q: 'daligt', why: 'Du tackar nej till en inbjudan in i gemenskapen.' },
          { t: 'Kanske.', q: 'meh', why: 'Vagt – svara hellre tydligt.' } ] } ] },
    );
    (st.quick ||= []).push(
      { id: 'q-katt', said: '"Jag har precis fått en katt."', opts: [
        { t: 'Vad heter den?', q: 'bra', why: 'Snabb, enkel följdfråga – djurägare älskar att berätta.' },
        { t: 'Jag är allergisk.', q: 'meh', why: 'Om dig själv.' },
        { t: 'Katter är falska.', q: 'daligt', why: 'Sågar något personen gillar.' } ] },
      { id: 'q-flytt', said: '"Vi har just köpt hus!"', opts: [
        { t: 'Grattis! Var någonstans?', q: 'bra', why: 'Fira och fråga vidare.' },
        { t: 'Vad kostade det?', q: 'daligt', why: 'Pengar – undvik med nya bekantskaper.' },
        { t: 'Mm.', q: 'meh', why: 'Ingen tråd.' } ] },
      { id: 'q-tyst3', sit: 'Tyst i hissen med en granne du sett några gånger.', opts: [
        { t: 'Har du hunnit vara ute i dag? Det ser kallt ut.', q: 'bra', why: 'Vädret som avstamp – och en fråga som är lätt att svara på.' },
        { t: '(Titta i taket.)', q: 'meh', why: 'Helt okej i en hiss – men du missar ett tillfälle.' },
        { t: 'Är det du som spelar så högt på kvällarna?', q: 'daligt', why: 'Klagomål som öppning – fel ton.' } ] },
      { id: 'q-jobb', said: '"Jag har bytt jobb."', opts: [
        { t: 'Spännande! Vad gör du nu?', q: 'bra', why: 'Nyfiken och positiv.' },
        { t: 'Varför då, fick du sparken?', q: 'daligt', why: 'Antar något negativt.' },
        { t: 'Aha.', q: 'meh', why: 'Stänger.' } ] },
      { id: 'q-lov', said: '"Barnen har höstlov nästa vecka."', opts: [
        { t: 'Har ni något planerat?', q: 'bra', why: 'Framåtblickande och lätt.' },
        { t: 'Skönt för dem, värre för dig!', q: 'meh', why: 'Kan landa som ett skämt – eller som att du tycker synd om personen.' },
        { t: 'Jag har inga barn.', q: 'meh', why: 'Sant men stängt – fråga ändå om planerna.' } ] },
      { id: 'q-tyst4', sit: 'Tyst efter att ni pratat om vädret en stund.', opts: [
        { t: 'Förresten, har du sett något bra på sistone – serie eller film?', q: 'bra', why: '"Förresten" är ett mjukt sätt att byta ämne – och serier är en säker tråd.' },
        { t: 'Ja … väder alltså.', q: 'meh', why: 'Pausfyllnad.' },
        { t: 'Vad röstade du på i valet?', q: 'daligt', why: 'Laddad politik med en ny bekant – risk för konflikt.' } ] },
    );
    st.topics.push(
      ['Favoritmat från barndomen', 'gron', 'Nostalgi och smak – nästan alla har ett minne.'], ['Bästa semestertipset', 'gron', 'Personen får vara expert.'],
      ['Någons ålder', 'gul', 'Ofta okej – men en del är känsliga för det.'], ['Arv och testamente', 'rod', 'Pengar och familjekonflikter.'],
      ['Någons graviditet (om de inte nämnt den)', 'rod', 'Fråga aldrig – vänta tills personen själv berättar.'], ['Kul saker man lärt sig i ett spel', 'gron', 'Kuriosa är smalltalk-guld – i små doser.'],
    );
  }
  const sk = TR('skamt');
  if (sk) sk.items.push(
    { id: 'tidsresenar', e: '⏳', parts: ['"Vi serverar inte tidsresenärer här", sa bartendern.', ' En tidsresenär kom in på en bar.'], punch: 1, tags: ['absurd', 'vandning'],
      why: 'Ordningen är själva skämtet: svaret kommer före händelsen – precis som för en tidsresenär.' },
    { id: 'optimist', e: '🥛', parts: ['En optimist ser glaset som halvfullt.', ' En pessimist ser det som halvtomt.', ' En ingenjör ser ett glas som är dubbelt så stort som det behöver vara.'], punch: 2, tags: ['tre', 'vandning'],
      why: 'Regeln om tre (traditionellt): två klassiska synsätt – den tredje tar ett helt annat perspektiv.' },
    { id: 'bagare', e: '🥖', parts: ['Bagaren sa upp sig.', ' Han tyckte inte att jobbet var värt degen.'], punch: 1, tags: ['dubbel'],
      why: '"Deg" är både bröddeg och slang för pengar.' },
    { id: 'spoke', e: '👻', parts: ['Varför är spöken så dåliga på att ljuga?', ' Man ser rakt igenom dem.'], punch: 1, tags: ['dubbel'],
      why: 'Traditionellt: "se igenom någon" betyder att genomskåda – och spöken är genomskinliga.' },
    { id: 'mattelarare', e: '📐', parts: ['Min mattelärare kallade mig medelmåttig.', ' Det var elakt sagt –', ' men i genomsnitt hade hon rätt.'], punch: 2, tags: ['dubbel', 'vandning'],
      why: '"Medelmåttig" och "i genomsnitt" leker med matteordet medelvärde.' },
    { id: 'agg', e: '🥚', parts: ['Varför berättar man aldrig skämt för ägg?', ' De kan knäckas av skratt.'], punch: 1, tags: ['dubbel', 'absurd'],
      why: '"Knäckas" – av skratt, eller bokstavligt som ett ägg.' },
    { id: 'astronaut', e: '🧑‍🚀', parts: ['Astronauten ville flytta hemifrån.', ' Hon behövde mer utrymme.'], punch: 1, tags: ['dubbel'],
      why: '"Utrymme" betyder både plats och yttre rymden.' },
    { id: 'tystnad', e: '🤐', parts: ['Jag vann en tävling i att vara tyst.', ' Ingen vet om det.', ' Jag har inte sagt något.'], punch: 2, tags: ['absurd'],
      why: 'Absurd logik: segern i tystnad kan bara bevisas genom att bryta den.' },
  );
  const mk = TR('mekanik');
  if (mk) mk.items.push(
    { id: 'dorrhandtag', n: 'Dörrhandtag', e: '🚪', tags: ['havstang'], why: 'Handtaget är en hävstång: du trycker långt ut och låskolven flyttas med kraft nära axeln.' },
    { id: 'skiftnyckel', n: 'Skiftnyckel på en mutter', e: '🔧', tags: ['havstang', 'skruv'], why: 'Det långa skaftet är en hävstång, och muttern sitter på en skruv.' },
    { id: 'pincett', n: 'Pincett', e: '🤏', tags: ['havstang'], why: 'Två hävstänger med stödpunkten i änden – du trycker på mitten och spetsarna nyper.' },
    { id: 'kranvred', n: 'Vredet på en vattenkran', e: '🚰', tags: ['hjul', 'skruv'], why: 'Vredet är hjul och axel, och inuti skruvas en ventil upp och ner.' },
    { id: 'fiskespo', n: 'Fiskespö med rulle', e: '🎣', tags: ['havstang', 'hjul'], why: 'Spöet är en hävstång och rullen är hjul och axel.' },
    { id: 'skalare', n: 'Potatisskalare', e: '🥔', tags: ['kil'], why: 'Bladet är en kil som skär under skalet.' },
    { id: 'skruvstycke', n: 'Skruvstycke', e: '🗜️', tags: ['skruv', 'havstang'], why: 'En skruv pressar ihop käftarna, och handtaget är en hävstång.' },
    { id: 'kapsyl', n: 'Kapsylöppnare', e: '🍾', tags: ['havstang'], why: 'Kanten av kapsylen blir stödpunkt – du lyfter i änden och kapsylen bänds upp.' },
  );
})();
