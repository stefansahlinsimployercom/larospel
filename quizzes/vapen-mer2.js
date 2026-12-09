// Statsvapen: flyttar vapen med text/banderoll i bilden till ett svårare set + nya textfria vapen.
// Textkontroll: SVG-filerna kontrollerades för <text>/<tspan> (inga funna – Commons konverterar oftast text till banor),
// därför är DROP-listan kompletterad manuellt med vapen vars bild känt innehåller landets namn.
(() => {
  const v = (window.TRACKS || []).find(t => t.id === 'vapen');
  if (!v) return;

  const DROP = new Set([
    'en:Emblem_of_Angola', 'en:Emblem_of_Mozambique', 'en:Coat_of_arms_of_Cape_Verde',
    'en:Emblem_of_Guinea-Bissau', 'en:Coat_of_arms_of_São_Tomé_and_Príncipe', 'en:Coat_of_arms_of_East_Timor',
    'en:Coat_of_arms_of_Macau', 'en:Coat_of_arms_of_Brazil', 'en:National_emblem_of_France', 'en:Coat_of_arms_of_Egypt'
  ]);
  const moved = [];
  v.sets.forEach(s => {
    s.items = s.items.filter(i => { if (DROP.has(i.w)) { moved.push(i); return false; } return true; });
  });
  if (moved.length) v.sets.push({ id: 'vapen-med-text', name: 'Med text i vapnet – svårare', icon: '🔤', items: moved });

  const A = 'en:Coat_of_arms_of_';
  const P = (n, en, w, info) => ({ n, en, w: A + w, info });
  v.sets.push(
    { id: 'vapen-europa2', name: 'Fler europeiska vapen', icon: '🏛️', items: [
      P('Albanien', 'Albania', 'Albania', 'En svart tvåhövdad örn på röd botten – samma som flaggan. Albanerna kallar sitt land Shqipëria, "örnarnas land".'),
      P('Bosnien och Hercegovina', 'Bosnia and Herzegovina', 'Bosnia_and_Herzegovina', 'En blå sköld med en gul triangel och vita stjärnor. Triangeln liknar landets form, och de tre hörnen står för de tre folkgrupperna.'),
      P('Kroatien', 'Croatia', 'Croatia', 'Ett rött-vitt schackrutigt mönster, šahovnica, med fem små vapen i en krona ovanför. Mönstret har använts i över 800 år.'),
      P('Lettland', 'Latvia', 'Latvia', 'Tre stjärnor över en solnedgång, med ett rött lejon (Kurland och Semgallen) och ett silvergrip (Livland och Latgallen) som sköldhållare.'),
      P('Liechtenstein', 'Liechtenstein', 'Liechtenstein', 'Ett furstendöme med ett av Europas mest detaljrika vapen: flera historiska områden i en sköld under furstehatten.'),
      P('Luxemburg', 'Luxembourg', 'Luxembourg', 'Ett rött kronat lejon på blåvit-randig botten. Samma lejon sitter på den lilla landets flagga i hjärtat av Europa.'),
      P('Moldavien', 'Moldova', 'Moldova', 'En örn med en uroxe-huvud på skölden – uroxen är Moldaviens urgamla symbol. Örnen håller ett kors och en olivkvist.'),
      P('Montenegro', 'Montenegro', 'Montenegro', 'En guldörn med två huvuden och ett lejon på bröstet. Landet kallas "Svarta berget" på sitt eget språk, Crna Gora.'),
      P('Nordmakedonien', 'North Macedonia', 'North_Macedonia', 'Berg, en sjö och en gyllene sol omgivna av vete och vallmo. Det ersatte 2009 ett äldre vapen med en röd stjärna.'),
      P('Rumänien', 'Romania', 'Romania', 'En örn med kors i näbben, en sköld med sol, drake, kurvad bronsmåne, delfiner och boskapshuvud – landets historiska delar.'),
      P('Serbien', 'Serbia', 'Serbia', 'En tvåhövdad vit örn med ett kors i fyra eldstål (cyrilliskt "S" fyra gånger). Eldstålen kommer från ett gammalt serbiskt tecken.'),
      P('Slovakien', 'Slovakia', 'Slovakia', 'Ett dubbelkors på tre blå berg: Tatra, Fatra och Matra. Samma dubbelkors finns i Ungerns gamla vapen.'),
      P('Slovenien', 'Slovenia', 'Slovenia', 'Berget Triglav med tre toppar och blå vågor för havet och floderna. Tre sexuddiga stjärnor kommer från greven av Celje.'),
      P('Vatikanstaten', 'Vatican City', 'Vatican_City', 'Två korsade nycklar, guld och silver, under tre kronor (tiaran). Nycklarna är Sankt Peters himmelrikets nycklar.')
    ] },
    { id: 'vapen-asien2', name: 'Fler asiatiska vapen', icon: '🐉', items: [
      P('Armenien', 'Armenia', 'Armenia', 'Berget Ararat med Noaks ark mitt i en sköld, hållen av en örn och ett lejon.'),
      P('Azerbajdzjan', 'Azerbaijan', 'Azerbaijan', 'En sköld med eld och en åttauddig stjärna. Landets namn betyder ungefär "eldarnas land".'),
      P('Kazakstan', 'Kazakhstan', 'Kazakhstan', 'Ett jurtatak (shanyrak) omgivet av vingade hästar, tulpar. Det blå och guld är desamma som i flaggan.'),
      P('Kirgizistan', 'Kyrgyzstan', 'Kyrgyzstan', 'En vit falk över Issyk-Kul-sjön och bergen, med vete och bomull. Falken är nationalsymbol.'),
      P('Tadzjikistan', 'Tajikistan', 'Tajikistan', 'En krona med sju stjärnor över berg och soluppgång, med bomull och vete.'),
      P('Turkmenistan', 'Turkmenistan', 'Turkmenistan', 'Fem mattmönster (guls) och bomull. Turkmenernas mattor är världsberömda och har sin egen flagg-detalj.'),
      P('Uzbekistan', 'Uzbekistan', 'Uzbekistan', 'Den legendariska fågeln Humo, som sprider sin glädje, över solens strålar. Flodlandskap och vete finns också med.'),
      P('Mongoliet', 'Mongolia', 'Mongolia', 'Soyombo-symbolen i en sköld i guld på blått. Den skapades 1686 och bär eld, sol, måne och jord.'),
      P('Sydkorea', 'South Korea', 'South_Korea', 'Taegeuk (yin och yang) i rött och blått. Det syns på landets flagga.'),
      P('Thailand', 'Thailand', 'Thailand', 'Garudan, ett mytiskt halvfåglar-halvgudavarelse som är kungens riktiga symbol. Den är också emblem för kungahuset.'),
      P('Vietnam', 'Vietnam', 'Vietnam', 'En gul stjärna med ett kugghjul och ris. Kugghjulet står för industrin och riset för jordbruket.'),
      P('Bangladesh', 'Bangladesh', 'Bangladesh', 'Ett vattenlilja (nationalblomman) med risplantor, jute och stjärnor. Landet är en av världens största juteproducenter.'),
      P('Sri Lanka', 'Sri Lanka', 'Sri_Lanka', 'Ett lejon med ett svärd, omgivet av ett risaxkrans. Lejon är en av singhalesernas symboler.'),
      P('Israel', 'Israel', 'Israel', 'En sjuarmad ljusstake (menorah) omgiven av olivkvistar. Den fanns på Titusbågen i Rom.'),
      P('Libanon', 'Lebanon', 'Lebanon', 'En libanonceder i grönt på vitt. Träden nämns i Bibeln och Libanon är känt som cederns land.'),
      P('Jordanien', 'Jordan', 'Jordan', 'En örn på en sköld med mantel och kronor. Vapnet visar hasjemitiska kungahusets tecken.'),
      P('Oman', 'Oman', 'Oman', 'Två korsade svärd och en khanjar-dolk, symboler för Omans tradition och för sultanatet.')
    ] },
    { id: 'vapen-latin2', name: 'Fler vapen från Latinamerika och Afrika', icon: '🌴', items: [
      P('Uruguay', 'Uruguay', 'Uruguay', 'Fyra fält: en våg (rättvisa), en kulle (styrka), en häst (frihet) och en oxe (välstånd). Ovanför lyser Majsolen.'),
      P('Bolivia', 'Bolivia', 'Bolivia', 'Berget Cerro Rico i Potosí, ett lamadjur, en brödfruktträd och en kikare – flankerad av flaggor och kanoner.'),
      P('Kuba', 'Cuba', 'Cuba', 'En frygisk mössa på en spira över en solnedgång mellan två landmassor. Nyckel och ö markerar Kuba mellan Nord- och Sydamerika.'),
      P('Papua Nya Guinea', 'Papua New Guinea', 'Papua_New_Guinea', 'En paradisfågel (landets nationalfågel) som sitter på en ceremoniell trumma och spjut.'),
      P('Elfenbenskusten', 'Ivory Coast', 'Ivory_Coast', 'Ett elefanthuvud i en sköld med soluppgång. Landets namn kommer från den gamla elfenbenshandeln.')
    ] }
  );
  // Granskat visuellt: dessa bilder innehåller landets namn eller en text som avslöjar svaret – flyttas till det svårare setet
  const LATE = new Set(['en:Coat_of_arms_of_Kyrgyzstan', 'en:Coat_of_arms_of_South_Korea', 'en:Coat_of_arms_of_Vietnam', 'en:Emblem_of_Italy', 'en:Great_Seal_of_the_United_States', 'en:Coat_of_arms_of_Equatorial_Guinea']);
  let ts = v.sets.find(x => x.id === 'vapen-med-text');
  if (!ts) { ts = { id: 'vapen-med-text', name: 'Med text i vapnet – svårare', icon: '🔤', items: [] }; v.sets.push(ts); }
  v.sets.forEach(x => { if (x === ts) return; x.items = x.items.filter(i => { if (LATE.has(i.w)) { ts.items.push(i); return false; } return true; }); });
})();
