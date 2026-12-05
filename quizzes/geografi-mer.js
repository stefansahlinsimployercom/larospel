// Geografi, påfyllning: öar och skärgårdar, hav och sund, topografi – och längre quiz per världsdel
// (byggs automatiskt av alla platser i alla kategorier). Format som i geografi.js: n, lat, lon, r (km, för stora områden), more.
(() => {
  const g = (window.TRACKS || []).find(t => t.id === 'geografi'); if (!g) return;
  const P = (n, lat, lon, r, more) => ({ n, lat, lon, ...(r ? { r } : {}), more });
  g.categories.push(
    { id: 'oar', name: 'Öar och skärgårdar', icon: '🏝️', places: [
      P('Grönland', 72, -40, 900, 'Världens största ö – till största delen täckt av is. Hör till Danmark.'),
      P('Madagaskar', -19, 46.7, 400, 'Världens fjärde största ö. Nästan alla lemurer i världen lever bara här.'),
      P('Borneo', 0.5, 114, 450, 'Världens tredje största ö, delad mellan Indonesien, Malaysia och Brunei.'),
      P('Island', 65, -18.5, 220, 'Vulkanö på Atlantiska ryggen – här glider två kontinentalplattor isär.'),
      P('Gotland', 57.5, 18.5, 60, 'Sveriges största ö, med medeltidsstaden Visby.'),
      P('Stockholms skärgård', 59.4, 18.8, 60, 'Omkring 30 000 öar, kobbar och skär öster om Stockholm.'),
      P('Galápagosöarna', -0.6, -90.5, 150, 'Ögrupp i Stilla havet som hjälpte Darwin att förstå evolutionen.'),
      P('Hawaii', 20.5, -157, 250, 'Vulkanöar mitt i Stilla havet – en av USA:s delstater.'),
      P('Sicilien', 37.5, 14.2, 120, 'Medelhavets största ö, med vulkanen Etna.'),
      P('Honshu (Japan)', 36, 138, 450, 'Japans största ö, där Tokyo och berget Fuji ligger.'),
      P('Nya Zeeland', -41.5, 172.5, 550, 'Två stora öar och många små i sydvästra Stilla havet.'),
      P('Sri Lanka', 7.8, 80.7, 150, 'Droppformad ö söder om Indien, känd för sitt te.'),
      P('Kanarieöarna', 28.3, -15.8, 200, 'Spanska vulkanöar utanför Afrikas västkust.'),
      P('Svalbard', 78.5, 16, 250, 'Norsk ögrupp långt norr om polcirkeln – fler isbjörnar än människor.'),
      P('Färöarna', 62, -6.9, 60, 'Branta öar mellan Island och Norge, självstyrande inom Danmark.'),
      P('Tasmanien', -42, 146.6, 170, 'Ö söder om Australien – hem för den tasmanska djävulen.'),
      P('Kuba', 21.6, -79, 330, 'Karibiens största ö.'),
    ] },
    { id: 'hav', name: 'Hav, sund och kanaler', icon: '🌊', places: [
      P('Medelhavet', 35, 18, 1200, 'Innanhav mellan Europa, Afrika och Asien – förbundet med Atlanten genom Gibraltarsundet.'),
      P('Östersjön', 58, 19.5, 400, 'Bräckt innanhav – blandning av salt och sött vatten.'),
      P('Nordsjön', 56, 3, 350, 'Grunt hav mellan Storbritannien och Skandinavien, med mycket olja och gas.'),
      P('Röda havet', 20, 38.5, 550, 'Smalt hav mellan Afrika och Arabiska halvön – via Suezkanalen når fartygen Medelhavet.'),
      P('Karibiska havet', 15, -75, 900, 'Varmt hav med Karibiens öar.'),
      P('Svarta havet', 43.2, 34, 400, 'Innanhav mellan Europa och Asien, förbundet med Medelhavet via Bosporen.'),
      P('Bottniska viken', 63, 20, 300, 'Östersjöns nordligaste del, mellan Sverige och Finland.'),
      P('Beringssundet', 66, -169, 80, 'Bara cirka 80 km mellan Asien och Nordamerika. Under istiden var det land.'),
      P('Gibraltarsundet', 35.95, -5.6, 40, 'Medelhavets port mot Atlanten – bara 14 km mellan Europa och Afrika.'),
      P('Öresund', 55.9, 12.7, 40, 'Sundet mellan Sverige och Danmark, med Öresundsbron.'),
      P('Bosporen', 41.1, 29.05, 30, 'Sundet genom Istanbul som delar staden mellan Europa och Asien.'),
      P('Engelska kanalen', 50.2, -1.5, 150, 'Mellan Storbritannien och Frankrike, med tunneln under.'),
      P('Malackasundet', 3, 100.5, 200, 'Ett av världens mest trafikerade sund, mellan Malaysia och Sumatra.'),
      P('Panamakanalen', 9.1, -79.7, 40, 'Grävd kanal mellan Atlanten och Stilla havet, öppnad 1914.'),
      P('Suezkanalen', 30.6, 32.3, 60, 'Grävd kanal mellan Medelhavet och Röda havet, öppnad 1869.'),
      P('Hormuzsundet', 26.6, 56.3, 60, 'Smalt sund som en stor del av världens olja fraktas genom.'),
    ] },
    { id: 'topo', name: 'Topografi – högt, lågt, platt och djupt', icon: '⛰️', places: [
      P('Tibetanska platån', 33, 88, 700, '"Världens tak" – en högplatå på över 4 000 meter.'),
      P('Stora slätterna (Great Plains)', 40, -101, 650, 'Väldig slätt i Nordamerika – en gång prärie med bisonhjordar.'),
      P('Grand Canyon', 36.1, -112.1, 60, 'Coloradofloden har grävt en ravin som är upp till 1,8 km djup.'),
      P('Östafrikanska riftdalen', 1, 36.5, 800, 'En spricka där Afrika långsamt delas – här har många av de äldsta människofynden gjorts.'),
      P('Döda havet', 31.5, 35.5, 40, 'Lägsta platsen på land – cirka 430 meter under havsytan. Så salt att man flyter.'),
      P('Marianergraven', 11.35, 142.2, 150, 'Havets djupaste plats – nästan 11 000 meter ner.'),
      P('Pampas', -35, -62, 450, 'Bördiga grässlätter i Argentina och Uruguay.'),
      P('Västsibiriska slätten', 62, 75, 800, 'En av världens största slätter – platt, sumpig och full av olja och gas.'),
      P('Dekanplatån', 17, 77, 550, 'Stor platå som täcker en stor del av södra Indien.'),
      P('Mont Blanc', 45.83, 6.86, 30, 'Alpernas högsta topp, 4 806 meter, på gränsen mellan Frankrike och Italien.'),
      P('Aconcagua', -32.65, -70, 40, 'Amerikas högsta berg, 6 961 meter, i Anderna.'),
      P('Kebnekaise', 67.9, 18.53, 30, 'Sveriges högsta berg, cirka 2 100 meter.'),
      P('Mauna Kea', 19.82, -155.47, 30, 'Räknat från havsbotten högre än Mount Everest – över 10 000 meter.'),
      P('Sognefjorden', 61.1, 6.5, 80, 'Norges längsta fjord – en dal som isen grävde och havet fyllde.'),
      P('Nildeltat', 30.9, 31, 120, 'Där Nilen delar sig och mynnar i Medelhavet – bördig jord som gjorde det gamla Egypten möjligt.'),
      P('Mississippideltat', 29.2, -89.3, 100, 'Floden har byggt land av slam ut i Mexikanska golfen.'),
    ] },
  );

  // Längre quiz per världsdel, byggda av alla platser i alla kategorier
  const cont = ({ lat, lon }) => {
    if (lon < -140 && lat < 30) return 'oceanien';
    if (lon < -25) return lat >= 8 ? 'nordam' : 'sydam';
    if (lat >= 35 && lon <= 40) return 'europa';
    if (lon <= 52 && lat < 37 && !(lon > 34 && lat > 12)) return 'afrika';
    if (lat < -10 && lon > 110) return 'oceanien';
    return 'asien';
  };
  const C = { europa: ['Europa', '🏰'], afrika: ['Afrika', '🦁'], asien: ['Asien', '🏯'], nordam: ['Nordamerika', '🗽'], sydam: ['Sydamerika', '🦜'], oceanien: ['Oceanien', '🦘'] };
  const by = {};
  g.categories.forEach(c => c.places.forEach(p => { const k = cont(p); (by[k] ||= new Map()).has(p.n) || by[k].set(p.n, p); }));
  Object.entries(C).forEach(([k, [name, icon]]) => {
    const places = [...(by[k]?.values() || [])];
    if (places.length >= 8) g.categories.push({ derived: true, id: 'del-' + k, name: `${name} – allt på en gång (${places.length} platser)`, icon, places });
  });
})();
