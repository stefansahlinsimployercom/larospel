// Fler ordlistor i Språk (samma format som sprak.js – varje ord på alla språk; zh = tecken|pinyin).
(function () {
  const s = (window.TRACKS || []).find(t => t.id === 'sprak');
  if (!s) return;
  s.categories.push(
    { id: 'hemmet', name: 'Hemmet', icon: '🛋️', words: [
      { sv: 'kök', en: 'kitchen', es: 'cocina', pt: 'cozinha', ru: 'кухня', zh: '厨房|chúfáng', de: 'Küche', fr: 'cuisine', it: 'cucina' },
      { sv: 'sovrum', en: 'bedroom', es: 'dormitorio/habitación', pt: 'quarto', ru: 'спальня', zh: '卧室|wòshì', de: 'Schlafzimmer', fr: 'chambre', it: 'camera da letto/camera' },
      { sv: 'badrum', en: 'bathroom', es: 'baño', pt: 'banheiro/casa de banho', ru: 'ванная', zh: '浴室|yùshì', de: 'Badezimmer/Bad', fr: 'salle de bains/salle de bain', it: 'bagno' },
      { sv: 'säng', en: 'bed', es: 'cama', pt: 'cama', ru: 'кровать', zh: '床|chuáng', de: 'Bett', fr: 'lit', it: 'letto' },
      { sv: 'soffa', en: 'sofa/couch', es: 'sofá', pt: 'sofá', ru: 'диван', zh: '沙发|shāfā', de: 'Sofa', fr: 'canapé', it: 'divano' },
      { sv: 'lampa', en: 'lamp', es: 'lámpara', pt: 'lâmpada/luminária', ru: 'лампа', zh: '灯|dēng', de: 'Lampe', fr: 'lampe', it: 'lampada' },
      { sv: 'spegel', en: 'mirror', es: 'espejo', pt: 'espelho', ru: 'зеркало', zh: '镜子|jìngzi', de: 'Spiegel', fr: 'miroir', it: 'specchio' },
      { sv: 'kudde', en: 'pillow/cushion', es: 'almohada/cojín', pt: 'travesseiro/almofada', ru: 'подушка', zh: '枕头|zhěntou', de: 'Kissen', fr: 'oreiller/coussin', it: 'cuscino' },
      { sv: 'kylskåp', en: 'fridge/refrigerator', es: 'nevera/refrigerador', pt: 'geladeira/frigorífico', ru: 'холодильник', zh: '冰箱|bīngxiāng', de: 'Kühlschrank', fr: 'réfrigérateur/frigo', it: 'frigorifero/frigo' },
      { sv: 'golv', en: 'floor', es: 'suelo/piso', pt: 'chão/piso', ru: 'пол', zh: '地板|dìbǎn', de: 'Boden/Fußboden', fr: 'sol/plancher', it: 'pavimento' },
      { sv: 'vägg', en: 'wall', es: 'pared', pt: 'parede', ru: 'стена', zh: '墙|qiáng', de: 'Wand', fr: 'mur', it: 'parete/muro' },
      { sv: 'trappa', en: 'stairs/staircase', es: 'escalera', pt: 'escada', ru: 'лестница', zh: '楼梯|lóutī', de: 'Treppe', fr: 'escalier', it: 'scala' },
    ] },
    { id: 'resor', name: 'Resor', icon: '🧳', words: [
      { sv: 'tåg', en: 'train', es: 'tren', pt: 'trem/comboio', ru: 'поезд', zh: '火车|huǒchē', de: 'Zug', fr: 'train', it: 'treno' },
      { sv: 'flygplan', en: 'airplane/plane/aeroplane', es: 'avión', pt: 'avião', ru: 'самолёт/самолет', zh: '飞机|fēijī', de: 'Flugzeug', fr: 'avion', it: 'aereo' },
      { sv: 'buss', en: 'bus', es: 'autobús', pt: 'ônibus/autocarro', ru: 'автобус', zh: '公交车|gōngjiāochē', de: 'Bus', fr: 'bus/autobus', it: 'autobus' },
      { sv: 'båt', en: 'boat', es: 'barco', pt: 'barco', ru: 'лодка', zh: '船|chuán', de: 'Boot', fr: 'bateau', it: 'barca' },
      { sv: 'cykel', en: 'bicycle/bike', es: 'bicicleta', pt: 'bicicleta', ru: 'велосипед', zh: '自行车|zìxíngchē', de: 'Fahrrad', fr: 'vélo', it: 'bicicletta/bici' },
      { sv: 'flygplats', en: 'airport', es: 'aeropuerto', pt: 'aeroporto', ru: 'аэропорт', zh: '机场|jīchǎng', de: 'Flughafen', fr: 'aéroport', it: 'aeroporto' },
      { sv: 'station', en: 'station', es: 'estación', pt: 'estação', ru: 'вокзал/станция', zh: '车站|chēzhàn', de: 'Bahnhof/Station', fr: 'gare/station', it: 'stazione' },
      { sv: 'hotell', en: 'hotel', es: 'hotel', pt: 'hotel', ru: 'гостиница/отель', zh: '酒店|jiǔdiàn/旅馆|lǚguǎn', de: 'Hotel', fr: 'hôtel', it: 'albergo/hotel' },
      { sv: 'biljett', en: 'ticket', es: 'billete/boleto', pt: 'bilhete/passagem', ru: 'билет', zh: '票|piào', de: 'Fahrkarte/Ticket', fr: 'billet/ticket', it: 'biglietto' },
      { sv: 'karta', en: 'map', es: 'mapa', pt: 'mapa', ru: 'карта', zh: '地图|dìtú', de: 'Karte/Landkarte', fr: 'carte/plan', it: 'mappa/cartina' },
      { sv: 'resväska', en: 'suitcase', es: 'maleta', pt: 'mala', ru: 'чемодан', zh: '行李箱|xínglixiāng', de: 'Koffer', fr: 'valise', it: 'valigia' },
      { sv: 'strand', en: 'beach', es: 'playa', pt: 'praia', ru: 'пляж', zh: '海滩|hǎitān', de: 'Strand', fr: 'plage', it: 'spiaggia' },
    ] },
  );
})();
