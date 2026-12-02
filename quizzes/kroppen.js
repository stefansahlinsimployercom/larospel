// Spår: Människokroppen – dra organen till rätt organsystem. Svenska + latin. Sorteringsmotorn (sort.js).
(window.TRACKS ||= []).push({
  id: 'kroppen', name: 'Människokroppen', icon: '🫀', type: 'sort',
  sets: [
    { id: 'system', name: 'Organen och deras system', icon: '🫀', speed: 0.5,
      desc: 'Till vilket organsystem hör organet? Namnen står på svenska och latin.',
      baskets: [
        { id: 'mat', name: 'Matsmältning', icon: '🍽️' }, { id: 'blod', name: 'Blodomlopp', icon: '❤️' }, { id: 'andning', name: 'Andning', icon: '🌬️' },
        { id: 'nerv', name: 'Nervsystem', icon: '🧠' }, { id: 'rorelse', name: 'Skelett och muskler', icon: '💪' }, { id: 'urin', name: 'Urinvägar', icon: '💧' },
      ],
      items: [
        { n: 'Lever (hepar)', e: '🟤', b: 'mat', why: 'Levern bildar galla som hjälper till att bryta ner fett – och renar blodet från gifter.' },
        { n: 'Magsäck (ventriculus)', e: '🫃', b: 'mat', why: 'Magsäcken blandar maten med magsaft som bryter ner proteiner.' },
        { n: 'Tunntarm (intestinum tenue)', e: '〰️', b: 'mat', why: 'I tunntarmen tas näringen upp i blodet – den är ca 6 meter lång.' },
        { n: 'Bukspottkörtel (pancreas)', e: '🟡', b: 'mat', why: 'Bukspottkörteln skickar enzymer till tarmen – och insulin till blodet.' },
        { n: 'Hjärta (cor)', e: '❤️', b: 'blod', why: 'Hjärtat pumpar runt blodet – ca 70 slag i minuten.' },
        { n: 'Artär (arteria)', e: '🔴', b: 'blod', why: 'Artärerna för blodet bort från hjärtat.' },
        { n: 'Ven (vena)', e: '🔵', b: 'blod', why: 'Venerna för blodet tillbaka till hjärtat.' },
        { n: 'Lungor (pulmones)', e: '🫁', b: 'andning', why: 'I lungorna tas syre upp och koldioxid lämnas ut.' },
        { n: 'Luftstrupe (trachea)', e: '🌬️', b: 'andning', why: 'Luftstrupen leder luften ner till lungorna.' },
        { n: 'Lungblåsor (alveoli)', e: '🫧', b: 'andning', why: 'Lungblåsorna är där gasutbytet sker – hundratals miljoner små blåsor.' },
        { n: 'Hjärna (encephalon)', e: '🧠', b: 'nerv', why: 'Hjärnan styr kroppen och tolkar allt sinnena tar in.' },
        { n: 'Ryggmärg (medulla spinalis)', e: '🦴', b: 'nerv', why: 'Ryggmärgen leder signaler mellan hjärnan och kroppen.' },
        { n: 'Nerv (nervus)', e: '⚡', b: 'nerv', why: 'Nerverna leder elektriska signaler till och från hjärnan.' },
        { n: 'Lårben (femur)', e: '🦴', b: 'rorelse', why: 'Lårbenet är kroppens längsta och starkaste ben.' },
        { n: 'Biceps (musculus biceps brachii)', e: '💪', b: 'rorelse', why: 'Biceps böjer armen i armbågen.' },
        { n: 'Kranium (cranium)', e: '💀', b: 'rorelse', why: 'Kraniet är skelettet som skyddar hjärnan.' },
        { n: 'Njure (ren)', e: '🫘', b: 'urin', why: 'Njurarna filtrerar blodet och bildar urin.' },
        { n: 'Urinblåsa (vesica urinaria)', e: '💧', b: 'urin', why: 'Urinblåsan samlar urinen innan den töms.' },
      ] },
  ],
});
