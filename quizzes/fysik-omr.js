// Fysikens huvudområden (sort): fenomen, fysiker, enheter och storheter till rätt område.
(() => {
  const T = (window.TRACKS ||= []);
  const mk = (rows) => rows.map(r => ({ n: r[0], e: r[1], b: r[2], why: r[3] }));
  const B = (arr) => arr.map(a => ({ id: a[0], name: a[1], icon: a[2] }));

  const OMR = B([['mek', 'Mekanik', '⚙️'], ['term', 'Termodynamik / värme', '🔥'], ['vag', 'Vågor / akustik', '🔊'], ['opt', 'Optik / ljus', '🔍'], ['el', 'Elektricitet & magnetism', '⚡']]);
  const OMR2 = B([['atom', 'Atom- & kärnfysik', '☢️'], ['rel', 'Relativitet / gravitation', '🕰️'], ['kvant', 'Kvantfysik', '🎲'], ['astro', 'Astrofysik / kosmologi', '🌌'], ['fl', 'Vätskor & gaser', '💧'], ['fast', 'Fasta tillståndet', '💎']]);
  const ALLA = OMR.concat(OMR2);

  T.push({
    id: 'fysikomr', name: 'Fysikens huvudområden', icon: '⚛️', type: 'sort',
    sets: [
      { id: 'fo-vardag', name: 'Vilket område? Vardagsfenomen', icon: '🏠', speed: 0.45,
        desc: 'Vilket fysikområde förklarar fenomenet bäst?',
        baskets: OMR,
        items: mk([
          ['En boll som rullar nedför en backe', '⚽', 'mek', 'Krafter och rörelse – mekanik.'],
          ['En bil som bromsar', '🚗', 'mek', 'Friktion och acceleration hör till mekaniken.'],
          ['En gungande lekplatsgunga', '🎠', 'mek', 'Pendelrörelse, krafter och energi.'],
          ['Isen i drinken smälter', '🧊', 'term', 'Värme flödar från varmt till kallt.'],
          ['Kaffet svalnar i muggen', '☕', 'term', 'Värmeöverföring till omgivningen.'],
          ['Termosen håller maten varm', '🥫', 'term', 'Isolering mot värmeförlust.'],
          ['Ekot i en bergsdal', '⛰️', 'vag', 'Ljudvågor som reflekteras.'],
          ['Gitarrsträngen som klingar', '🎸', 'vag', 'Stående vågor på en sträng ger ton.'],
          ['Ambulansens ton ändras när den passerar', '🚑', 'vag', 'Dopplereffekten hos ljudvågor.'],
          ['Regnbågen efter ett regn', '🌈', 'opt', 'Ljus bryts och reflekteras i vattendroppar.'],
          ['Glasögon som skärper bilden', '👓', 'opt', 'Linser bryter ljuset.'],
          ['Spegelbilden i badrummet', '🪞', 'opt', 'Ljusets reflektion.'],
          ['Åska och blixt', '⚡', 'el', 'Urladdning av statisk elektricitet.'],
          ['Kompassnålen som pekar norrut', '🧭', 'el', 'Magnetism – jordens magnetfält.'],
          ['Mobilen laddas', '🔋', 'el', 'Elektrisk ström och spänning.'],
          ['Hårtovor som reser sig av en ballong', '🎈', 'el', 'Statisk elektricitet.'],
        ]) },

      { id: 'fo-fysiker', name: 'Vilket område? Kända fysiker', icon: '🧑‍🔬', speed: 0.45,
        desc: 'Fysikern är mest känd för arbete inom vilket område?',
        baskets: ALLA.filter(a => ['mek', 'term', 'el', 'rel', 'kvant', 'astro'].includes(a.id)),
        items: mk([
          ['Isaac Newton', '🍎', 'mek', 'Rörelselagarna och gravitationen.'],
          ['Galileo Galilei', '🔭', 'mek', 'Fallrörelse och tröghet (och teleskop).'],
          ['James Prescott Joule', '🔥', 'term', 'Visade att värme och arbete är samma sorts energi.'],
          ['Sadi Carnot', '🏭', 'term', 'Värmemaskinens maximala verkningsgrad.'],
          ['Ludwig Boltzmann', '📊', 'term', 'Statistisk mekanik och entropi.'],
          ['James Clerk Maxwell', '📡', 'el', 'Maxwells ekvationer för elektromagnetism.'],
          ['Michael Faraday', '🧲', 'el', 'Elektromagnetisk induktion.'],
          ['Georg Ohm', '🔌', 'el', 'Sambandet mellan spänning, ström och resistans.'],
          ['Albert Einstein', '🧠', 'rel', 'Relativitetsteorierna.'],
          ['Max Planck', '🌡️', 'kvant', 'Kvantiseringen av energi, kvantfysikens födelse.'],
          ['Niels Bohr', '⚛️', 'kvant', 'Atommodellen och kvantmekaniken.'],
          ['Werner Heisenberg', '❓', 'kvant', 'Osäkerhetsrelationen.'],
          ['Erwin Schrödinger', '🐈', 'kvant', 'Schrödingerekvationen.'],
          ['Johannes Kepler', '🪐', 'astro', 'Planeternas banor.'],
          ['Edwin Hubble', '🌌', 'astro', 'Universums expansion.'],
          ['Stephen Hawking', '🕳️', 'astro', 'Svarta hål och kosmologi.'],
        ]) },

      { id: 'fo-enhet', name: 'Vilken enhet hör till?', icon: '📏', speed: 0.45,
        desc: 'Enheten mäter en storhet från ett av områdena.',
        baskets: ALLA.filter(a => ['mek', 'term', 'vag', 'el', 'atom'].includes(a.id)),
        items: mk([
          ['Newton (N)', '💪', 'mek', 'Enhet för kraft.'],
          ['Pascal (Pa)', '🎈', 'mek', 'Enhet för tryck: N per m².'],
          ['Watt (W)', '💡', 'mek', 'Effekt: joule per sekund.'],
          ['Kilogram (kg)', '⚖️', 'mek', 'Enhet för massa.'],
          ['Joule (J)', '🔥', 'term', 'Energi, t.ex. värmemängd.'],
          ['Kelvin (K)', '🌡️', 'term', 'Absolut temperatur.'],
          ['Grad Celsius (°C)', '🥶', 'term', 'Temperatur i vardagen.'],
          ['Hertz (Hz)', '🎵', 'vag', 'Svängningar per sekund, frekvens.'],
          ['Decibel (dB)', '🔊', 'vag', 'Ljudnivå.'],
          ['Volt (V)', '🔋', 'el', 'Elektrisk spänning.'],
          ['Ampere (A)', '🔌', 'el', 'Elektrisk ström.'],
          ['Ohm (Ω)', '🧱', 'el', 'Elektrisk resistans.'],
          ['Tesla (T)', '🧲', 'el', 'Magnetisk flödestäthet.'],
          ['Becquerel (Bq)', '☢️', 'atom', 'Antal sönderfall per sekund.'],
          ['Sievert (Sv)', '🩻', 'atom', 'Stråldos med hänsyn till biologisk effekt.'],
        ]) },

      { id: 'fo-storhet', name: 'Vilken storhet är det?', icon: '🧮', speed: 0.45,
        desc: 'Vilket område hör storheten främst till?',
        baskets: ALLA.filter(a => ['mek', 'term', 'vag', 'opt', 'el'].includes(a.id)),
        items: mk([
          ['Hastighet', '🏃', 'mek', 'Sträcka per tid.'],
          ['Rörelsemängd', '🎱', 'mek', 'Massa gånger hastighet.'],
          ['Moment', '🔧', 'mek', 'Kraft gånger hävarm.'],
          ['Värmekapacitet', '🍲', 'term', 'Hur mycket energi som krävs för att värma ett ämne.'],
          ['Entropi', '🌀', 'term', 'Mått på oordning i termodynamiken.'],
          ['Smältpunkt', '🧊', 'term', 'Temperatur där ett ämne smälter.'],
          ['Våglängd', '〰️', 'vag', 'Avståndet mellan två vågtoppar.'],
          ['Amplitud', '📈', 'vag', 'Vågens största utslag.'],
          ['Frekvens', '🎶', 'vag', 'Svängningar per sekund.'],
          ['Brytningsindex', '💎', 'opt', 'Hur mycket ett ämne bryter ljus.'],
          ['Brännvidd', '🔭', 'opt', 'Linsens avstånd till fokus.'],
          ['Ljusstyrka', '💡', 'opt', 'Mått på hur starkt en ljuskälla lyser.'],
          ['Elektrisk laddning', '➕', 'el', 'Mäts i coulomb.'],
          ['Kapacitans', '🔋', 'el', 'Förmåga att lagra laddning; mäts i farad.'],
          ['Resistans', '🧱', 'el', 'Motstånd mot elektrisk ström.'],
        ]) },
    ],
  });
})();
