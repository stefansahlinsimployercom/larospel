// Fler historiska händelser – läggs som egna kategorier i Historia (samma format: { e, y, more? }).
(function () {
  const h = (window.TRACKS || []).find(t => t.id === 'historia');
  if (!h) return;
  h.categories.push(
    { id: 'sverige2', name: 'Sverige: fler milstolpar', icon: '🇸🇪', events: [
      { e: 'Ansgar kommer till Birka', y: 829, more: 'Missionären Ansgar gjorde det första kända försöket att kristna Sverige.' },
      { e: 'Stockholm nämns för första gången', y: 1252, more: 'I ett brev från Birger jarl.' },
      { e: 'Västerås riksdag – reformationen börjar', y: 1527, more: 'Kyrkans egendom drogs in till kronan; Sverige blev med tiden lutherskt.' },
      { e: 'Sverige går in i trettioåriga kriget', y: 1630 },
      { e: 'Drottning Kristina abdikerar', y: 1654, more: 'Hon konverterade sedan till katolicismen och flyttade till Rom.' },
      { e: 'Slaget vid Poltava', y: 1709, more: 'Karl XII:s armé besegras av Ryssland – början på slutet för stormaktstiden.' },
      { e: 'Världens första tryckfrihetsförordning', y: 1766 },
      { e: 'Gustav III skjuts på en maskeradbal', y: 1792 },
      { e: 'Jean Baptiste Bernadotte väljs till tronföljare', y: 1810 },
      { e: 'Sveriges senaste krig – mot Norge', y: 1814, more: 'Sedan dess har Sverige inte varit i krig.' },
      { e: 'Allmän folkskola införs', y: 1842 },
      { e: 'Ståndsriksdagen ersätts av tvåkammarriksdag', y: 1866 },
      { e: 'Saltsjöbadsavtalet mellan arbetsgivare och fack', y: 1938 },
      { e: 'Sverige går med i FN', y: 1946 },
      { e: 'Estonia förliser', y: 1994, more: '852 människor omkom – den värsta fredstida fartygskatastrofen i Europa efter andra världskriget.' },
      { e: 'Öresundsbron öppnas', y: 2000 },
    ] },
    { id: 'upptack', name: 'Uppfinningar och upptäckter', icon: '💡', events: [
      { e: 'Kopernikus: jorden går runt solen', y: 1543 },
      { e: 'Galilei ser Jupiters månar i kikare', y: 1610 },
      { e: 'Newton ger ut Principia – gravitationslagen', y: 1687 },
      { e: 'Linné ger ut Systema Naturae', y: 1735, more: 'Grunden för hur vi fortfarande namnger arter: släkte + art, t.ex. Homo sapiens.' },
      { e: 'Watt patenterar sin förbättrade ångmaskin', y: 1769 },
      { e: 'Jenner gör det första vaccinet (smittkoppor)', y: 1796 },
      { e: 'Första järnvägen med ånglok för passagerare', y: 1825, more: 'Stockton–Darlington i England.' },
      { e: 'Darwin ger ut Om arternas uppkomst', y: 1859 },
      { e: 'Alfred Nobel patenterar dynamiten', y: 1867 },
      { e: 'Mendelejev ställer upp periodiska systemet', y: 1869 },
      { e: 'Bell patenterar telefonen', y: 1876 },
      { e: 'Bröderna Wright gör den första motorflygningen', y: 1903 },
      { e: 'Fleming upptäcker penicillinet', y: 1928 },
      { e: 'Transistorn uppfinns', y: 1947 },
      { e: 'Sputnik – den första satelliten', y: 1957 },
      { e: 'Den första webbsidan publiceras', y: 1991, more: 'Tim Berners-Lee på CERN, som också uppfann webben.' },
      { e: 'Människans arvsmassa är kartlagd', y: 2003 },
      { e: 'Den första iPhonen lanseras', y: 2007 },
      { e: 'ChatGPT släpps', y: 2022 },
    ] },
  );
})();
