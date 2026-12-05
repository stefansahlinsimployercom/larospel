// Spår: Grannspråk – danska och norska (bokmål) för den som kan svenska.
// Bara det som SKILJER SIG tränas: helt andra ord, stavningsmönster och falska vänner (ser svenska ut men betyder annat).
// æ och ø kan skrivas som ä och ö (alternativen efter snedstrecket).
(window.TRACKS ||= []).push({
  id: 'grannsprak', name: 'Grannspråk', icon: '🤝',
  languages: { sv: 'Svenska', da: 'Danska', nb: 'Norska' },
  // Godkänn svenska tecken och ersättningsstavning: æ/ae = ä, ø/oe = ö, aa = å (båda sidor jämförs så)
  fold: s => s.replace(/aa/g, 'å').replace(/ae|æ/g, 'ä').replace(/oe|ø/g, 'ö'),
  categories: [
    {
      id: 'olika', name: 'Ord som skiljer sig', icon: '🔀',
      words: [
        { sv: 'rolig/kul', da: 'sjov', nb: 'morsom/gøy/göy' },
        { sv: 'flicka', da: 'pige', nb: 'jente' },
        { sv: 'pojke', da: 'dreng', nb: 'gutt' },
        { sv: 'prata', da: 'snakke', nb: 'snakke' },
        { sv: 'titta', da: 'kigge', nb: 'se/titte' },
        { sv: 'svår', da: 'svær/svär', nb: 'vanskelig' },
        { sv: 'snäll', da: 'sød/söd/rar', nb: 'snill' },
        { sv: 'tusen tack', da: 'tusind tak', nb: 'tusen takk' },
        { sv: 'sjukhus', da: 'hospital/sygehus', nb: 'sykehus' },
        { sv: 'kanske', da: 'måske', nb: 'kanskje' },
        { sv: 'rädd', da: 'bange', nb: 'redd' },
        { sv: 'mycket', da: 'meget', nb: 'mye' },
        { sv: 'glass', da: 'is', nb: 'is' },
        { sv: 'fönster', da: 'vindue', nb: 'vindu' },
        { sv: 'gata', da: 'gade', nb: 'gate' },
        { sv: 'arbete', da: 'arbejde', nb: 'arbeid' },
        { sv: 'bra', da: 'godt/god', nb: 'bra' },
        { sv: 'också', da: 'også', nb: 'også' },
      ],
    },
    {
      id: 'stavning', name: 'Nästan likadana – stavningsmönster', icon: '✏️',
      words: [
        { sv: 'kött', da: 'kød/köd', nb: 'kjøtt/kjött' },
        { sv: 'öga', da: 'øje/öje', nb: 'øye/öye' },
        { sv: 'hjärta', da: 'hjerte', nb: 'hjerte' },
        { sv: 'mjölk', da: 'mælk/mälk', nb: 'melk' },
        { sv: 'bröd', da: 'brød/bröd', nb: 'brød/bröd' },
        { sv: 'kyrka', da: 'kirke', nb: 'kirke' },
        { sv: 'äpple', da: 'æble/äble', nb: 'eple' },
        { sv: 'vecka', da: 'uge', nb: 'uke' },
        { sv: 'skola', da: 'skole', nb: 'skole' },
      ],
    },
    {
      id: 'falska', name: 'Falska vänner – ser svenska ut, betyder annat', icon: '🎭',
      words: [
        { sv: 'lugn', da: 'rolig', nb: 'rolig' },
        { sv: 'lunch', da: 'frokost', nb: 'lunsj' },
        { sv: 'frukost', da: 'morgenmad', nb: 'frokost' },
        { sv: 'semester', da: 'ferie', nb: 'ferie' },
        { sv: 'termin', da: 'semester', nb: 'semester' },
        { sv: 'stad', da: 'by', nb: 'by' },
        { sv: 'by', da: 'landsby', nb: 'landsby' },
        { sv: 'konstig', da: 'mærkelig/märkelig', nb: 'rar' },
        { sv: 'skratta', da: 'grine', nb: 'le' },
      ],
    },
  ],
});
