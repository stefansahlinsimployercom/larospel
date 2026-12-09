// 🧭 Politisk labyrint: fler avvägningar (8 nya → 18). Laddas efter maze2.js.
// Varje avvägning har tre alternativ (övre / undre / mitt) med kostnad, effekt (fx) och starkaste argument (best).
(() => {
  const s = (window.TRACKS || []).find(t => t.id === 'samhalle'); if (!s || !s.maze) return;
  const M = s.maze;
  if (M.forks.length !== 10 || !M.forks[0].opts[2]) return;
  M.forks.push(
    { e: '🛂', sit: 'Fler människor söker sig till Zorbia. Hur ska landet ta emot dem?', opts: [
      { t: 'Ta emot många och satsa stort på språk, bostad och jobb.', cost: 'Dyrt, och integration tar år av ansträngning.', fx: { m: 0.7, f: 1, i: 0.3 }, best: 'Människor i nöd ska få skydd, och landet vinner arbetskraft och nya idéer.' },
      { t: 'Öppna för den som har jobb eller kan försörja sig – resten får klara sig själva.', cost: 'Utsatta människor utan jobb får inget skydd.', fx: { m: -0.8, i: -0.5, f: 0.4 }, best: 'Den som kommer för att arbeta bidrar direkt, och ingen belastar gemensamma pengar.' },
      { t: 'Ta emot färre, i den takt samhället hinner få dem in i skola, jobb och gemenskap.', cost: 'Färre människor i nöd får skydd.', fx: { f: -0.8, i: 0.5 }, best: 'Integration lyckas bara om samhället hinner med – ett tryggt tempo håller ihop landet.' } ] },
    { e: '💊', sit: 'Droger skadar allt fler i Zorbia. Hur ska lagen se ut?', opts: [
      { t: 'Avkriminalisera eget bruk och satsa pengarna på vård.', cost: 'Signalen kan tolkas som att drogerna är okej.', fx: { i: -0.8, f: 0.8 }, best: 'Missbruk är en sjukdom, inte ett brott – straff driver människor bort från hjälp.' },
      { t: 'Hårdare straff och mer polis mot både handel och bruk.', cost: 'Fler i fängelse, dyrt, och missbrukare skräms från vård.', fx: { i: 0.8, f: -0.5, m: 0.3 }, best: 'Tydliga gränser skyddar unga och gör det svårare att börja.' },
      { t: 'Behåll förbudet men låt vård gå före straff för den som vill ha hjälp.', cost: 'Gråzon som tillämpas olika i olika delar av landet.', fx: { f: -0.3, m: 0.4 }, best: 'Förbudet ger en tydlig norm, och vården ger en väg ut utan att riva något.' } ] },
    { e: '🪖', sit: 'Zorbias försvar saknar folk. Hur ska det bemannas?', opts: [
      { t: 'Allmän värnplikt – alla unga gör en period i försvaret.', cost: 'Unga tvingas lägga år av sina liv på något de inte valt.', fx: { i: 1, m: 0.4, f: -0.2 }, best: 'Ett försvar av hela folket delar bördan lika och stärker sammanhållningen.' },
      { t: 'Ett yrkesförsvar av frivilliga med bra betalt.', cost: 'Svårt att rekrytera, dyrare, och mindre folklig förankring.', fx: { i: -0.8, m: -0.4 }, best: 'Tvång mot unga är fel – den som vill och kan gör ett bättre jobb.' },
      { t: 'Pröva och välj ut de mest lämpade och motiverade till en kort plikt.', cost: 'Ojämn börda – frågan om rättvisa kvarstår.', fx: { i: 0.3, f: -0.5 }, best: 'Man får ett motiverat försvar utan att tvinga alla – plikt där den behövs.' } ] },
    { e: '🏦', sit: 'Friskolor i Zorbia drivs av företag som tar ut vinst ur skolpengen.', opts: [
      { t: 'Förbjud vinstuttag – skolpengen ska gå till skolan.', cost: 'Färre aktörer och mindre nytänkande.', fx: { m: 1, i: 0.3 }, best: 'Gemensamma pengar till barnens utbildning ska inte bli någons vinst.' },
      { t: 'Tillåt vinst – konkurrens och ägare med tålamod ger bättre skolor.', cost: 'Risk att skolor sparar på lärare och väljer bort dyra elever.', fx: { m: -1 }, best: 'Vinst är belöning för att driva en bra skola, och dåliga skolor tvingas bort.' },
      { t: 'Tillåt vinst men med tak, stränga kvalitetskrav och hård tillsyn.', cost: 'Mycket byråkrati och tillsyn.', fx: { m: 0.2, f: -0.4 }, best: 'Man behåller det som fungerar och sätter gränser där det går fel.' } ] },
    { e: '🥩', sit: 'Köttproduktionen släpper ut mycket och djuren far illa. Vad ska samhället göra?', opts: [
      { t: 'Skatt på kött och stöd till växtbaserad mat.', cost: 'Dyrare mat, mest kännbart för dem med lite pengar.', fx: { g: 1, m: 0.4, f: 0.5 }, best: 'Priset ska spegla skadan på klimatet och djuren – då ändras vanorna.' },
      { t: 'Ingen särskild styrning – var och en väljer vad den äter.', cost: 'Större utsläpp och mer djurlidande.', fx: { g: -0.8, m: -0.5 }, best: 'Vad vi äter är en personlig sak, och staten ska inte tala om för oss vad som hamnar på tallriken.' },
      { t: 'Skärp djurskyddet men behåll lantbruket som det är.', cost: 'Dyrare produktion, och vissa gårdar får lägga ner.', fx: { g: 0.4, f: -0.5, i: 0.3 }, best: 'Bönder och landsbygd är värda att bevara – förbättra djurens liv utan att riva en näring.' } ] },
    { e: '🗣️', sit: 'Hat och hot sprids i Zorbias flöden. Hur långt ska yttrandefriheten sträcka sig?', opts: [
      { t: 'Förbjud hets mot grupper och kränkande uttalanden i lag.', cost: 'Gränsdragningen blir svår, och obekväma åsikter kan tystas.', fx: { i: 0.8, f: 0.3 }, best: 'Frihet att tala fungerar bara om alla vågar delta – hat tystar dem det riktas mot.' },
      { t: 'Nästan allt ska vara tillåtet – bemöt dåliga åsikter med bättre.', cost: 'Grupper utsätts för hat utan skydd.', fx: { i: -1, f: 0.2 }, best: 'Den som får bestämma vad som är tillåtet kan misstänka det mesta – öppen debatt är bäst skydd.' },
      { t: 'Smal lag mot hot och uppvigling – resten klarar samhället själv.', cost: 'Hat som ändå sårar blir lagligt.', fx: { i: -0.3, f: -0.4 }, best: 'Straffa det som skadar direkt och lämna resten åt sedvänjor och civilt samtal.' } ] },
    { e: '🇪🇺', sit: 'Zorbia delar makt med en union av grannländer. Hur mycket ska avgöras gemensamt?', opts: [
      { t: 'Mer beslut gemensamt – klimat, handel och gränser.', cost: 'Beslut hamnar längre från medborgarna.', fx: { m: 0.5, g: 0.6, f: 0.6 }, best: 'Problem som ignorerar gränser löses bara tillsammans.' },
      { t: 'Mer nationellt – landets egna val avgör.', cost: 'Svårare med gemensamma problem och handel.', fx: { f: -0.7, i: 0.2, g: -0.3, m: -0.2 }, best: 'Makt nära folket går att utkräva, och landet vet själv vad det vill.' },
      { t: 'Behåll nuvarande balans och förhandla fall för fall.', cost: 'Segt, och osäkert vem som egentligen bestämmer.', fx: { f: -0.3, m: 0.1 }, best: 'Det som fungerar behöver inte ändras – ta stegen när ett verkligt behov finns.' } ] },
    { e: '🏥', sit: 'Köerna i Zorbias sjukvård växer. Vem ska driva vården?', opts: [
      { t: 'Gemensam vård för alla – inga privata genvägar.', cost: 'Längre köer, och de med pengar får vänta lika länge.', fx: { m: 1, i: 0.5 }, best: 'Vård efter behov, inte plånbok – annars delas landet i två.' },
      { t: 'Tillåt privat vård och försäkring vid sidan av.', cost: 'Ojämn tillgång – den med pengar kommer först.', fx: { m: -1, i: -0.5 }, best: 'Fler vårdgivare ger kortare köer för alla, och människor ska få välja själva.' },
      { t: 'Vårdgaranti – det offentliga köper vård hos privata när kön blir för lång.', cost: 'Dyrt, och vinstintressen får plats i vården.', fx: { m: -0.2, i: 0.2 }, best: 'Gemensam finansiering och snabb hjälp – oavsett vem som utför den.' } ] },
  );
  // Idétraditionernas typiska val (0 = övre, 1 = undre, 2 = mitt) för de 8 nya avvägningarna.
  const add = { 'Liberalism': '10111201', 'Socialdemokrati och socialism': '02200000', 'Konservatism': '22222222', 'Grön ideologi': '02100000', 'Libertarianism': '10111111' };
  M.ideas.forEach(id => { id.p += add[id.n] || '00000000'; });
})();
