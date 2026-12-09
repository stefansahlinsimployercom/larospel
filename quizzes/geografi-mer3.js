// Geografi, påfyllning 3: fler sjöar, floder, berg, öknar/parker, öar, hav/sund och natursevärdheter.
// Läggs till i befintliga kategorier (dedupas på namn mot alla platser). Format: P(n, lat, lon, r, more).
(() => {
  const g = (window.TRACKS || []).find(t => t.id === 'geografi'); if (!g) return;
  const P = (n, lat, lon, r, more) => ({ n, lat, lon, ...(r ? { r } : {}), more });
  const add = (id, list) => {
    const c = g.categories.find(x => x.id === id); if (!c) return;
    const have = new Set(); g.categories.forEach(k => (k.places || []).forEach(p => have.add(p.n)));
    list.forEach(p => { if (!have.has(p.n)) { c.places.push(p); have.add(p.n); } });
  };

  add('sjoar', [
    P('Vättern', 58.4, 14.6, 40, 'Sveriges näst största sjö – så klar och djup att vattnet nästan håller dricksvattenkvalitet.'),
    P('Mälaren', 59.5, 17, 50, 'Sveriges tredje största sjö, med Stockholm vid utloppet och över 1 000 öar.'),
    P('Siljan', 60.85, 14.7, 20, 'Sjö i Dalarna som bildades när en meteorit slog ner för cirka 380 miljoner år sedan.'),
    P('Huronsjön', 45, -82, 150, 'En av de fem stora sjöarna i Nordamerika, med världens största sötvattensö, Manitoulin.'),
    P('Michigansjön', 44, -87, 150, 'Den enda av de stora sjöarna som ligger helt inom USA.'),
    P('Eriesjön', 42.2, -81.2, 120, 'Den grundaste av de stora sjöarna – Niagarafallen får sitt vatten härifrån.'),
    P('Ontariosjön', 43.7, -77.8, 100, 'Den minsta av de fem stora sjöarna, med Toronto vid norra stranden.'),
    P('Aralsjön', 45, 60, 150, 'En gång en av världens största sjöar – men den har nästan torkat ut sedan 1960-talet.'),
    P('Stora Björnsjön', 66, -121, 150, 'Kanadensisk sjö på polarcirkeln, Nordamerikas största sjö helt inom ett land.'),
    P('Stora Slavsjön', 61.5, -114, 150, 'Nordamerikas djupaste sjö, cirka 600 meter djup.'),
    P('Nicaraguasjön', 11.6, -85.4, 70, 'Centralamerikas största sjö – den enda sötvattenssjö där det lever hajar.'),
    P('Onegasjön', 61.5, 35.5, 100, 'Europas näst största sjö, i nordvästra Ryssland.'),
    P('Balatonsjön', 46.9, 17.7, 40, 'Centraleuropas största sjö, ofta kallad Ungerns hav.'),
    P('Genèvesjön', 46.45, 6.5, 30, 'Alpsjö mellan Schweiz och Frankrike, med en jättelik fontän, Jet d’Eau.'),
    P('Gardasjön', 45.65, 10.7, 25, 'Italiens största sjö, omgiven av berg och citronlundar.'),
  ]);

  add('floder', [
    P('Lena', 64, 127, 400, 'Sibirisk flod vars delta är ett av världens största och frusen större delen av året.'),
    P('Jenisej', 65, 87, 500, 'Sibirien: en av världens längsta floder, rinner norrut mot Norra ishavet.'),
    P('Orinoco', 7.5, -65, 300, 'Venezuelas stora flod, som delar sig i en ovanlig flodgren – Casiquiare – mot Amazonas.'),
    P('Zambezi', -16.5, 27, 300, 'Afrikas fjärde längsta flod, med Victoriafallen mitt på sträckan.'),
    P('Murray', -34.5, 142, 300, 'Australiens längsta flod, och en livsnerv för jordbruket i sydöst.'),
    P('Indus', 28, 69, 400, 'Pakistans huvudflod, vid vilken en av världens äldsta högkulturer växte fram.'),
    P('Eufrat', 35, 40, 300, 'Flod i Mesopotamien, tillsammans med Tigris vaggan för tidiga stadskulturer.'),
    P('Tigris', 34, 44, 250, 'Flod som rinner genom Bagdad, tvillingflod till Eufrat.'),
    P('Saint Lawrence-floden', 47, -70, 250, 'Förbinder Stora sjöarna med Atlanten och rinner förbi Québec och Montréal.'),
    P('Loire', 47.3, 0.5, 200, 'Frankrikes längsta flod, omgiven av slott i Loiredalen.'),
    P('Elbe', 52, 12, 200, 'Flod från Tjeckien genom Tyskland, med Hamburg nära mynningen.'),
    P('Wisła (Vistula)', 52, 20, 200, 'Polens längsta flod, som rinner genom Kraków och Warszawa.'),
    P('Dnepr', 49, 32, 300, 'Ukrainas stora flod, som rinner genom Kiev.'),
    P('Mackenzie', 66, -129, 400, 'Kanadas längsta flod, som mynnar i Norra ishavet.'),
    P('Paraná', -27, -58, 300, 'Sydamerikas näst längsta flod, med den enorma Itaipudammen.'),
    P('Rhône', 45, 4.8, 150, 'Flod från Alperna genom Lyon som mynnar i Medelhavet.'),
    P('Dalälven', 60.5, 16, 100, 'Svensk flod genom Dalarna och Gästrikland, som mynnar vid Älvkarleby.'),
  ]);

  add('berg', [
    P('Denali', 63.07, -151, 40, 'Nordamerikas högsta berg, 6 190 meter, i Alaska.'),
    P('K2', 35.88, 76.51, 30, 'Världens näst högsta berg, 8 611 meter, och mycket farligare att bestiga än Everest.'),
    P('Matterhorn', 45.98, 7.66, 15, 'Pyramidformad alptopp på gränsen mellan Schweiz och Italien.'),
    P('Fuji', 35.36, 138.73, 25, 'Japans högsta berg, en nästan perfekt kon som är helig för japaner.'),
    P('Etna', 37.75, 14.99, 25, 'Europas högsta och mest aktiva vulkan, på Sicilien.'),
    P('Vesuvius', 40.82, 14.43, 20, 'Vulkanen som begravde staden Pompeji år 79 e.Kr.'),
    P('Kinabalu', 6.08, 116.56, 20, 'Sydostasiens mest kända berg, 4 095 meter, på Borneo.'),
    P('Mount St. Helens', 46.2, -122.18, 20, 'Vulkan i delstaten Washington som fick ett våldsamt utbrott 1980.'),
    P('Elbrus', 43.35, 42.44, 20, 'Europas högsta berg enligt vissa definitioner, 5 642 meter, i Kaukasus.'),
    P('Mount Kenya', -0.15, 37.31, 25, 'Afrikas näst högsta berg, och landet Kenya har fått sitt namn efter det.'),
    P('Krakatau', -6.1, 105.42, 25, 'Vulkanö i Indonesien vars utbrott 1883 hördes på 4 800 kilometers avstånd.'),
    P('Popocatépetl', 19.02, -98.62, 20, 'Aktiv vulkan nära Mexico City – namnet betyder rökande berg.'),
    P('Pyrenéerna', 42.7, 0.5, 200, 'Bergskedja mellan Frankrike och Spanien, med Andorra mitt i.'),
    P('Karpaterna', 47, 25, 400, 'Bågformad bergskedja genom Rumänien, Slovakien och Ukraina.'),
    P('Sarek', 67.3, 17.7, 40, 'Nationalpark i Lappland med Sveriges vildaste fjällvärld.'),
    P('Hekla', 63.99, -19.7, 20, 'Isländsk vulkan som under medeltiden kallades helvetets port.'),
    P('Teide', 28.27, -16.64, 20, 'Spaniens högsta berg, 3 718 meter, på Teneriffa.'),
    P('Kilauea', 19.42, -155.29, 20, 'En av världens mest aktiva vulkaner, på Hawaii.'),
    P('Karakoram', 36, 76, 200, 'Bergskedja med fyra av världens fjorton åttatusenmetersberg, bland andra K2.'),
    P('Drakensberg', -29, 29.3, 200, 'Bergskedja i södra Afrika – namnet betyder drakbergen.'),
    P('Taffelberget', -33.96, 18.4, 15, 'Platt berg ovanför Kapstaden som ofta täcks av ett moln som kallas bordduken.'),
  ]);

  add('oknar', [
    P('Tharöknen', 27, 71, 300, 'Öken i Indien och Pakistan som också kallas Stora indiska öknen.'),
    P('Karakum', 40, 60, 300, 'Öken i Turkmenistan – namnet betyder svart sand.'),
    P('Kyzylkum', 42, 64, 250, 'Öken i Uzbekistan och Kazakstan – namnet betyder röd sand.'),
    P('Negevöknen', 30.6, 34.9, 80, 'Öken i södra Israel, med den enorma Ramonkratern.'),
    P('Sonoraöknen', 32.5, -112.5, 300, 'Öken i USA och Mexiko, hem åt jättekaktusen saguaro.'),
    P('Chihuahuaöknen', 29, -105, 300, 'Nordamerikas största öken, i Mexiko och sydvästra USA.'),
    P('Patagoniska öknen', -43, -68, 400, 'Kall öken i Argentina, Sydamerikas största.'),
    P('Libyska öknen', 26, 26, 600, 'Östra delen av Sahara, mestadels i Egypten och Libyen.'),
    P('Gibsonöknen', -24.5, 125.5, 400, 'Glest befolkad öken i Västaustralien.'),
  ]);

  add('skogar', [
    P('Sundarbans', 22, 89.5, 80, 'Världens största mangroveskog, på gränsen mellan Indien och Bangladesh – hem åt bengaliska tigrar.'),
    P('Everglades', 25.5, -80.9, 60, 'Stort våtmarksområde i Florida med alligatorer och krokodiler.'),
    P('Redwoodskogarna', 41.3, -124, 40, 'Kaliforniska skogar med världens högsta träd, över 110 meter.'),
    P('Fiordland', -45.5, 167.5, 70, 'Nationalpark på Nya Zeelands sydvästra spets, med regnskog och djupa fjordar.'),
    P('Serengeti', -2.33, 34.83, 80, 'Slätt i Tanzania där miljontals gnuer vandrar varje år.'),
    P('Krugerparken', -23.9, 31.5, 80, 'Sydafrikas största nationalpark – här finns alla de fem stora djuren.'),
    P('Okavangodeltat', -19.3, 22.9, 100, 'Flod som aldrig når havet utan sprider ut sig i Kalahariöknen i Botswana.'),
    P('Ngorongorokratern', -3.2, 35.5, 25, 'Jättelik vulkankrater i Tanzania, full av vilda djur.'),
    P('Yosemite', 37.75, -119.55, 40, 'Nationalpark i Kalifornien med höga granitklippor och vattenfall.'),
    P('Banff', 51.5, -116, 60, 'Kanadas äldsta nationalpark, i de kanadensiska klippiga bergen.'),
    P('Torres del Paine', -51, -73, 40, 'Nationalpark i södra Chile med spetsiga granittorn och glaciärer.'),
  ]);

  add('oar', [
    P('Sardinien', 40, 9, 120, 'Medelhavets näst största ö, känd för sina nuraghe-torn från bronsåldern.'),
    P('Korsika', 42.1, 9.1, 70, 'Fransk ö i Medelhavet, där Napoleon föddes.'),
    P('Mallorca', 39.6, 2.95, 40, 'Spansk ö i Medelhavet och en av Europas populäraste semesterdestinationer.'),
    P('Cypern', 35, 33, 90, 'Medelhavsö, delad i en grekisk och en turkisk del.'),
    P('Malta', 35.9, 14.4, 20, 'Liten ö som tillsammans med några mindre bildar en av världens minsta stater.'),
    P('Java', -7.5, 110, 350, 'Indonesiens huvudö – hem åt mer än hälften av landets invånare.'),
    P('Sulawesi', -2, 121, 300, 'Orkidéformad ö i Indonesien.'),
    P('Hokkaido', 43.4, 142.8, 200, 'Japans nordligaste stora ö, känd för snö och vinterspel.'),
    P('Taiwan', 23.7, 121, 150, 'Ö i Sydkinesiska havet, ungefär lika stor som Danmark och Nederländerna tillsammans.'),
    P('Newfoundland', 48.7, -56, 250, 'Kanadensisk ö där vikingar byggde en bosättning för över tusen år sedan.'),
    P('Baffinön', 68, -70, 500, 'Kanadas största ö och en av världens största.'),
    P('Bali', -8.35, 115.1, 60, 'Indonesisk ö känd för sina hinduiska tempel och risterasser.'),
    P('Bornholm', 55.13, 14.92, 25, 'Dansk ö i Östersjön, ofta kallad Östersjöns pärla.'),
    P('Åland', 60.2, 20, 50, 'Självstyrande ögrupp mellan Sverige och Finland där man talar svenska.'),
    P('Lofoten', 68.2, 14.5, 80, 'Norsk ögrupp med branta bergstoppar och fiskelägen norr om polcirkeln.'),
    P('Seychellerna', -4.7, 55.5, 60, 'Ögrupp i Indiska oceanen med vita sandstränder och jättesköldpaddor.'),
    P('Rhodos', 36.2, 28, 40, 'Grekisk ö där en gång en gigantisk staty, Kolossen, sägs ha stått.'),
    P('Santorini', 36.4, 25.4, 15, 'Grekisk vulkanö där en jättelik kraterkant omger bukten.'),
    P('Sachalin', 50, 143, 300, 'Lång, smal rysk ö norr om Japan.'),
    P('Eldslandet', -54, -68, 150, 'Ögrupp på Sydamerikas sydligaste spets, delad mellan Chile och Argentina.'),
  ]);

  add('hav', [
    P('Norska havet', 70, 2, 500, 'Hav mellan Norge, Island och Svalbard.'),
    P('Barents hav', 74, 40, 500, 'Hav norr om Norge och Ryssland, rikt på fisk.'),
    P('Japanska havet', 40, 135, 500, 'Hav mellan Japan och det asiatiska fastlandet.'),
    P('Sydkinesiska havet', 12, 114, 700, 'Stort hav i Sydostasien, ett av världens viktigaste sjöfartsområden.'),
    P('Gula havet', 36, 123, 350, 'Hav mellan Kina och Korea, uppkallat efter lerans gula färg.'),
    P('Sargassohavet', 28, -65, 600, 'Hav utan kust, mitt i Atlanten, fullt av flytande tång.'),
    P('Egeiska havet', 38.8, 25, 200, 'Hav mellan Grekland och Turkiet, med tusentals öar.'),
    P('Joniska havet', 38, 18.5, 200, 'Medelhavsdel väster om Grekland.'),
    P('Tyrrenska havet', 40, 12, 200, 'Medelhavsdel väster om Italien, med vulkanöarna Liparerna.'),
    P('Kattegatt', 57, 11.5, 80, 'Havsområde mellan Sverige och Danmark.'),
    P('Skagerrak', 58, 9, 100, 'Sund mellan Norge, Sverige och Danmark, där Kattegatt tar vid.'),
    P('Irländska sjön', 53.7, -4.8, 150, 'Hav mellan Irland och Storbritannien.'),
    P('Biscayabukten', 45, -5, 250, 'Bukt väster om Frankrike och norra Spanien, känd för stormar.'),
    P('Magellans sund', -53.5, -70.5, 150, 'Sund runt Sydamerikas södra spets, upptäckt av Magellan 1520.'),
    P('Bab el-Mandeb', 12.6, 43.3, 40, 'Smalt sund mellan Jemen och Afrika som leder in i Röda havet.'),
    P('Dardanellerna', 40.2, 26.4, 30, 'Smalt sund i Turkiet som förbinder Egeiska havet och Marmarasjön.'),
    P('Kielkanalen', 54.1, 9.4, 40, 'Kanal genom norra Tyskland, världens mest trafikerade konstgjorda vattenväg.'),
    P('Korintkanalen', 37.93, 22.98, 15, 'Smal grävd kanal i Grekland, bara 6 meter bred.'),
    P('Fundybukten', 45.3, -65.9, 70, 'Bukt i Kanada med världens största tidvatten, över 15 meters skillnad.'),
    P('Kaliforniaviken', 27, -111.5, 250, 'Bukt mellan Mexikos fastland och halvön Baja California.'),
  ]);

  add('topo', [
    P('Victoriafallen', -17.92, 25.86, 20, 'Ett av världens största vattenfall, på gränsen mellan Zambia och Zimbabwe.'),
    P('Nordkap', 71.17, 25.78, 20, 'Europas nordligaste punkt som går att nå med bil, vid Barents hav.'),
    P('Dödsdalen', 36.5, -117, 60, 'Dal i Kalifornien som är Nordamerikas lägsta och varmaste plats.'),
  ]);
})();
