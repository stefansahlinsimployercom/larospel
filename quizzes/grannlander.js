// 🧭 Gränsar till – landgränser för alla länder som har en landgräns (öar utan landgräns saknas). Motor: grannar.js (speltyp: borders).
// Format: en rad per land, "Land: granne, granne, …". Gränserna ska vara ömsesidiga – tools/ eller kontrollen i grannar.js varnar annars.
// Skrivet från minnet och inte källkontrollerat. Bara landgränser räknas (inte broar, färjor eller sjögränser), och bara självständiga stater + Kosovo.
// Vissa länder har även gränser via utomeuropeiska områden (t.ex. Frankrike mot Brasilien via Franska Guyana) – de räknas inte här, utan nämns i NOTES.
window.GRANNAR = {
  alias: {
    'Tchad': ['Tjad'], 'DR Kongo': ['Kongo-Kinshasa', 'Demokratiska republiken Kongo', 'Kongo Kinshasa'], 'Republiken Kongo': ['Kongo-Brazzaville', 'Kongo', 'Kongo Brazzaville'],
    'USA': ['Förenta staterna', 'Förenta Staterna', 'Amerikas förenta stater', 'United States'], 'Storbritannien': ['Förenade kungariket', 'UK', 'England', 'Skottland'],
    'Kazakstan': ['Kazakhstan'], 'Uzbekistan': ['Usbekistan'], 'Östtimor': ['Timor-Leste', 'Timor Leste'], 'Eswatini': ['Swaziland'], 'Myanmar': ['Burma'],
    'Nordmakedonien': ['Makedonien'], 'Bosnien och Hercegovina': ['Bosnien', 'Bosnien-Hercegovina', 'Bosnien Hercegovina'], 'Tjeckien': ['Tjeckiska republiken'],
    'Vitryssland': ['Belarus'], 'Elfenbenskusten': ['Côte d’Ivoire', 'Cote d Ivoire'], 'Centralafrikanska republiken': ['Centralafrika'], 'Moldavien': ['Moldova'],
    'Förenade Arabemiraten': ['Emiraten', 'UAE', 'Arabemiraten'], 'Tadzjikistan': ['Tajikistan', 'Tadjikistan'], 'Kirgizistan': ['Kirgizien', 'Kyrgyzstan'],
    'Nederländerna': ['Holland'], 'Tyskland': ['Germany'], 'Frankrike': ['France'], 'Spanien': ['Spain'], 'Italien': ['Italy'], 'Kina': ['China'], 'Ryssland': ['Russia'],
    'Indien': ['India'], 'Brasilien': ['Brazil'], 'Mexiko': ['Mexico'], 'Kanada': ['Canada'], 'Sydafrika': ['Sydafrika'], 'Schweiz': ['Switzerland'], 'Österrike': ['Austria'],
    'Polen': ['Poland'], 'Norge': ['Norway'], 'Sverige': ['Sweden'], 'Finland': ['Finland'], 'Turkiet': ['Turkey'], 'Grekland': ['Greece'], 'Egypten': ['Egypt'],
    'Ungern': ['Hungary'], 'Rumänien': ['Romania'], 'Ukraina': ['Ukraine'], 'Danmark': ['Denmark'], 'Belgien': ['Belgium'], 'Irland': ['Ireland'], 'Peru': ['Peru'],
    'Kroatien': ['Croatia'], 'Slovenien': ['Slovenia'], 'Serbien': ['Serbia'], 'Albanien': ['Albania'], 'Bulgarien': ['Bulgaria'], 'Litauen': ['Lithuania'], 'Lettland': ['Latvia'], 'Estland': ['Estonia'],
    'Saudiarabien': ['Saudi-Arabien', 'Saudi Arabia'], 'Irak': ['Iraq'], 'Libanon': ['Lebanon'], 'Syrien': ['Syria'], 'Jordanien': ['Jordan'], 'Jemen': ['Yemen'], 'Libyen': ['Libya'],
    'Marocko': ['Morocco'], 'Algeriet': ['Algeria'], 'Tunisien': ['Tunisia'], 'Etiopien': ['Ethiopia'], 'Somalia': ['Somalia'], 'Sydsudan': ['Sydsudan'], 'Kamerun': ['Cameroon'],
    'Zimbabwe': ['Zimbabwe'], 'Moçambique': ['Mozambique', 'Mocambique'], 'Namibia': ['Namibia'], 'Botswana': ['Botswana'], 'Angola': ['Angola'], 'Zambia': ['Zambia'], 'Tanzania': ['Tanzania'],
    'Nya Guinea': ['Papua'], 'Papua Nya Guinea': ['Papua Nya Guinea', 'Papua'], 'Thailand': ['Thailand'], 'Vietnam': ['Vietnam'], 'Kambodja': ['Cambodia'], 'Laos': ['Laos'],
    'Nordkorea': ['Nordkorea'], 'Sydkorea': ['Sydkorea'], 'Mongoliet': ['Mongolia'], 'Afghanistan': ['Afghanistan'], 'Pakistan': ['Pakistan'], 'Bangladesh': ['Bangladesh'],
    'Armenien': ['Armenia'], 'Azerbajdzjan': ['Azerbaijan', 'Azerbadjan'], 'Georgien': ['Georgia'], 'Luxemburg': ['Luxembourg'], 'Liechtenstein': ['Liechtenstein'],
    'Vatikanstaten': ['Vatikanen', 'Vatican'], 'San Marino': ['San Marino'], 'Argentina': ['Argentina'], 'Chile': ['Chile'], 'Colombia': ['Colombia', 'Kolumbien'], 'Venezuela': ['Venezuela'],
    'Dominikanska republiken': ['Dominikanska'], 'Guatemala': ['Guatemala'], 'Honduras': ['Honduras'], 'Surinam': ['Suriname'], 'Guyana': ['Guyana'], 'Paraguay': ['Paraguay'],
    'Sierra Leone': ['Sierra Leone'], 'Guinea-Bissau': ['Guinea Bissau'], 'Burkina Faso': ['Burkina'], 'Ekvatorialguinea': ['Ekvatorial-Guinea', 'Ekvatorial Guinea'], 'Malawi': ['Malawi'],
  },
  // Länder per världsdel (det första avsnittet för varje land). Ryssland räknas till Europa; Turkiet, Kaukasus och Centralasien till Asien.
  E: `Albanien: Montenegro, Kosovo, Nordmakedonien, Grekland
Andorra: Frankrike, Spanien
Belgien: Frankrike, Luxemburg, Nederländerna, Tyskland
Bosnien och Hercegovina: Kroatien, Serbien, Montenegro
Bulgarien: Rumänien, Serbien, Nordmakedonien, Grekland, Turkiet
Danmark: Tyskland
Estland: Lettland, Ryssland
Finland: Sverige, Norge, Ryssland
Frankrike: Belgien, Luxemburg, Tyskland, Schweiz, Italien, Monaco, Andorra, Spanien
Grekland: Albanien, Nordmakedonien, Bulgarien, Turkiet
Irland: Storbritannien
Italien: Frankrike, Schweiz, Österrike, Slovenien, San Marino, Vatikanstaten
Kosovo: Serbien, Nordmakedonien, Albanien, Montenegro
Kroatien: Slovenien, Ungern, Serbien, Bosnien och Hercegovina, Montenegro
Lettland: Estland, Litauen, Ryssland, Vitryssland
Liechtenstein: Schweiz, Österrike
Litauen: Lettland, Vitryssland, Polen, Ryssland
Luxemburg: Belgien, Frankrike, Tyskland
Moldavien: Rumänien, Ukraina
Monaco: Frankrike
Montenegro: Kroatien, Bosnien och Hercegovina, Serbien, Kosovo, Albanien
Nederländerna: Belgien, Tyskland
Nordmakedonien: Kosovo, Serbien, Bulgarien, Grekland, Albanien
Norge: Sverige, Finland, Ryssland
Polen: Tyskland, Tjeckien, Slovakien, Ukraina, Vitryssland, Litauen, Ryssland
Portugal: Spanien
Rumänien: Ukraina, Moldavien, Bulgarien, Serbien, Ungern
Ryssland: Norge, Finland, Estland, Lettland, Litauen, Polen, Vitryssland, Ukraina, Georgien, Azerbajdzjan, Kazakstan, Kina, Mongoliet, Nordkorea
San Marino: Italien
Schweiz: Tyskland, Frankrike, Italien, Liechtenstein, Österrike
Serbien: Ungern, Rumänien, Bulgarien, Nordmakedonien, Kosovo, Montenegro, Bosnien och Hercegovina, Kroatien
Slovakien: Polen, Ukraina, Ungern, Österrike, Tjeckien
Slovenien: Italien, Österrike, Ungern, Kroatien
Spanien: Portugal, Frankrike, Andorra
Storbritannien: Irland
Sverige: Norge, Finland
Tjeckien: Tyskland, Polen, Slovakien, Österrike
Tyskland: Danmark, Polen, Tjeckien, Österrike, Schweiz, Frankrike, Luxemburg, Belgien, Nederländerna
Ukraina: Polen, Slovakien, Ungern, Rumänien, Moldavien, Vitryssland, Ryssland
Ungern: Slovakien, Ukraina, Rumänien, Serbien, Kroatien, Slovenien, Österrike
Vatikanstaten: Italien
Vitryssland: Polen, Litauen, Lettland, Ryssland, Ukraina
Österrike: Tyskland, Tjeckien, Slovakien, Ungern, Slovenien, Italien, Schweiz, Liechtenstein`,
  A: `Afghanistan: Pakistan, Iran, Turkmenistan, Uzbekistan, Tadzjikistan, Kina
Armenien: Georgien, Azerbajdzjan, Iran, Turkiet
Azerbajdzjan: Ryssland, Georgien, Armenien, Iran, Turkiet
Bangladesh: Indien, Myanmar
Bhutan: Indien, Kina
Brunei: Malaysia
Förenade Arabemiraten: Oman, Saudiarabien
Georgien: Ryssland, Azerbajdzjan, Armenien, Turkiet
Indien: Pakistan, Kina, Nepal, Bhutan, Bangladesh, Myanmar
Indonesien: Malaysia, Papua Nya Guinea, Östtimor
Irak: Turkiet, Iran, Kuwait, Saudiarabien, Jordanien, Syrien
Iran: Turkiet, Irak, Armenien, Azerbajdzjan, Turkmenistan, Afghanistan, Pakistan
Israel: Libanon, Syrien, Jordanien, Egypten
Jemen: Saudiarabien, Oman
Jordanien: Syrien, Irak, Saudiarabien, Israel
Kambodja: Thailand, Laos, Vietnam
Kazakstan: Ryssland, Kina, Kirgizistan, Uzbekistan, Turkmenistan
Kina: Mongoliet, Ryssland, Nordkorea, Vietnam, Laos, Myanmar, Indien, Bhutan, Nepal, Pakistan, Afghanistan, Tadzjikistan, Kirgizistan, Kazakstan
Kirgizistan: Kazakstan, Uzbekistan, Tadzjikistan, Kina
Kuwait: Irak, Saudiarabien
Laos: Kina, Vietnam, Kambodja, Thailand, Myanmar
Libanon: Syrien, Israel
Malaysia: Thailand, Indonesien, Brunei
Mongoliet: Ryssland, Kina
Myanmar: Bangladesh, Indien, Kina, Laos, Thailand
Nepal: Indien, Kina
Nordkorea: Kina, Ryssland, Sydkorea
Oman: Förenade Arabemiraten, Saudiarabien, Jemen
Pakistan: Indien, Kina, Afghanistan, Iran
Papua Nya Guinea: Indonesien
Qatar: Saudiarabien
Saudiarabien: Jordanien, Irak, Kuwait, Qatar, Förenade Arabemiraten, Oman, Jemen
Sydkorea: Nordkorea
Syrien: Turkiet, Irak, Jordanien, Israel, Libanon
Tadzjikistan: Uzbekistan, Kirgizistan, Kina, Afghanistan
Thailand: Myanmar, Laos, Kambodja, Malaysia
Turkiet: Grekland, Bulgarien, Georgien, Armenien, Azerbajdzjan, Iran, Irak, Syrien
Turkmenistan: Kazakstan, Uzbekistan, Afghanistan, Iran
Uzbekistan: Kazakstan, Kirgizistan, Tadzjikistan, Afghanistan, Turkmenistan
Vietnam: Kina, Laos, Kambodja
Östtimor: Indonesien`,
  F: `Algeriet: Marocko, Tunisien, Libyen, Niger, Mali, Mauretanien
Angola: DR Kongo, Zambia, Namibia, Republiken Kongo
Benin: Togo, Burkina Faso, Niger, Nigeria
Botswana: Namibia, Zambia, Zimbabwe, Sydafrika
Burkina Faso: Mali, Niger, Benin, Togo, Ghana, Elfenbenskusten
Burundi: Rwanda, Tanzania, DR Kongo
Centralafrikanska republiken: Tchad, Sudan, Sydsudan, DR Kongo, Republiken Kongo, Kamerun
DR Kongo: Republiken Kongo, Centralafrikanska republiken, Sydsudan, Uganda, Rwanda, Burundi, Tanzania, Zambia, Angola
Djibouti: Eritrea, Etiopien, Somalia
Egypten: Libyen, Sudan, Israel
Ekvatorialguinea: Kamerun, Gabon
Elfenbenskusten: Liberia, Guinea, Mali, Burkina Faso, Ghana
Eritrea: Sudan, Etiopien, Djibouti
Eswatini: Sydafrika, Moçambique
Etiopien: Eritrea, Djibouti, Somalia, Kenya, Sydsudan, Sudan
Gabon: Ekvatorialguinea, Kamerun, Republiken Kongo
Gambia: Senegal
Ghana: Elfenbenskusten, Burkina Faso, Togo
Guinea: Guinea-Bissau, Senegal, Mali, Elfenbenskusten, Liberia, Sierra Leone
Guinea-Bissau: Senegal, Guinea
Kamerun: Nigeria, Tchad, Centralafrikanska republiken, Republiken Kongo, Gabon, Ekvatorialguinea
Kenya: Etiopien, Somalia, Tanzania, Uganda, Sydsudan
Lesotho: Sydafrika
Liberia: Sierra Leone, Guinea, Elfenbenskusten
Libyen: Tunisien, Algeriet, Niger, Tchad, Sudan, Egypten
Malawi: Zambia, Tanzania, Moçambique
Mali: Algeriet, Niger, Burkina Faso, Elfenbenskusten, Guinea, Senegal, Mauretanien
Marocko: Algeriet
Mauretanien: Mali, Senegal, Algeriet
Moçambique: Tanzania, Malawi, Zambia, Zimbabwe, Sydafrika, Eswatini
Namibia: Angola, Zambia, Botswana, Sydafrika
Niger: Algeriet, Libyen, Tchad, Nigeria, Benin, Burkina Faso, Mali
Nigeria: Benin, Niger, Tchad, Kamerun
Republiken Kongo: Gabon, Kamerun, Centralafrikanska republiken, DR Kongo, Angola
Rwanda: Uganda, Tanzania, Burundi, DR Kongo
Senegal: Mauretanien, Mali, Guinea, Guinea-Bissau, Gambia
Sierra Leone: Guinea, Liberia
Somalia: Etiopien, Kenya, Djibouti
Sudan: Egypten, Libyen, Tchad, Centralafrikanska republiken, Sydsudan, Etiopien, Eritrea
Sydafrika: Namibia, Botswana, Zimbabwe, Moçambique, Eswatini, Lesotho
Sydsudan: Sudan, Etiopien, Kenya, Uganda, DR Kongo, Centralafrikanska republiken
Tanzania: Kenya, Uganda, Rwanda, Burundi, DR Kongo, Zambia, Malawi, Moçambique
Tchad: Libyen, Sudan, Centralafrikanska republiken, Kamerun, Nigeria, Niger
Togo: Ghana, Burkina Faso, Benin
Tunisien: Algeriet, Libyen
Uganda: Sydsudan, Kenya, Tanzania, Rwanda, DR Kongo
Zambia: DR Kongo, Tanzania, Malawi, Moçambique, Zimbabwe, Botswana, Namibia, Angola
Zimbabwe: Zambia, Moçambique, Sydafrika, Botswana`,
  M: `Argentina: Chile, Bolivia, Paraguay, Brasilien, Uruguay
Belize: Mexiko, Guatemala
Bolivia: Peru, Brasilien, Paraguay, Argentina, Chile
Brasilien: Uruguay, Argentina, Paraguay, Bolivia, Peru, Colombia, Venezuela, Guyana, Surinam
Chile: Peru, Bolivia, Argentina
Colombia: Venezuela, Brasilien, Peru, Ecuador, Panama
Costa Rica: Nicaragua, Panama
Dominikanska republiken: Haiti
Ecuador: Colombia, Peru
El Salvador: Guatemala, Honduras
Guatemala: Mexiko, Belize, Honduras, El Salvador
Guyana: Venezuela, Brasilien, Surinam
Haiti: Dominikanska republiken
Honduras: Guatemala, El Salvador, Nicaragua
Kanada: USA
Mexiko: USA, Guatemala, Belize
Nicaragua: Honduras, Costa Rica
Panama: Costa Rica, Colombia
Paraguay: Bolivia, Brasilien, Argentina
Peru: Ecuador, Colombia, Brasilien, Bolivia, Chile
Surinam: Guyana, Brasilien
Uruguay: Argentina, Brasilien
USA: Kanada, Mexiko
Venezuela: Colombia, Brasilien, Guyana`,
  // Extra upplysningar som visas efter svaret
  notes: {
    'Frankrike': 'Via Franska Guyana (en del av Frankrike) gränsar Frankrike också till Brasilien och Surinam. Här räknas bara grannar på fastlandet i Europa.',
    'Brasilien': 'Gränsar till alla länder i Sydamerika utom Chile och Ecuador. (Franska Guyana, som tillhör Frankrike, ligger också på gränsen.)',
    'Ryssland': 'Ryssland har 14 grannländer på land – lika många som Kina, världens högsta antal. (Kaliningrad gränsar dessutom till Polen och Litauen.)',
    'Kina': 'Kina har 14 grannländer – lika många som Ryssland, världens högsta antal.',
    'Spanien': 'Spanien har också landgräns mot Marocko (vid Ceuta och Melilla) och mot Storbritannien (Gibraltar). Här räknas bara de tre grannarna på fastlandet i Europa.',
    'Marocko': 'Västsahara och de spanska städerna Ceuta och Melilla gör Marockos gränser knepiga. Här räknas bara Algeriet.',
    'Danmark': 'Danmarks enda landgräns går mot Tyskland. Bron till Sverige är ingen landgräns.',
    'Storbritannien': 'Enda landgränsen går mellan Nordirland och Irland (ca 500 km).',
    'Irland': 'Enda landgränsen går mot Nordirland, som tillhör Storbritannien.',
    'Portugal': 'Portugals enda granne är Spanien.',
    'Kosovo': 'Kosovo förklarade sig självständigt från Serbien 2008 och erkänns av många, men inte alla, länder.',
    'Östtimor': 'Östtimor delar ön Timor med Indonesien.',
    'Papua Nya Guinea': 'Delar ön Nya Guinea med Indonesien.',
    'Brunei': 'Brunei består av två delar som båda omges av den malaysiska delstaten Sarawak.',
    'Lesotho': 'En enklav: helt omgivet av ett enda land, Sydafrika.',
    'San Marino': 'En enklav: helt omgivet av ett enda land, Italien.',
    'Vatikanstaten': 'En enklav: helt omgiven av ett enda land, Italien. Världens minsta stat.',
    'Gambia': 'Gambia ligger som en smal remsa längs floden och omges på tre sidor av Senegal.',
    'Qatar': 'Qatars enda landgräns går mot Saudiarabien.',
    'Sydkorea': 'Sydkoreas enda landgräns går mot Nordkorea.',
    'Kanada': 'Bara en granne, USA – men världens längsta landgräns (ca 8 900 km, inklusive Alaska).',
    'USA': 'Grannar är Kanada (även vid Alaska) och Mexiko.',
    'Uzbekistan': 'Ett av bara två länder i världen som är dubbelt instängda: inget av grannländerna har kust. Det andra är Liechtenstein.',
    'Liechtenstein': 'Ett av bara två länder i världen som är dubbelt instängda: inget av grannländerna har kust. Det andra är Uzbekistan.',
    'Etiopien': 'Etiopien har varit landlåst sedan Eritrea blev självständigt 1993.',
    'Tyskland': 'Tyskland har nio grannländer – flest i Europa efter Ryssland.',
    'DR Kongo': 'Nio grannländer, bland de flesta i Afrika.',
  },
};
