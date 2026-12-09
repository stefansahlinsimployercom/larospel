// Fler flaggor i 'Känn igen bilden': Afrika, Asien/Oceanien, Latinamerika/Karibien och regionala/särskilda flaggor.
// Bilderna hämtas från Wikipedia/Commons via artikeln 'Flag_of_X' (samma mekanism som övriga bilder-set).
(() => {
  const p = (window.TRACKS || []).find(t => t.id === 'bilder');
  if (!p) return;
  const have = new Set(); p.sets.forEach(s => s.items.forEach(i => have.add(i.w)));
  const mk = (id, name, icon, list) => {
    if (p.sets.some(s => s.id === id)) return;
    const items = list.map(([n, w, info]) => ({ n, w: 'en:Flag_of_' + w, info })).filter(i => !have.has(i.w));
    items.forEach(i => have.add(i.w));
    p.sets.push({ id, name, icon, items });
  };
  mk('flaggor-afrika', 'Flaggor: Afrika', '🌍', [
    ['Nigeria', 'Nigeria', 'Grönt–vitt–grönt i lodräta fält. Grönt för jordbruk, vitt för fred.'],
    ['Sydafrika', 'South_Africa', 'Ett Y-format band som sammanför sex färger – symbol för landets olika folk efter apartheid 1994.'],
    ['Egypten', 'Egypt', 'Röd–vit–svart med en gyllene örn i mitten (Saladins örn).'],
    ['Kenya', 'Kenya', 'Svart, rött och grönt med vita kanter och en masajsköld med två spjut.'],
    ['Etiopien', 'Ethiopia', 'Grönt, gult och rött (pan-afrikanska färger) med en blå skiva och en gul stjärna.'],
    ['Ghana', 'Ghana', 'Rött–gult–grönt med en svart stjärna – den första flaggan med pan-afrikanska färger efter självständigheten.'],
    ['Marocko', 'Morocco', 'Röd botten med en grön femuddig stjärna (Salomos sigill).'],
    ['Algeriet', 'Algeria', 'Grönt och vitt med röd halvmåne och stjärna.'],
    ['Tunisien', 'Tunisia', 'Röd botten med en vit cirkel, röd halvmåne och stjärna.'],
    ['Senegal', 'Senegal', 'Grönt–gult–rött med en grön stjärna i mitten.'],
    ['Tanzania', 'Tanzania', 'Grönt och blått skilda av ett diagonalt svart band med gula kanter.'],
    ['Uganda', 'Uganda', 'Sex vågräta band i svart, gult och rött med en kronkran i mitten.'],
    ['Zimbabwe', 'Zimbabwe', 'Sju band, en vit triangel med en röd stjärna och Zimbabwefågeln.'],
    ['Angola', 'Angola', 'Rött och svart med en gul kniv, kugghjul och stjärna.'],
    ['Moçambique', 'Mozambique', 'Är den enda nationella flaggan med ett vapen – en AK-47 – på.'],
    ['Kamerun', 'Cameroon', 'Grönt–rött–gult lodrätt med en gul stjärna på det röda fältet.'],
    ['Elfenbenskusten', 'Ivory_Coast', 'Orange–vitt–grönt. Lätt att blanda ihop med Irland, men orange står först.'],
    ['Libyen', 'Libya', 'Rött–svart–grönt med en vit halvmåne och stjärna på det svarta.'],
    ['Sudan', 'Sudan', 'Röd–vit–svart med en grön triangel.'],
    ['Madagaskar', 'Madagascar', 'Vitt fält till vänster, rött och grönt till höger.'],
    ['Somalia', 'Somalia', 'Ljusblå botten med en vit femuddig stjärna.'],
    ['Namibia', 'Namibia', 'Diagonalt rött band med en gul sol uppe till vänster.'],
    ['Botswana', 'Botswana', 'Ljusblått med ett svart band kantat av vitt.'],
    ['Rwanda', 'Rwanda', 'Blått, gult och grönt med en gul sol uppe till höger.'],
    ['Demokratiska republiken Kongo', 'the_Democratic_Republic_of_the_Congo', 'Himmelsblått med ett diagonalt rött band och en gul stjärna.'],
  ]);
  mk('flaggor-asien-oceanien', 'Flaggor: Asien och Oceanien', '🌏', [
    ['Kina', 'China', 'Röd botten med en stor gul stjärna och fyra mindre.'],
    ['Indien', 'India', 'Saffran–vitt–grönt med ett blått Ashoka-hjul med 24 ekrar.'],
    ['Sydkorea', 'South_Korea', 'Vit botten med en röd–blå yin-yang och fyra svarta trigram.'],
    ['Nordkorea', 'North_Korea', 'Blå och röd med vita kanter och en röd stjärna i en vit cirkel.'],
    ['Thailand', 'Thailand', 'Fem band: rött, vitt, blått (dubbelt så brett), vitt, rött.'],
    ['Vietnam', 'Vietnam', 'Röd botten med en gul femuddig stjärna.'],
    ['Indonesien', 'Indonesia', 'Rött över vitt. Nästan identisk med Monacos flagga.'],
    ['Filippinerna', 'the_Philippines', 'Blått och rött band med en vit triangel, sol och tre stjärnor.'],
    ['Turkiet', 'Turkey', 'Röd botten med en vit halvmåne och stjärna.'],
    ['Saudiarabien', 'Saudi_Arabia', 'Grön med trosbekännelsen och ett svärd i vitt.'],
    ['Pakistan', 'Pakistan', 'Grön med ett vitt fält vid stången, en halvmåne och stjärna.'],
    ['Bangladesh', 'Bangladesh', 'Mörkgrön med en röd skiva, något förskjuten mot stången.'],
    ['Nepal', 'Nepal', 'Världens enda flagga som inte är rektangulär – två trianglar.'],
    ['Israel', 'Israel', 'Vit med två blå band och en blå Davidsstjärna.'],
    ['Iran', 'Iran', 'Grönt–vitt–rött med ett rött emblem i mitten.'],
    ['Irak', 'Iraq', 'Rött–vitt–svart med grön text på arabiska i mitten.'],
    ['Kazakstan', 'Kazakhstan', 'Himmelsblå med en gul sol, en örn och ett ornament.'],
    ['Malaysia', 'Malaysia', 'Röda och vita ränder med ett blått fält, halvmåne och 14-uddig stjärna.'],
    ['Singapore', 'Singapore', 'Rött över vitt med en vit halvmåne och fem stjärnor.'],
    ['Australien', 'Australia', 'Union Jack, en stor sjuuddig stjärna och Södra korset.'],
    ['Nya Zeeland', 'New_Zealand', 'Union Jack och fyra röda stjärnor i Södra korset – ofta förväxlad med Australiens.'],
    ['Papua Nya Guinea', 'Papua_New_Guinea', 'Diagonalt delad i rött och svart med en paradisfågel och Södra korset.'],
    ['Fiji', 'Fiji', 'Ljusblått med Union Jack och ett vapen.'],
    ['Afghanistan', 'Afghanistan', 'Flaggan har bytts många gånger; den nuvarande är vit med svart text.'],
    ['Mongoliet', 'Mongolia', 'Rött–blått–rött med den gula Soyombo-symbolen.'],
  ]);
  mk('flaggor-latinamerika', 'Flaggor: Latinamerika och Karibien', '🌎', [
    ['Mexiko', 'Mexico', 'Grönt–vitt–rött med ett örnemblem i mitten.'],
    ['Argentina', 'Argentina', 'Ljusblått–vitt–ljusblått med en Majsol.'],
    ['Chile', 'Chile', 'Vitt och rött med ett blått fält med en vit stjärna.'],
    ['Colombia', 'Colombia', 'Gult (dubbelt så brett), blått och rött.'],
    ['Peru', 'Peru', 'Röd–vit–röd, lodrätt.'],
    ['Venezuela', 'Venezuela', 'Gult–blått–rött med en båge av åtta stjärnor.'],
    ['Kuba', 'Cuba', 'Fem blå och vita band med en röd triangel och en vit stjärna.'],
    ['Uruguay', 'Uruguay', 'Nio vita och blå band med en Majsol.'],
    ['Paraguay', 'Paraguay', 'Röd–vit–blå med olika emblem på fram- och baksidan.'],
    ['Bolivia', 'Bolivia', 'Rött–gult–grönt vågrätt.'],
    ['Ecuador', 'Ecuador', 'Gult (dubbelt så brett), blått och rött med ett vapen.'],
    ['Costa Rica', 'Costa_Rica', 'Blå, vita och röda band, där det röda är bredast.'],
    ['Panama', 'Panama', 'Fyra fält: vitt med blå stjärna, rött, blått och vitt med röd stjärna.'],
    ['Jamaica', 'Jamaica', 'Ett gult diagonalt kors med gröna och svarta trianglar.'],
    ['Haiti', 'Haiti', 'Blått över rött med ett vitt fält och ett vapen.'],
    ['Dominikanska republiken', 'the_Dominican_Republic', 'Ett vitt kors som delar flaggan i blått och rött.'],
    ['Guatemala', 'Guatemala', 'Ljusblått–vitt–ljusblått med ett vapen med en quetzal.'],
    ['Honduras', 'Honduras', 'Blått–vitt–blått med fem blå stjärnor.'],
    ['Nicaragua', 'Nicaragua', 'Blått–vitt–blått med ett triangelvapen.'],
    ['El Salvador', 'El_Salvador', 'Blått–vitt–blått med ett vapen i mitten.'],
    ['Bahamas', 'the_Bahamas', 'Aquamarint–gult–aquamarint med en svart triangel.'],
    ['Trinidad och Tobago', 'Trinidad_and_Tobago', 'Rött med ett svart diagonalt band kantat av vitt.'],
  ]);
  mk('flaggor-regionala', 'Regionala och särskilda flaggor', '🚩', [
    ['Skåne', 'Scania', 'Gult skandinaviskt kors på rött – en korsflagga från ett landskap.'],
    ['Åland', 'Åland', 'Gult och rött kors på blått.'],
    ['Skottland', 'Scotland', 'Vitt diagonalt kors (Sankt Andreas) på blått.'],
    ['Wales', 'Wales', 'En röd drake på grönt och vitt.'],
    ['Grönland', 'Greenland', 'Vitt och rött med en cirkel i motsatta färger.'],
    ['Färöarna', 'the_Faroe_Islands', 'Rött och blått kors på vitt.'],
    ['Katalonien', 'Catalonia', 'Fyra röda ränder på gult – senyera.'],
    ['Baskien', 'the_Basque_Country', 'Ikurriña: rött med grönt och vitt kors.'],
    ['Quebec', 'Quebec', 'Blått med vitt kors och fyra liljor.'],
    ['Texas', 'Texas', 'Ensamstjärnan: vitt och rött vågrätt med ett blått fält.'],
    ['Hongkong', 'Hong_Kong', 'Röd med en vit bauhinia-blomma.'],
    ['Europeiska unionen', 'Europe', 'Tolv gula stjärnor i en cirkel på blått.'],
    ['FN', 'the_United_Nations', 'Världskarta omgiven av olivkvistar på ljusblått.'],
    ['Röda korset', 'the_Red_Cross', 'Rött kors på vit botten – de inverterade schweiziska färgerna.'],
  ]);
})();
