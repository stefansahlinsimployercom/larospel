// Största städerna: tio länder till – och för alla länder står källa, år och räknesätt i quizets titel (städer räknas olika: kommun, tätort eller storstadsområde).
// Folkmängderna i info är avrundade och kan skilja några procent mot andra källor. Format: { id, title, time, items: [{ q, a: [godkända svar], info }] }.
(() => {
  const t = (window.TRACKS || []).find(x => x.id === 'storstader'); if (!t) return;
  // Titlar med källa, år och räknesätt för de fem befintliga
  const titles = {
    'storstader/sverige': 'Sveriges 10 största tätorter (SCB, 2020 – tätorter, inte kommuner)',
    'storstader/tyskland': 'Tysklands 10 största städer (Destatis, 2022 – kommuner)',
    'storstader/frankrike': 'Frankrikes 10 största städer (INSEE, 2021 – kommuner, inte storstadsområden)',
    'storstader/italien': 'Italiens 10 största städer (Istat, 2022 – kommuner)',
    'storstader/spanien': 'Spaniens 10 största städer (INE, 2022 – kommuner)',
  };
  t.quizzes.forEach(q => { if (titles[q.id]) q.title = titles[q.id]; });
  const have = new Set(t.quizzes.map(q => q.id));
  const rank = (id, title, rows) => { if (have.has(id)) return; have.add(id);
    t.quizzes.push({ id, title, time: 300, items: rows.map(([names, pop], k) => ({ q: `Nr ${k + 1}`, a: names, info: pop })) }); };

  rank('storstader/usa', 'USA:s 10 största städer (Census Bureau, 2020 – städer inom stadsgränsen)', [
    [['New York', 'New York City'], 'ca 8,8 miljoner'], [['Los Angeles'], 'ca 3,9 miljoner'], [['Chicago'], 'ca 2,75 miljoner'], [['Houston'], 'ca 2,3 miljoner'],
    [['Phoenix'], 'ca 1,6 miljoner'], [['Philadelphia'], 'ca 1,6 miljoner'], [['San Antonio'], 'ca 1,4 miljoner'], [['San Diego'], 'ca 1,4 miljoner'],
    [['Dallas'], 'ca 1,3 miljoner'], [['San Jose'], 'ca 1,0 miljon'] ]);
  rank('storstader/brasilien', 'Brasiliens 10 största städer (IBGE, folkräkning 2022 – kommuner)', [
    [['São Paulo', 'Sao Paulo'], 'ca 11,4 miljoner'], [['Rio de Janeiro', 'Rio'], 'ca 6,2 miljoner'], [['Brasília', 'Brasilia'], 'ca 2,8 miljoner'], [['Fortaleza'], 'ca 2,4 miljoner'],
    [['Salvador'], 'ca 2,4 miljoner'], [['Belo Horizonte'], 'ca 2,3 miljoner'], [['Manaus'], 'ca 2,1 miljoner'], [['Curitiba'], 'ca 1,8 miljoner'],
    [['Recife'], 'ca 1,5 miljoner'], [['Goiânia', 'Goiania'], 'ca 1,4 miljoner'] ]);
  rank('storstader/kanada', 'Kanadas 10 största städer (Statistics Canada, folkräkning 2021 – kommuner)', [
    [['Toronto'], 'ca 2,8 miljoner'], [['Montréal', 'Montreal'], 'ca 1,8 miljoner'], [['Calgary'], 'ca 1,3 miljoner'], [['Ottawa'], 'ca 1,0 miljon'],
    [['Edmonton'], 'ca 1,0 miljon'], [['Winnipeg'], 'ca 750 000'], [['Mississauga'], 'ca 720 000'], [['Vancouver'], 'ca 660 000'],
    [['Brampton'], 'ca 655 000'], [['Hamilton'], 'ca 570 000'] ]);
  rank('storstader/japan', 'Japans 10 största städer (folkräkning 2020 – kommuner; Tokyo = de 23 stadsdelarna)', [
    [['Tokyo', 'Tokio'], 'ca 9,6 miljoner'], [['Yokohama'], 'ca 3,8 miljoner'], [['Osaka'], 'ca 2,75 miljoner'], [['Nagoya'], 'ca 2,3 miljoner'],
    [['Sapporo'], 'ca 2,0 miljoner'], [['Fukuoka'], 'ca 1,6 miljoner'], [['Kawasaki'], 'ca 1,5 miljoner'], [['Kobe'], 'ca 1,5 miljoner'],
    [['Kyoto', 'Kioto'], 'ca 1,45 miljoner'], [['Saitama'], 'ca 1,3 miljoner'] ]);
  rank('storstader/indien', 'Indiens 10 största städer (folkräkning 2011 – städer inom stadsgränsen, inte storstadsområden)', [
    [['Mumbai', 'Bombay'], 'ca 12,4 miljoner'], [['Delhi', 'Delhi (stad)'], 'ca 11 miljoner'], [['Bangalore', 'Bengaluru'], 'ca 8,4 miljoner'], [['Hyderabad'], 'ca 6,8 miljoner'],
    [['Ahmedabad'], 'ca 5,6 miljoner'], [['Chennai', 'Madras'], 'ca 4,6 miljoner'], [['Kolkata', 'Calcutta'], 'ca 4,5 miljoner'], [['Surat'], 'ca 4,5 miljoner'],
    [['Pune', 'Poona'], 'ca 3,1 miljoner'], [['Jaipur'], 'ca 3,1 miljoner'] ]);
  rank('storstader/nederlanderna', 'Nederländernas 10 största städer (CBS, 2023 – kommuner)', [
    [['Amsterdam'], 'ca 930 000'], [['Rotterdam'], 'ca 660 000'], [['Haag', 'Den Haag', 'The Hague'], 'ca 570 000'], [['Utrecht'], 'ca 370 000'],
    [['Eindhoven'], 'ca 240 000'], [['Groningen'], 'ca 235 000'], [['Tilburg'], 'ca 230 000'], [['Almere'], 'ca 220 000'],
    [['Breda'], 'ca 190 000'], [['Nijmegen'], 'ca 180 000'] ]);
  rank('storstader/polen', 'Polens 8 största städer (GUS, 2022 – kommuner)', [
    [['Warszawa', 'Warsaw', 'Warszawa'], 'ca 1,86 miljoner'], [['Kraków', 'Krakow', 'Krakow'], 'ca 800 000'], [['Łódź', 'Lodz'], 'ca 660 000'], [['Wrocław', 'Wroclaw', 'Breslau'], 'ca 640 000'],
    [['Poznań', 'Poznan', 'Posen'], 'ca 530 000'], [['Gdańsk', 'Gdansk', 'Danzig'], 'ca 470 000'], [['Szczecin', 'Stettin'], 'ca 390 000'], [['Bydgoszcz', 'Bromberg'], 'ca 340 000'] ]);
  rank('storstader/turkiet', 'Turkiets 7 största provinser (TÜİK, 2022 – hela provinsen, inte bara staden)', [
    [['Istanbul', 'İstanbul'], 'ca 15,9 miljoner'], [['Ankara'], 'ca 5,8 miljoner'], [['Izmir', 'İzmir'], 'ca 4,4 miljoner'], [['Bursa'], 'ca 3,2 miljoner'],
    [['Antalya'], 'ca 2,7 miljoner'], [['Konya'], 'ca 2,3 miljoner'], [['Adana'], 'ca 2,3 miljoner'] ]);
  rank('storstader/norge', 'Norges 7 största kommuner (SSB, 2023)', [
    [['Oslo'], 'ca 710 000'], [['Bergen'], 'ca 290 000'], [['Trondheim'], 'ca 215 000'], [['Stavanger'], 'ca 145 000'],
    [['Bærum', 'Baerum'], 'ca 130 000'], [['Kristiansand'], 'ca 115 000'], [['Drammen'], 'ca 105 000'] ]);
  rank('storstader/australien', 'Australiens 6 största storstadsområden (ABS, 2021 – Greater Capital City Statistical Areas)', [
    [['Sydney'], 'ca 5,3 miljoner'], [['Melbourne'], 'ca 5,1 miljoner'], [['Brisbane'], 'ca 2,6 miljoner'], [['Perth'], 'ca 2,1 miljoner'],
    [['Adelaide'], 'ca 1,4 miljoner'], [['Gold Coast', 'Guldkusten'], 'ca 0,7 miljoner'] ]);
})();
