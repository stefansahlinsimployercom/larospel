// Latinläge: vetenskapliga namn för djuren i Zoologi (track.latin) och för organen i Människokroppen
// (där står latinet redan i parentes i namnet – track.latinFromName). Slås på med en ruta på ämnessidan (sort.js).
// För djurgrupper (t.ex. Val, Fjäril) anges gruppens latinska namn.
(() => {
  const TR = id => (window.TRACKS || []).find(t => t.id === id);
  const z = TR('zoologi');
  if (z) z.latin = {
    'Val': 'Cetacea (valar)', 'Delfin': 'Delphinidae (delfiner)', 'Fladdermus': 'Chiroptera (fladdermöss)', 'Näbbdjur': 'Ornithorhynchus anatinus',
    'Säl': 'Phocidae (äkta sälar)', 'Elefant': 'Elephantidae (elefanter)', 'Pingvin': 'Spheniscidae (pingviner)', 'Struts': 'Struthio camelus',
    'Kiwi': 'Apteryx', 'Örn': 'Aquila', 'Uggla': 'Strigiformes (ugglor)', 'Papegoja': 'Psittaciformes (papegojfåglar)',
    'Krokodil': 'Crocodylidae (krokodiler)', 'Sköldpadda': 'Testudines (sköldpaddor)', 'Orm': 'Serpentes (ormar)', 'Kameleont': 'Chamaeleonidae',
    'Ödla': 'Lacertilia (ödlor)', 'Groda': 'Rana', 'Padda': 'Bufo bufo', 'Salamander': 'Salamandra salamandra', 'Axolotl': 'Ambystoma mexicanum',
    'Haj': 'Selachimorpha (hajar)', 'Sjöhäst': 'Hippocampus', 'Ål': 'Anguilla anguilla', 'Lax': 'Salmo salar', 'Clownfisk': 'Amphiprion ocellaris',
    'Fjäril': 'Lepidoptera (fjärilar)', 'Myra': 'Formicidae (myror)', 'Bi': 'Apis mellifera', 'Nyckelpiga': 'Coccinella septempunctata',
    'Gräshoppa': 'Caelifera (gräshoppor)', 'Mygga': 'Culicidae (stickmyggor)', 'Igelkott': 'Erinaceus europaeus', 'Sjöko': 'Sirenia (sjökor)',
    'Kolibri': 'Trochilidae (kolibrier)', 'Flamingo': 'Phoenicopterus', 'Blindorm': 'Anguis fragilis', 'Gecko': 'Gekkota (geckoödlor)',
    'Vattensalamander': 'Lissotriton vulgaris', 'Valhaj': 'Rhincodon typus', 'Rocka': 'Batoidea (rockor)', 'Trollslända': 'Odonata (trollsländor)',
    'Geting': 'Vespula vulgaris', 'Lejon': 'Panthera leo', 'Zebra': 'Equus quagga', 'Giraff': 'Giraffa camelopardalis', 'Flodhäst': 'Hippopotamus amphibius',
    'Gorilla': 'Gorilla gorilla', 'Surikat': 'Suricata suricatta', 'Jättepanda': 'Ailuropoda melanoleuca', 'Tiger': 'Panthera tigris',
    'Orangutang': 'Pongo pygmaeus', 'Komodovaran': 'Varanus komodoensis', 'Snöleopard': 'Panthera uncia', 'Asiatisk elefant': 'Elephas maximus',
    'Visent': 'Bison bonasus', 'Alpstenbock': 'Capra ibex', 'Gems': 'Rupicapra rupicapra', 'Iberiskt lodjur': 'Lynx pardinus', 'Grottolm': 'Proteus anguinus',
    'Bisonoxe': 'Bison bison', 'Tvättbjörn': 'Procyon lotor', 'Präriehund': 'Cynomys ludovicianus', 'Vithövdad havsörn': 'Haliaeetus leucocephalus',
    'Grizzlybjörn': 'Ursus arctos horribilis', 'Skunk': 'Mephitis mephitis', 'Lama': 'Lama glama', 'Capybara': 'Hydrochoerus hydrochaeris',
    'Andeskondor': 'Vultur gryphus', 'Piraya': 'Pygocentrus nattereri', 'Anakonda': 'Eunectes murinus', 'Känguru': 'Macropodidae (kängurudjur)',
    'Koala': 'Phascolarctos cinereus', 'Vombat': 'Vombatus ursinus', 'Tasmansk djävul': 'Sarcophilus harrisii', 'Okapi': 'Okapia johnstoni',
    'Lemur': 'Lemuroidea (lemurer)', 'Schimpans': 'Pan troglodytes', 'Jak': 'Bos grunniens', 'Röd panda': 'Ailurus fulgens', 'Kungskobra': 'Ophiophagus hannah',
    'Alpmurmeldjur': 'Marmota marmota', 'Virginiaopossum': 'Didelphis virginiana', 'Prärievarg (coyote)': 'Canis latrans', 'Amazondelfin': 'Inia geoffrensis',
    'Vikunja': 'Vicugna vicugna', 'Dingo': 'Canis dingo', 'Kea': 'Nestor notabilis', 'Ko': 'Bos taurus', 'Kanin': 'Oryctolagus cuniculus', 'Varg': 'Canis lupus',
    'Isbjörn': 'Ursus maritimus', 'Späckhuggare': 'Orcinus orca', 'Gepard': 'Acinonyx jubatus', 'Brunbjörn': 'Ursus arctos', 'Gris': 'Sus scrofa domesticus',
    'Råtta': 'Rattus norvegicus', 'Kråka': 'Corvus cornix', 'Räv': 'Vulpes vulpes',
  };
  const k = TR('kroppen');
  if (k) k.latinFromName = true;
})();
