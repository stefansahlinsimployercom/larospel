// Historia: fler händelser i Musikens historia (till supertidslinjen och som små avsnitt) och ett nytt avsnitt,
// Kungar och kuriosa – svenska kungar med en anekdot var. Laddas efter mer-svep14.js.
(() => {
  const h = (window.TRACKS || []).find(t => t.id === 'historia'); if (!h) return;
  const have = new Set(h.categories.flatMap(c => (c.events || []).map(e => e.e)));
  const fresh = list => list.filter(e => !have.has(e.e));

  const musik = h.categories.find(c => c.id === 'musik');
  if (musik) musik.events.push(...fresh([
    { e: 'Monteverdis L’Orfeo – en av de första operorna', y: 1607, more: 'Operan föddes i Italien kring 1600, när man ville återskapa den antika dramat med musik.' },
    { e: 'Mozart dör och lämnar Requiem ofullbordat', y: 1791 },
    { e: 'Stravinskijs Vårens rit uruppförs i Paris', y: 1913, more: 'Musiken och dansen var så ovanliga att publiken sägs ha bråkat och buat under premiären.' },
    { e: 'LP-skivan introduceras', y: 1948, more: 'En skiva rymde omkring 20 minuter per sida – mycket mer än den gamla stenkakan.' },
    { e: 'Bob Dylan spelar på elgitarr på Newport Folk Festival', y: 1965, more: 'Delar av folkmusikpubliken buade – ett av musikhistoriens mest omtalade ögonblick.' },
    { e: 'Beatles släpper Sgt. Pepper’s Lonely Hearts Club Band', y: 1967 },
    { e: 'Woodstock-festivalen', y: 1969 },
    { e: 'Sony Walkman gör musik portabel', y: 1979 },
    { e: 'MTV börjar sända', y: 1981, more: 'Den första videon som visades var Video Killed the Radio Star.' },
    { e: 'Nirvana släpper Nevermind', y: 1991 },
    { e: 'Napster – fildelning av musik tar fart', y: 1999 },
    { e: 'Apple lanserar iPod', y: 2001 },
  ]));

  h.categories.push({ id: 'kungar-kuriosa', name: 'Kungar och kuriosa', icon: '🤴', events: fresh([
    { e: 'Margareta skapar Kalmarunionen', y: 1397, more: 'Hon styrde tre länder men kallades aldrig drottning av Sverige – titeln var "fullmäktig fru och husbonde".' },
    { e: 'Gustav II Adolf stupar vid Lützen', y: 1632, more: 'Kungen red i dimman rakt in bland fienden. Hans häst kom tillbaka utan ryttare och finns än i dag uppstoppad på Livrustkammaren.' },
    { e: 'Kristina abdikerar', y: 1654, more: 'Hon lämnade tronen, konverterade till katolicismen och flyttade till Rom, där hon blev en känd mecenat.' },
    { e: 'Karl XII dödas vid Fredriksten', y: 1718, more: 'Hur han dog är omtvistat – kulan kan ha kommit från fienden eller från den egna sidan. Hans skalle har undersökts flera gånger.' },
    { e: 'Gustav III skjuts på maskeradbalen', y: 1792, more: 'Mordet på Operan i Stockholm inspirerade Verdis opera Maskeradbalen.' },
    { e: 'Gustav IV Adolf avsätts', y: 1809, more: 'Efter förlusten av Finland tvingades kungen bort, och Sverige fick en ny författning med maktdelning.' },
    { e: 'Karl XIV Johan kröns till kung', y: 1818, more: 'Han hette Jean-Baptiste Bernadotte, var fransk marskalk och lärde sig aldrig svenska riktigt bra. Hans släkt sitter fortfarande på tronen.' },
    { e: 'Carl XVI Gustaf blir kung', y: 1973, more: 'Han blev kung vid 27 års ålder när hans farfar Gustaf VI Adolf dog.' },
    { e: 'Carl XVI Gustaf gifter sig med Silvia Sommerlath', y: 1976, more: 'De träffades under olympiska spelen i München 1972, där hon arbetade som värdinna.' },
  ]) });
})();
